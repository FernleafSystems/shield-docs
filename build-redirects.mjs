import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'csv-parse/sync';
import { buildSearch } from './build-search.mjs';

const site = new URL('https://help.getshieldsecurity.com');
const rows = parse(readFileSync('migration/routes.csv'), { columns: true });
const redirects = new Map([['/sitemap.xml', '/sitemap-index.xml']]);

function destinationFor({ canonical, kind }) {
  if (kind === 'external' && canonical === 'https://getshieldsecurity.com/support/') {
    return canonical;
  }
  const url = new URL(canonical);
  if (url.origin !== site.origin || !/^\/([a-z0-9-]+\/)*$/.test(url.pathname) || url.search || url.hash) {
    throw new Error('Invalid canonical page: ' + canonical);
  }
  return url.pathname;
}

if (!rows.length) throw new Error('Empty migration/routes.csv');
for (const row of rows) {
  const destination = destinationFor(row);
  for (const address of [row.source, ...row.aliases.split(/\s+/).filter(Boolean)]) {
    const url = new URL(address);
    if (url.hostname !== site.hostname) continue;
    if (url.pathname === '/' && destination === '/') continue;

    // Workers matches paths without queries and needs both slash forms.
    const path = url.pathname.replace(/\/$/, '');
    if (!/^\/[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(path)) {
      throw new Error('Invalid legacy path: ' + address);
    }
    if (redirects.has(path) && redirects.get(path) !== destination) {
      throw new Error('Conflicting destinations for ' + path);
    }
    redirects.set(path, destination);
    redirects.set(path + '/', destination);
  }
}

if (redirects.size > 2000) throw new Error('Cloudflare allows 2000 static redirects');
const rules = [];
for (const [path, destination] of redirects) {
  if (redirects.has(destination)) throw new Error('Redirect loop or chain at ' + path);
  if (destination.startsWith('/')) {
    const file = destination.endsWith('/') ? destination + 'index.html' : destination;
    if (!existsSync('dist' + file)) throw new Error('Missing built destination: ' + file);
  }
  const rule = path + ' ' + destination + ' 301';
  if (rule.length > 1000) throw new Error('Redirect exceeds 1000 characters: ' + path);
  rules.push(rule);
}

writeFileSync('dist/_redirects', rules.sort().join('\n') + '\n');
const headers = `/_astro/*.webp
  Access-Control-Allow-Origin: *

/downloads/*
  Access-Control-Allow-Origin: *

/search/*
  Access-Control-Allow-Origin: *

/fonts/inter.woff2
  ! Cache-Control
  Cache-Control: public, max-age=86400, must-revalidate

/search/index.v1.json
  ! Cache-Control
  Cache-Control: public, max-age=86400, must-revalidate
`;
const staging = process.argv.includes('--staging') ? '\n/*\n  X-Robots-Tag: noindex\n' : '';
writeFileSync('dist/_headers', headers + staging);
console.log('Generated ' + rules.length + ' static redirects.');

buildSearch('dist', site, rows, redirects);
