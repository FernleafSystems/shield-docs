# Shield Security documentation

The Shield Security documentation includes 358 articles, 34 topic overviews and a homepage. The Markdown in `src/content/docs/` is the source of truth for page content. Before writing or editing an article, read the [editorial guide](EDITORIAL.md). See the [migration guide](migration/README.md) for the Help Scout mapping and import workflow. The [deployment guide](DEPLOYMENT.md) covers redirects and publishing.

## Run locally

Use the Node.js 24 release in [.node-version](.node-version) with its bundled npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Save Markdown changes to preview them. Stop the server with Ctrl+C. To check the production site, use the following commands.

```sh
npm run build
npm run preview
```

Both `npm run build` and `npm run build:staging` write static HTML and optimised media to `dist/` and rebuild the MiniSearch index from the rendered pages. New and edited pages are included automatically. Run `npm test` for the search tests. Use the preview URL for search checks. The development server has no search index. Stop preview with Ctrl+C.

Starlight’s search box loads `/search/index.v1.json` on first use. Browsers can reuse the index for up to 24 hours. Search favours current guidance over discontinued pages and older releases. Keep release paths in the form `/guides/upgrades/v<major>-<minor>/` with an optional patch number. Version searches prefer an exact guide, then a guide for the same major and minor version.

Markdesk Beacon reads the same index and the legacy article ID map at `/search/articles.v1.json`. Each indexed page also has a JSON file with its `title` and full article HTML in `content`. For example, `/guides/import-export/network-sync/` has `/search/articles/guides/import-export/network-sync/index.json` and the homepage has `/search/articles/index.json`. Resolve links and images against the original page URL.

Keep direct dependencies pinned to exact versions and commit the matching `package-lock.json` when updating them. Leave `node_modules/`, `.astro/` and `dist/` out of Git.

## Create or edit a page in Pages CMS

Only the owner has access for now. Complete [editor setup](editor/README.md#shared-drafts-and-owner-access) once, then use **Edit shared drafts** in the self-hosted CMS. All branches are public. **Save** commits to the shared `drafts` branch. Other branches are read-only in the editor.

Open **Documentation** and follow the section and topic folders. Open a page to edit it or choose **New entry** in the folder where the article belongs. For a top-level article, choose **New entry** at the root of **Documentation**. Use existing folders only. The CMS shows **New folder**, but folder creation is disabled.

The first save uses the title for the filename and URL. Changing the title later leaves the URL intact. Add an optional description and page content. Start sections at **Heading 2** and keep existing link targets (anchors). Save as often as needed. Moving or deleting published pages requires Git.

### Add or replace a screenshot

**Uploads are public immediately, even if you cancel the edit.** Check the image and its metadata against the [screenshot checklist](migration/replacement-screenshots.md) first. Images in `src/assets/` are managed outside the CMS.

1. On a blank line, type `/` and choose **Image**. Upload a PNG, JPEG, GIF or WebP, select it and click **Select**.
2. Click the image, choose **ALT** (Image alt text), describe the screenshot and press Enter.
3. In a second tab on `drafts`, open **Media** in **List view**. Find the thumbnail and copy its full random filename, including the extension.
4. To let readers click to enlarge, select the image in the editor and choose **Link**. Enter `/downloads/` followed by the filename, for example `/downloads/a7b3.png`. Press Enter.
5. If replacing a screenshot, remove the old image from the article and save. The Media library allows uploads only. Published images stay in place.

### Review and publish

1. Open **Pending changes** on `drafts`. If prompted, choose **Update drafts from main** and review again. This brings changes into drafts without publishing. Resolve any merge conflict in Git.
2. Review the net changes since `main`, including any formatting changes from the first save and every new image, even unused uploads. Use **Edit article** to correct the text and fix any missing images or broken links. Save and **Refresh**.
3. Check the path of each new article. If misplaced, copy its content to a new entry in the right folder and fix any links. A publisher can choose **Discard article** and confirm the path to remove the unpublished copy from shared drafts. Its public history remains.
4. For a mistaken upload, follow the links under its filename to remove or replace the image and any links in changed articles. Save and **Refresh**. A publisher can then choose **Discard upload** and confirm that filename, even if its preview failed. **The file remains in public history.**
5. When all remaining previews load and everything is ready, choose **Publish whole batch to main** and confirm. The entire reviewed revision goes to `main` together. Later saves stay on `drafts`. If the branches changed or the result is unclear, refresh and review before trying again.
6. GitHub acceptance confirms the change on `main`. Article changes on `main` automatically trigger a separate staging build. [Build and preview](#run-locally) the accepted changes, [check the site](#review-before-sharing) and follow the separate [deployment guide](DEPLOYMENT.md).

## Maintain pages and navigation

1. Find the article in [routes.csv](migration/routes.csv) by `kind=article` and numeric `id`. Use its `markdown` path and `label`. Review later revisions against the existing Markdown and merge changes by hand. Several source rows can share one topic overview at `index.md`.
2. Write ordinary Markdown. Use the frontmatter `title` as the page heading and sidebar label, and `description` for a short summary. Start sections at `##`. Link to the site's root-relative paths with a final slash, for example [the backup guide](src/content/docs/guides/import-export/back-up-settings.md) uses `/guides/import-export/staging-to-live/`.
3. The file path sets the URL. Keep it stable when changing a title. For a move, update the route map, incoming links and redirects. Link new articles from their topic overview. The build appends unlisted articles to the sidebar in their topic, section or the root. Upgrade guides and Discontinued options keep only their overview links. To set a specific order, place the article slug in `astro.config.mjs` without leading or trailing slashes.
4. Pages CMS stores uploads in `public/downloads/`. For Astro optimisation, put approved images in `src/assets/` and link them with a relative Markdown path and descriptive alt text. Check both the visible image and metadata before adding it. Consult the [screenshot checklist](migration/replacement-screenshots.md) before replacing an omitted image. Keep excluded originals out of the repository. Everything in `public/` ships unchanged.

## Review before sharing

- Use only material cleared for public release. Keep private drafts, raw exports, private notes, customer data, keys and tokens outside the repository, including branches. Give AI tools only approved public material.
- Older Help Scout articles can be out of date. A human should check UI steps and labels in AI drafts and human edits against the released product. Verify version and plan requirements and overwrite warnings. Omit uncertain instructions and outdated screenshots. Review the diff and untracked files before committing.
- Build and preview. Follow the article from the sidebar on desktop and the menu on mobile. Reload its deep link directly. Check the heading order, images, cross-links and on-page anchors. Confirm the canonical URL matches the map.
- Press Ctrl+K (Cmd+K on macOS), search for `automatic network sync`, tab to the result and press Enter. Check that the correct article opens and that search and media requests stay on the local origin.
