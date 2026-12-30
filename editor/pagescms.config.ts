import { defineConfig, definePlugin } from 'pagescms'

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
