import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import domino from '@mixmark-io/domino';
import MiniSearch from 'minisearch';
import { buildSearch, extractPage } from './build-search.mjs';
import { options, searchPages } from './src/search/index.mjs';

const site = new URL('https://example.org');
const page = new URL('/guide/', site);
const html = `
  <link rel="canonical" href="${page}">
  <meta name="description" content="Overview of the widget">
  <nav>Sidebar</nav>
  <main>
    <h1>Configuration</h1>
    <div class="sl-markdown-content">
      <p>Choose a <strong>client</strong>.</p>
      <div><h2 id="real--anchor">Approve a client</h2><a class="sl-anchor-link">Permalink</a></div>
      <p>Check &lt;status&gt;</p><p>before approving.</p>
      <p hidden>Invisible</p><span data-pagefind-ignore>Chrome</span>
      <h3>Without an ID</h3><p>Reset connection</p>
    </div>
    <footer>Pagination</footer>
  </main>`;

test('rendered content survives serialization and links only to matching sections', () => {
  const index = new MiniSearch(options);
  index.add(extractPage(html, page, 'Former name'));
  const loaded = MiniSearch.loadJSON(JSON.stringify(index), options);
  const find = (query) => searchPages(loaded, query).hits;

  assert.deepEqual(find('sidebar permalink invisible chrome pagination'), []);
  assert.deepEqual(find('how do I'), []);
  for (const query of ['configuration', 'widget', 'former', 'configur', 'configuraton', 'reset']) {
    assert.equal(find(query)[0].href, '/guide/', query);
  }
  const [hit] = find('approve a client');
  assert.equal(hit.href, '/guide/#real--anchor');
  assert.equal(hit.excerpt, 'Check <status> before approving.');
  assert.equal(find('approving')[0].href, hit.href);
  assert.throws(() => extractPage(html, new URL('/alias/', site)), /canonical/);
});

test('only canonical pages and verified public article routes are emitted', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'docs-search-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const name of ['guide', 'alias', '404']) {
    mkdirSync(join(dir, name));
    writeFileSync(join(dir, name, 'index.html'), html);
  }
  writeFileSync(join(dir, 'index.html'), html.replace(page.href, site.href).replace('Configuration', 'Home'));
  const article = { kind: 'article', id: '7', source: site.origin + '/article/7-old',
    canonical: page.href, source_title: 'Original' };
  const redirects = new Map([['/article/7-old', '/guide/'], ['/alias/', '/guide/']]);
  buildSearch(dir, site, [article, { kind: 'category', id: '8' }], redirects);
  const read = (name) => JSON.parse(readFileSync(join(dir, 'search', name), 'utf8'));
  assert.deepEqual(read('articles.v1.json'), { 7: '/guide/' });
  const index = MiniSearch.loadJS(read('index.v1.json').index, options);
  assert.equal(index.documentCount, 2);
  assert.equal(read('articles/index.json').title, 'Home');
  const payload = read('articles/guide/index.json');
  assert.deepEqual(Object.keys(payload).sort(), ['content', 'title']);
  assert.equal(payload.title, 'Configuration');
  const body = domino.createDocument(payload.content).body;
  assert.equal(body.querySelector('h2#real--anchor').textContent, 'Approve a client');
  assert.equal(body.querySelector('strong').textContent, 'client');
  assert.match(body.textContent, /Reset connection/);
  assert.doesNotMatch(body.textContent, /Sidebar|Configuration|Permalink|Invisible|Chrome|Pagination/);
  for (const name of ['404', 'alias']) {
    assert.equal(existsSync(join(dir, 'search/articles', name, 'index.json')), false);
  }
  assert.equal(index.search('original')[0].id, '/guide/');
  assert.throws(() => buildSearch(dir, site, [{ ...article, id: '9' }], redirects), /Unverified/);
  redirects.delete('/article/7-old');
  assert.throws(() => buildSearch(dir, site, [article], redirects), /Unverified/);
});

test('article HTML retains linked images and multiline code without Starlight controls', () => {
  const source = html.replace('Reset connection', `
    <a href="../guide/#real--anchor"><img src="/downloads/example.png" alt="Example"></a>
    <div class="expressive-code">
      <link rel="stylesheet" href="/style.css"><script src="/copy.js"></script>
      <figure><pre><code><div class="ec-line"><span>&lt;first&gt;</span></div>
        <div class="ec-line">\n</div><div class="ec-line">  last</div></code></pre>
        <button>Copy</button></figure>
    </div>`);
  const body = domino.createDocument(extractPage(source, page).content).body;
  const image = body.querySelector('a > img');
  assert.equal(image.parentNode.getAttribute('href'), '../guide/#real--anchor');
  assert.equal(image.getAttribute('src'), '/downloads/example.png');
  assert.equal(image.getAttribute('alt'), 'Example');
  assert.equal(body.querySelector('pre > code').textContent, '<first>\n\n  last');
  assert.equal(body.querySelectorAll('link, script, button, .ec-line').length, 0);
});

test('public image descriptions stay in their section and separate adjacent words', () => {
  const index = new MiniSearch(options);
  index.add(extractPage(html.replace('Check &lt;status&gt;', `
    Before<img alt="Display timeout">After
    <span hidden><img alt="concealed"></span>
    <img alt="excluded" data-pagefind-ignore>
    <img alt="ornamental" role="presentation">
    <img alt="decoration" role="none">
    <img alt="suppressed" aria-hidden="true">
    <img alt="" src="/filename.png">`), page));
  const [hit] = searchPages(index, 'timeout').hits;
  assert.equal(hit.href, '/guide/#real--anchor');
  assert.match(hit.excerpt, /Before Display timeout After/);
  assert.deepEqual(index.search('concealed excluded ornamental decoration suppressed filename'), []);
});

test('heading images are searchable once in the section body without changing its label', () => {
  const index = new MiniSearch(options);
  const data = extractPage(html.replace('Approve a client', `
    <a><img alt="Weekly chart"></a>Approve a client
    <img hidden alt="Hidden"><img role="presentation" alt="Decoration">`), page);
  assert.doesNotMatch(data.heads, /Weekly chart/);
  assert.equal(data.body.match(/Weekly chart/g)?.length, 1);
  index.add(data);
  const [hit] = searchPages(index, 'weekly chart').hits;
  assert.equal(hit.href, '/guide/#real--anchor');
  assert.equal(hit.label, 'Configuration › Approve a client');
  assert.match(hit.excerpt, /Weekly chart/);
  assert.deepEqual(index.search('hidden decoration'), []);
});

test('empty sections retain their link and use only the page description or intro', () => {
  const empty = html.replace('<h3>Without an ID', '<h3 id="rules">Rules</h3><h3>Without an ID');
  const noDescription = empty.replace('Overview of the widget', '');
  for (const [source, excerpt] of [
    [empty, 'Overview of the widget'],
    [noDescription, 'Choose a client.'],
    [noDescription.replace('<p>Choose a <strong>client</strong>.</p>', ''), ''],
  ]) {
    const index = new MiniSearch(options);
    index.add(extractPage(source, page));
    const [hit] = searchPages(index, 'rules').hits;
    assert.equal(hit.href, '/guide/#rules');
    assert.equal(hit.label, 'Configuration › Rules');
    assert.equal(hit.excerpt, excerpt);
  }
});

test('a whole query word takes precedence over an earlier fuzzy hit or substring', () => {
  const index = new MiniSearch(options);
  const text = 'Cartography and charts. ' + 'Other text. '.repeat(30) + 'Open the cart.';
  index.add(extractPage(html.replace('Check &lt;status&gt;', text), page));
  const [hit] = searchPages(index, 'cart').hits;
  assert.match(hit.excerpt, /Open the cart/);
});

test('word coverage includes exact matches beyond the displayed suggestions', () => {
  const index = new MiniSearch(options);
  for (let i = 0; i < 11; i++) {
    index.add({ id: '/' + i + '/', title: 'Settings panel', sections: [{ text: '' }] });
    index.add({ id: '/other/' + i + '/', title: 'Other', sections: [{ text: '' }] });
  }
  const { hits, missing } = searchPages(index, 'the Settings panel other Panl');
  assert.equal(hits.length, 10);
  assert.ok(hits.every((hit) => !hit.href.startsWith('/other/')));
  assert.deepEqual(missing, ['Panl']);
  assert.equal(hits[0].match, 'Partial match');
  assert.deepEqual(searchPages(index, 'settings pan').missing, ['pan']);
  assert.deepEqual(searchPages(index, 'the Settings').missing, []);
});

test('component slugs open overviews while longer queries find specific guides', () => {
  const index = new MiniSearch(options);
  const home = new URL('/components/abc/', site);
  index.add(extractPage(html.replace(page.href, home.href).replace('Approve a client', 'ABC settings'), home));
  index.add({ id: '/task/', title: 'ABC backup codes', sections: [{ text: '' }] });
  const first = (query) => searchPages(index, query).hits[0];
  assert.equal(first('abc').href, home.pathname);
  assert.equal(first('ABC backup codes').href, '/task/');
  assert.equal(first('ab').match, 'Approximate match');
  assert.equal(first('configuraton').match, 'Approximate match');
  assert.equal(first('abc').match, undefined);
  assert.equal(first('zbc'), undefined);
  assert.equal(first('b'), undefined);
});

test('archive and version lookups survive rebuilding with a newer release', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'docs-search-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  function add(path, title) {
    const url = new URL(path, site);
    mkdirSync(join(dir, path), { recursive: true });
    writeFileSync(join(dir, path, 'index.html'), html.replace(page.href, url.href).replace('Configuration', title));
  }
  function build(latest) {
    buildSearch(dir, site, [], new Map());
    const data = JSON.parse(readFileSync(join(dir, 'search/index.v1.json'), 'utf8'));
    const index = MiniSearch.loadJS(data.index, options);
    const marked = index.search(MiniSearch.wildcard).filter((hit) => hit.latestRelease);
    assert.deepEqual(marked.map((hit) => hit.id), latest ? [latest] : []);
    return (query) => searchPages(index, query).hits[0];
  }
  add('/guides/discontinued/old/', 'Widget settings');
  add('/current/', 'Widget settings guide');
  const first = build();
  assert.equal(first('widget').href, '/current/');
  assert.equal(first('widget settings').href, '/current/');
  assert.equal(first('discontinued widget settings').kind, 'Discontinued');
  add('/guides/upgrades/v1-9/', 'Update 1.9');
  add('/guides/upgrades/v1-10/', 'Update 1.10');
  const updated = build('/guides/upgrades/v1-10/');
  assert.equal(updated('update').href, '/guides/upgrades/v1-10/');
  assert.equal(updated('v1.9').href, '/guides/upgrades/v1-9/');
  assert.equal(updated('1.9').kind, 'Release guide');
  add('/guides/upgrades/v1-10-1/', 'Update 1.10.1');
  const patched = build('/guides/upgrades/v1-10-1/');
  assert.equal(patched('update').href, '/guides/upgrades/v1-10-1/');
  assert.equal(patched('1.10').href, '/guides/upgrades/v1-10/');
  assert.equal(patched('1.10.2').href, '/guides/upgrades/v1-10/');
});

test('version lookups prefer exact guides and respect numeric boundaries', () => {
  const index = new MiniSearch(options);
  // Identical text makes the route the only way to distinguish these pages.
  const add = (id) => index.add({ id, title: 'Changes 1.1.2', sections: [{ text: '' }] });
  const first = (query) => searchPages(index, query).hits[0].href;
  add('/current/');
  add('/guides/upgrades/v1-10-2/');
  add('/guides/upgrades/v1-1-2/');
  assert.equal(first('1.1'), '/guides/upgrades/v1-1-2/');
  assert.equal(first('1.1.2.3'), '/current/');
  add('/guides/upgrades/v1-1/');
  assert.equal(first('1.1'), '/guides/upgrades/v1-1/');
  add('/guides/upgrades/v1-1-3/');
  assert.equal(first('1.1.3'), '/guides/upgrades/v1-1-3/');
});
