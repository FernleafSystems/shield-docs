import { createAppAuth } from '@octokit/auth-app'
import { request } from '@octokit/request'
import { createPrivateKey } from 'node:crypto'
import type { PluginRequestContext } from 'pagescms/plugins/server'

const root = 'https://api.github.com/repos/FernleafSystems/shield-docs'
const headers = { 'User-Agent': 'shield-docs-editor', Accept: 'application/vnd.github+json' }

export class ReviewError extends Error {}

export function check(value: unknown, message = 'Incomplete or unsupported changes. Publication stopped.'): asserts value {
  if (!value) throw new ReviewError(message)
}

export function revision(value: unknown): value is string {
  return typeof value === 'string' && /^[a-f0-9]{40}$/.test(value)
}

async function read(url: string, init: RequestInit = {}) {
  const response = await fetch(url, {
    cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(15000), ...init,
  })
  if (!response.ok) throw new Error('Service unavailable')
  return response
}

export async function installation(context: PluginRequestContext, contents: 'read' | 'write') {
  const app = context.services.configuration.githubApp
  const id = Number(context.repositoryIdentity?.externalId)
  if (!app || !Number.isSafeInteger(id) || id <= 0) throw new Error('Installation unavailable')
  const auth = createAppAuth({
    appId: app.appId,
    privateKey: createPrivateKey(app.privateKey).export({ type: 'pkcs8', format: 'pem' }).toString(),
    request: request.defaults({ request: { redirect: 'manual', signal: AbortSignal.timeout(15000) } }),
  })
  const jwt = await auth({ type: 'app' })
  const installed = await (await read(root + '/installation', {
    headers: { ...headers, Authorization: 'Bearer ' + jwt.token },
  })).json()
  if (!Number.isSafeInteger(installed.id) || installed.id <= 0 ||
    String(installed.account?.id) !== context.repositoryIdentity?.ownerId) throw new Error('Wrong installation')
  const { token } = await auth({
    type: 'installation', installationId: installed.id, repositoryIds: [id],
    permissions: { contents },
  })

  const authorization = { ...headers, Authorization: 'Bearer ' + token }
  return {
    async json(path: string, method: 'GET' | 'PATCH' | 'POST' = 'GET', data?: object) {
      const response = await read(root + path, {
        method, headers: { ...authorization, 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      return response.status === 204 ? null : response.json()
    },
    // Native media deletion checks only the file version. Bind the entire reviewed draft here.
    async discardUpload(drafts: string, path: string) {
      const response = await read('https://api.github.com/graphql', {
        method: 'POST', headers: { ...authorization, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: 'mutation($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { oid } } }',
          variables: { input: {
            branch: { repositoryNameWithOwner: 'FernleafSystems/shield-docs', branchName: 'drafts' },
            expectedHeadOid: drafts,
            message: { headline: 'Discard draft upload ' + path },
            fileChanges: { deletions: [{ path }] },
          } },
        }),
      })
      const result = await response.json()
      check(!result?.errors && revision(result?.data?.createCommitOnBranch?.commit?.oid),
        'Could not confirm the discard. Refresh and review drafts again.')
    },
    async blob(file: { sha: string; size: number }) {
      const response = await read(root + '/git/blobs/' + file.sha, {
        headers: { ...authorization, Accept: 'application/vnd.github.raw+json' },
      })
      const bytes = new Uint8Array(await response.arrayBuffer())
      check(bytes.length === file.size, 'Incomplete file received. Refresh before publishing.')
      return bytes
    },
  }
}

export type GitHub = Awaited<ReturnType<typeof installation>>

export async function head(api: GitHub, branch: 'main' | 'drafts'): Promise<string> {
  const ref = await api.json('/git/ref/heads/' + branch)
  check(ref.ref === 'refs/heads/' + branch && ref.object?.type === 'commit' && revision(ref.object.sha),
    'Cannot verify the branch. Check that drafts exists and refresh.')
  return ref.object.sha
}
