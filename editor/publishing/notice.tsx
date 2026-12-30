import type { RepositoryPageProps } from 'pagescms/plugins/client'
import { drafts } from './navigation'

export default function Notice({ branch, page }: RepositoryPageProps & { page: string }) {
  if (branch === 'drafts') {
    if (!page.includes('/media/') && !page.includes('/entry/')) return null
    return <p>
      Uploads are public immediately. Export PNG, JPEG, GIF or WebP with the correct extension.
      Allow up to 4 MiB per image and keep the whole shared review under 8 MiB, including text.
    </p>
  }
  return <p role="status">
    This branch is read-only. <a href={drafts + '/collection/docs'} style={{ textDecoration: 'underline' }}>
      Open shared drafts to edit
    </a>
  </p>
}
