import { createPatch, OMIT_HEADERS } from 'diff'
import { load } from 'js-yaml'
import { article, image } from './access.server.ts'
import { check, head, revision, type GitHub } from './github.server.ts'

type File = { path: string; sha: string; type: string; mode: string; size: number }
type Article = { path: string; title: string; patch: string; uploads: string[]; missing: string[] }

async function tree(api: GitHub, commit: string) {
  const source = await api.json('/git/commits/' + commit)
  check(source.sha === commit && revision(source.tree?.sha))
  const data = await api.json('/git/trees/' + source.tree.sha + '?recursive=1')
  check(data.sha === source.tree.sha && data.truncated === false && Array.isArray(data.tree) && data.tree.length,
    'GitHub did not return the complete file list. Publishing is blocked.')
  const files = new Map<string, File>()
  for (const file of data.tree) {
    check(typeof file.path === 'string' && file.path && revision(file.sha) && !files.has(file.path))
    files.set(file.path, file)
  }
  return files
}

async function articleText(api: GitHub, file: File) {
  const source = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(await api.blob(file))
  check(!source.includes('\0'), 'Cannot review binary content in ' + file.path)
  return source
}

async function pendingTrees(api: GitHub, main: string, drafts: string) {
  if (main === drafts) return { sync: false }

  // Compare only establishes ancestry. GitHub caps its file list at 300 and may omit patches.
  const diff = await api.json('/compare/' + main + '...' + drafts + '?per_page=1')
  check(diff.base_commit?.sha === main && revision(diff.merge_base_commit?.sha))
  if (diff.status === 'behind' || diff.status === 'diverged') return { sync: true }
  check(diff.status === 'ahead' && diff.merge_base_commit.sha === main && diff.behind_by === 0 && diff.ahead_by > 0)

  const [before, after] = await Promise.all([tree(api, main), tree(api, drafts)])
  return { sync: false, before, after }
}

function regularFile(file: File | undefined): file is File {
  return file?.type === 'blob' && file.mode === '100644' && Number.isSafeInteger(file.size) && file.size > 0
}

function publishableFiles(before: Map<string, File>, after: Map<string, File>) {
  const edits: [File, File][] = []
  const uploads: string[] = []
  for (const path of new Set([...before.keys(), ...after.keys()])) {
    const a = before.get(path), b = after.get(path)
    // Both permitted roots exist. No directory creation, removal or type changes.
    if (a && b && a.type === b.type && a.mode === b.mode && (a.type === 'tree' || a.sha === b.sha)) continue
    const blocked = 'Cannot publish ' + path + '. Only edits to existing articles and new images are allowed.'
    check(regularFile(b), blocked)
    if (article.test(path)) {
      check(a?.type === 'blob' && a.mode === '100644', blocked)
      edits.push([a, b])
    } else {
      check(!a && image.test(path), blocked)
      uploads.push(path)
    }
  }
  return { edits, uploads }
}

async function draftArticle(api: GitHub, file: File, after: Map<string, File>) {
  const path = file.path
  const source = await articleText(api, file)
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)
  const title = frontmatter && (load(frontmatter[1]) as { title?: string })?.title
  check(typeof title === 'string' && title.trim(), 'Add a title to ' + path + ' before publishing.')

  // An editor can save a link after another tab has discarded its upload.
  const missing = new Set<string>()
  const destinations = /(?:\]\(\s*<?|\b(?:src|href)=["'])\/downloads\/([\w-]+\.\w+)(?=[?#\s)>"'])/g
  for (const [, name] of source.matchAll(destinations)) {
    const file = 'public/downloads/' + name
    if (image.test(file) && !after.has(file)) missing.add(name)
  }
  return { source, title, missing: [...missing] }
}

function mentions(source: string, upload: string) {
  return source.includes(upload.slice('public/downloads/'.length))
}

export async function review(api: GitHub, main: string, drafts: string) {
  const articles: Article[] = []
  const { sync, before, after } = await pendingTrees(api, main, drafts)
  if (!before || !after) return { main, drafts, articles, uploads: [], sync }

  const { edits, uploads } = publishableFiles(before, after)
  for (const [a, b] of edits) {
    const path = b.path
    const original = await articleText(api, a)
    const { source, title, missing } = await draftArticle(api, b, after)
    const patch = createPatch(path, original, source, undefined, undefined, { headerOptions: OMIT_HEADERS })
    check(patch, 'Cannot show the full text changes for ' + path)
    const mentioned = uploads.filter(upload => mentions(source, upload))
    articles.push({ path, title, patch, uploads: mentioned, missing })
  }
  return { main, drafts, articles, uploads, sync }
}

export type Batch = Awaited<ReturnType<typeof review>>
export type Action = 'publish' | 'sync' | 'discard'

export async function changeBranches(
  api: GitHub, action: Action, main: string, drafts: string, upload?: unknown,
) {
  const { sync, before, after } = await pendingTrees(api, main, drafts)
  async function checkHeads() {
    check(await head(api, 'drafts') === drafts && await head(api, 'main') === main,
      'Drafts or main changed. Refresh and review again.')
  }

  if (action === 'sync') {
    check(sync)
    await checkHeads()
    // Merge into the current drafts branch, leaving concurrent saves intact.
    await api.json('/merges', 'POST', { base: 'drafts', head: main })
    return
  }

  check(before && after, 'No publishable batch. Refresh the review.')
  if (action === 'discard') {
    check(typeof upload === 'string' && image.test(upload) && !before.has(upload) && regularFile(after.get(upload)),
      'Choose a new upload from the current review.')
    for (const file of after.values()) {
      if (!article.test(file.path) || before.get(file.path)?.sha === file.sha) continue
      check(regularFile(file))
      check(!mentions(await articleText(api, file), upload),
        'Remove or replace the image and its links in the listed articles, save and refresh first.')
    }
    await checkHeads()
    return api.discardUpload(drafts, upload)
  }

  const { edits, uploads } = publishableFiles(before, after)
  check(edits.length || uploads.length, 'No publishable batch. Refresh the review.')
  for (const [, file] of edits) {
    const { missing } = await draftArticle(api, file, after)
    check(!missing.length, 'Fix missing images in Pending changes before publishing.')
  }
  await checkHeads()
  // Publish this immutable revision only. Independent main commits prevent a fast-forward.
  const result = await api.json('/git/refs/heads/main', 'PATCH', { sha: drafts, force: false })
  check(result?.ref === 'refs/heads/main' && result.object?.sha === drafts,
    'Publication could not be confirmed. Refresh before continuing.')
}
