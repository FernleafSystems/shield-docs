import type { RepositoryPageProps } from 'pagescms/plugins/client'

export const drafts = '/github/FernleafSystems/shield-docs/drafts'

export default function Navigation({ branch, page }: Partial<RepositoryPageProps> & { page?: string }) {
  const editing = branch === 'drafts'
  const link = <a style={{ fontWeight: 600, textDecoration: 'underline' }}
    href={drafts + (editing ? '/pending' : '/collection/docs')}>
    {editing ? 'Pending changes' : 'Edit shared drafts'}
  </a>
  if (page === undefined) return <div style={{ padding: '10px 14px' }}>{link}</div>
  if (!editing) return <p role="status">This branch is read-only. {link}</p>
  return <p>Drafts and uploads are public. Saving adds to everyone’s shared batch.</p>
}
