import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { isDeepStrictEqual } from 'node:util'

const read = path => readFileSync(path, 'utf8')
const json = path => JSON.parse(read(path))
const write = (path, value) => writeFileSync(path, JSON.stringify(value), { mode: 0o600 })
const worker = 'shield-docs-editor-test-be0aae-7c2d'
const source = 'wrangler.staging.json'
const generated = 'dist/worker/wrangler.json'
const redirect = { configPath: join('../..', generated), auxiliaryWorkers: [] }
const compatibility = { compatibility_date: '2026-08-20', compatibility_flags: ['nodejs_compat', 'global_fetch_strictly_public'] }
const migrations = {
  binding: 'DATABASE',
  migrations_dir: 'node_modules/pagescms/drizzle',
  migrations_table: '__pagescms_core_d1_migrations',
}
const placeholder = { database_name: 'ci-placeholder', database_id: '00000000-0000-4000-8000-000000000000' }
const builtDatabase = { ...migrations, migrations_dir: '../../' + migrations.migrations_dir, ...placeholder }
const staging = {
  name: worker, workers_dev: true, preview_urls: false, ...compatibility,
  secrets: { required: [
    'BETTER_AUTH_URL', 'BETTER_AUTH_SECRET', 'CRYPTO_KEY', 'GITHUB_APP_ID', 'GITHUB_APP_NAME',
    'GITHUB_APP_CLIENT_ID', 'GITHUB_APP_CLIENT_SECRET', 'GITHUB_APP_PRIVATE_KEY', 'GITHUB_APP_WEBHOOK_SECRET',
  ] },
}

function prepare() {
  const dir = migrations.migrations_dir
  const files = readdirSync(dir).filter(name => name.endsWith('.sql')).sort().concat('meta/_journal.json')
  const inputs = files.map(name => [name, read(join(dir, name))])
  const digest = createHash('sha256').update(JSON.stringify(inputs)).digest('hex')
  assert.equal(digest, '30fa9390f430e9cf5f5cdc7cf60c506161eb2e2a9e86d9c99de52f3b01d16927',
    'Pages CMS migrations changed. Stop and review the release order and D1 recovery plan.')
  for (const [name, version] of [['pagescms', '3.12.0'], ['wrangler', '4.171.0']]) {
    assert.equal(json('node_modules/' + name + '/package.json').version, version)
  }
  assert(isDeepStrictEqual(json('wrangler.jsonc'), {
    name: 'pagescms-local', main: 'pagescms/server-entry', ...compatibility,
    d1_databases: [{ ...migrations, database_name: 'pagescms-local' }],
  }), 'Unexpected local config')
  write(source, { ...staging, main: 'pagescms/server-entry', d1_databases: [{ ...migrations, ...placeholder }] })
}

function checkFiles(build) {
  const files = new Set()
  for (const entry of readdirSync('dist', { recursive: true, withFileTypes: true })) {
    assert(entry.isFile() || entry.isDirectory(), 'Unexpected link or special file')
    const path = relative('dist', join(entry.parentPath, entry.name)).replaceAll('\\', '/')
    assert(!/^(node_modules|package\.json|wrangler\.(toml|jsonc?))$/i.test(entry.name) || path === 'worker/wrangler.json',
      'Unexpected package or config')
    if (entry.isDirectory()) continue
    assert(statSync(join(entry.parentPath, entry.name)).size > 0, 'Empty artifact file')
    assert((build && /^(client|worker)\/\.vite\/manifest\.json$/.test(path)) ||
      /^worker\/(index\.js|assets\/[\w-][\w.-]*\.js|wrangler\.json)$/.test(path) ||
      /^client\/(\.assetsignore|_headers|_redirects|index\.html|favicon\.(ico|svg)|reference\.md)$/.test(path) ||
      /^client\/(assets|images|reference|configured-icons)\/(?:[\w-][\w.-]*\/)*[\w-][\w.-]*\.(js|css|ttf|woff2|png|svg|md|json|txt)$/.test(path),
    'Unexpected editor artifact file')
    files.add(path)
  }
  for (const side of ['worker', 'client']) {
    assert([...files].some(path => path.startsWith(side + '/assets/') && path.endsWith('.js')), 'Missing JS chunks')
    if (build) {
      const manifest = Object.values(json('dist/' + side + '/.vite/manifest.json'))
      assert(manifest.some(item => item.isEntry), 'Missing Vite entry')
      for (const item of manifest) assert(files.has(side + '/' + item.file), 'Missing Vite file')
    }
  }
  assert(read('dist/worker/index.js').length && read('dist/client/index.html').includes('<title>Pages CMS</title>'))
  assert(read('dist/client/.assetsignore') === 'wrangler.json\n.dev.vars\n')
  assert(read('dist/client/_redirects') === '/github/* / 200\n')
  assert(read('dist/client/_headers').includes('X-Frame-Options: DENY'))
}

function checkConfig(config, database) {
  assert(isDeepStrictEqual(config, {
    ...staging, topLevelName: worker, main: 'index.js', no_bundle: true,
    assets: { binding: 'ASSETS', directory: '../client', not_found_handling: 'none',
      run_worker_first: ['/api/*', '/.well-known/*'] },
    rules: [{ type: 'ESModule', globs: ['**/*.js', '**/*.mjs'] }],
    d1_databases: [database],
  }), 'Unexpected generated deployment config')
}

function checkBuild() {
  checkFiles(true)
  assert(isDeepStrictEqual(json('.wrangler/deploy/config.json'), redirect), 'Unexpected Vite redirect')
  // Wrangler emits platform-specific local dev settings. Never transfer them.
  const { configPath, userConfigPath, dev, ...config } = json(generated)
  assert(configPath === resolve(source) && userConfigPath === configPath, 'Wrong Vite source')
  // Drop only inert Wrangler defaults and build-machine metadata before transfer.
  const defaults = {
    definedEnvironments: [], jsx_factory: 'React.createElement', jsx_fragment: 'React.Fragment',
    triggers: {}, vars: {}, durable_objects: { bindings: [] }, exports: {}, cloudchamber: {},
    queues: { producers: [], consumers: [] }, logfwdr: { bindings: [] }, python_modules: { exclude: ['**/*.pyc'] },
  }
  const emptyLists = [
    'workflows', 'migrations', 'kv_namespaces', 'send_email', 'connect', 'r2_buckets', 'vectorize',
    'ai_search_namespaces', 'ai_search', 'agent_memory', 'hyperdrive', 'services', 'analytics_engine_datasets',
    'dispatch_namespaces', 'mtls_certificates', 'pipelines', 'k2', 'secrets_store_secrets', 'artifacts',
    'unsafe_hello_world', 'flagship', 'realtimekit', 'worker_loaders', 'ratelimits', 'vpc_services',
    'vpc_networks', 'oidc_tokens',
  ]
  for (const key of emptyLists) defaults[key] = []
  for (const [key, value] of Object.entries(defaults)) {
    assert(isDeepStrictEqual(config[key], value), 'Unexpected Vite default for ' + key)
    delete config[key]
  }
  checkConfig(config, builtDatabase)
  write(generated, config)
}

function bind() {
  checkFiles(false)
  const config = json(generated)
  checkConfig(config, builtDatabase)
  const database_id = process.env.EDITOR_D1_ID
  assert(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(database_id || '') &&
    database_id !== placeholder.database_id, 'Missing or invalid D1 ID')
  // Match the dashboard's runtime binding exactly for Wrangler's strict comparison.
  const database = { binding: 'DATABASE', database_id }
  config.d1_databases = [database]
  write(generated, config)
  checkConfig(json(generated), database)
  mkdirSync('.wrangler/deploy', { recursive: true })
  write('.wrangler/deploy/config.json', redirect)
}

switch (process.argv[2]) {
  case 'prepare': prepare(); break
  case 'check': checkBuild(); break
  case 'bind': bind(); break
  default: throw new Error('Expected prepare, check or bind')
}
