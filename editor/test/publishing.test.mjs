import assert from 'node:assert/strict'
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

function fixture() {
  const before = [file(article, '1')]
  const after = [file(article, '2'), file(screenshot, '3'), file(unused, '4')]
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
    async blob({ sha }) {
      return new TextEncoder().encode(sha === before[0].sha ? original : edited)
    },
    async discardUpload(revision, path) {
      writes.push({ revision, path })
    },
  }
  function send(action, body = {}, user = publisher) {
    const request = { json: async () => ({ confirm: action, main, drafts, ...body }) }
    return routes.find(route => route.path === action).handle(request, { repository, user, api })
  }
  return { send, api, before, after, heads, comparison, tree, writes }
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
      assert.equal((await send(action, { upload: unused }, user)).status, 403)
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
    const read = api.blob
    api.blob = file => {
      heads[branch] = newer
      return read(file)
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
    assert.equal((await send('discard', { upload })).status, 409)
  }
  assert.equal((await send('discard', { upload: unused })).status, 200)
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
