import { Link } from '@tanstack/react-router'
import type { RepositoryPageProps } from 'pagescms/plugins/client'

export const drafts = '/github/FernleafSystems/shield-docs/drafts'

export default function Navigation({ branch, page }: Partial<RepositoryPageProps> & { page?: string }) {
  const editing = branch === 'drafts'
  const link = <Link style={{ fontWeight: 600, textDecoration: 'underline' }}
    to={drafts + (editing ? '/pending' : '/collection/docs')}>
    {editing ? 'Pending changes' : 'Edit shared drafts'}
  </Link>
  if (page === undefined) return <div style={{ padding: '10px 14px' }}>{link}</div>
  if (!editing) return <p role="status">This branch is read-only. Choose {link} before adding an entry or uploading media.</p>
  return <p>Drafts and uploads are public. Saving adds to everyone’s shared batch.
    {' '}The Overview shortcut adds a top-level article. For a topic, open its folder in Documentation and choose New entry.</p>
}
