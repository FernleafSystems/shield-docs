import type { ClientPlugin } from 'pagescms/plugins/client'

export default (): Pick<ClientPlugin, 'repositoryPages' | 'ui'> => ({
  repositoryPages: {
    pending: { access: 'repository', label: 'Pending changes', load: () => import('./pending') },
  },
  ui: { slots: {
    dashboardTop: () => import('./navigation'),
    repositorySidebarFooter: () => import('./navigation'),
    repositoryPageTop: () => import('./navigation'),
  } },
})
