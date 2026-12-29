# Shield Security documentation

This is a small working section of the WordPress plugin documentation. The [migration map](migration/README.md) covers the wider Help Scout library. Only the pages in `src/content/docs/` are included here. No redirects or deployment are configured.

## Run locally

Use Node.js 24 LTS with its bundled npm. The pilot was built with Node 24.23.0 and npm 11.21.3. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Save Markdown changes to preview them. Stop the server with Ctrl+C. To check the production site, use the following commands.

```sh
npm run build
npm run preview
```

The build writes static HTML, optimised media and the Pagefind search index to `dist/`. Use the preview URL for search checks. The development server has no search index. Stop preview with Ctrl+C.

Keep direct dependencies pinned to exact versions and commit the matching `package-lock.json` when updating them. Leave `node_modules/`, `.astro/` and `dist/` out of Git.

## Edit a page

1. Find the article in [routes.csv](migration/routes.csv) by `kind=article` and numeric `id`. Use its `markdown` path and `label`. During later imports, **skip existing files and review changes in place**. This preserves the pilot articles without a second inventory. Several source rows can share one topic overview at `index.md`.
2. Write ordinary Markdown. Use the frontmatter `title` as the page heading and sidebar label, and `description` for a short summary. Start sections at `##`. Link to the site's root-relative paths with a final slash, for example [the backup guide](src/content/docs/guides/import-export/back-up-settings.md) uses `/guides/import-export/staging-to-live/`.
3. Add each new article to its topic overview and the stock sidebar in `astro.config.mjs`. Use the slug without leading or trailing slashes. Keep the three levels of section, topic and page. Keep file paths stable when renaming a page.
4. Put approved images in `src/assets/` and link them with a relative Markdown path and descriptive alt text. Check both the visible image and metadata before adding it. The backup guide uses the public export screenshot from [article 394](https://help.getshieldsecurity.com/article/394-how-to-import-options-from-staging-to-live-site). Everything in `public/` ships unchanged.

## Review before sharing

- Use only material cleared for public release. Keep unpublished drafts, raw exports, private notes, customer data, keys and tokens outside the repository, including branches. Give AI tools only approved public material.
- Older Help Scout articles can be out of date. A human should check UI steps and labels in AI drafts and human edits against the released product. Verify version and plan requirements and overwrite warnings. Omit uncertain instructions and outdated screenshots. Review the diff and untracked files before committing.
- Build and preview. Follow the article from the sidebar on desktop and the menu on mobile. Reload its deep link directly. Check the heading order, images, cross-links and on-page anchors. Confirm the canonical URL matches the map.
- Press Ctrl+K (Cmd+K on macOS), search for `automatic network sync`, tab to the result and press Enter. Check that the correct article opens and that search and media requests stay on the local origin.
