import { applyPatch } from 'diff'
import { fileTypeFromBuffer } from 'file-type'
import { load } from 'js-yaml'
import { article, image } from './access.server.ts'
import { check, compare, head, revision, type GitHub } from './github.server.ts'

type File = { path: string; sha: string; type: string; mode: string; size: number }
type Article = { path: string; title: string; patch: string; uploads: string[] }
type Upload = { path: string; preview: string }

async function tree(api: GitHub, commit: string) {
  const source = await api('/git/commits/' + commit)
  check(source.sha === commit && revision(source.tree?.sha))
  const data = await api('/git/trees/' + source.tree.sha + '?recursive=1')
  check(data.sha === source.tree.sha && data.truncated === false && Array.isArray(data.tree) && data.tree.length)
  const files = new Map<string, File>()
  for (const file of data.tree) {
    check(typeof file.path === 'string' && file.path && revision(file.sha) && !files.has(file.path))
    if (file.type !== 'tree') files.set(file.path, file)
  }
  return files
}

async function blob(api: GitHub, file: File) {
  const result = await api('/git/blobs/' + file.sha)
  check(result.sha === file.sha && result.encoding === 'base64' && result.size === file.size)
  const bytes = Buffer.from(result.content, 'base64')
  check(bytes.length === file.size)
  return bytes
}

export async function review(api: GitHub, main: string, drafts: string) {
  const articles: Article[] = []
  const uploads: Upload[] = []
  const batch = { main, drafts, articles, uploads, sync: false }
  if (main === drafts) return batch
  const diff = await compare(api, main, drafts)
  if (diff.status === 'diverged' || diff.status === 'behind') return { ...batch, sync: true }
  check(diff.status === 'ahead' && diff.merge_base_commit.sha === main && diff.behind_by === 0 && diff.ahead_by > 0)

  // GitHub only supplies patches for some files. Independently reconcile the entire tree delta.
  const [before, after] = await Promise.all([tree(api, main), tree(api, drafts)])
  const changed = new Set([...before.keys(), ...after.keys()])
  for (const path of changed) {
    const a = before.get(path), b = after.get(path)
    if (a && b && a.sha === b.sha && a.mode === b.mode && a.type === b.type) changed.delete(path)
  }
  check(changed.size === diff.files.length)
  let bytes = 0
  const sources = new Map<string, string>()
  for (const file of diff.files) {
    const path = file.filename
    const a = before.get(path), b = after.get(path)
    check(changed.delete(path) && !file.previous_filename && b && b.sha === file.sha &&
      b.type === 'blob' && b.mode === '100644' && Number.isSafeInteger(b.size) && b.size > 0)
    bytes += b.size + (a?.size ?? 0)
    check(bytes <= 8 * 1024 * 1024,
      `The shared review exceeds 8 MiB at ${path}. Stop uploading and ask a maintainer to reduce the batch on drafts, then refresh.`)
    if (article.test(path)) {
      check(file.status === 'modified' && a?.type === 'blob' && a.mode === '100644')
      const patchError = `Missing or incomplete text changes for ${path}. Publication stopped.`
      check(typeof file.patch === 'string' && file.patch.startsWith('@@ '), patchError)
      const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })
      const original = decoder.decode(await blob(api, a))
      const source = decoder.decode(await blob(api, b))
      check(!source.includes('\0') && source !== original && applyPatch(original, file.patch) === source, patchError)
      const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)
      const title = frontmatter && (load(frontmatter[1]) as { title?: string })?.title
      check(typeof title === 'string' && title.trim(), `Add a title to ${path} before publishing.`)
      sources.set(path, source)
      articles.push({ path, title, patch: file.patch, uploads: [] })
    } else {
      check(!a && file.status === 'added' && image.test(path))
      const content = await blob(api, b)
      const type = await fileTypeFromBuffer(content).catch(() => undefined)
      check(type && type.ext === path.split('.').pop().toLowerCase().replace('jpeg', 'jpg'),
        `Cannot verify ${path}. Ask a maintainer to remove the invalid file from drafts. Export the image again with the correct extension before uploading.`)
      uploads.push({ path, preview: 'data:' + type.mime + ';base64,' + content.toString('base64') })
    }
  }
  for (const item of articles) {
    item.uploads = uploads.filter(u => sources.get(item.path)!.includes(u.path.slice('public'.length))).map(u => u.path)
  }
  return batch
}

export type Batch = Awaited<ReturnType<typeof review>>

export async function changeBranches(api: GitHub, action: 'sync' | 'publish', main: string, drafts: string) {
  const batch = await review(api, main, drafts)
  check(await head(api, 'drafts') === drafts && await head(api, 'main') === main,
    'The batch or main changed. Refresh and review again.')
  if (action === 'sync') {
    check(batch.sync)
    // A normal merge preserves concurrent saves. A conflict leaves both refs untouched.
    await api('/merges', 'POST', { base: 'drafts', head: main })
    return
  }
  check(!batch.sync && (batch.articles.length || batch.uploads.length))
  // A non-fast-forward fails atomically. No second write is needed to align drafts.
  const result = await api('/git/refs/heads/main', 'PATCH', { sha: drafts, force: false })
  check(result?.ref === 'refs/heads/main' && result.object?.sha === drafts,
    'Publication could not be confirmed. Refresh before continuing.')
}
