import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://help.getshieldsecurity.com',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Shield Security',
      customCss: ['./src/styles/shield.css'],
      sidebar: [
        {
          label: 'Start Here',
          items: [
            {
              label: 'Basics',
              items: [
                { slug: 'start-here/basics', label: 'Overview' },
                'start-here/basics/check-system-requirements',
                'start-here/basics/open-the-guided-setup-wizard',
              ],
            },
          ],
        },
        {
          label: 'Guides',
          items: [
            {
              label: 'Import/Export',
              items: [
                { slug: 'guides/import-export', label: 'Overview' },
                'guides/import-export/back-up-settings',
                'guides/import-export/staging-to-live',
                'guides/import-export/network-sync',
              ],
            },
          ],
        },
        {
          label: 'Components',
          collapsed: true,
          items: [
            {
              label: 'Tools',
              items: [
                { slug: 'components/tools', label: 'Overview' },
                'components/tools/open-debug-info',
              ],
            },
          ],
        },
      ],
    }),
  ],
});
