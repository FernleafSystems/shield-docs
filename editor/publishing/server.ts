import type { PluginRoute, ServerPlugin } from 'pagescms/plugins/server'
import { project, policy } from './access.server.ts'
import { changeBranches, review } from './batch.server.ts'
import { check, head, installation, ReviewError, revision } from './github.server.ts'
import { status } from './status.server.ts'

function reply(data: object, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
}

function route(path: 'review' | 'publish' | 'sync' | 'retry', publishers: unknown): PluginRoute {
  return {
    path, method: path === 'review' ? 'GET' : 'POST', access: 'repository',
    async handle(request, context) {
      const { user, repository } = context
      if (!user || !project(repository) || repository?.branch !== 'drafts') return reply({}, 403)
      const canPublish = Boolean(user.id && typeof publishers === 'string' &&
        publishers.split(',').map(s => s.trim()).includes(user.id))
      if (path !== 'review' && !canPublish) return reply({}, 403)
      try {
        const api = await installation(context)
        const main = await head(api, 'main')
        if (path === 'review') {
          const [deployment, pending] = await Promise.all([
            status(api, main),
            head(api, 'drafts').then(drafts => review(api, main, drafts)).catch(error => ({
              error: error instanceof ReviewError ? error.message : 'Cannot load the full batch. Refresh or check drafts.',
            })),
          ])
          check(await head(api, 'main') === main, 'Main changed. Refresh for the latest status.')
          return reply({ canPublish, deployment, main, pending })
        }
        const body = await request.json()
        check(body?.confirm === path && body.main === main,
          'Main changed or confirmation is missing. Refresh and review current main.')
        if (path === 'retry') {
          check((await status(api, main)).state === 'Failed' && await head(api, 'main') === main,
            'Retry is no longer available. Refresh to check the current release.')
          await api('/dispatches', 'POST', { event_type: 'docs-staging-retry', client_payload: { expected_sha: main } })
        } else {
          check(revision(body.drafts) && await head(api, 'drafts') === body.drafts,
            'Drafts changed. Refresh and review the latest batch.')
          await changeBranches(api, path, main, body.drafts)
        }
        return reply({ accepted: true })
      } catch (error) {
        if (error instanceof ReviewError) return reply({ error: error.message }, 409)
        return reply({ error: path === 'sync'
          ? 'Could not sync drafts. Refresh and ask a maintainer to resolve any conflict.'
          : 'Could not confirm the result. Refresh to check before trying again.' }, 503)
      }
    },
  }
}

export default (): ServerPlugin => ({
  id: 'publishing',
  create(environment) {
    const ids = (environment as { DOCS_PUBLISHERS?: unknown }).DOCS_PUBLISHERS
    return { policies: [policy], routes: [
      route('review', ids), route('publish', ids), route('sync', ids), route('retry', ids),
    ] }
  },
})
