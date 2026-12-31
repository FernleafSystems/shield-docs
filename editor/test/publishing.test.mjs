import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mock, test } from 'node:test'
import { applyPatch } from 'diff'
import * as github from '../publishing/github.server.ts'

// Keep the real route, branch checks and batch logic. Each request supplies its own offline GitHub client.
mock.module('../publishing/github.server.ts', {
  exports: { ...github, installation: async context => context.api },
})
const { default: publishing } = await import('../publishing/server.ts')
const publisher = { email: 'owner@example.test', emailVerified: true }
const repository = { owner: 'FernleafSystems', repo: 'shield-docs', branch: 'drafts' }
const { routes, policies: [policy] } = publishing().create({ DOCS_PUBLISHERS: publisher.email })

const main = 'a'.repeat(40), drafts = 'b'.repeat(40), newer = 'c'.repeat(40)
const article = 'src/content/docs/guides/setup.md'
const screenshot = 'public/downloads/setup.png'
const unused = 'public/downloads/extra.png'
const original = '---\ntitle: Setup\n---\nOld instructions\n'
const edited = '---\ntitle: Setup\n---\nNew instructions\n![Setup](/downloads/setup.png)\n'
const file = (path, id) => ({ path, sha: id.repeat(40), mode: '100644', type: 'blob', size: 1 })

function fixture(count = 1) {
  const blobs = new Map()
  function articleFile(path, source) {
    const bytes = Buffer.from(source)
    const sha = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex')
    blobs.set(sha, bytes)
    return { path, sha, mode: '100644', type: 'blob', size: bytes.length }
  }
  const before = [articleFile(article, original)]
  const after = [articleFile(article, edited)]
  for (let i = 1; i < count; i++) {
    const path = `src/content/docs/page-${i}.md`
    before.push(articleFile(path, original + i))
    after.push(articleFile(path, edited + i))
  }
  after.push(file(screenshot, '3'), file(unused, '4'))
  const calls = []
  const batches = []
  const comparison = { status: 'ahead', base_commit: { sha: main }, merge_base_commit: { sha: main }, behind_by: 0, ahead_by: 2 }
  const heads = { main, drafts }
  const writes = []
  const tree = { sha: '6'.repeat(40), truncated: false, tree: after }
  const base = { sha: '5'.repeat(40), truncated: false, tree: before }
  const reads = {
    ['/compare/' + main + '...' + drafts + '?per_page=1']: comparison,
    ['/git/commits/' + main]: { sha: main, tree: { sha: base.sha } },
    ['/git/commits/' + drafts]: { sha: drafts, tree: { sha: tree.sha } },
    ['/git/trees/' + base.sha + '?recursive=1']: base,
    ['/git/trees/' + tree.sha + '?recursive=1']: tree,
  }
  const api = {
    async json(path, method = 'GET', data) {
      calls.push(path)
      if (method !== 'GET') {
        writes.push({ path, method, data })
        return { ref: 'refs/heads/main', object: { sha: drafts } }
      }
      if (path.startsWith('/git/ref/heads/')) {
        const branch = path.split('/').pop()
        return { ref: 'refs/heads/' + branch, object: { type: 'commit', sha: heads[branch] } }
      }
      return reads[path]
    },
    async graphql(query, variables) {
      calls.push('graphql')
      const ids = Object.values(variables)
      batches.push(ids)
      const repository = {}
      for (const [i, oid] of ids.entries()) {
        repository['file' + i] = { isTruncated: false, text: blobs.get(oid).toString('utf8') }
      }
      return { data: { repository } }
    },
    async blob({ sha }) {
      calls.push(sha)
      return blobs.get(sha)
    },
    async discard(revision, path) {
      calls.push('discard')
      writes.push({ revision, path })
    },
  }
  function send(action, body = {}, user = publisher) {
    const request = { json: async () => ({ confirm: action, main, drafts, ...body }) }
    return routes.find(route => route.path === action).handle(request, { repository, user, api })
  }
  return { send, api, before, after, heads, comparison, tree, writes, calls, batches, articleFile }
}

test('editors can update articles only in shared drafts and cannot delete them', async () => {
  const target = { repository, branch: 'drafts', collection: 'docs', path: article }
  const allowed = async (operation, changes) => (await policy.authorize({
    operation, principal: { type: 'user' }, target: { ...target, ...changes },
  })).allowed
  assert.equal(await allowed('entry.update'), true)
  assert.equal(await allowed('entry.update', { branch: 'main' }), false)
  assert.equal(await allowed('entry.update', { path: 'package.json' }), false)
  assert.equal(await allowed('entry.delete'), false)
})

test('creation allows the docs parent and Markdown filename on drafts only', async () => {
  const request = (operation, path, branch = 'drafts', collection = 'docs') => policy.authorize({
    operation, principal: { type: 'user' }, target: { repository, branch, collection, path },
  })
  const root = 'src/content/docs'
  for (const path of [root, root + '/intro.md', root + '/guides/import-export', root + '/guides/import-export/new.md']) {
    assert.equal((await request('entry.create', path)).allowed, true)
    assert.equal((await request('entry.create', path, 'main')).allowed, false)
    assert.equal((await request('entry.create', path, 'drafts', 'other')).allowed, false)
  }
  for (const path of ['package.json', root + '/new/.gitkeep', root + '/new.html', root + '/../other.md']) {
    assert.equal((await request('entry.create', path)).allowed, false)
  }
  assert.equal((await request('entry.rename', article)).allowed, false)
  for (const operation of ['collection.read', 'entry.read']) {
    const { grant } = await request(operation, article, 'main')
    assert.ok(grant.deniedOperations.includes('entry.create'))
    assert.ok(grant.deniedOperations.includes('entry.update'))
  }
})

test('media writes allow new random uploads only in the shared drafts library', async () => {
  const upload = { filename: 'setup.png', parent: 'public/downloads', rename: 'random', contentType: 'image/png' }
  const allowed = async (branch, binding) => (await policy.authorize({
    operation: 'media.write', principal: { type: 'user' },
    target: { repository: { ...repository, branch }, branch, media: 'default', path: 'public/downloads' },
    facts: binding && { bytes: 1024, uploadBinding: JSON.stringify(binding) },
  })).allowed
  assert.equal(await allowed('drafts', upload), true)
  assert.equal(await allowed('main', upload), false)
  assert.equal(await allowed('drafts', { ...upload, expectedVersion: main }), false)
  assert.equal(await allowed('drafts', { ...upload, parent: 'public/other' }), false)
  assert.equal(await allowed('drafts'), false, 'folder creation has no upload binding')
})

test('only verified publishers can change branches, even when other editors can review', async () => {
  const { send, writes } = fixture()
  for (const user of [{ ...publisher, emailVerified: false }, { ...publisher, email: 'editor@example.test' }]) {
    const review = await send('review', {}, user)
    assert.equal((await review.json()).canPublish, false)
    for (const action of ['publish', 'sync', 'discard']) {
      assert.equal((await send(action, { file: unused }, user)).status, 403)
    }
  }
  assert.deepEqual(writes, [])
})

test('review includes the full article change and every upload, then fast-forwards only main to that revision', async () => {
  const { send, writes } = fixture()
  const { batch, canPublish } = await (await send('review')).json()
  assert.equal(canPublish, true)
  assert.deepEqual(batch.uploads, [screenshot, unused])
  assert.equal(batch.articles.length, 1)
  assert.equal(applyPatch(original, batch.articles[0].patch), edited)
  assert.deepEqual(batch.articles[0].uploads, [screenshot])
  assert.deepEqual(writes, [])
  const response = await send('publish', { main: batch.main, drafts: batch.drafts })
  assert.equal((await response.json()).accepted, true)
  assert.deepEqual(writes, [{ path: '/git/refs/heads/main', method: 'PATCH', data: { sha: drafts, force: false } }])
})

test('review diffs a new article from empty alongside edits and publishes both', async () => {
  const { send, after, articleFile, batches, writes } = fixture()
  const path = 'src/content/docs/guides/import-export/new.md'
  const source = '---\ntitle: New article\n---\n![Extra](/downloads/extra.png)\n'
  after.push(articleFile(path, source))
  const { batch } = await (await send('review')).json()
  const [edit, addition] = batch.articles
  assert.equal(edit.added, false)
  assert.equal(addition.added, true)
  assert.equal(addition.path, path)
  assert.equal(applyPatch('', addition.patch), source)
  assert.deepEqual(addition.uploads, [unused])
  assert.equal(batches[0].length, 3)
  assert.equal((await send('discard', { file: unused })).status, 409)
  assert.equal((await send('publish')).status, 200)
  assert.deepEqual(writes, [{ path: '/git/refs/heads/main', method: 'PATCH', data: { sha: drafts, force: false } }])
})

test('a publisher can discard only a new article at the reviewed revision, even with a missing image', async () => {
  const { send, after, articleFile, writes } = fixture()
  const file = 'src/content/docs/misplaced.md'
  after.push(articleFile(file, edited.replace('setup.png', 'missing.png')))
  const { batch } = await (await send('review')).json()
  assert.deepEqual(batch.articles[1].missing, ['missing.png'])
  assert.equal((await send('publish')).status, 409)
  assert.equal((await send('discard', { file: article })).status, 409)
  assert.equal((await send('discard', { file, drafts: newer })).status, 409)
  assert.equal((await send('discard', { file, main: newer })).status, 409)
  assert.equal((await send('discard', { file }, { ...publisher, emailVerified: false })).status, 403)
  assert.equal((await send('discard', { file })).status, 200)
  assert.deepEqual(writes, [{ revision: drafts, path: file }])
})

test('an article shadowing a topic overview can be reviewed and discarded but cannot publish', async () => {
  const { send, before, after, articleFile, writes } = fixture()
  const overview = articleFile('src/content/docs/guides/billing/index.md', original)
  const file = 'src/content/docs/guides/billing.md'
  before.push(overview)
  after.push(overview, articleFile(file, edited))
  const { batch } = await (await send('review')).json()
  assert.equal(batch.articles[1].reserved, true)
  assert.equal((await send('publish')).status, 409)
  assert.equal((await send('discard', { file })).status, 200)
  assert.deepEqual(writes, [{ revision: drafts, path: file }])
})

test('25 edits take one blob query per route, with originals only for review', async () => {
  for (const action of ['review', 'publish', 'discard']) {
    const { send, calls, batches, before, after } = fixture(25)
    const result = await send(action, { file: unused })
    assert.equal(result.status, 200)
    const expected = action === 'review' ? [...before, ...after.slice(0, 25)] : after.slice(0, 25)
    assert.equal(batches.length, 1)
    assert.deepEqual(batches[0].sort(), expected.map(f => f.sha).sort())
    // The fixture replaces installation, excluding its two authentication requests.
    assert.equal(calls.length, action === 'review' ? 8 : 11)
  }
})

test('review splits at 50 unique blobs and preserves article order and exact text', async () => {
  const { send, before, after, articleFile, batches } = fixture(26)
  const path = before[25].path
  const old = '\ufeff' + original.replaceAll('\n', '\r\n')
  const updated = edited.replaceAll('\n', '\r\n') + 'caf\u00e9 \u{1f30d}'
  before[25] = articleFile(path, old)
  after[25] = articleFile(path, updated)
  before.push(articleFile('src/content/docs/copy.md', old))
  after.push(articleFile('src/content/docs/copy.md', updated))
  const { batch } = await (await send('review')).json()
  assert.deepEqual(batches.map(ids => ids.length), [50, 2])
  assert.deepEqual(batch.articles.map(a => a.path), before.map(f => f.path))
  for (const item of batch.articles.slice(-2)) assert.equal(applyPatch(old, item.patch), updated)
})

function changeResponse(api, change) {
  const read = api.graphql
  api.graphql = async (...args) => {
    const result = await read(...args)
    change(result, result.data.repository.file0)
    return result
  }
}

test('a missing final batch result prevents either write', async () => {
  const { send, api, writes } = fixture(51)
  changeResponse(api, result => {
    if (!result.data.repository.file1) delete result.data.repository.file0
  })
  for (const action of ['publish', 'discard']) {
    assert.equal((await send(action, { file: unused })).status, 409)
  }
  assert.deepEqual(writes, [])
})

test('a truncated blob uses only its own immutable raw bytes and verifies them', async () => {
  const { send, api, calls, before, writes } = fixture()
  changeResponse(api, (_, blob) => {
    blob.isTruncated = true
    blob.text = null
  })
  const { batch } = await (await send('review')).json()
  assert.equal(applyPatch(original, batch.articles[0].patch), edited)
  assert.deepEqual(calls.slice(-2), ['graphql', before[0].sha])
  for (const content of [edited.slice(1), edited.replace('New', 'Old')]) {
    api.blob = async () => Buffer.from(content)
    assert.equal((await send('publish')).status, 409)
  }
  assert.deepEqual(writes, [])
})

test('incomplete or inconsistent GraphQL responses block review and both writes', async () => {
  for (const change of [
    result => { result.errors = [{ message: 'partial result' }] },
    result => { delete result.data.repository.file0 },
    (_, blob) => { delete blob.isTruncated },
    (_, blob) => { blob.text = null },
    (_, blob) => { blob.text = blob.text.slice(1) },
    (_, blob) => { blob.text = blob.text.replace('Setup', 'Wrong') },
  ]) {
    const { send, api, writes } = fixture()
    changeResponse(api, change)
    for (const action of ['review', 'publish', 'discard']) {
      assert.equal((await send(action, { file: unused })).status, 409, String(change))
    }
    assert.deepEqual(writes, [])
  }
})

test('NUL and invalid UTF-8 cannot become valid articles through GraphQL or a raw read', async () => {
  for (const suffix of [[0], [0xf0, 0x9f, 0x92]]) {
    const { send, after, articleFile, api, writes } = fixture()
    after[0] = articleFile(article, Buffer.concat([Buffer.from(edited), Buffer.from(suffix)]))
    for (const truncated of [false, true]) {
      if (truncated) changeResponse(api, (_, blob) => { blob.isTruncated = true })
      for (const action of ['publish', 'discard']) {
        assert.ok(!(await send(action, { file: unused })).ok)
      }
    }
    assert.deepEqual(writes, [])
  }
})

test('a draft BOM is preserved and still prevents frontmatter validation', async () => {
  const { send, after, articleFile, writes } = fixture()
  after[0] = articleFile(article, '\ufeff' + edited)
  assert.equal((await send('publish')).status, 409)
  assert.deepEqual(writes, [])
})

test('publication needs explicit confirmation and both reviewed revisions', async () => {
  const { send, writes } = fixture()
  for (const body of [{ confirm: 'sync' }, { main: newer }, { drafts: newer }]) {
    assert.equal((await send('publish', body)).status, 409)
  }
  assert.deepEqual(writes, [])
})

for (const branch of ['drafts', 'main']) {
  test('a newer save on ' + branch + ' during validation stops publication', async () => {
    const { send, api, heads, writes } = fixture()
    const read = api.graphql
    api.graphql = (...args) => {
      heads[branch] = newer
      return read(...args)
    }
    assert.equal((await send('publish')).status, 409)
    assert.deepEqual(writes, [])
  })
}

test('diverged drafts require a merge of reviewed main into drafts before publication', async () => {
  const { send, comparison, writes } = fixture()
  comparison.status = 'diverged'
  comparison.merge_base_commit.sha = '0'.repeat(40)
  assert.equal((await (await send('review')).json()).batch.sync, true)
  assert.equal((await send('publish')).status, 409)
  assert.equal((await send('sync')).status, 200)
  assert.deepEqual(writes, [{ path: '/merges', method: 'POST', data: { base: 'drafts', head: main } }])
})

test('only an unused new screenshot can be discarded from the reviewed drafts revision', async () => {
  const { send, before, after, writes } = fixture()
  const existing = file('public/downloads/live.png', '7')
  before.push(existing)
  after.push(existing)
  for (const upload of [screenshot, existing.path]) {
    assert.equal((await send('discard', { file: upload })).status, 409)
  }
  assert.equal((await send('discard', { file: unused })).status, 200)
  assert.deepEqual(writes, [{ revision: drafts, path: unused }])
})

test('a saved link to a discarded screenshot is reported and blocks publication', async () => {
  const { send, after, writes } = fixture()
  after.splice(1, 1)
  const { batch } = await (await send('review')).json()
  assert.deepEqual(batch.articles[0].missing, ['setup.png'])
  assert.equal((await send('publish')).status, 409)
  assert.deepEqual(writes, [])
})

for (const [name, change] of [
  ['an incomplete tree', ({ tree }) => { tree.truncated = true }],
  ['an unrelated file', ({ after }) => after.push(file('package.json', '8'))],
  ['a deleted article', ({ after }) => after.shift()],
  ['a replaced screenshot', ({ before }) => before.push(file(screenshot, '9'))],
]) {
  test(name + ' blocks the entire review and publication', async () => {
    const repo = fixture()
    change(repo)
    assert.equal((await repo.send('review')).status, 409)
    assert.equal((await repo.send('publish')).status, 409)
    assert.deepEqual(repo.writes, [])
  })
}

test('a lost publication response is not reported as success or automatically retried', async () => {
  const { send, api, writes } = fixture()
  const request = api.json
  api.json = async (...args) => {
    const result = await request(...args)
    if (writes.length) throw new Error('Connection lost')
    return result
  }
  const response = await send('publish')
  assert.equal(response.status, 503)
  assert.ok(!(await response.json()).accepted)
  assert.equal(writes.length, 1)
})
