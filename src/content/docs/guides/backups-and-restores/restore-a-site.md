---
title: "Restore a site"
---

You need a successful ShieldBACKUPS backup from before the problem. Activating backups now or [requesting a manual backup](/components/shieldbackups/scheduled-and-manual-backups/) can’t recover an earlier version. If there’s no suitable backup, ask your host about other copies.

A restore is manual. Choose what to recover.

1.  **Full Site Restoration** uses the backed-up WordPress files and database together. Check [what’s excluded](/components/shieldbackups/backup-coverage/).
2.  **Database-Only Restoration** uses the SQL export with your existing site files. Check that the WordPress, plugin and theme versions are compatible with the older database.

**Before you start**, make sure you have access to your hosting files and database. A restore can overwrite newer work. Before replacing anything, pause changes and save a private copy of the current files and database for rollback. If the originals are unavailable, ask your host about recovery options. For a live store recovery, [protect newer orders and pause checkout and renewals](/components/shieldbackups/woocommerce-support/).

If you suspect a hack, [isolate the site and investigate the compromise](/guides/backups-and-restores/plan-disaster-recovery/#2---Malware-Infection-zkz87) first. For [Multisite](/components/shieldbackups/multisite-support/), plan the restore with your network administrator.

<a id="Step-by-Step-Restoration-Process-fsWsD"></a>

## Step-by-Step Restoration Process

### Download and check the backup

1.  Log in to your ShieldPRO account [here](https://getshieldsecurity.com/account/).
2.  Open [Sites Manager](https://getshieldsecurity.com/account/sites/), find the site and check the dates and times of its available backups.
3.  Request the ZIP for the restore point you chose. Check your account email for a download link. When the ZIP is ready, download it to a private location. Keep any download link confidential.
4.  Extract the ZIP in a private directory outside the web root using a file manager or SSH. Locate the database export (`.sql`) and, for a full restore, the WordPress files. If there’s a `worpdrive` folder, check it for the SQL export. If you can’t identify the files you need, stop and ask support.

### Restore to an isolated site

Set up a private test site with a new, empty database and a database user limited to that database. Ask your host to help with these steps if needed.

1.  Keep WordPress from running on the test site until you’ve configured its database connection and imported the data.
2.  Block the test site from connecting to the live database. Leave the live site’s access unchanged.
3.  Keep outgoing email, payments and scheduled jobs disabled on the test site throughout testing. Resume them only on the verified live site.

-   **Full site** — Transfer just the WordPress files from the backup to the empty test site directory using SFTP or your host’s secure file manager. Add any required files you backed up separately.
-   **Database only** — Use a copy of your existing site files on the test site. Don’t copy any WordPress files from the archive.

If `wp-config.php` is missing, ask your host or developer to recreate it before continuing.

For either option, configure the test site’s `wp-config.php` with the new database host, name, user and password. Check that `$table_prefix` matches the tables in the export.

1.  In [phpMyAdmin](https://www.phpmyadmin.net/), confirm you’ve selected the new, empty database. Use **Import** to load the SQL export. If it’s too large to upload, ask your host to import it. Stop if the target is uncertain or the import reports errors.
2.  If the address differs, follow the [URL steps below](#Handling-DomainURL-Changes-Post-Restore-KGzt_) on the test copy. Check that you’re still on the test site when you sign in.
3.  Test pages, media, sign-in and key features. Verify the records you wanted to recover. If checks fail, leave the live site untouched and review the errors with your host.

### Return to service

If you’re only testing a backup, stop here and remove your temporary copies.

1.  Pause changes on the live site, including scheduled jobs.
2.  Confirm you have a current rollback copy if the original site is available.
3.  Reconcile newer records with the restored data, including changes made on the live site during testing.
4.  Replace any temporary URLs with the live URLs. Check the production database settings and remove test credentials.
5.  Confirm that the live domain has a valid TLS certificate.
6.  Switch to the verified files and database, or **only the verified database** for a database-only restore.
7.  Check HTTPS, sign-in, key pages and recent records before accepting changes.

If checks fail, keep the site closed and revert to a known safe copy with help from your host or developer if needed.

Resume scheduled jobs, payments and email only on the verified live site. Remove temporary archives, SQL exports and test copies. Retain your private rollback copy until you’re sure it’s no longer needed.

If you encounter any issues, feel free to reach out to [our support](/start-here/getting-help/contact-shieldpro-support/) for help.

<a id="Handling-DomainURL-Changes-Post-Restore-KGzt_"></a>

## Handling Domain/URL Changes Post-Restore

For a single WordPress site whose URL changes, update the destination before signing in. If the URL is unchanged, skip these steps.

1.  In the destination’s `wp-config.php`, update `WP_HOME` and `WP_SITEURL` if defined. These override the corresponding database settings.
2.  Update the destination database’s `home` and `siteurl` values. Use a tool that handles serialised data for embedded URLs. With [WP-CLI search-replace](https://developer.wordpress.org/cli/commands/search-replace/), preview the changes on the destination copy with `--dry-run --skip-columns=guid`. Check the target database and proposed changes. If correct, repeat the same command on the copy without `--dry-run`. Keep `--skip-columns=guid`.
3.  Sign in and check **Settings → General**. **WordPress Address (URL)** should point to the WordPress installation and **Site Address (URL)** to the public site.
4.  Go to **Settings → Permalinks** and click **Save Changes** to refresh permalinks. Check that links and media use the intended address.

For examples of restoration scenarios, see [Plan disaster recovery](/guides/backups-and-restores/plan-disaster-recovery/).
