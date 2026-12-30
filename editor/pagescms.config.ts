import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, definePlugin } from 'pagescms'

// Pages CMS accepts a private Wrangler input path. Leave Vite's deployment output intact.
const { WORKERS_CI, WORKERS_CI_BRANCH, WRANGLER_CI_OVERRIDE_NAME, CLOUDFLARE_ENV, EDITOR_D1_ID } = process.env
if (WORKERS_CI || WRANGLER_CI_OVERRIDE_NAME || CLOUDFLARE_ENV) {
  const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'))
  const staging = config.env.staging
  if (WORKERS_CI !== '1' || WORKERS_CI_BRANCH !== 'main' || CLOUDFLARE_ENV !== 'staging' ||
      staging.name !== config.name || (WRANGLER_CI_OVERRIDE_NAME && WRANGLER_CI_OVERRIDE_NAME !== staging.name)) {
    throw new Error('Expected the staging editor Worker on main in Workers Builds.')
  }
  if (!EDITOR_D1_ID || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(EDITOR_D1_ID)) {
    throw new Error('Set EDITOR_D1_ID to the existing editor D1 ID in Build secrets.')
  }
  const [database] = staging.d1_databases
  if (staging.d1_databases.length !== 1 || database.binding !== 'DATABASE') {
    throw new Error('Expected one editor DATABASE binding.')
  }
  database.database_id = EDITOR_D1_ID
  mkdirSync('.wrangler', { recursive: true })
  const path = resolve('.wrangler/wrangler.json')
  writeFileSync(path, JSON.stringify(config), { mode: 0o600 })
  process.env.CLOUDFLARE_VITE_WRANGLER_CONFIG_PATH = path
} else {
  process.env.CLOUDFLARE_VITE_WRANGLER_CONFIG_PATH = resolve('wrangler.local.jsonc')
}

export default defineConfig({
  target: 'cloudflare',
  plugins: [
    definePlugin({
      id: 'publishing',
      server: new URL('./publishing/server.ts', import.meta.url),
      client: new URL('./publishing/client.ts', import.meta.url),
    }),
  ],
})
