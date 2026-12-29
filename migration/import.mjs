import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve, isAbsolute } from 'node:path'
import { parse } from 'csv-parse/sync'
import { convert, routing } from './convert.mjs'
import { digest } from './media.mjs'

const root = resolve(import.meta.dirname, '..')
const [source, directory] = process.argv.slice(2)
if (!source || !directory) throw Error('Usage: node migration/import.mjs EXPORT_DIRECTORY WORK_DIRECTORY')
const input = realpathSync(source)
const work = realpathSync(directory)
function inside(parent, child) {
  const path = relative(parent, child)
  return !isAbsolute(path) && !path.startsWith('..')
}
if (inside(root, input) || inside(root, work) || inside(input, work) || inside(work, input) || inside(work, root)) {
  throw Error('Use separate export and work directories outside the repository')
}

const read = path => JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''))
const rows = parse(readFileSync(join(import.meta.dirname, 'routes.csv')), { columns: true })
const routes = routing(rows)
const state = join(work, 'baseline.json')
const baseline = existsSync(state) ? read(state) : {}
function checkpoint() {
  const temporary = state + '.tmp'
  writeFileSync(temporary, JSON.stringify(baseline, null, 2))
  renameSync(temporary, state)
}

const report = {}
for (const file of readdirSync(input)) {
  if (!/^\d+\.json$/.test(file)) continue
  const id = file.slice(0, -5)
  const row = routes.ids.get('article/' + id)
  const review = new Set()
  const warn = reason => review.add(reason)
  const result = report[id] = { status: 'rejected' }
  let failure = 'check JSON, mapped identity and export fields'
  try {
    if (!row || !/^src\/content\/docs\/[a-z0-9/-]+\.md$/.test(row.markdown)) throw Error()
    const article = read(join(input, file))
    const { number, publicUrl, name, text, modifiedAt } = article
    if (String(number) !== id || publicUrl?.replace(/\/$/, '') !== row.source ||
        typeof name !== 'string' || !name.trim() || typeof text !== 'string' || !text.trim() ||
        Object.keys(article).some(k => !['number', 'publicUrl', 'name', 'text', 'modifiedAt'].includes(k))) throw Error()

    const hash = digest(JSON.stringify([publicUrl, name, text, modifiedAt]))
    const previous = baseline[id]
    const output = join(work, 'site', row.markdown)
    const protectedPage = existsSync(join(root, row.markdown))
    if (previous && previous.source !== hash && (protectedPage || existsSync(output))) warn('source changed')
    failure = 'check existing Markdown and file permissions'
    if (protectedPage) {
      result.status = 'protected'
      baseline[id] ??= { source: hash }
    } else if (existsSync(output)) {
      result.status = 'existing'
      if (previous?.markdown !== digest(readFileSync(output))) warn('manual or untracked edits')
      for (const issue of previous?.issues || []) warn(issue)
    } else {
      failure = 'check HTML, sensitive content and media'
      const page = await convert(text, { work, row, routes, warn })
      failure = 'check output file permissions'
      mkdirSync(dirname(output), { recursive: true })
      // Save review issues before the page becomes visible to a resumed run.
      baseline[id] = { source: hash, markdown: digest(page), issues: [...review] }
      checkpoint()
      writeFileSync(output, page, { flag: 'wx' })
      result.status = 'created'
    }
  } catch (error) {
    process.exitCode = 1
    if (error.message === 'rate limited') {
      result.review = ['rate limited - stop and retry later']
      console.error('Rate limited. Wait before resuming.')
      break
    }
    warn(failure)
  }
  result.review = [...review]
}
if (!Object.keys(report).length) throw Error('No numbered JSON articles found')
checkpoint()
writeFileSync(join(work, 'review.json'), JSON.stringify(report, null, 2))
for (const status of ['created', 'existing', 'protected', 'rejected']) {
  console.log(status, Object.values(report).filter(r => r.status === status).length)
}
