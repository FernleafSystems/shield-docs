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

export async function read(url: string, init: RequestInit = {}) {
  const response = await fetch(url, {
    cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(15000), ...init,
  })
  if (!response.ok) throw new Error('Service unavailable')
  return response
}

export async function installation(context: PluginRequestContext) {
  const app = context.services.configuration.githubApp
  const id = Number(context.repositoryIdentity?.externalId)
  if (!app || !Number.isSafeInteger(id) || id <= 0) throw new Error('Installation unavailable')
  const auth = createAppAuth({
    appId: app.appId,
    privateKey: createPrivateKey(app.privateKey.replaceAll('\\n', '\n')).export({ type: 'pkcs8', format: 'pem' }).toString(),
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
    permissions: { contents: 'write' },
  })

  return async (path: string, method = 'GET', data?: object) => {
    const response = await read(root + path, {
      method, headers: { ...headers, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return response.status === 204 ? null : response.json()
  }
}

export type GitHub = Awaited<ReturnType<typeof installation>>

export async function head(api: GitHub, branch: 'main' | 'drafts'): Promise<string> {
  const ref = await api('/git/ref/heads/' + branch)
  check(ref.ref === 'refs/heads/' + branch && ref.object?.type === 'commit' && revision(ref.object.sha),
    'Cannot verify the branch. Check that drafts exists and refresh.')
  return ref.object.sha
}

export async function compare(api: GitHub, base: string, tip: string) {
  const diff = await api('/compare/' + base + '...' + tip + '?per_page=1')
  check(diff.base_commit?.sha === base && revision(diff.merge_base_commit?.sha) &&
    !diff.truncated && Array.isArray(diff.files) && diff.files.length < 300,
    'Cannot verify the comparison. Lists of 300 files or more are not supported.')
  return diff
}
