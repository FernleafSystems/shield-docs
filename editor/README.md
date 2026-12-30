# Shield docs editor

[Pages CMS](https://pagescms.org/docs/self-hosting/cloudflare/) runs on a separate Worker with one D1 database for accounts, collaborator access and cache. GitHub holds the content and [editing configuration](../.pages.yml). Astro and Pagefind work independently.

[Edit and review shared drafts](../README.md#edit-an-existing-page-in-pages-cms) in the self-hosted editor. Saves and uploads are public immediately on `drafts`. Publishing accepts the whole batch into `main`. The website still requires a separately approved [manual deployment](../DEPLOYMENT.md).

## Shared drafts and owner access

- Before editing, ensure `FernleafSystems/shield-docs` has a persistent `drafts` branch with the reviewed [configuration](../.pages.yml). Create it from `main` once if missing. If it already exists, review its pending work before using it. The GitHub App needs Contents read/write and branch rules that allow it to update `drafts` and fast-forward `main`.
- Keep `PAGESCMS_REQUIRE_ACCESS_POLICY` set to `"true"` in the Worker config. Pages CMS 3.12.0 then refuses to start without an access policy. The publishing plugin limits edits to existing articles and new images on `drafts`. The native collection and media settings disable page creation, renaming and deletion and restrict uploads to randomly named PNG, JPEG, GIF or WebP files.
- In the private `APP_ENV` file, set both `ADMIN_EMAILS` and `DOCS_PUBLISHERS` to the owner's verified Pages CMS sign-in email only. The former grants instance administration. Only repository users whose verified email appears in the comma-separated `DOCS_PUBLISHERS` list can sync, discard new draft uploads or publish. An empty or missing list grants nobody access to those actions. A future invited collaborator could publish without Admin or GitHub access if explicitly listed.
- Keep access owner-only during setup. Sign-in defaults to open. At first sign-in, set **Admin → Sign-in access** to the owner's exact email only, revoke any other existing sessions and leave collaborators uninvited. Neither environment list restricts sign-in.

## Tracked `editor/` is LOCAL ONLY

**Never deploy or run remote migrations from this checkout.**

Use Node.js 24 LTS and npm in `editor/`. No cloud login or GitHub App is needed.

```sh
npm ci
npm run migrate:local
npm run build
npm run deploy:dry-run -- --strict
```

Set `LOCAL_ENV` to the absolute path of a private disposable file outside the checkout. Use one `NAME=value` per line with `BETTER_AUTH_URL=http://127.0.0.1:8787`, a random `BETTER_AUTH_SECRET` of at least 32 characters and dummy values for `GITHUB_APP_CLIENT_ID` and `GITHUB_APP_CLIENT_SECRET`.

```sh
npm run preview -- --port 8787 --env-file "$LOCAL_ENV"
```

Check `/api/health` and the GitHub button at `/sign-in`. Stop before OAuth. Ctrl+C stops preview and retains local D1 in `.wrangler/state/`. Rebuild before previewing changes. Keep environment files out of the build directory. The build can copy them to `dist/worker/.dev.vars`.

## Before any remote action

Public docs staging approval covers only the static site. Editor infrastructure and releases, GitHub App registration and installation, and domain/DNS changes each need separate explicit approval. Apply the [account and identity safeguards](../DEPLOYMENT.md#before-any-remote-operation) to the editor. Never use the static site's commands or targets here.

- Use a fresh interactive shell. Clear inherited app secrets (including `GITHUB_APP_*`, `BETTER_AUTH_*` and `CRYPTO_KEY`) and Cloudflare environment or config overrides. Verify the intended Cloudflare account independently, set `CLOUDFLARE_ACCOUNT_ID` explicitly for this session only and confirm it matches the authenticated account before each operation.
- **Before creating anything**, prove the exact Worker name and D1 name are unused in that account and the hostname is free in the intended zone. Check existing custom domains, DNS records and Worker routes, including wildcards. Recheck availability immediately before each creation. Never take over an existing resource.
- **As resources are created**, keep a private record of the account, Worker name and ID, deployed version ID, Git revision, D1 name and ID, hostname and GitHub App identity. Update it after each change. For subsequent releases and recovery, match the live resources and current version against that record first.
- **Stop** on any error, ambiguity, collision, missing evidence, drift, takeover prompt or unexpected request to bind or provision resources. A dry run and `--strict` cannot prove a name is free.

## First setup on Workers Paid

1. Copy the reviewed `pagescms.config.ts`, `wrangler.jsonc`, `package.json`, `package-lock.json` and entire `publishing/` directory from `editor/` into a clean private directory outside Git. Preserve their relative paths. Run `npm ci` there. Keep credentials and environment files outside both projects and away from builds and untrusted branches. Never put secrets on command lines or in the public repository.
2. In the private `wrangler.jsonc`, use the verified new Worker name. Set `workers_dev: false` and `preview_urls: false` to disable the default endpoint and version previews. Omit routes and custom domains entirely. The external HTTPS origin belongs in authentication settings.
3. With infrastructure approval, create one editor-only D1 database in the verified account. Confirm its name and ID in the dashboard. Set both `database_name` and `database_id` explicitly on the sole `DATABASE` binding, preserving the migration directory and table. Never proceed with `pagescms-local`, a missing database or an unverified ID.
4. Set `EDITOR_URL` to the planned external HTTPS origin and `APP_ENV` to a new private file path outside both projects. Preview the [GitHub App](https://pagescms.org/docs/self-hosting/github-app/) manifest offline.

   ```sh
   npm run setup:github-app -- --org FernleafSystems --base-url "$EDITOR_URL" --output file --env "$APP_ENV" --dry-run
   ```

5. Only with GitHub App approval, repeat without `--dry-run` using a local browser. Choose owner-only installation and disable templates. Verify the OAuth callback `/api/auth/callback/github`, setup path `/` and signed webhook `/api/webhook/github` on that origin. Upstream recommends disabling user token expiry. Before installation, remove Actions permission and `workflow_run`. Keep Contents read/write, Metadata and account email read, plus `push`, `delete`, `repository` and `installation_target`. Leave Administration and repository creation off. Install only on **FernleafSystems/shield-docs**.
6. Verify the complete [settings](https://pagescms.org/docs/self-hosting/environment-variables/) in the trusted `APP_ENV` file. Include `BETTER_AUTH_URL` matching `EDITOR_URL`, all six `GITHUB_APP_*` values and independent, stable `BETTER_AUTH_SECRET` and `CRYPTO_KEY`. Include the [owner settings](#shared-drafts-and-owner-access). Back up the settings securely.

## Release from the private copy only

Run `npm run build` then `npx wrangler deploy --dry-run --strict --experimental-provision=false`. Follow `.wrangler/deploy/config.json` to the fresh Vite-generated Worker config under `dist/`. Let Wrangler use that redirect for both deploy commands. Never force `--config` to the source file.

**Immediately before each command below**, repeat the remote checks. Compare the source config used for migration, generated deploy config and dry run against the approved Worker and live editor D1 name and ID. Confirm one `DATABASE` binding, `workers_dev` and `preview_urls` both false and no declared routes or domains. On first deploy, reconfirm the Worker name is still unused.

1. With migration approval, run `npx pagescms migrate --remote`. Confirm only the verified D1 target and check success.
2. With release approval, run `npx wrangler deploy --strict --experimental-provision=false --secrets-file "$APP_ENV"`. This disables binding provisioning in Wrangler 4.171.0. `--experimental-auto-create=false` alone can still create named resources. Always verify the binding independently.
3. Record and verify the deployed Worker ID, version and D1 binding. **Domain and DNS changes require separate explicit approval.** For first attachment, recheck hostname availability, then attach the domain to the verified new Worker in the dashboard only. Review DNS changes before confirming. Stop on any conflict or takeover prompt. On later releases, verify the existing attachment.
4. Verify health, GitHub sign-in, project access and webhook delivery. Better Auth 1.7.25 can omit `User-Agent` on Workers during GitHub code exchange and refresh. Check live sign-in before rollout and follow [upstream troubleshooting](https://pagescms.org/docs/self-hosting/cloudflare/#troubleshoot-github-sign-in) if affected. npm ignores the documented pnpm patch.
5. Verify the settings backup before cleanup. Remove only your own temporary plaintext and build copies.

## Updates and recovery

Check [upgrade notes](https://pagescms.org/docs/self-hosting/upgrading/), pin compatible packages, refresh the lockfile and repeat local checks. Keep Wrangler aligned with the Pages CMS Vite plugin and recheck the deployment flags after upgrades. Pause edits, retain the previous release and secrets, take a private D1 backup and record a [Time Travel bookmark](https://developers.cloudflare.com/d1/reference/time-travel/) before migration. Test recovery. For approved rollback, repeat the remote checks, verify the recorded known-good version belongs to the same Worker and restore it with compatible D1 state, accounting for later writes. Recheck health and access. Revert content separately in Git.
