# Shield docs editor

- **[Pages CMS 3.12.0](https://pagescms.org/docs/self-hosting/cloudflare/)** handles sign-in, article editing, media uploads and saving changes to GitHub using the [editing configuration](../.pages.yml).
- **Our [publishing plugin](publishing/server.ts)** allows new articles, article edits and new images on `drafts` only. **Pending changes** keeps review separate from saving so a publisher can check all edits and uploads together before [publishing the batch to `main`](../README.md#review-and-publish). Publishers can also sync from `main` or discard a new article or upload before publication.
- **GitHub** stores the articles, uploads and branch history. The existing GitHub App needs Contents read/write on `FernleafSystems/shield-docs` and branch rules allowing draft writes and fast-forward publication to `main`.
- **Cloudflare** runs the editor on its own Worker. One D1 database stores accounts, access settings and cache. The [static site](../DEPLOYMENT.md) builds and deploys separately.

## Shared drafts and owner access

[Edits and uploads](../README.md#create-or-edit-a-page-in-pages-cms) are public immediately on the persistent `drafts` branch. Keep its pending work intact.

**Owner only for now.** Sign-in defaults to open. Restrict **Admin → Sign-in access** to the owner's exact email, revoke other sessions and leave collaborators uninvited.

For future [collaborators without GitHub](https://pagescms.org/docs/guides/collaborators/), allow their email addresses and set up Google or email-code sign-in. You can add an address already verified in Pages CMS without sending email. Other addresses require an email provider for invitations. Google sign-in alone cannot send them.

Invited editors can save drafts. Publishing requires their verified email in `DOCS_PUBLISHERS`.

## Worker runtime settings

Store all 11 entries in [`secrets.required`](wrangler.jsonc) as encrypted Worker secrets, including identifiers. Leave dashboard build variables and build secrets empty. These are [Pages CMS settings](https://pagescms.org/docs/self-hosting/environment-variables/) except for our plugin's `DOCS_PUBLISHERS`.

| Setting type | What it does |
| --- | --- |
| Private email lists | `ADMIN_EMAILS` grants instance administration. Only repository users with a verified address in `DOCS_PUBLISHERS` can sync, discard or publish. Set both to the owner's verified sign-in email only. Neither controls sign-in. |
| Public identifiers | `BETTER_AUTH_URL` gives the editor origin for sign-in. `GITHUB_APP_NAME` is the App URL slug. `GITHUB_APP_CLIENT_ID` identifies the GitHub sign-in client. `GITHUB_APP_ID` identifies the App for repository access. |
| Stable secret keys | `BETTER_AUTH_SECRET` protects sessions and tokens. Changing it signs users out. `CRYPTO_KEY` encrypts stored GitHub credentials. Changing it can make them unreadable. |
| GitHub App secrets | `GITHUB_APP_CLIENT_SECRET` authenticates the sign-in client. `GITHUB_APP_PRIVATE_KEY` lets the App obtain repository access tokens. `GITHUB_APP_WEBHOOK_SECRET` verifies deliveries from GitHub. |

Keep `PAGESCMS_REQUIRE_ACCESS_POLICY="true"` as a separate Wrangler variable. Pages CMS must refuse to start without an access policy.

## Run locally

Run these commands from `editor/` with Node.js 24 and npm. Both `migrate:local` and `preview` use `--local` with [simulated D1 data](https://developers.cloudflare.com/d1/best-practices/local-development/) in `.wrangler/state/`. No cloud login or GitHub App is needed.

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

1. Verify the account, active Worker version and sole `DATABASE` binding against the private record. Match the [configured Worker name](https://developers.cloudflare.com/workers/ci-cd/builds/troubleshoot/#workers-name-requirement) and D1 name and ID in [wrangler.jsonc](wrangler.jsonc) to the selected staging Worker **shield-docs-editor-test-be0aae-7c2d** and its database. Confirm the existing workers.dev endpoint only, previews off and no routes or custom domains. Never create or adopt resources.
2. Verify D1 and settings backups, schema compatibility, owner access and the [Worker runtime settings](#worker-runtime-settings). Reject plaintext substitutes and preserve both stable keys and all six GitHub App values. Match `BETTER_AUTH_URL`, the [App](https://pagescms.org/docs/self-hosting/github-app/) callback `/api/auth/callback/github` and webhook `/api/webhook/github` to the editor origin. Stop on conflicting policy settings, missing evidence, drift or any provisioning prompt.
3. In [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/), connect only `FernleafSystems/shield-docs` using the approved least-privilege deployment token. Use the default Node.js 24 build image and npm with `editor/package-lock.json` and dev dependencies. Keep logs and build output private.

| Setting | Value |
| --- | --- |
| Production branch | `main` only. Disable all non-production branch builds, including `drafts` and previews. |
| Root directory | `/editor/` |
| Build command | `npm test && npm run build` |
| Deploy command | `npx wrangler deploy --strict` |

Replace the default `*` in [watch paths](https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/) with these repository-relative includes. Leave excludes empty.

```text
editor/package.json
editor/package-lock.json
editor/pagescms.config.ts
editor/wrangler.jsonc
editor/publishing/*
```

Docs, uploads and `.pages.yml` changes alone normally skip the editor. Mixed pushes may build both Workers. An ordinary CMS release of 20 or more commits can rebuild an unchanged editor despite watch paths. Cloudflare can also skip path filtering for empty pushes or changes to 3,000 or more files.

Workers Builds controls branch selection. An authenticated deploy from `editor/` targets staging by default. Reconcile any settings conflicts reported by `--strict` before retrying. Builds and deployments never run D1 migrations.

## Verify and recover

Use the Worker's Cloudflare build and deployment history to match each automatic version to its `main` commit. Retry a transient failure only if the commit is still current and intended on `main`.

At first activation, confirm the same Worker, D1 binding, policy and owner settings. Check `/api/health`, [GitHub sign-in](https://pagescms.org/docs/self-hosting/cloudflare/#troubleshoot-github-sign-in), draft-only editing, publisher access and webhook delivery before resuming edits. Record the first activation checks privately.

Before [upgrades](https://pagescms.org/docs/self-hosting/upgrading/), review the lockfile, Wrangler flags and core and plugin migrations. For schema changes, pause builds and edits **before merging**, drain jobs and repeat the identity checks. Back up D1 and settings, record a [Time Travel bookmark](https://developers.cloudflare.com/d1/reference/time-travel/) and plan recovery including later writes.

For schema upgrades only, obtain separate owner approval and verify the account and staging D1 binding. From `editor/` at the reviewed revision, run `npm ci`, then `npx pagescms migrate --remote` in the approved release order.

For owner-approved [rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/), pause builds and edits, drain jobs and repeat identity checks. Restore a known-good version of the same Worker compatible with current D1, secrets and policy. Worker rollback leaves D1 and Git content unchanged. Fix or revert `main` and repeat verification before resuming.
