import { createAppAuth } from '@octokit/auth-app'
import { request } from '@octokit/request'
import { createHash, createPrivateKey } from 'node:crypto'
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
  async function graphql(query: string, variables: object) {
    const response = await read('https://api.github.com/graphql', {
      method: 'POST', headers: { ...authorization, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables }),
    })
    return response.json()
  }

  return {
    graphql,
    async json(path: string, method: 'GET' | 'PATCH' | 'POST' = 'GET', data?: object) {
      const response = await read(root + path, {
        method, headers: { ...authorization, 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      return response.status === 204 ? null : response.json()
    },
    // Native media deletion checks only the file version. Bind the entire reviewed draft here.
    async discardUpload(drafts: string, path: string) {
      const result = await graphql(
        'mutation($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { oid } } }',
        { input: {
          branch: { repositoryNameWithOwner: 'FernleafSystems/shield-docs', branchName: 'drafts' },
          expectedHeadOid: drafts,
          message: { headline: 'Discard draft upload ' + path },
          fileChanges: { deletions: [{ path }] },
        } },
      )
      check(!result?.errors && revision(result?.data?.createCommitOnBranch?.commit?.oid),
        'Could not confirm the discard. Refresh and review drafts again.')
    },
    async blob(file: { sha: string }) {
      const response = await read(root + '/git/blobs/' + file.sha, {
        headers: { ...authorization, Accept: 'application/vnd.github.raw+json' },
      })
      return new Uint8Array(await response.arrayBuffer())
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

type ArticleFile = { sha: string; size: number; path: string }

function verifiedText(file: ArticleFile, bytes: Uint8Array) {
  // GraphQL can transcode text. Even a same-length substitution must not change the reviewed bytes.
  const oid = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex')
  check(bytes.length === file.size && oid === file.sha, 'Incomplete file received. Refresh before publishing.')
  const source = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes)
  check(!source.includes('\0'), 'Cannot review binary content in ' + file.path)
  return source
}

export async function articleTexts(api: GitHub, files: ArticleFile[]) {
  const bySha = new Map<string, ArticleFile>()
  for (const file of files) {
    const existing = bySha.get(file.sha)
    check(!existing || existing.size === file.size)
    bySha.set(file.sha, file)
  }

  const texts = new Map<string, string>()
  const unique = [...bySha.values()]
  for (let offset = 0; offset < unique.length; offset += 50) {
    const chunk = unique.slice(offset, offset + 50)
    const variables = Object.fromEntries(chunk.map((file, i) => [`oid${i}`, file.sha]))
    const result = await api.graphql(`query(${chunk.map((_, i) => `$oid${i}: GitObjectID!`).join(', ')}) {
      repository(owner: "FernleafSystems", name: "shield-docs") {
        ${chunk.map((_, i) => `file${i}: object(oid: $oid${i}) { ... on Blob { isTruncated text } }`).join('\n')}
      }
    }`, variables)
    check(!result?.errors && result?.data?.repository)
    for (const [i, file] of chunk.entries()) {
      const blob = result.data.repository[`file${i}`]
      check(typeof blob?.isTruncated === 'boolean')
      check(typeof blob.text === 'string' || (blob.isTruncated && blob.text === null))
      const bytes = blob.isTruncated ? await api.blob(file) : new TextEncoder().encode(blob.text)
      texts.set(file.sha, verifiedText(file, bytes))
    }
  }
  return texts
}
