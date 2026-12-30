# Deploy Shield documentation

Cloudflare Workers Static Assets serves only `dist/`, including Pagefind and media. Each build generates [native 301 rules](https://developers.cloudflare.com/workers/static-assets/redirects/) from [the route map](migration/routes.csv). Update the CSV for legacy links. Only help-host paths redirect here. Internal destinations stay on the requested host.

## Prepare staging

Use a clean checkout of the reviewed Git commit and Node.js 24 LTS with npm. Confirm the revision with `git rev-parse HEAD` and a clean `git status --short`. Run commands from the repository root and stop on any failure.

Replace the name placeholders with distinct names for the dedicated staging and production docs Workers.

```sh
npm ci
npm run build:staging
npx wrangler deploy --dry-run --strict --config ./wrangler.jsonc --name STAGING_NAME
```

For a local check, run `npx wrangler dev --local --ip 127.0.0.1 --config ./wrangler.jsonc --name STAGING_NAME` and stop with Ctrl+C. Astro preview alone does not exercise Cloudflare rules.

## Before any remote operation

Verify the intended Cloudflare account and set `CLOUDFLARE_ACCOUNT_ID` to its ID for that invocation or shell session only. Keep the ID and credentials out of the repository. Stop on any error, uncertainty or mismatch.

- **First deploy** — Immediately before publishing, prove the new name is unused in that account through the dashboard or a conclusive exact-name lookup. Stop on a collision. Never adopt an existing Worker. A dry run does not check availability and `--strict` cannot prevent overwriting an existing target.
- **Redeploy or rollback** — Match the docs-only Worker's identity, account, exact name and current version to the deployment record for that environment. Stop on drift or a missing record.
- **Every deploy** — Check the root config and dry run. Publish only `dist/`, with no bindings, routes or secrets.

## Publish staging

Confirm the account already has a [workers.dev subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/). Stop if absent. Do not enable or change shared settings. Check that `dist/_headers` applies `X-Robots-Tag: noindex` to `/*`. Staging is public over HTTPS. [Noindex](https://developers.cloudflare.com/workers/static-assets/headers/) does not restrict access.

Run the remote checks above before publishing.

```sh
npx wrangler deploy --strict --config ./wrangler.jsonc --name STAGING_NAME
```

Record the Worker identity, account, name, deployed version ID and Git revision outside the repository. Check the printed HTTPS URL before promoting.

- Open the homepage and a deep link. Check images, reload, search for `automatic network sync` and open the matching guide.
- Check both `/article/119-unblock` and `/article/119-unblock/` with a query. Expect one 301 to `/guides/regain-access/clear-an-ip-block-and-prevent-repeats/` on the same host with the query intact, then a 200. An unknown article should return the custom 404.
- Check `/sitemap.xml` redirects to `/sitemap-index.xml`. Sitemaps and canonical tags use the production help origin on both builds.
- Inspect page response headers. Expect `X-Robots-Tag: noindex` on staging and no such header in production.

## Publish production

Production requires separate approval. Rebuild the same reviewed commit from a clean checkout. Never upload the staging build.

```sh
npm ci
npm run build
npx wrangler deploy --dry-run --strict --config ./wrangler.jsonc --name PRODUCTION_NAME
```

Confirm `dist/_headers` is absent. Apply all remote checks above to the distinct production docs Worker before publishing.

```sh
npx wrangler deploy --strict --config ./wrangler.jsonc --name PRODUCTION_NAME
```

Record the deployment and repeat the checks. The production build can be indexed on `workers.dev`. Resolve that exposure at cutover. DNS, custom domains and live traffic cutover are separate decisions.

## Roll back

Repeat the remote checks with `CLOUDFLARE_ACCOUNT_ID` set to the verified account. Use the recorded `WORKER_NAME` and a specific known-good `VERSION_ID` from that same Worker. A first deployment has no earlier version to restore.

```sh
npx wrangler rollback VERSION_ID --config ./wrangler.jsonc --name WORKER_NAME
```

Confirm the [rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) only if the target and version match. Record the restored version and repeat the checks in a fresh browser session. Cached 301s may persist. Rehearse on staging after two deployments.
