import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createTwoFilesPatch } from 'diff'
import { article, cms, project, session } from './cms.mjs'
import { review } from '../publishing/batch.server.ts'

const sha = n => n.toString(16).padStart(40, '0')
const page = text => '---\ntitle: Example guide\n---\n' + text + '\n'
const original = page('First')
const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRukAAAAASUVORK5CYII='
const other = article.replace('one', 'two')
const undo = article.replace('one', 'undo')
const upload = 'public/downloads/screen.png'

function fixture(t) {
  const files = new Map([article, other, undo].map(path => [path, original]))
  const snapshots = new Map([[sha(1), new Map(files)]])
  const blobs = new Map()
  const state = { main: sha(1), drafts: sha(1), live: sha(1), writes: [], runs: [], credentials: [] }

  function save(key, input) {
    assert.equal(input.branch, 'drafts')
    if (key === 'uploadMedia') files.set(upload, Buffer.from(input.content, 'base64'))
    else files.set(input.path, input.source)
    state.drafts = sha(snapshots.size + 1)
    snapshots.set(state.drafts, new Map(files))
    return { path: input.path }
  }

  function run(result, built = state.main) {
    if (result === 'success') state.live = built
    state.runs.unshift({ id: state.runs.length + 1, head_branch: 'main', run_attempt: 1, head_sha: sha(999),
      built, status: result ? 'completed' : 'in_progress', conclusion: result })
  }
  run('success')

  function tree(commit) {
    return [...snapshots.get(commit)].map(([path, text]) => {
      const content = Buffer.from(text)
      const id = content.toString('base64')
      if (!blobs.has(id)) blobs.set(id, sha(100 + blobs.size))
      return { path, type: 'blob', sha: blobs.get(id), mode: '100644', size: content.length }
    })
  }

  function compare(base, tip) {
    const before = snapshots.get(base)
    const changes = tree(tip).filter(f => before.get(f.path) !== snapshots.get(tip).get(f.path))
    return { status: 'ahead', ahead_by: 1, behind_by: 0, base_commit: { sha: base }, merge_base_commit: { sha: base },
      files: changes.map(({ path, sha }) => ({ filename: path, sha, status: before.has(path) ? 'modified' : 'added',
        patch: before.has(path) ? createTwoFilesPatch(path, path, before.get(path), snapshots.get(tip).get(path))
          .split('\n').slice(4).join('\n').trimEnd() : undefined })) }
  }

  const ref = name => ({ ref: 'refs/heads/' + name, object: { sha: state[name], type: 'commit' } })
  async function api(path, method = 'GET', body) {
    const id = path.split('/').pop().split('?')[0]
    if (path.startsWith('/git/ref/')) return ref(id)
    if (path.startsWith('/compare/')) return compare(...id.split('...'))
    if (path.startsWith('/git/commits/')) return { sha: id, tree: { sha: id } }
    if (path.startsWith('/git/trees/')) return { sha: id, tree: tree(id), truncated: false }
    if (path.startsWith('/git/blobs/')) {
      const content = [...blobs].find(([, value]) => value === id)[0]
      return { sha: id, encoding: 'base64', content, size: Buffer.from(content, 'base64').length }
    }
    state.writes.push([path, method, body])
    if (path === '/git/refs/heads/main') {
      state.onPush?.()
      if (state.conflict) throw Error('Non-fast-forward')
      state.main = body.sha
      return ref('main')
    }
    if (path === '/dispatches') return null
    if (path === '/merges') {
      if (state.conflict) throw Error('Merge conflict')
      return { sha: state.drafts }
    }
    throw Error('Unexpected write')
  }

  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const { pathname, hostname, search } = new URL(url)
    const path = pathname.replace('/repos/FernleafSystems/shield-docs', '')
    const auth = new Headers(init.headers).get('Authorization')
    if (init.redirect !== 'manual') throw Error('Unexpected redirect policy')
    if (path === '/release.json') {
      if (hostname !== 'shield-docs-stg-fbbbd993-5d47.fernleaf-systems-limited.workers.dev') throw Error('Wrong staging host')
      if (auth || !search.startsWith('?check=') || init.cache !== 'no-store' || state.offline) throw Error('No marker')
      return Response.json({ revision: state.live }, { headers: { 'Cache-Control': state.cache ?? 'no-store' } })
    }
    if (hostname !== 'api.github.com') throw Error('Unexpected host')
    if (path === '/installation' && auth?.startsWith('Bearer ey')) return Response.json({ id: 4, account: { id: 3 } })
    if (path === '/app/installations/4/access_tokens') {
      state.credentials.push(JSON.parse(init.body))
      return Response.json({ token: 'synthetic', expires_at: new Date(Date.now() + 900000).toISOString(),
        permissions: { contents: 'write' } })
    }
    if (path.startsWith('/actions/')) {
      if (auth !== 'Bearer synthetic' || init.method !== 'GET' || !pathname.startsWith('/repos/FernleafSystems/shield-docs/'))
        throw Error('Expected authenticated repository GET')
      if (path === '/actions/workflows/docs-staging.yml/runs' && search === '?branch=main&per_page=10')
        return Response.json({ workflow_runs: state.runs.slice(0, 10), total_count: state.runs.length })
      const run = state.runs.find(r => path === '/actions/runs/' + r.id + '/jobs')
      if (run.unavailable) throw Error('Unavailable jobs')
      state.onJobs?.()
      const jobs = [
        { name: 'build', status: 'completed', conclusion: run.build ?? 'success', steps: [
          { name: 'Build staging ' + run.built, status: 'completed', conclusion: run.step ?? run.build ?? 'success' },
        ] },
        { name: 'Deploy staging ' + (run.deploySha ?? run.built), status: run.status, conclusion: run.deploy ?? run.conclusion },
      ]
      run.adjustJobs?.(jobs)
      return Response.json({ total_count: jobs.length, jobs })
    }
    if (auth !== 'Bearer synthetic') throw Error('No installation token')
    const result = await state.api(path + search, init.method, init.body && JSON.parse(init.body))
    return result === null ? new Response(null, { status: 204 }) : Response.json(result)
  })
  state.api = api
  const { user, services, route } = session('writer', 'owner,writer', save)
  const edit = (path, source) => cms.saveRawEntry(services, user, { ...project, name: 'docs', path, source, sha: 'existing' })
  const read = async () => (await route('review')).json()
  return { state, api, user, services, route, edit, read, run, snapshots }
}

test('non-GitHub publisher saves, reviews once per article, publishes, verifies and starts another batch', async t => {
  const { state, user, services, route, edit, read, run } = fixture(t)
  assert.equal(user.githubUsername, null)
  await edit(article, page('Second'))
  await edit(article, page('Third'))
  await edit(undo, page('Discard'))
  await edit(undo, original)
  await cms.uploadMediaFile(services, user, { ...project, name: 'default', filename: 'screen.png',
    content: png, idempotencyKey: 'upload' })
  await edit(article, page('Final ![screen](/downloads/screen.png)'))
  await edit(other, page('Other').replace('Example guide', 'Other guide'))
  const { pending, canPublish } = await read()
  assert.equal(canPublish, true)
  assert.deepEqual(state.credentials[0], { repository_ids: [2], permissions: { contents: 'write' } })
  assert.deepEqual(pending.articles.map(a => a.title), ['Example guide', 'Other guide'])
  assert.deepEqual(pending.articles[0].uploads, [upload])
  assert.match(pending.articles[0].patch, /-First\n\+Final/)
  assert.equal(pending.uploads[0].preview, 'data:image/png;base64,' + png)
  assert.deepEqual(state.writes, [])
  const confirm = { confirm: 'publish', main: pending.main, drafts: pending.drafts }
  assert.equal((await route('publish', { ...confirm, confirm: false })).status, 409)
  assert.equal((await route('publish', confirm)).status, 200)
  assert.equal((await route('publish', confirm)).status, 409)
  assert.deepEqual(state.writes, [['/git/refs/heads/main', 'PATCH', { sha: confirm.drafts, force: false }]])
  assert.equal((await read()).deployment.state, 'Unknown')
  run(null)
  assert.equal((await read()).deployment.state, 'Publishing')
  state.runs.shift()
  run('success')
  const after = await read()
  assert.equal(after.deployment.state, 'Verified on staging')
  assert.deepEqual(after.pending.articles, [])
  await edit(article, page('Next batch'))
  const next = await read()
  assert.equal(next.pending.articles.length, 1)
  assert.equal((await route('publish', { confirm: 'publish', main: state.main, drafts: state.drafts })).status, 200)
  run('failure')
  const failed = await read()
  assert.equal(failed.deployment.state, 'Failed')
  assert.equal(failed.deployment.confirmed, confirm.drafts)
  assert.deepEqual(failed.pending.articles, [])
  assert.equal((await route('retry', { confirm: 'retry', main: confirm.drafts })).status, 409)
  assert.equal((await route('retry', { confirm: 'retry', main: state.main })).status, 200)
  assert.deepEqual(state.writes.slice(2), [['/dispatches', 'POST', {
    event_type: 'docs-staging-retry', client_payload: { expected_sha: state.main },
  }]])
  run('success')
  assert.equal((await read()).deployment.state, 'Verified on staging')
  assert.equal((await route('retry', { confirm: 'retry', main: state.main })).status, 409)
})

test('drift stops release and a save during the exact fast-forward remains pending', async t => {
  const { state, route, edit, read } = fixture(t)
  await edit(article, page('Ready'))
  const body = { confirm: 'publish', main: state.main, drafts: state.drafts }
  await edit(other, page('More'))
  assert.equal((await route('publish', body)).status, 409)
  body.drafts = state.drafts
  state.conflict = true
  assert.equal((await route('publish', body)).status, 503)
  assert.equal(state.main, body.main)
  state.conflict = false
  state.onPush = () => { state.drafts = sha(4) }
  const tip = body.drafts
  await edit(other, page('Late save'))
  state.drafts = tip
  assert.equal((await route('publish', body)).status, 200)
  assert.equal(state.main, tip)
  assert.deepEqual((await read()).pending.articles.map(a => a.path), [other])
})

test('divergence only allows a normal merge into drafts, conflicts never touch main', async t => {
  const { state, route, edit, read, api } = fixture(t)
  await edit(article, page('Ready'))
  state.api = async (...args) => args[0].startsWith('/compare/') ?
    { ...await api(...args), status: 'diverged', behind_by: 1 } : api(...args)
  assert.equal((await read()).pending.sync, true)
  const refs = { main: state.main, drafts: state.drafts }
  assert.equal((await route('publish', { ...refs, confirm: 'publish' })).status, 409)
  state.conflict = true
  assert.equal((await route('sync', { ...refs, confirm: 'sync' })).status, 503)
  assert.deepEqual(state.writes, [['/merges', 'POST', { base: 'drafts', head: refs.main }]])
  state.conflict = false
  assert.equal((await route('sync', { ...refs, confirm: 'sync' })).status, 200)
  state.api = api
  assert.equal((await read()).pending.articles.length, 1)
  assert.equal(state.main, refs.main)
})

test('incomplete reviews, forbidden paths, modes, links, invalid images and duplicate evidence stop release', async t => {
  const { state, api, edit, snapshots } = fixture(t)
  await edit(article, page('New'))
  for (const change of [
    d => { d.truncated = true }, d => { d.files = undefined }, d => { d.files = Array(300).fill(d.files[0]) },
    d => { d.files = [] }, d => { d.files[0].patch = undefined }, d => { d.files[0].patch = '@@ -1 +1 @@\n-x\n+y' },
    d => { d.files[0].status = 'renamed' }, d => { d.files[0].status = 'removed' },
    d => { d.files[0].sha = sha(999) }, d => { d.files.push(d.files[0]) },
  ]) await assert.rejects(review(async path => {
    const data = await api(path)
    if (data.files) change(data)
    return data
  }, state.main, state.drafts))
  for (const change of [
    d => { d.truncated = true }, d => { d.tree[0].mode = '120000' }, d => { d.tree[0].mode = '100755' },
    d => { d.tree[0].type = 'commit' }, d => { d.tree[1].mode = '100755' },
  ]) await assert.rejects(review(async path => {
    const data = await api(path)
    if (data.tree?.length && data.sha === state.drafts) change(data)
    return data
  }, state.main, state.drafts))
  for (const path of ['editor/server.ts', '.pages.yml', 'src/content/docs/new.md', upload, 'public/downloads/a.svg']) {
    snapshots.get(state.drafts).set(path, 'not an image')
    await assert.rejects(review(api, state.main, state.drafts))
    snapshots.get(state.drafts).delete(path)
  }
})

test('status accepts only known non-build changes on both sides of a rename', async t => {
  const { state, api, read } = fixture(t)
  state.main = state.drafts = sha(2)
  const comparison = { status: 'ahead', ahead_by: 1, behind_by: 0, base_commit: { sha: sha(1) },
    merge_base_commit: { sha: sha(1) }, files: [] }
  state.api = (path, ...args) => path.startsWith('/compare/') ? comparison : api(path, ...args)
  const check = async () => (await read()).deployment.state
  comparison.files = ['editor/new.ts', 'README.md', 'DEPLOYMENT.md', '.pages.yml', 'migration/README.md',
    '.github/workflows/editor-staging.yml'].map(filename => ({ filename, status: 'modified' }))
  assert.equal(await check(), 'Verified on staging')
  comparison.files.push({ status: 'renamed', filename: 'editor/new.md', previous_filename: 'README.md' })
  assert.equal(await check(), 'Verified on staging')
  for (const change of [
    { status: 'renamed', filename: 'editor/new.md', previous_filename: article },
    { status: 'renamed', filename: article, previous_filename: 'editor/new.md' },
    { status: 'renamed', filename: 'editor/new.md' },
    { status: 'modified', filename: 'migration/routes.csv' },
    { status: 'added', filename: 'unknown.md' },
    { status: 'removed', filename: 'src/README.md' },
    { status: 'modified', filename: '.github/workflows/docs-staging.yml' },
  ]) {
    comparison.files[comparison.files.length - 1] = change
    assert.equal(await check(), 'Unknown')
  }
  comparison.files.pop()
  comparison.truncated = true
  assert.equal(await check(), 'Unknown')
  comparison.truncated = false
  comparison.files = Array(300).fill(comparison.files[0])
  assert.equal(await check(), 'Unknown')
})

test('first failure, missing history and failed post-upload verification allow only a current retry', async t => {
  const { state, run, read, route } = fixture(t)
  state.runs = []
  state.offline = true
  run('failure')
  const retry = () => route('retry', { confirm: 'retry', main: state.main })
  async function failed(confirmed = null) {
    const { deployment, pending } = await read()
    assert.equal(deployment.state, 'Failed')
    assert.equal(deployment.confirmed, confirmed)
    assert.deepEqual(pending.articles, [])
    const count = state.writes.length
    assert.equal((await retry()).status, 200)
    assert.deepEqual(state.writes.slice(count), [['/dispatches', 'POST', {
      event_type: 'docs-staging-retry', client_payload: { expected_sha: state.main },
    }]])
  }
  await failed()
  state.offline = false
  await failed() // marker already equals this revision
  state.live = sha(91)
  for (let i = 0; i < 9; i++) run('failure')
  await failed()
  state.runs = []
  run('success', sha(91))
  state.runs[0].unavailable = true
  run('timed_out')
  await failed()
  state.runs[1].unavailable = false
  state.runs[0].conclusion = 'cancelled'
  await failed(sha(91))
  const latest = state.runs[0]
  Object.assign(latest, { build: 'failure', conclusion: 'failure', deploy: 'skipped' })
  await failed(sha(91))
  latest.adjustJobs = jobs => jobs.pop()
  await failed(sha(91))
  delete latest.adjustJobs
  latest.deploySha = ''
  await failed(sha(91))
  latest.deploySha = '${{ needs.build.outputs.revision }}'
  latest.build = latest.conclusion = 'timed_out'
  await failed(sha(91))
  latest.build = latest.conclusion = latest.deploy = 'cancelled'
  await failed(sha(91))
  const before = state.writes.length
  state.onJobs = () => { state.main = sha(4) }
  assert.equal((await retry()).status, 409)
  assert.equal(state.writes.length, before)
})

test('missing, stale, skipped, mixed or contradictory evidence cannot verify staging or enable retry', async t => {
  const { state, run, read, route } = fixture(t)
  async function unknown() {
    assert.equal((await read()).deployment.state, 'Unknown')
    assert.equal((await route('retry', { confirm: 'retry', main: state.main })).status, 409)
    assert.deepEqual(state.writes, [])
  }
  state.live = sha(2)
  await unknown()
  state.live = state.main
  state.cache = 'public'
  await unknown()
  state.cache = undefined
  state.offline = true
  await unknown()
  state.offline = false
  run('failure')
  const latest = state.runs[0]
  for (const overrides of [
    { deploy: 'skipped' }, { deploy: 'success' }, { unavailable: true }, { built: 'missing' },
    { deploySha: sha(2) }, { built: sha(2) }, { run_attempt: 2 }, { step: 'skipped' },
    { build: 'failure', deploy: 'skipped', deploySha: sha(2) },
    { build: 'failure', deploy: 'skipped', deploySha: '', step: 'skipped' },
    { build: 'failure', deploy: 'cancelled', deploySha: '', built: sha(2) },
    { build: 'failure', deploy: 'skipped', adjustJobs: jobs => { jobs[0].steps = [] } },
    { build: 'failure', deploy: 'skipped', adjustJobs: jobs => { jobs[1].name = 'Unexpected job' } },
    { build: 'failure', deploy: 'skipped', adjustJobs: jobs => { jobs[1].status = 'queued' } },
    { deploySha: '', deploy: 'failure' }, { deploySha: '', deploy: 'cancelled' },
    { conclusion: 'success', deploy: 'success', deploySha: '' },
  ]) {
    state.runs[0] = { ...latest, ...overrides }
    await unknown()
  }
  state.runs[0] = { ...latest, conclusion: 'success', deploy: 'failure' }
  await unknown()
  for (const deploySha of [state.main, '', '${{ needs.build.outputs.revision }}']) {
    state.runs[0] = { ...latest, conclusion: 'success', deploy: 'skipped', deploySha }
    await unknown()
  }
})

test('invalid, mismatched and oversized uploads identify the affected path and block release', async t => {
  const { state, edit, snapshots, read, route, api } = fixture(t)
  await edit(article, page('New'))
  const snapshot = snapshots.get(state.drafts)
  for (const content of [Buffer.from('not an image'), Buffer.from('474946383961', 'hex'),
    Buffer.from('89504e470d0a1a0a', 'hex')]) {
    snapshot.set(upload, content)
    assert.ok((await read()).pending.error.includes(upload))
    assert.equal((await route('publish', { confirm: 'publish', main: state.main, drafts: state.drafts })).status, 409)
  }
  state.api = async (...args) => {
    const result = await api(...args)
    if (args[0].startsWith('/git/trees/') && result.sha === state.drafts)
      result.tree.find(f => f.path === upload).size = 8 * 1024 * 1024
    return result
  }
  const oversized = await read()
  assert.ok(oversized.pending.error.includes(upload))
  assert.match(oversized.pending.error, /8 MiB/)
  assert.equal((await route('publish', { confirm: 'publish', main: state.main, drafts: state.drafts })).status, 409)
  assert.deepEqual(state.writes, [])
})
