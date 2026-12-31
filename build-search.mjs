import { globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import domino from '@mixmark-io/domino';
import MiniSearch from 'minisearch';
import { componentSlug, options, releasePath } from './src/search/index.mjs';

const clean = (text) => text.replace(/\s+/g, ' ').trim();

export function extractPage(html, canonical, legacy = '') {
  const doc = domino.createDocument(html);
  const content = doc.querySelector('main .sl-markdown-content');
  const title = doc.querySelector('main h1')?.textContent;
  if (!content || !title || doc.querySelector('link[rel="canonical"]')?.href !== canonical.href) {
    throw new Error('Missing content or unexpected canonical URL for ' + canonical.href);
  }

  for (const node of content.querySelectorAll('script, style, link, svg, button, nav, [hidden], [aria-hidden="true"], [data-pagefind-ignore], .sl-anchor-link, .sr-only')) {
    node.remove();
  }

  function imageText(image) {
    const decorative = ['none', 'presentation'].includes(image.getAttribute('role'));
    const alt = decorative ? '' : image.getAttribute('alt') || '';
    return ' ' + alt + ' ';
  }

  const sections = [{ heading: '', text: '' }];
  function visit(node) {
    if (node.nodeType === 3) {
      sections.at(-1).text += node.data;
    } else if (node.nodeName === 'IMG') {
      sections.at(-1).text += imageText(node);
    } else if (/^H[2-6]$/.test(node.nodeName)) {
      const text = Array.from(node.querySelectorAll('img'), imageText).join('');
      sections.push({ fragment: node.id, heading: clean(node.textContent), text });
    } else {
      for (const child of node.childNodes) visit(child);
      if (/^(P|DIV|LI|BR|TD|TH|PRE|BLOCKQUOTE|TR|UL|OL)$/.test(node.nodeName)) sections.at(-1).text += ' ';
    }
  }
  visit(content);
  for (const section of sections) section.text = clean(section.text);

  // Expressive Code relies on CSS for line breaks. Keep them in the standalone HTML.
  for (const block of content.querySelectorAll('.expressive-code')) {
    const code = block.querySelector('pre > code');
    const lines = block.querySelectorAll('.ec-line');
    if (code && lines.length) {
      code.textContent = Array.from(lines, (line) => line.textContent.replace(/\n$/, '')).join('\n');
      block.replaceWith(code.parentNode);
    }
  }

  return {
    id: canonical.pathname,
    content: content.innerHTML,
    title: clean(title),
    description: clean(doc.querySelector('meta[name="description"]')?.content || ''),
    heads: sections.map((s) => s.heading).join(' '),
    body: sections.map((s) => s.text).join(' '),
    legacy: clean([legacy, componentSlug(canonical.pathname), canonical.pathname.match(releasePath)?.[1]].join(' ')),
    sections,
  };
}

export function buildSearch(dir, site, rows, redirects) {
  const articles = {};
  const titles = new Map();
  for (const { kind, id, source, source_title, canonical } of rows) {
    if (kind !== 'article') continue;
    const path = new URL(canonical).pathname;
    if (!/^\d+$/.test(id) || id in articles || !source.startsWith(site.origin + '/article/' + id + '-') ||
        redirects.get(new URL(source).pathname) !== path) {
      throw new Error('Unverified article route: ' + source);
    }
    articles[id] = path;
    titles.set(path, source_title);
  }

  const index = new MiniSearch(options);
  const pages = globSync('**/index.html', { cwd: dir }).sort()
    .map((file) => '/' + file.replaceAll('\\', '/').slice(0, -'index.html'.length))
    .filter((path) => path !== '/404/' && !redirects.has(path));
  const order = new Intl.Collator('en', { numeric: true });
  const latest = pages.map((path) => path.match(releasePath)).filter(Boolean)
    .sort((a, b) => order.compare(a[1], b[1])).at(-1)?.[0];
  for (const path of pages) {
    const html = readFileSync(join(dir, path, 'index.html'), 'utf8');
    const { content, ...page } = extractPage(html, new URL(path, site), titles.get(path));
    if (path === latest) page.latestRelease = true;
    index.add(page);

    const articleDir = join(dir, 'search/articles', path);
    mkdirSync(articleDir, { recursive: true });
    writeFileSync(join(articleDir, 'index.json'), JSON.stringify({ title: page.title, content }));
  }
  for (const path of titles.keys()) {
    if (!index.has(path)) throw new Error('Missing searchable article: ' + path);
  }
  mkdirSync(join(dir, 'search'), { recursive: true });
  writeFileSync(join(dir, 'search/index.v1.json'), JSON.stringify({ version: 1, index }));
  writeFileSync(join(dir, 'search/articles.v1.json'), JSON.stringify(articles));
  console.log('Indexed ' + index.documentCount + ' pages with MiniSearch.');
}
