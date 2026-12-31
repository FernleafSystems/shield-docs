import type { AccessPolicy, AccessRequest } from 'pagescms/server/access/policy'

export function project(repo?: { owner: string; repo: string } | null) {
  return repo?.owner.toLowerCase() === 'fernleafsystems' && repo.repo.toLowerCase() === 'shield-docs'
}

const articleFolder = /^src\/content\/docs(?:\/[\w-]+)*$/
export const article = /^src\/content\/docs\/(?:[\w-]+\/)*[\w-]+\.md$/
export const image = /^public\/downloads\/[\w-]+\.(png|jpe?g|gif|webp)$/

function upload(facts: AccessRequest['facts']) {
  // Pages CMS also uses media.write for folders. Only uploads have a binding.
  // Core enforces the library's extension list, root and file size.
  if (typeof facts?.uploadBinding !== 'string' || !facts.bytes) return false
  const { expectedVersion, rename, parent } = JSON.parse(facts.uploadBinding)
  return !expectedVersion && (rename == null || rename === 'random') &&
    (!parent || parent === 'public/downloads')
}

export const policy: AccessPolicy = {
  async discover({ resources }) {
    return { visibility: 'filtered', resources: resources.filter(r => r.type !== 'branch' || r.name === 'drafts') }
  },
  async authorize({ operation, principal, tenant, target, facts }) {
    const deny = { allowed: false, reason: 'permission_denied' } as const
    const allow = { allowed: true } as const
    if (principal.type !== 'user' && principal.type !== 'collaborator') return deny
    if (target?.repository && !project(target.repository)) return deny
    const drafts = project(target?.repository) && target?.branch === 'drafts'
    switch (operation) {
      case 'collection.read': case 'entry.read':
        return drafts ? allow : { allowed: true, grant: { deniedOperations: ['entry.create', 'entry.update'] } }
      case 'media.read':
        return { allowed: true, grant: { deniedOperations: ['media.replace'] } }
      case 'entry.create':
        // Pages CMS checks the parent, then the generated file. Folder writes end in .gitkeep.
        return drafts && target?.collection === 'docs' &&
          (articleFolder.test(target.path ?? '') || article.test(target.path ?? '')) ? allow : deny
      case 'entry.update':
        return drafts && target?.collection === 'docs' && article.test(target.path ?? '') ? allow : deny
      case 'media.write':
        return drafts && target?.media === 'default' && (!target.path || target.path === 'public/downloads')
          && upload(facts) ? allow : deny
      // Core checks deployment admin membership before this additional policy.
      case 'admin.access':
        return principal.type === 'user' && tenant.type === 'deployment' ? allow : deny
      case 'account.read': case 'account.update': case 'account.delete':
        return principal.type === 'user' && tenant.type === 'account' && tenant.id === principal.id ? allow : deny
      case 'repository.list': case 'repository.read': case 'branch.read':
      case 'configuration.read': case 'configuration.history': case 'entry.history': case 'reference.read':
      case 'collaborator.read': case 'collaborator.invite': case 'collaborator.remove':
      case 'action.read': case 'cache.read': case 'cache.invalidate':
        return allow
      default:
        return deny
    }
  },
}
