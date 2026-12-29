import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'

export const digest = data => createHash('sha256').update(data).digest('hex')

const formats = {
  jpg: [0xff, 0xd8, 0xff], png: [137, 80, 78, 71, 13, 10, 26, 10],
  gif: 'GIF8', pdf: '%PDF-', zip: [80, 75, 3, 4],
}
function format(data) {
  if (data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') return 'webp'
  return Object.keys(formats).find(ext => data.subarray(0, formats[ext].length).equals(Buffer.from(formats[ext])))
}

// Help Scout serves the same original via CloudFront and S3. Never follow
// arbitrary URLs in exported HTML or reuse query strings for downloads.
function assetPath(url) {
  const path = url.hostname === 's3.amazonaws.com'
    ? url.pathname.replace(/^\/helpscout\.net\//, '/')
    : url.pathname
  if (url.hostname === 's3.amazonaws.com' && path === url.pathname) return
  if (!['d33v4339jhl8k0.cloudfront.net', 's3.amazonaws.com'].includes(url.host)) return
  if (url.protocol === 'https:' && !url.search && path.startsWith('/docs/assets/')) return path
}

async function download(url, cache) {
  if (existsSync(cache)) return readFileSync(cache)
  await wait(1000)
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) })
  if (response.status === 429) throw Error('rate limited')
  if (!response.ok) throw Error()
  const data = Buffer.from(await response.arrayBuffer())
  if (!format(data)) throw Error()
  writeFileSync(cache, data, { flag: 'wx' })
  return data
}

export async function localise(url, image, { work, row, warn }) {
  const path = assetPath(url)
  if (!path) {
    warn('unsupported media URL')
    return
  }
  mkdirSync(join(work, 'cache'), { recursive: true })
  let data
  try {
    data = await download(url, join(work, 'cache', digest(path)))
  } catch (error) {
    if (error.message === 'rate limited') throw error
    warn('media unavailable or unsupported')
    return
  }
  const ext = format(data)
  if (!ext || (image && ['pdf', 'zip'].includes(ext))) {
    warn('unexpected media type')
    return
  }
  const name = digest(data).slice(0, 20) + '.' + ext
  const file = image ? 'src/assets/' + name : 'public/downloads/' + name
  const destination = join(work, 'site', file)
  mkdirSync(dirname(destination), { recursive: true })
  if (!existsSync(destination)) writeFileSync(destination, data, { flag: 'wx' })
  if (!readFileSync(destination).equals(data)) throw Error('Changed media')
  warn('inspect content and metadata of ' + name)
  return image ? posix.relative(posix.dirname(row.markdown), file) : '/downloads/' + name
}
