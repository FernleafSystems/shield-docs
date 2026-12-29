import GithubSlugger from 'github-slugger'
import domino from '@mixmark-io/domino'
import Turndown from 'turndown'
import { localise } from './media.mjs'

const key = url => url.origin + url.pathname.replace(/\/$/, '') + url.search
export function routing(rows) {
  const links = new Map()
  const ids = new Map()
  for (const row of rows) {
    for (const address of [row.source, ...row.aliases.split(' ').filter(Boolean)]) {
      links.set(key(new URL(address)), row)
    }
    if (row.id) ids.set(row.kind + '/' + row.id, row)
    if (row.kind !== 'external') links.set(key(new URL(row.canonical)), row)
  }
  return { links, ids }
}

const sensitive = /-----BEGIN |https?:\/\/[^\s/]*@|[?&][\w-]*(?:token|secret|pass(?:word)?|key|auth|signature|nonce|session|code)=|(?:[a-z]:[\\/](?:Users|Documents and Settings)[\\/]|\/(?:Users|home)\/)[^/\s]+[\\/]/i

function clean(raw, base) {
  if (!raw?.trim() || !URL.canParse(raw, base)) return
  const url = new URL(raw, base)
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return
  if (url.hostname.startsWith('.') || /["<>]|%22/i.test(raw)) return
  for (const name of [...url.searchParams.keys()]) {
    if (/^(utm_|gclid$|fbclid$)/i.test(name)) url.searchParams.delete(name)
  }
  if (sensitive.test(url.href) || /@|%40/i.test(url.href)) return
  if (url.hash && !/^#[\w.:%~-]+$/.test(url.hash)) return
  return url
}

function destination(url, { routes, row, warn }) {
  const { links, ids } = routes
  const fragment = url.hash
  const base = new URL(row.source)
  const legacy = ['support.getshieldsecurity.com', 'clk.shldscrty.com', 'icontrolwp.freshdesk.com']
  if ([base.hostname, ...legacy].includes(url.hostname)) url.protocol = 'https:'
  let target = links.get(key(url))
  if (!target && !url.searchParams.has('support_path') && url.hostname !== 'getshieldsecurity.com') {
    target = links.get(key(url).split('?')[0])
  }
  if (!target && url.origin === base.origin) {
    const match = url.pathname.match(/^\/((?:article|category|collection)\/\d+)-[^/]+\/?$/)
    if (match) target = ids.get(match[1])
  }
  if (target) {
    if (target.kind === 'external') return target.canonical + fragment
    if (fragment && target !== row) warn('check fragment on ' + target.markdown)
    if (target === row && fragment) return fragment
    return new URL(target.canonical).pathname + fragment
  }
  if (url.origin === base.origin || legacy.includes(url.hostname) || url.searchParams.has('support_path')) {
    warn('unmapped help link')
    return
  }
  if (url.search && [...url.searchParams.keys()].some(k => !['v', 'type', 'page', 'p'].includes(k))) {
    warn('unrecognised query')
    return
  }
  if (url.protocol === 'http:') warn('insecure external link')
  return url.href
}

async function references(body, context) {
  const { row, warn } = context
  let index = 0
  for (const node of body.querySelectorAll('a[href], img')) {
    index++
    const reference = { ...context, warn: reason => warn('reference ' + index + ': ' + reason) }
    const image = node.tagName === 'IMG'
    const attribute = image ? 'src' : 'href'
    const url = clean(node.getAttribute(attribute), row.source)
    if (sensitive.test(node.getAttribute('title') || '')) {
      node.removeAttribute('title')
      reference.warn('removed questionable title')
    }
    let href
    if (image && !node.alt.trim()) reference.warn('missing image alt text')
    if (!url) {
      reference.warn('invalid or sensitive reference')
    } else if (image || node.hasAttribute('download') || /\.(?:jpe?g|gif|png|webp|pdf|zip|csv|txt|json|docx?|xlsx?|svg)$/i.test(url.pathname)) {
      // The linked original must be addressable from a normal Markdown link.
      const linked = node.parentElement.matches('a.lightbox, a[href^="/downloads/"]')
      href = await localise(url, image && !linked, reference)
    } else {
      href = destination(url, reference)
    }
    if (!image && node.textContent.trim() === node.getAttribute('href')) {
      if (href) node.textContent = href
      else if (/^https?:\/\/[^?#@\s]+$/i.test(node.textContent) && !sensitive.test(node.textContent)) {
        const code = body.ownerDocument.createElement('code')
        code.textContent = node.textContent
        node.replaceWith(code)
        continue
      } else node.textContent = 'Link omitted'
    }
    if (href) node.setAttribute(attribute, href)
    else if (image) node.replaceWith(body.ownerDocument.createTextNode(node.alt || 'Image omitted'))
    else node.removeAttribute(attribute)
  }
}

function markdown(body, warn) {
  const md = new Turndown({ bulletListMarker: '-', headingStyle: 'atx' })
  const escape = md.escape.bind(md)
  md.escape = value => escape(value).replaceAll('<', '&lt;')
  // Keep hard breaks outside emphasis. Delimiters can collide with adjacent
  // formatting, punctuation and automatic URL or email links.
  md.addRule('emphasis', {
    filter: ['strong', 'b', 'em', 'i'],
    replacement(content, node) {
      const bold = node.matches('strong,b')
      if (node.parentElement.closest(bold ? 'strong,b' : 'em,i')) return content
      const tag = bold ? 'strong' : 'em'
      const marker = bold ? '**' : '_'
      const previous = node.previousSibling
      const inline = previous?.matches?.('strong,b,em,i') || !/[\p{L}\p{N}]/u.test(node.textContent) ||
        /https?:\/\/\S+$/.test(previous?.textContent) || /https?:\/\/|@/.test(node.textContent)
      return content.replace(/\S(?:.*\S)?/g, part => {
        if (inline) return '<' + tag + '>' + part + '</' + tag + '>'
        return marker + part + marker
      })
    },
  })
  md.addRule('pre', {
    filter: 'pre',
    replacement(_, node) {
      const code = node.textContent.replace(/\n$/, '')
      const fence = '~'.repeat(Math.max(3, ...Array.from(code.matchAll(/~+/g), m => m[0].length + 1)))
      return '\n\n' + fence + '\n' + code + '\n' + fence + '\n\n'
    },
  })
  md.addRule('callout', {
    // Ignore the legacy markers inserted alongside Help Scout section titles.
    filter(node) {
      if (!node.matches('aside, div[class*="callout"]')) return false
      const children = Array.from(node.childNodes).filter(child =>
        child.nodeType === 3 ? child.textContent.trim() : child.nodeType === 1 && !child.hasAttribute('data-legacy-id'))
      return children.length !== 1 || !/^H[1-6]$/.test(children[0].nodeName)
    },
    replacement(content) {
      return '\n\n' + content.trim().replace(/^/gm, '> ') + '\n\n'
    },
  })
  md.addRule('table', {
    filter: 'table',
    replacement(_, table) {
      if (table.querySelector('li')) warn('check lists flattened inside table')
      const rows = Array.from(table.querySelectorAll('tr'), tr =>
        Array.from(tr.children, cell => md.turndown(cell.innerHTML)
          .replace(/ *\n+/g, '<br>').replaceAll('|', '\\|')))
      const width = Math.max(...rows.map(r => r.length))
      if (!width) return ''
      if (table.querySelector('[colspan],[rowspan],table') || rows.some(r => r.length !== width)) warn('complex table')
      rows.splice(1, 0, Array(width).fill('---'))
      const caption = md.turndown(table.querySelector('caption')?.innerHTML || '')
      return '\n\n' + caption + '\n\n' + rows.map(r => '| ' + r.join(' | ') + ' |').join('\n') + '\n\n'
    },
  })
  const headings = Array.from(body.querySelectorAll('h1,h2,h3,h4,h5,h6'))
  const shift = 2 - Math.min(...headings.map(h => Number(h.tagName[1])))
  md.addRule('heading', {
    filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    replacement(content, node) {
      const level = Math.min(6, Number(node.tagName[1]) + shift)
      return '\n\n' + '#'.repeat(level) + ' ' + content.trim().replace(/\n+/g, ' ') + '\n\n'
    },
  })
  md.addRule('anchor', {
    filter: node => node.hasAttribute('data-legacy-id'),
    replacement: (_, node) => '<a id="' + node.getAttribute('data-legacy-id') + '"></a>',
  })
  const slugger = new GithubSlugger()
  const generated = new Set(headings.map(h => slugger.slug(h.textContent.trim())))
  const anchors = new Set()
  for (const node of body.querySelectorAll('[id],a[name]')) {
    const id = node.id || node.getAttribute('name')
    if (!/^[\w.:-]+$/.test(id) || anchors.has(id)) {
      warn('invalid or duplicate anchor')
      continue
    }
    anchors.add(id)
    if (generated.has(id)) continue
    const marker = body.ownerDocument.createElement('a')
    marker.setAttribute('data-legacy-id', id)
    node.parentNode.insertBefore(marker, node)
  }
  for (const link of body.querySelectorAll('a[href^="#"]')) {
    const id = link.getAttribute('href').slice(1)
    if (!anchors.has(id) && !generated.has(id)) warn('unknown local fragment')
  }
  return md.turndown(body)
}

export async function convert(text, context) {
  const { row, warn } = context
  const body = domino.createDocument('<body>' + text).body
  for (const node of body.querySelectorAll('script, style, iframe, object, embed, form, video, audio, .printArticle')) {
    warn('removed embedded content')
    node.remove()
  }
  for (const node of body.querySelectorAll('[data-legacy-id]')) node.removeAttribute('data-legacy-id')
  for (const node of body.querySelectorAll('pre br')) node.replaceWith(body.ownerDocument.createTextNode('\n'))
  await references(body, context)
  if (sensitive.test(body.textContent)) throw Error('Review content')
  for (const code of body.querySelectorAll('code + code')) {
    if (code.previousSibling.tagName === 'CODE' && !code.closest('pre')) {
      code.parentNode.insertBefore(body.ownerDocument.createTextNode(' '), code)
    }
  }
  const content = markdown(body, warn)
  if (!content.trim() || sensitive.test(content.replaceAll('\\', ''))) throw Error('Review content')
  if (/\b(?:\d{1,3}\.){3}\d{1,3}\b/i.test(content)) warn('check possible personal details')
  if (/discontinued|upgrade guides/i.test(row.topic)) warn('historical guidance')
  const reviewed = content.replace(/(?:[\w.+-]|\\_)+@([\w.-]+\.\w+)/g, (address, domain) =>
    /^(?:example\.(?:com|net|org)|.+\.(?:test|invalid))$/i.test(domain) ? address : 'user@example.invalid')
  if (reviewed !== content) warn('email address anonymised')
  return '---\ntitle: ' + JSON.stringify(row.label) + '\n---\n\n' + reviewed + '\n'
}
