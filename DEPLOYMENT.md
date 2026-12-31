# Deploy Shield documentation

Cloudflare Workers Static Assets serves only `dist/`, including the MiniSearch index and media. Each build generates [native 301 rules](https://developers.cloudflare.com/workers/static-assets/redirects/) from [the route map](migration/routes.csv). Update the CSV for legacy links. Only help-host paths redirect here. Internal destinations stay on the requested host.

## Prepare staging

Use a clean checkout of the reviewed Git commit and the Node.js 24 version in `.node-version` with its bundled npm. Confirm the revision with `git rev-parse HEAD` and a clean `git status --short`. Run commands from the repository root and stop on any failure.

Use `--env staging` for the dedicated staging Worker in [Wrangler config](wrangler.jsonc). Leave `CLOUDFLARE_ENV` unset and reserve `PRODUCTION_NAME` for the distinct production docs Worker.

```sh
npm ci
npm run build:staging
npx wrangler deploy --dry-run --strict --config ./wrangler.jsonc --env staging
```

For a local check, run `npx wrangler dev --local --ip 127.0.0.1 --config ./wrangler.jsonc --env staging` and stop with Ctrl+C. Astro preview alone does not exercise Cloudflare rules.

## Before any remote operation

Verify the intended Cloudflare account. For manual commands, set `CLOUDFLARE_ACCOUNT_ID` to its ID for that invocation or shell session only. Keep the ID and credentials out of the repository. Stop on any error, uncertainty or mismatch.

- **First deploy** — Immediately before publishing, prove the new name is unused in that account through the dashboard or a conclusive exact-name lookup. Stop on a collision. Never adopt an existing Worker. A dry run does not check availability and `--strict` cannot prevent overwriting an existing target.
- **Redeploy or rollback** — Pause automatic builds and let pending builds finish before a manual release or rollback. Match the Worker identity, account and exact name to the private record. Confirm the exact active version against that record for manual releases or the same Worker's Cloudflare deployment and build history for automated staging. If the page is unavailable, recovery can proceed once that version is independently confirmed.
- **Every deploy** — Publish only `dist/`, with no bindings, routes or secrets. Review the root config and dry run before manual deployment or connecting Workers Builds.

## Workers Builds for staging (pending activation)

Activation is on hold. Connecting can deploy immediately. Before connecting, confirm that `main` contains the reviewed build inputs and Wrangler configuration, `.github/workflows/docs-staging.yml` is absent and no earlier deployment automation is queued or running.

Verify that the selected Worker, [top-level `name`](https://developers.cloudflare.com/workers/ci-cd/builds/troubleshoot/#workers-name-requirement) and `env.staging.name` on `main` all match `shield-docs-stg-fbbbd993-5d47` in the private record. Confirm workers.dev only, previews off and no routes. With the old configuration, even `--env staging` can fall back to top-level settings. Cloudflare can override the configured name.

In [Workers Builds settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/), connect `FernleafSystems/shield-docs` with these settings. Install from the root lockfile including dev dependencies.

| Setting | Value |
| --- | --- |
| Production branch | `main` only. Disable non-production branch builds, including `drafts` and previews. |
| Root directory | `/` |
| Build command | `npm run build:staging` |
| Deploy command | `npx wrangler deploy --env staging --strict` |

Replace the default `*` in [watch paths](https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/) with these repository-relative includes. Leave excludes empty.

```text
src/*
public/*
migration/routes.csv
astro.config.mjs
build-redirects.mjs
build-search.mjs
package.json
package-lock.json
wrangler.jsonc
.node-version
```

Keep `editor/*` on the separate editor Worker. Editor-only pushes normally skip docs. Mixed pushes can build both. Cloudflare can bypass path filtering for empty pushes, changes to 3,000 or more files or batches of 20 or more commits.

After activation, use the staging Worker's deployment and build history to find the deployed `main` commit. Check the changed page on staging. Later editor-only commits can move `main` ahead.

For a transient failure, retry the failed build in Workers Builds only if its commit is still current on `main` and intended for staging. No new CMS publish is needed.

## Publish staging

Confirm the account already has a [workers.dev subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/). Stop if absent. Do not enable or change shared settings. Check that `dist/_headers` applies `X-Robots-Tag: noindex` to `/*`. Staging is public over HTTPS. [Noindex](https://developers.cloudflare.com/workers/static-assets/headers/) does not restrict access.

For manual staging deployment, run the remote checks above first.

```sh
npx wrangler deploy --strict --config ./wrangler.jsonc --env staging
```

Keep a private record outside the repository of the Worker identity, account and name, plus the version ID and Git revision of each manual deployment. Check the printed HTTPS URL before promoting.

- Open the homepage and a deep link. Check images, reload, search for `automatic network sync` and open the matching guide.
- Check both `/article/119-unblock` and `/article/119-unblock/` with a query. Expect one 301 to `/guides/regain-access/clear-an-ip-block-and-prevent-repeats/` on the same host with the query intact, then a 200. An unknown article should return the custom 404.
- Check `/sitemap.xml` redirects to `/sitemap-index.xml`. Sitemaps and canonical tags use the production help origin on both builds.
- Fetch a screenshot from `/downloads/` and a WebP image from `/_astro/` with a cross-origin `Origin` header. Expect `Access-Control-Allow-Origin: *` without credentials or the index’s 24-hour cache policy.
- Inspect page response headers. Expect `X-Robots-Tag: noindex` on staging and no such header in production.
- Fetch `/search/index.v1.json`, `/search/articles.v1.json` and `/search/articles/guides/import-export/network-sync/index.json` with an `Origin` from another site. Expect JSON with `Access-Control-Allow-Origin: *` and no credentials header. Only the index should return `Cache-Control: public, max-age=86400, must-revalidate` with a single `max-age`. Check the article title and full HTML body.

## Publish production

Production requires separate approval. Rebuild the same reviewed commit from a clean checkout. Never upload the staging build. Omitting `--name` targets staging and risks publishing an indexable production build there.

```sh
npm ci
npm run build
npx wrangler deploy --dry-run --strict --config ./wrangler.jsonc --name PRODUCTION_NAME
```

Confirm `dist/_headers` contains the search and image rules and no `X-Robots-Tag`. Apply all remote checks above to the distinct production docs Worker before publishing.

```sh
npx wrangler deploy --strict --config ./wrangler.jsonc --name PRODUCTION_NAME
```

Record the deployment and repeat the checks. The production build can be indexed on `workers.dev`. Resolve that exposure at cutover. DNS, custom domains and live traffic cutover are separate decisions.

## Roll back

Repeat the remote checks with `CLOUDFLARE_ACCOUNT_ID` set to the verified account. Use a specific known-good `VERSION_ID` from that same Worker. For staging, replace `--name WORKER_NAME` below with `--env staging`. For production, use the recorded Worker name. A first deployment has no earlier version to restore.

```sh
npx wrangler rollback VERSION_ID --config ./wrangler.jsonc --name WORKER_NAME
```

Confirm the [rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) only if the target and version match. Record the restored version and repeat the checks in a fresh browser session. Cached 301s may persist and browsers can reuse the previous search index for up to 24 hours. After a staging rollback, fix or revert the change on `main` before resuming automatic builds. Rehearse on staging after two deployments.
