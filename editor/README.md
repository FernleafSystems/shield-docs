# Shield docs editor

[Pages CMS](https://pagescms.org/docs/self-hosting/cloudflare/) runs on [the existing staging Worker](https://shield-docs-editor-test-be0aae-7c2d.fernleaf-systems-limited.workers.dev) with one D1 database for accounts, access and cache. GitHub holds the content and [editing configuration](../.pages.yml). **Only the owner may sign in.** Do not invite collaborators, change permissions, register another App or add hosts.

Each save or upload commits immediately. All branches of this public repository are public. Use a review branch and check the branch before every write. Once [docs staging](../DEPLOYMENT.md) is enabled, docs changes reaching main publish independently.

## Run locally

Keep `wrangler.jsonc` local. Never deploy it or run remote migrations from this checkout. Use Node.js 24 and npm in `editor/`. No cloud login or GitHub App is needed.

```sh
npm ci
npm run migrate:local
npm run build
npm run deploy:dry-run -- --strict
```

Set `LOCAL_ENV` to a private disposable file outside the checkout using an absolute path. Use one `NAME=value` per line with `BETTER_AUTH_URL=http://127.0.0.1:8787`, a random `BETTER_AUTH_SECRET` of at least 32 characters and dummy values for `GITHUB_APP_CLIENT_ID` and `GITHUB_APP_CLIENT_SECRET`.

```sh
npm run preview -- --port 8787 --env-file "$LOCAL_ENV"
```

Expect 200 from `/api/health` and `/sign-in`, and 401 from anonymous `/api/account/settings`. Stop before OAuth. Ctrl+C stops preview and retains local D1 in `.wrangler/state/`. Rebuild before previewing changes. Keep credentials and environment files outside all build directories. Vite can copy them to `dist/worker/.dev.vars`.

## Editor staging

[Editor staging](../.github/workflows/editor-staging.yml) builds on main pushes changing its own workflow or `editor/**`, including plugins, registration and the editor lockfile. It excludes `editor/README.md`, `editor/NOTES.md` and `editor/notes/`. Draft branches, articles, uploads, `.pages.yml` and docs retries do not trigger it. Mixed pushes can run both workflows.

**Deployment defaults to off.** One [queue](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) covers checkout of current main through verification. Close pushes can build the same revision. The event SHA may differ from the built SHA. For both push and manual runs, the deploy job rejects re-runs and compares the same release inputs at a fresh main checkout. Unrelated docs, README and notes changes can proceed without interrupting an editor release.

The Node 24 build runs `npm ci` and `pagescms build` in an isolated editor checkout. [The guard](staging.mjs) checks versions, migrations and local settings, then supplies a temporary Vite config with a synthetic D1 identity. It follows `.wrangler/deploy/config.json`, checks the generated Worker and assets, removes machine paths and inert defaults and dry-runs Wrangler. No cloud settings enter the build.

A fresh runner installs locked Wrangler without lifecycle scripts before downloading the artifact. The reviewed main guard checks the generated config, including the synthetic binding and migration settings, then restores the verified redirect. The D1 entry sent to Wrangler contains only the binding `DATABASE` and the protected ID, matching the dashboard format. Wrangler uploads the prebuilt modules without bundling. Both provisioning switches are off. [Required secret names](https://developers.cloudflare.com/workers/wrangler/configuration/#secrets-configuration-property) must already exist. No runtime values or secrets file are supplied. Only the publish step receives the Worker token. Its output is suppressed to protect identifiers. Use the built SHA in the Worker version message to reconcile releases privately.

### Before enabling

1. Keep the repository Actions variable `EDITOR_STAGING_ENABLED` absent or false. Review the pinned workflow on main and prove a matching push builds with deploy skipped. **Main writers can release code that reads D1 and runtime secrets.** Verify actual owner, repository, App and automation write paths, branch rules and bypasses. Require trusted review of deployment changes, including dependencies and workflows. Confirm CMS saves and uploads stay on review branches. Stop if an untrusted writer can reach main.
2. With separate editor approval, match the existing account, Worker identity, current version and last deployment source to the private release record. Stop on unreviewed dashboard changes or a script API upload and follow the conflict procedure below. Confirm the exact staging URL above, `workers_dev: true`, previews off, no routes, custom domains, competing deployers or extra resources. Match the sole `DATABASE` name and ID, migration history through `0003_admin_page_order.sql` and journal `__pagescms_core_d1_migrations`. The generated `ASSETS` binding serves the client. CI validates protected inputs and cannot prove live identity or schema.
3. Compare the private release's reviewed source, lockfile, patches, Pages CMS 3.12.0, Wrangler 4.171.0, compatibility date and flags, generated config and build outputs with a clean synthetic build. Account for paths, database placeholders and generated hashes. Resolve discrepancies before activation. **Stop before activation if [Better Auth 1.7.25](https://pagescms.org/docs/self-hosting/cloudflare/#troubleshoot-github-sign-in) or its patch state differs from the working private release.** npm ignores pnpm patches.
4. Verify the existing [GitHub App](https://pagescms.org/docs/self-hosting/github-app/) installation only covers this repo. Confirm the same origin for `BETTER_AUTH_URL`, OAuth callback `/api/auth/callback/github` and signed webhook `/api/webhook/github`. Privately verify all six `GITHUB_APP_*` secrets, stable `BETTER_AUTH_SECRET` and `CRYPTO_KEY`, and any existing admin settings and backups. Verify Pages CMS **Admin → Sign-in access** is restricted to the owner, including existing sessions. Stop on missing evidence or drift.
5. Create the GitHub environment `editor-staging` restricted to **branch main only**, no tags. Require a reviewer for rehearsal. Store only `CLOUDFLARE_ACCOUNT_ID`, `EDITOR_D1_ID` and `CLOUDFLARE_API_TOKEN` as environment secrets. Inspect the separate account-owned token's policy for Editor on this existing Worker alone. No docs, production, DNS or general D1 rights. Never widen access to resolve failures.
6. Drain old runs, set the repository variable to `true` and approve a fresh **Actions → Editor staging → Run workflow → main**. Remove the temporary approval only after a successful rehearsal and explicit approval for unattended releases. Keep the main restriction.

### Rehearse and recover

- Exercise an editor-only change, a mixed change, rapid pushes, draft saves, docs retries, failure and manual recovery. Check each workflow independently. Compare the built SHA, run, actual Worker version, bindings, secret names, endpoint, access settings and signed webhook delivery with the private record. Record results privately. Have the human owner sign in and open the existing project. No agent sign-in.
- The workflow retries public checks up to six times without repeating the upload. Health only checks database readiness. The sign-in page and anonymous 401 cannot prove owner access, schema compatibility or the live version.
- A failed build leaves the Worker unchanged. After an upload or smoke failure it may already be live. Verify actual state before retrying. For recovery, including [missed path events](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax-for-github-actions#git-diff-comparisons), start a fresh manual run on main. Artifacts expire after one day. Start a fresh run after expiry or if newer editor inputs supersede the build.
- Wrangler 4.171.0 with `--strict` stops after a script API upload and can stop on dashboard drift. Pause releases. Privately compare the live version, deployment source, code, bindings, secret names and settings with the approved release. Reconcile intentional changes in reviewed source. Resolve unexpected changes or an API handover through a separately approved private release before resuming. Never remove `--strict`, overwrite unknown changes or broaden permissions. Public errors distinguish known conflicts, missing secrets and authentication failures when possible. Other failures need private inspection.
- To pause, turn the switch off, clear waiting releases and let active uploads finish. Reverify the private record. For urgent recovery, [restore a known-good version](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) of that same Worker only after proving D1 and secrets are compatible. Recheck access and health. Merge a reviewed Git revert while paused, then resume with a fresh main run and repeat verification. Rehearse both steps after two controlled releases. Revert content separately.

### Upgrades and D1

Read the [release-specific upgrade instructions](https://pagescms.org/docs/self-hosting/upgrading/) first. Update exact pins and the lockfile, review new plugin migrations separately and repeat local tests. The guard hashes the installed core SQL filenames, contents and Drizzle journal. To test it in a disposable copy, run `node staging.mjs prepare`, add an SQL file under `node_modules/pagescms/drizzle/` and confirm the same command fails.

On a change, keep routine deployment paused. Pause edits, retain the prior release and secret backups, take a private D1 backup, record a [Time Travel bookmark](https://developers.cloudflare.com/d1/reference/time-travel/) and verify restore. With separate authorization and a verified private release copy, follow that version's migration and deployment order. Some releases require code first. Account for later writes before any restore. A Worker rollback does not undo schema changes. Update the reviewed migration digest and version checks only after confirming the target schema and recovery path. Verify the migration journal, health, owner access, project and webhook before resuming.
