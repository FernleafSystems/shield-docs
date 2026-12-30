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

**[Editor staging](editor/README.md) is owner-only.** The invitation and sharing instructions below apply only to a future approved collaborator setup.

### Support agents

You need an invitation and a review branch link from a maintainer. You can edit without GitHub repository access, Git commands or Markdown.

1. Open the link and sign in using the method your maintainer provided. **Check that the branch name matches the one they sent before every upload or save. Never use `main`.** If unsure, stop and ask the maintainer. All branches are public.
2. Open **Documentation** and follow the section and topic folders to your page. Edit the title, optional description or page content. Start sections at **Heading 2**. Leave existing link targets (anchors) in place. Ask the maintainer about new pages, URL changes or sidebar order.
3. Follow the screenshot steps below if needed. Check the branch again, click **Save** and tell the maintainer which page and images changed. If you want to discard a change, tell them about any uploads too.

### Add or replace a screenshot

**Each upload is committed to the public branch immediately, even if you cancel the page edit.** Check the image and its metadata against the [screenshot checklist](migration/replacement-screenshots.md) first. Ask a maintainer about the three images in `src/assets/` or any image missing from the editor.

1. On a blank line, type `/` and choose **Image**. Check the branch, upload a new PNG, JPEG, GIF or WebP, then make sure the new image is selected and click **Select**.
2. Click the inserted image and choose **ALT** (Image alt text). Describe what the screenshot shows, replacing any filename. Press Enter.
3. Leave the edit open. Open the same branch link in a second tab. In **Media**, choose **List view** and find the new screenshot by its thumbnail. Note the full random filename, including its extension. If you can't identify it, ask the maintainer.
4. To let readers click to enlarge, return to the editor, select the new image and choose **Link**. Enter `/downloads/` followed by the new filename, for example `/downloads/a7b3.png`, without `public`. Press Enter.
5. If replacing a screenshot, remove only the old image from the page. Never replace, rename or delete shared files in **Media**.

### Maintainers

1. Follow the [editor setup and access guide](editor/README.md). Create a fresh branch from `main`, open the `shield-docs` project on that branch in Pages CMS and share its link and branch name with the invited agent.
2. Open a pull request to `main` covering the page and any uploads. The first save can reformat existing content. Review the full diff and resolve unexpected changes to shared files before merging.
3. [Build and preview locally](#run-locally). Check the rendered page, formatting, anchors, click-to-enlarge links and search as described [below](#review-before-sharing). After approval, merge to `main` and [verify the staging deployment](DEPLOYMENT.md). Review branch saves never deploy. Once enabled, docs changes on main publish automatically to staging.

To discard unmerged work, close any pull request and delete the review branch, even for an upload alone. After merge, use **Revert** on the merged pull request in GitHub or prepare a reversal manually. Verify the new pull request undoes both the page change and any uploads, then review, merge and verify the restored staging site.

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
