import type { RepositoryPageProps } from 'pagescms/plugins/client'

export const drafts = '/github/FernleafSystems/shield-docs/drafts'

export default function Navigation({ branch }: Partial<RepositoryPageProps>) {
  return <a style={{ display: 'block', padding: '10px 14px', fontWeight: 600, textDecoration: 'underline' }}
    href={branch ? drafts + '/pending' : drafts + '/collection/docs'}>
    {branch ? 'Pending changes' : 'Edit documentation drafts'}
  </a>
}
