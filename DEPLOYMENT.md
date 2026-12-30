# Deploy Shield documentation

Cloudflare Workers Static Assets serves only `dist/`, including Pagefind and media. Each build generates [native 301 rules](https://developers.cloudflare.com/workers/static-assets/redirects/) from [the route map](migration/routes.csv). Update the CSV for legacy links. Only help-host paths redirect here. Internal destinations stay on the requested host.

## Docs staging

[Docs staging](.github/workflows/docs-staging.yml) targets only [the existing staging Worker](https://shield-docs-stg-fbbbd993-5d47.fernleaf-systems-limited.workers.dev). It is public. `X-Robots-Tag: noindex` discourages indexing and provides no access control. The editor Worker, previews, production, DNS and custom domains are outside this workflow.

**Deployment is off by default.** With the repository variable `DOCS_STAGING_ENABLED` absent or false, matching events build and check the site without publishing. Once enabled, a push to `main` touching any listed input publishes the entire current site. This includes Markdown, media, site code, the route map, build scripts, root dependencies, tool pins, Wrangler config and the workflow itself. Draft branches, editor-only changes, `.pages.yml` and planning files do not trigger publishing. Mixed pushes do. Path filters limit frequency only. Anyone who can change trusted main can affect a release.

One [queue](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) covers checkout through HTTPS checks. Each run checks out current main after acquiring its slot. Close pushes can build the same revision. The Node 24 build uses the root lockfile without deployment credentials. A fresh runner checks the static artifact again and runs [Cloudflare's action](https://github.com/cloudflare/wrangler-action) with fixed settings, no repository checkout and no binding provisioning. Keep the workflow's Wrangler version and asset settings aligned with `package.json` and `wrangler.jsonc`. The build rejects drift.

### Activate in stages

1. Leave the switch off. Review the workflow and its pinned commits on main. Confirm a matching main push builds successfully with deployment skipped. Verify the real CMS save, upload and publish identities and permissions. Keep untrusted writers off main and restrict the CMS to the permanent drafts branch. Preserve trusted owner access where appropriate. Grant no blanket App bypass. **Wait for draft-only CMS saves and uploads to be demonstrated**, including attempts to select main.
2. Match the existing account, Worker name, identity and current version against the private staging record. Confirm the expected `workers.dev` endpoint, no routes, bindings or other deployment sources, and permission to disable version previews. Stop on drift. Verify an account-owned token's policy grants Editor on this one existing Worker only. Check scope by inspection without writes to other targets. Never broaden permissions to fix a failed run.
3. Create the GitHub environment `docs-staging` with selected deployment branches restricted to branch `main` only, no tags. Put `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` only in that environment's secrets. Keep values and the identity record private. Require an environment reviewer during rehearsal.
4. Drain old runs. Set the **repository** Actions variable `DOCS_STAGING_ENABLED` to `true` only after those checks. Approve a fresh manual run on main and rehearse below. Remove the temporary approval requirement for unattended publishing only after successful rehearsal. Keep the branch restriction. To pause, turn the switch off, inspect queued and waiting runs and let an active upload finish before intervening.

### Status and retry

Approved publishers use **Pending changes** in [Pages CMS](README.md#edit-an-existing-page-in-pages-cms) to verify or retry a failed release. The checks below are for maintainer recovery.

Use **Actions → Docs staging → Run workflow → main** for recovery, including skipped pushes (GitHub path filters have [diff limits](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax-for-github-actions#git-diff-comparisons)). Start a fresh run. When deployment is enabled, re-running old jobs fails before deployment. No ref or target inputs are accepted.

The publishing App can [dispatch](https://docs.github.com/en/rest/repos/repos#create-a-repository-dispatch-event) with its existing Contents write permission. Confirm the failed publication still belongs on main, refresh the full current main SHA, then POST to `/repos/FernleafSystems/shield-docs/dispatches` with exactly this body, replacing the placeholder.

```json
{"event_type":"docs-staging-retry","client_payload":{"expected_sha":"<40 lowercase hex characters>"}}
```

The payload must contain only `expected_sha`. The workflow checks it against the checkout and rechecks main immediately before retry deployment. If main moved, review the change before requesting a new retry. A 204 means accepted only. This event must never trigger an editor release.

- Read [workflow runs](https://api.github.com/repos/FernleafSystems/shield-docs/actions/workflows/docs-staging.yml/runs) and the run's `jobs_url`. Use status and conclusion, the `Build staging <sha>` step and the `Deploy staging <sha>` job. The event's `head_sha` can differ from the checkout. A skipped deployment or successful build alone proves nothing about publication.
- Read `/release.json?check=<unique value>` over staging HTTPS without caching. Expect `Cache-Control: no-store` and `{"revision":"<built SHA>"}`. Compare the marker and successful deployment with the intended publication. An unrelated editor-only main change needs no new release. If a later revision was built, verify ancestry and the relevant files before claiming the article is live. Show unknown if the evidence is missing, inaccessible or inconsistent.
- A failed build leaves staging unchanged. After an upload or smoke failure, inspect the marker, run summary and actual Worker version before retrying. The upload may already be live. The workflow retries the entire HTTPS check up to six times in total without repeating the upload. Record the verified version and revision privately after each release.

### Rehearse on staging

Use a controlled docs change and a separate Git revert. Confirm editor-only, planning and draft changes skip the workflow, mixed pushes build, consecutive releases finish in order and a real GitHub App fast-forward triggers a main push. Exercise a failed build, a successful retry without a new merge after a transient failure, and rejection of a stale retry. Verify the status after an unrelated editor commit. Check the public workflow API and uncached marker from the editor Worker, including its routing. Record the runs, revisions and versions. Rehearse rollback and Git revert together after two releases.

- Check the actual job names and conclusions after a failed build and after cancellation, including whether GitHub returns the skipped deployment with an empty or unresolved revision. Confirm a successful build with deployment disabled offers no retry.
- Rehearse **Update drafts from main** after a workflow-file edit. If GitHub denies the sync, ask a maintainer to merge main into drafts and review again. Do not expand App permissions.
- Open the homepage and a deep link. Check images, reload, search for `automatic network sync` and open the matching guide.
- Check both `/article/119-unblock` and `/article/119-unblock/` with a query. Expect one 301 to `/guides/regain-access/clear-an-ip-block-and-prevent-repeats/` on the same host with the query intact, then a 200. An unknown article should return the custom 404.
- Check `/sitemap.xml` redirects to `/sitemap-index.xml`. Sitemaps and canonical tags use the production help origin on both builds.
- Inspect page response headers. Expect `X-Robots-Tag: noindex` on staging and no such header in production.

## Check locally

Use a clean checkout of the reviewed Git commit and Node.js 24 LTS with npm. Confirm the revision with `git rev-parse HEAD` and a clean `git status --short`. Run commands from the repository root and stop on any failure.

For staging, use the existing name `shield-docs-stg-fbbbd993-5d47` in place of `STAGING_NAME`. Keep production separate.

```sh
npm ci
npm run build:staging
npx wrangler deploy --dry-run --strict --no-autoconfig --experimental-provision=false --experimental-auto-create=false --config ./wrangler.jsonc --name STAGING_NAME
```

For a local check, run `npx wrangler dev --local --ip 127.0.0.1 --config ./wrangler.jsonc --name STAGING_NAME` and stop with Ctrl+C. Astro preview alone does not exercise Cloudflare rules.

## Before manual remote operations

Verify the intended Cloudflare account and set `CLOUDFLARE_ACCOUNT_ID` to its ID for that invocation or shell session only. Keep the ID and credentials out of the repository. Stop on any error, uncertainty or mismatch.

- **First deploy** — Immediately before publishing, prove the new name is unused in that account through the dashboard or a conclusive exact-name lookup. Stop on a collision. Never adopt an existing Worker. A dry run does not check availability and `--strict` cannot prevent overwriting an existing target.
- **Redeploy or rollback** — Match the docs-only Worker's identity, account, exact name and current version to the deployment record for that environment. Stop on drift or a missing record.
- **Every deploy** — Check the root config and dry run. Publish only `dist/`, with no bindings, routes or secrets.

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

For staging, pause deployment and drain the queue first. Prepare a reviewed Git revert of the bad change, including media. If immediate recovery is needed, restore the known-good version below. Verify its marker and site, then merge the revert while paused. Resume with a fresh manual main run and confirm the new revision. A Worker rollback alone leaves the bad source on main.

Repeat the remote checks with `CLOUDFLARE_ACCOUNT_ID` set to the verified account. Use the recorded `WORKER_NAME` and a specific known-good `VERSION_ID` from that same Worker. A first deployment has no earlier version to restore.

```sh
npx wrangler rollback VERSION_ID --config ./wrangler.jsonc --name WORKER_NAME
```

Confirm the [rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) only if the target and version match. Record the restored version and repeat the checks in a fresh browser session. Cached 301s may persist. Rehearse on staging after two deployments.
