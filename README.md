# Shield Security documentation

The Shield Security documentation includes 358 articles, 34 topic overviews and a homepage. The Markdown in `src/content/docs/` is the source of truth for page content. See the [migration guide](migration/README.md) for the Help Scout mapping and import workflow. The [deployment guide](DEPLOYMENT.md) covers redirects and publishing.

## Run locally

Use Node.js 24 LTS with its bundled npm. From the repository root, run the following commands.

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

## Edit an existing page in Pages CMS

**[Editor staging](editor/README.md) is owner-only.** These steps apply once the plugin and shared drafts are set up. Editing access alone does not grant publishing rights.

1. Sign in and choose **Edit documentation drafts**. All saved work and uploads are public. Use only material cleared for release.
2. In **Documentation**, follow the section and topic folders to your page. Edit the title, optional description or page content. Start sections at **Heading 2**. Keep existing anchors. Ask a maintainer about new pages, URL changes or sidebar order.
3. Choose **Save** as often as needed. Saves update the shared draft without deploying. To undo your text changes, restore the original text and save again. Other people's changes may also be present.
4. Open **Pending changes**. Review every article, including formatting changes from the editor, and every image. **Edit article** takes you back to the draft. Unused uploads are included. Stop and ask a maintainer if anything should be removed.
5. If prompted, choose **Update drafts from main** and review again. A conflict needs a maintainer. Choose **Publish to staging** and confirm the entire shared batch. If anything changes, refresh and review again. Later saves appear in the next batch.
6. Choose **Refresh** to check documentation staging even when drafts are empty. Wait for **Verified on staging**, then check the page and search. **Publishing** means the run is active. **Unknown** can mean a delay, a skipped deployment or missing evidence. Refresh later and report persistent uncertainty.
7. For **Failed**, the revision may already be live if verification failed. Check current main and the last confirmed revision if available. Once a transient problem clears, choose **Retry deployment** and confirm the whole current revision. This excludes new drafts. Refresh to verify the result. Stop if you don't recognise the revision.

### Add or replace a screenshot

**Each upload is committed to the public branch immediately, even if you cancel the page edit.** Check the image and its metadata against the [screenshot checklist](migration/replacement-screenshots.md) first. Ask a maintainer about the three images in `src/assets/` or any image missing from the editor.

Open the file first and export a valid PNG, JPEG, GIF or WebP with the matching extension. Changing the filename alone does not convert an image. The limit is **4 MiB per upload**. The **8 MiB shared review limit** includes all uploads and both versions of each edited article. Check **Pending changes** before adding large images. If an invalid file or an oversized batch blocks review, stop uploading and ask a maintainer to correct drafts before refreshing.

1. On a blank line, type `/` and choose **Image**. Upload a new PNG, JPEG, GIF or WebP, then make sure the new image is selected and click **Select**.
2. Click the inserted image and choose **ALT** (Image alt text). Describe what the screenshot shows, replacing any filename. Press Enter.
3. Leave the edit open. Open the drafts project in a second tab. In **Media**, choose **List view** and find the new screenshot by its thumbnail. Note the full random filename, including its extension. If you can't identify it, ask the maintainer.
4. To let readers click to enlarge, return to the editor, select the new image and choose **Link**. Enter `/downloads/` followed by the new filename, for example `/downloads/a7b3.png`, without `public`. Press Enter.
5. If replacing a screenshot, remove only the old image from the page. Never replace, rename or delete shared files in **Media**.

### Maintainers

See [editor setup and recovery](editor/README.md) and the [deployment guide](DEPLOYMENT.md). Preserve the permanent shared branch. Resolve conflicts and unwanted uploads there without discarding others’ work. For published changes follow the reviewed revert and staging verification procedure.

## Maintain pages and navigation

1. Find the article in [routes.csv](migration/routes.csv) by `kind=article` and numeric `id`. Use its `markdown` path and `label`. Review later revisions against the existing Markdown and merge changes by hand. Several source rows can share one topic overview at `index.md`.
2. Write ordinary Markdown. Use the frontmatter `title` as the page heading and sidebar label, and `description` for a short summary. Start sections at `##`. Link to the site's root-relative paths with a final slash, for example [the backup guide](src/content/docs/guides/import-export/back-up-settings.md) uses `/guides/import-export/staging-to-live/`.
3. The file path sets the URL. Keep it stable when changing a title. For a move, update the route map, incoming links and redirects. Add new articles to the topic overview and place their slugs in `astro.config.mjs` in sidebar order. Use section, topic and page, without leading or trailing slashes on slugs.
4. Pages CMS stores uploads in `public/downloads/`. For Astro optimisation, put approved images in `src/assets/` and link them with a relative Markdown path and descriptive alt text. Check both the visible image and metadata before adding it. Consult the [screenshot checklist](migration/replacement-screenshots.md) before replacing an omitted image. Keep excluded originals out of the repository. Everything in `public/` ships unchanged.

## Review before sharing

- Use only material cleared for public release. Keep unpublished drafts, raw exports, private notes, customer data, keys and tokens outside the repository, including branches. Give AI tools only approved public material.
- Older Help Scout articles can be out of date. A human should check UI steps and labels in AI drafts and human edits against the released product. Verify version and plan requirements and overwrite warnings. Omit uncertain instructions and outdated screenshots. Review the diff and untracked files before committing.
- Build and preview. Follow the article from the sidebar on desktop and the menu on mobile. Reload its deep link directly. Check the heading order, images, cross-links and on-page anchors. Confirm the canonical URL matches the map.
- Press Ctrl+K (Cmd+K on macOS), search for `automatic network sync`, tab to the result and press Enter. Check that the correct article opens and that search and media requests stay on the local origin.
