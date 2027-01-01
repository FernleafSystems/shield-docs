---
title: "Restore a site"
---

You need a successful ShieldBACKUPS backup from before the problem. Activating backups now or [requesting a manual backup](/components/shieldbackups/scheduled-and-manual-backups/) can’t recover an earlier version. If there’s no suitable backup, ask your host about other copies.

A restore is manual. You, your host or your developer carry out the steps below. Choose what to recover.

1.  **Full Site Restoration** uses the backed-up WordPress files and database together. Choose this if both need recovering. It replaces the live site’s files and database. Check [what’s excluded](/components/shieldbackups/backup-coverage/).
2.  **Database-Only Restoration** uses the SQL export with your existing site files. Choose this if your files are sound and only the database needs recovering. It replaces the live database. Check that the WordPress, plugin and theme versions are compatible with the older database. If they aren’t or you’re unsure, ask your developer to supply compatible files before continuing. You’ll test those files and use the same ones on the live site.

**Before you start**, make sure you have access to your hosting files and database. A restore can overwrite newer work. Test on a separate site first. List the orders, edits and uploads added or changed on the live site since the backup. Keep adding to the list while you test, so you can carry them over later. If you’re recovering a live store, [protect newer orders and pause checkout and renewals](/components/shieldbackups/woocommerce-support/) now. Keep them paused until you’ve verified the live store.

If you suspect a hack, [isolate the site and investigate the compromise](/guides/backups-and-restores/plan-disaster-recovery/#2---Malware-Infection-zkz87) first. For [Multisite](/components/shieldbackups/multisite-support/), plan the restore with your network administrator.

<a id="Step-by-Step-Restoration-Process-fsWsD"></a>

## Step-by-Step Restoration Process

### Download and check the backup

1.  Log in to your ShieldPRO account [here](https://getshieldsecurity.com/account/).
2.  Open [Sites Manager](https://getshieldsecurity.com/account/sites/), find the site and choose a successful backup dated before the problem began.
3.  Request the ZIP for that backup. Check your account email for a download link. When the ZIP is ready, download it to a private location. Keep any download link confidential.
4.  Extract the ZIP in a private folder on your computer or a private server directory outside the web root. Locate the database export (`.sql`) and, for a full restore, the WordPress files. If there’s a `worpdrive` folder, check it for the SQL export. If you can’t identify the files you need, stop and ask support.

### Restore to an isolated site

Before copying files, put these safeguards in place. Ask your host for help if needed.

-   Use an empty test directory with its own address, separate from the live site. Block public access throughout testing. Don’t run WordPress there until you’ve configured and imported the test database.
-   Create an empty test database and a user limited to that database. Block the test site’s access to the live database without changing the live site’s access.
-   Block outgoing email and real payments from the test site. Ask your host to disable any scheduled server jobs (cron jobs) and, for a store, any scheduled renewals on that site throughout testing. You’ll disable WordPress scheduled jobs when you edit `wp-config.php` below.

Prepare the files for the test site.

-   **Full site** — Use just the WordPress files from the backup. Add any required files you backed up separately.
-   **Database only** — Use a copy of your existing site files, or the compatible files your developer supplied. Don’t copy any other WordPress files from the archive.

**For both restore types**, edit the copy of `wp-config.php` before uploading it. Replace the database host, name, user and password with the test database details. Check that `$table_prefix` matches the tables in the export. Never let the test copy connect to the live database. If `wp-config.php` is missing, ask your host or developer to recreate it for the test site.

In the same file, stop page visits from starting WordPress scheduled jobs by setting [`DISABLE_WP_CRON`](https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#disable-cron-and-cron-timeout) to `true`. If it isn’t already `true`, change the existing line or add `define( 'DISABLE_WP_CRON', true );` above the “stop editing” line. Note any change so you can undo it if you use this file on the live site.

1.  Transfer the prepared files to the test directory using SFTP or your host’s secure file manager.
2.  In [phpMyAdmin](https://www.phpmyadmin.net/), select the new, empty test database. Use **Import** to load the SQL export. If it’s too large to upload, ask your host to import it. Stop if the target is uncertain or the import reports errors.
3.  After import, confirm with your host that the test copy is isolated and uses only the test database. Don’t open it in a browser yet.
4.  [Change the backup URLs to the test URLs](#Handling-DomainURL-Changes-Post-Restore-KGzt_) on the test copy if they differ. Otherwise, the test copy can redirect you to the live site.
5.  Open the test address privately, sign in and check you’re still on the test site. Test pages, media and key features. Verify the records you wanted to recover. If checks fail, leave the live site untouched and review the errors with your host.

### Return to service

If you’re only testing a backup, stop here and remove your temporary copies.

If you’re unsure how to switch, ask your host or developer to handle the steps below, from closing the live site to reopening it. Give them the live and test addresses, the backup date and time, which restore you tested (full site or database only), any compatible files you used, any test-only settings you changed and your list of newer changes.

1.  Close the live site to everyone except those checking it. Pause edits, scheduled jobs, payments and outgoing email. Keep it closed until the checks below pass.
2.  Save a private copy of the current live files and database so you can roll back. If the originals are unavailable, ask your host about recovery options before proceeding.
3.  Complete your list of orders, edits and uploads added or changed on the live site since the backup, including during testing. For stores, match orders and refunds against payment records.
4.  Have your host copy the verified test database to a new database for the live site. Remove test entries from the new copy. Keep the test site disconnected from it.
5.  Ask your developer to merge the listed records you need into the prepared database, including the Media Library records for newer uploads. Check that each appears only once.
6.  Check that the site files you’ll use on the live site include the newer uploads and other files you need. If you suspect a hack, have a security specialist check the files before you copy them. If you’re replacing the live files, copy any missing ones from your rollback copy. If you’re keeping the live files, the uploads are already there, so don’t upload them again.
7.  Follow your host’s process to replace the live database with the prepared one. For a **full restore**, also replace the live WordPress files with the verified restored files. For a **database-only restore**, keep the existing live files unless you tested different compatible files. If you did, put those tested files in place. In every case, use the prepared live database’s host, name, user, password and table prefix in the live site’s `wp-config.php`. Remove any test credentials.
8.  If the restored addresses differ from the live ones, [update the URLs](#Handling-DomainURL-Changes-Post-Restore-KGzt_) on the live site before opening it in a browser.
9.  Confirm the live domain has a valid TLS certificate. Check HTTPS, sign-in, key pages, media and recent records.

If checks fail, keep the site closed and revert to a known safe copy with help from your host or developer if needed. If you suspect a hack, don’t use the rollback copy unless a security specialist has confirmed it’s clean.

Once checks pass, undo any test-only settings on the live site, such as payment test mode or a `DISABLE_WP_CRON` change you made for testing, then resume scheduled jobs, payments and email only on the verified live site. Reopen the site to visitors and resume checkout and renewals if applicable. Remove temporary archives, SQL exports and test copies. Retain your private rollback copy until you’re sure it’s no longer needed.

If you encounter any issues, feel free to reach out to [our support](/start-here/getting-help/contact-shieldpro-support/) for help.

<a id="Handling-DomainURL-Changes-Post-Restore-KGzt_"></a>

## Handling Domain/URL Changes Post-Restore

For a single WordPress site, follow these steps only when the address changes. During testing, work on the test copy and replace the backup address with the test address. When returning to service, work on the restored live site and replace any test or old address with the live address. For Multisite, ask your network administrator to handle URL changes.

1.  Before opening the site in a browser, confirm that `wp-config.php` points to the intended database. Update `WP_HOME` and `WP_SITEURL` if defined. These override the corresponding database settings.
2.  In that database’s options table (`wp_options` if your table prefix is `wp_`), set the `home` row to the address visitors use for this copy and the `siteurl` row to its WordPress installation address.
3.  Update URLs embedded in content and settings with a tool that handles serialised data. A plain SQL find and replace can damage that data. Ask your host or developer to do this if you don’t have a suitable tool, you’re unsure about the proposed changes or the new address contains the old one.
4.  If using [WP-CLI search-replace](https://developer.wordpress.org/cli/commands/search-replace/), run this preview from the WordPress directory of the site you’re updating. Replace `OLD_URL` with the address still embedded in the data and `NEW_URL` with its replacement. Include `https://` or `http://` and any site path.

    ```sh
    wp search-replace 'OLD_URL' 'NEW_URL' --dry-run --skip-columns=guid
    ```

    Check the proposed changes. If correct, run the same command in the same directory without `--dry-run`. Keep `--skip-columns=guid`.

5.  Sign in at the new address and check **Settings → General**. **WordPress Address (URL)** should point to the WordPress installation and **Site Address (URL)** to the public site.
6.  Go to **Settings → Permalinks** and click **Save Changes** to refresh permalinks. Check that links and media use the intended address.

For examples of restoration scenarios, see [Plan disaster recovery](/guides/backups-and-restores/plan-disaster-recovery/).
