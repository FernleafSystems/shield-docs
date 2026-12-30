import { test } from 'node:test'
import assert from 'node:assert/strict'
import { article, cms, project, session } from './cms.mjs'

test('Pages CMS denies anonymous, unlisted, mismatched and cross-origin requests before App access', async t => {
  const network = t.mock.method(globalThis, 'fetch', () => { throw Error('Unexpected network call') })
  assert.equal((await session(null).route('review')).status, 401)
  for (const ids of [undefined, '', 'somebody-else']) {
    const { route } = session('member', ids)
    for (const operation of ['publish', 'sync', 'retry'])
      assert.equal((await route(operation, {})).status, 403)
  }
  const { route } = session('owner', 'owner', undefined, true)
  for (const project of [{ branch: 'main' }, { repo: 'elsewhere' }, { owner: 'elsewhere' }])
    assert.equal((await route('publish', {}, { project })).status, 403)
  assert.equal((await route('publish', {}, { headers: { origin: 'https://example.invalid' } })).status, 403)
  assert.equal((await route('publish', {}, { headers: { 'x-pagescms-account': 'other' } })).status, 409)
  assert.equal(network.mock.callCount(), 0)
})

for (const manager of [false, true]) test('CMS writes are draft-only for ' + (manager ? 'owner' : 'collaborator'), async () => {
  const saves = []
  const { services, user } = session('member', '', (key, data) => {
    saves.push([key, data.branch])
    return { path: data.path }
  }, manager)
  if (!manager) assert.deepEqual(await cms.listRepositoryBranches(services, user, project), ['drafts'])
  const entry = { ...project, path: article, name: 'docs', sha: 'existing', content: {} }
  const upload = { ...project, name: 'default', path: 'public/downloads', filename: 'Screen shot.png',
    content: 'YWJj', idempotencyKey: 'test' }
  await cms.saveStructuredEntry(services, user, entry)
  const initiation = { ...upload, contentType: 'image/png', size: 4 * 1024 * 1024 }
  await cms.initiateMediaUpload(services, user, initiation)
  await cms.uploadMediaFile(services, user, upload)
  for (const [method, data] of [
    [cms.saveStructuredEntry, { ...entry, branch: 'main' }],
    [cms.saveRawEntry, { ...entry, source: 'text', branch: 'main' }],
    [cms.saveStructuredEntry, { ...entry, path: 'editor/package.json' }],
    [cms.saveStructuredEntry, { ...entry, sha: null }],
    [cms.saveStructuredEntry, { ...entry, repo: 'other' }],
    [cms.uploadMediaFile, { ...upload, branch: 'main' }],
    [cms.initiateMediaUpload, { ...initiation, branch: 'main' }],
    [cms.initiateMediaUpload, { ...initiation, size: initiation.size + 1 }],
    [cms.initiateMediaUpload, { ...initiation, contentType: 'image/jpeg' }],
    [cms.uploadMediaFile, { ...upload, filename: 'test.svg' }],
    [cms.uploadMediaFile, { ...upload, expectedVersion: 'old' }],
    [cms.uploadMediaFile, { ...upload, path: 'editor' }],
    [cms.deleteEntry, entry], [cms.deleteMediaFile, upload],
    [cms.writeConfiguration, project], [cms.createRepositoryBranch, { ...project, source: 'main' }],
  ]) await assert.rejects(method(services, user, data), cms.AccessDeniedError)
  assert.deepEqual(saves, [['saveStructuredEntry', 'drafts'], ['prepareMediaUpload', 'drafts'], ['uploadMedia', 'drafts']])
})
