import type { PluginRoute, ServerPlugin } from 'pagescms/plugins/server'
import { project, policy } from './access.server.ts'
import { changeBranches, review } from './batch.server.ts'
import { check, head, installation, ReviewError } from './github.server.ts'

function reply(data: object, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
}

function route(path: 'review' | 'publish' | 'sync' | 'discard', publishers: string[]): PluginRoute {
  return {
    path, method: path === 'review' ? 'GET' : 'POST', access: 'repository',
    async handle(request, context) {
      const { user, repository } = context
      if (!user || !project(repository) || repository?.branch !== 'drafts') return reply({}, 403)
      const canPublish = user.emailVerified === true && publishers.includes(user.email?.toLowerCase())
      if (path !== 'review' && !canPublish) return reply({}, 403)
      try {
        const api = await installation(context, path === 'review' ? 'read' : 'write')
        const [main, drafts] = await Promise.all([head(api, 'main'), head(api, 'drafts')])
        if (path === 'review') return reply({ canPublish, batch: await review(api, main, drafts) })
        const body = await request.json()
        check(body?.confirm === path && body.main === main && body.drafts === drafts,
          'Drafts or main changed, or confirmation was missing. Refresh and review again.')
        await changeBranches(api, path, main, drafts, body.upload)
        return reply({ accepted: true })
      } catch (error) {
        if (error instanceof ReviewError) return reply({ error: error.message }, 409)
        if (path === 'review') return reply({ error: 'The full review is unavailable. Refresh or ask a maintainer to check drafts.' }, 503)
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
    const emails = (environment as { DOCS_PUBLISHERS?: unknown }).DOCS_PUBLISHERS
    const publishers = typeof emails === 'string' ? emails.toLowerCase().split(',').map(s => s.trim()).filter(Boolean) : []
    return { policies: [policy], routes: [
      route('review', publishers), route('publish', publishers), route('sync', publishers), route('discard', publishers),
    ] }
  },
})
