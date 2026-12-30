# Shield docs editor

[Pages CMS 3.12.0](https://pagescms.org/docs/self-hosting/cloudflare/) runs on its own Worker. One D1 database stores accounts, access settings and cache. GitHub holds the articles, uploads and [editing configuration](../.pages.yml). The [static site](../DEPLOYMENT.md) builds and deploys separately.

## Shared drafts and owner access

[Edits and uploads](../README.md#edit-an-existing-page-in-pages-cms) are public immediately on the persistent `drafts` branch. Keep its pending work intact. The existing GitHub App needs Contents read/write on `FernleafSystems/shield-docs` and branch rules allowing draft writes and fast-forward publication of the reviewed batch to `main`.

- Keep **Admin → Sign-in access** restricted to the owner's exact email. Revoke any other sessions and leave collaborators uninvited. Sign-in defaults to open.
- Keep `ADMIN_EMAILS` and `DOCS_PUBLISHERS` private on the Worker, both set only to the owner's verified Pages CMS sign-in email. The first grants instance administration. The second permits sync, discard and publish for verified repository users. Neither restricts sign-in.
- Keep `PAGESCMS_REQUIRE_ACCESS_POLICY="true"` effective with the [publishing plugin](publishing/server.ts). Pages CMS must refuse startup without a policy. The policy limits edits to existing articles and new image uploads on `drafts`.

## Run locally

Use Node.js 24 and npm in `editor/` with CI, Cloudflare overrides and app secrets unset. Pages CMS uses [wrangler.local.jsonc](wrangler.local.jsonc) for local builds and migrations with disposable `pagescms-local` D1. The [Workers Builds config](wrangler.jsonc) has an entry point only in `env.staging`. No cloud login or GitHub App is needed.

```sh
npm ci
npm test
npm run migrate:local
npm run build
npm run deploy:dry-run -- --strict
```

Set `LOCAL_ENV` to the absolute path of a private file outside the checkout. Use one `NAME=value` per line with `BETTER_AUTH_URL=http://127.0.0.1:8787`, a random `BETTER_AUTH_SECRET` of at least 32 characters and dummy `GITHUB_APP_CLIENT_ID` and `GITHUB_APP_CLIENT_SECRET` values.

```sh
npm run preview -- --port 8787 --env-file "$LOCAL_ENV"
```

Check `/api/health` and the GitHub button at `/sign-in`. Stop before OAuth. Ctrl+C retains local D1 in `.wrangler/state/`. Rebuild before previewing changes. Keep environment files outside the project because builds can copy them to `dist/worker/.dev.vars`.

## Workers Builds for the existing editor (pending activation)

**Activation is on hold. Connecting can deploy immediately.** Before connecting, pause edits. Confirm `main` contains the reviewed editor inputs below, `.github/workflows/editor-staging.yml` is absent and all earlier deployment jobs have drained. Review all changes reaching `main` because watch paths do not limit permissions.

1. Match the Cloudflare account, Worker identity and sole `DATABASE` D1 name and ID to the private record. Check the active version against that record before first activation. Match `env.staging.compatibility_flags` to the existing Worker. Check both the [top-level `name`](https://developers.cloudflare.com/workers/ci-cd/builds/troubleshoot/#workers-name-requirement) and `env.staging.name` against the selected Worker **shield-docs-editor-test-be0aae-7c2d**. Wrangler can override the name in CI. Confirm the existing workers.dev endpoint only, previews off and no routes or custom domains. Never create or adopt resources.
2. Verify D1 and settings backups, schema compatibility and owner access. Before connecting, confirm every entry in [`env.staging.secrets.required`](wrangler.jsonc) is an encrypted Worker secret. Plaintext variables do not satisfy this requirement. Preserve the stable auth and encryption keys and all six GitHub App values. Match `BETTER_AUTH_URL`, the [App](https://pagescms.org/docs/self-hosting/github-app/) callback `/api/auth/callback/github` and webhook `/api/webhook/github` to the editor origin. Stop on conflicting policy settings, missing evidence, drift or any provisioning prompt.
3. In [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/), connect only `FernleafSystems/shield-docs` using the approved least-privilege deployment token. Leave runtime settings on the Worker. Keep logs and build output private.

| Setting | Value |
| --- | --- |
| Production branch | `main` only. Disable all non-production branch builds, including `drafts` and previews. |
| Root directory | `/editor/` |
| Install | `NODE_VERSION=24`. Use npm with `editor/package-lock.json` and dev dependencies included. |
| Only build secret | `EDITOR_D1_ID` copied from the verified existing `DATABASE` binding |
| Build command | `npm test && CLOUDFLARE_ENV=staging npm run build` |
| Deploy command | `./node_modules/.bin/wrangler deploy --strict --keep-vars --no-autoconfig --experimental-provision=false` |

Replace the default `*` in [watch paths](https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/) with these repository-relative includes. Leave excludes empty.

```text
editor/package.json
editor/package-lock.json
editor/pagescms.config.ts
editor/wrangler.jsonc
editor/publishing/*
```

Docs, uploads and `.pages.yml` changes alone normally skip the editor. Mixed pushes may build both Workers. An ordinary CMS release of 20 or more commits can rebuild an unchanged editor despite watch paths. Cloudflare can also skip path filtering for empty pushes or changes to 3,000 or more files.

[Pages CMS config](pagescms.config.ts) adds the private D1 ID to an ignored Wrangler input. Keep `wrangler.jsonc` valid JSON. [Vite selects staging at build time](https://developers.cloudflare.com/workers/vite-plugin/reference/cloudflare-environments/). Let Wrangler follow `.wrangler/deploy/config.json` to the generated Worker config without `--env` or `--config`. Keep both `--keep-vars` and `--strict`. `--keep-vars` preserves dashboard variables but does not override `--strict`. Reconcile conflicting dashboard settings with the reviewed config before retrying. Keep provisioning disabled. Routine builds never run migrations.

## Verify and recover

Use the Worker's Cloudflare build and deployment history to match each automatic version to its `main` commit. Retry a transient failure only if the commit is still current and intended on `main`.

At first activation, confirm the same Worker, D1 binding, policy and owner settings. Check `/api/health`, [GitHub sign-in](https://pagescms.org/docs/self-hosting/cloudflare/#troubleshoot-github-sign-in), draft-only editing, publisher access and webhook delivery before resuming edits. Record the first activation checks privately.

Before [upgrades](https://pagescms.org/docs/self-hosting/upgrading/), review the lockfile, Wrangler flags and core and plugin migrations. For schema changes, pause builds and edits **before merging**, drain jobs and repeat the identity checks. Back up D1 and settings, record a [Time Travel bookmark](https://developers.cloudflare.com/d1/reference/time-travel/) and plan recovery including later writes.

Only with separate owner approval, use a clean private copy of the reviewed editor with the verified D1 name and ID on the `DATABASE` binding in `wrangler.local.jsonc` in place of `pagescms-local`. Preserve migration settings. Verify the account, set `CLOUDFLARE_ACCOUNT_ID` for that session, leave `CLOUDFLARE_ENV` unset and run `npm ci` then `npx pagescms migrate --remote` in the approved release order.

For owner-approved [rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/), pause builds and edits, drain jobs and repeat identity checks. Restore a known-good version of the same Worker compatible with current D1, secrets and policy. Worker rollback leaves D1 and Git content unchanged. Fix or revert `main` and repeat verification before resuming.
