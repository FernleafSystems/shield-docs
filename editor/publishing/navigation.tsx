import { Link } from '@tanstack/react-router'
import type { RepositoryPageProps } from 'pagescms/plugins/client'

const repository = '/github/FernleafSystems/shield-docs'
export const drafts = repository + '/drafts'

export default function Navigation({ branch, page }: Partial<RepositoryPageProps> & { page?: string }) {
  const editing = branch === 'drafts'
  const link = <Link style={{ fontWeight: 600, textDecoration: 'underline' }}
    to={drafts + (editing ? '/pending' : '/collection/docs')}>
    {editing ? 'Pending changes' : 'Edit shared drafts'}
  </Link>
  if (page === undefined) return <div style={{ padding: '10px 14px' }}>{link}</div>
  return <>
    {/* Pages CMS builds Quick links from the sidebar and offers no per-link setting. */}
    {page === '/github/$owner/$repo/$branch/' && <style>{`
      [data-slot="card-content"] > a[href^="${repository}/" i][href$="/collection/docs/new"] { display: none }
    `}</style>}
    {editing
      ? <p>Drafts and uploads are public. Saving adds to everyone’s shared batch.
        {' '}To add an article, open its folder in Documentation and choose New entry.</p>
      : <p role="status">This branch is read-only. Choose {link} before adding an entry or uploading media.</p>}
  </>
}
