import type { AccessPolicy, AccessRequest } from 'pagescms/server/access/policy'

export function project(repo?: { owner: string; repo: string } | null) {
  return repo?.owner.toLowerCase() === 'fernleafsystems' && repo.repo.toLowerCase() === 'shield-docs'
}

export const article = /^src\/content\/docs\/(?:[\w-]+\/)*[\w-]+\.md$/
export const image = /^public\/downloads\/[\w-]+\.(png|jpe?g|gif|webp)$/

function upload(facts: AccessRequest['facts']) {
  // Only CMS file uploads carry this binding. Folder operations also use media.write.
  if (typeof facts?.bytes !== 'number' || facts.bytes <= 0 || facts.bytes > 4 * 1024 * 1024) return false
  if (typeof facts.uploadBinding !== 'string') return false
  const { filename, expectedVersion, rename, contentType } = JSON.parse(facts.uploadBinding)
  if (expectedVersion || (rename != null && rename !== 'random') || typeof filename !== 'string') return false
  const extension = /^[^/\\]+\.(png|jpe?g|gif|webp)$/i.exec(filename)?.[1].toLowerCase()
  // Initiation supplies the browser's MIME hint. The actual byte signature is checked at review.
  return !!extension && (contentType == null || contentType === 'application/octet-stream' ||
    contentType === 'image/' + (extension === 'jpg' ? 'jpeg' : extension))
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
      case 'configuration.read': case 'configuration.history': case 'collection.read':
      case 'entry.read': case 'entry.history': case 'media.read': case 'reference.read':
      case 'action.read': case 'collaborator.read': case 'cache.read': case 'cache.invalidate':
        return allow
      default:
        return deny
    }
  },
}
