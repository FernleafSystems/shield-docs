---
title: "Migrate a site"
---

You can use a [ShieldBACKUPS](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/) archive to move WordPress manually. You’ll need access to both hosts, the new database and your domain’s DNS settings. For [Multisite](/components/shieldbackups/multisite-support/), plan the move with your network administrator.

<a id="Step-1-Ensure-Backups-Are-Active-Ral2V"></a>

## Step 1: Ensure Backups Are Active

Check the [ShieldBACKUPS requirements and activation steps](/guides/backups-and-restores/get-started-with-shieldbackups/) on the current site. Review [what’s excluded from the backup](/components/shieldbackups/backup-coverage/) and copy any essential excluded files separately.

Review [ShieldBACKUPS storage and limits](/components/shieldbackups/storage-and-retention/) before moving a large site. Please [contact us directly here](/start-here/getting-help/contact-shieldpro-support/) if you manage exceptionally large sites.

Confirm the new host supports your WordPress, PHP and database versions. Arrange a private destination with an empty site directory and a separate, empty database. Keep the original site intact and record its DNS settings so you can switch back.

<a id="Step-2-Create-and-Download-a-Full-Backup-Manually-Y7tH_"></a>

## Step 2: Create and Download a Full Backup Manually

1.  Pause edits, orders and scheduled changes on the old site while keeping it reachable by ShieldBACKUPS. For a store, [plan how to preserve orders and reconcile payments](/components/shieldbackups/woocommerce-support/). If you can’t pause changes throughout the move, plan a final transfer of new data before switching.
2.  Find the site in your ShieldPRO [Sites Manager](https://getshieldsecurity.com/account/sites/) and [request a manual backup](/components/shieldbackups/scheduled-and-manual-backups/).
3.  Confirm the new backup succeeded. In WordPress, search Shield for `License` and open the licence activation page. Check **Last Backup Started**, **Last Backup Finished** and **Result** for the new run. Proceed only when the result is **Success**. If the backup fails or you can’t confirm it, stop and [troubleshoot](/guides/backups-and-restores/troubleshoot-backup-errors/).
4.  Request the ZIP for that backup in Sites Manager. Check your account email for a download link. When the ZIP is ready, download it privately and keep any link confidential.

<a id="Step-3-Upload-and-Extract-Backup-on-New-Host-_SyGO"></a>

## Step 3: Upload and Extract Backup on New Host

1.  Use SFTP or your host’s secure file manager to upload the ZIP to a private directory outside the web root. Extract it there using the file manager or SSH.
2.  Locate the WordPress files and database export (`.sql`). If there’s a `worpdrive` folder, check it for the export. If anything is missing, stop and check with support.
3.  Before copying the site files, isolate the new site. Ask your host to help with these steps if needed.

    -   Keep WordPress from running on the new site until you’ve configured its database connection and imported the data.
    -   Block the new site from connecting to the original database. Leave the original site’s access unchanged.
    -   Keep outgoing email, payments and scheduled jobs disabled on the new site throughout testing. Resume them only on the verified live site.

4.  Copy only the site files into the empty destination directory and add any required files you saved separately. Keep the ZIP and SQL export out of the web root.

<a id="Step-4-Import-the-Database-gAWUE"></a>

## Step 4: Import the Database

1.  Locate `wp-config.php` on the new host. If it’s missing, ask your host or developer to recreate it before continuing.
2.  Set the new database host, name, username and password. Restrict that database user to the new database.
3.  Check that `$table_prefix` matches the exported tables.
4.  Verify that the target is the new, empty database. Stop if you’re unsure.
5.  Import the SQL export with phpMyAdmin or [WP-CLI](https://developer.wordpress.org/cli/commands/db/import/). If it’s too large to upload, ask your host to import it. Stop if the import reports errors.

<a id="Step-5-Update-Site-Configuration-if-needed-Ytqx3"></a>

## Step 5: Update Site Configuration (if needed)

If the domain or URL changes, [update the destination URLs](/guides/backups-and-restores/restore-a-site/#Handling-DomainURL-Changes-Post-Restore-KGzt_) before signing in. Check any `WP_HOME` and `WP_SITEURL` values in `wp-config.php` as well as the URLs in the new database. After signing in, verify **Settings → General**, then go to **Settings → Permalinks** and click **Save Changes**.

Arrange a valid TLS certificate for the live domain on the new host before switching traffic.

<a id="Step-6-Test-the-Migrated-Site-ttZfy"></a>

## Step 6: Test the Migrated Site

Test the new site privately before switching traffic, using your host’s preview if available.

1.  Load pages, posts, and admin dashboard
2.  Check media, plugins, and themes
3.  Verify that links work and no resources are missing

### Switch traffic to the new site

1.  Pause any remaining edits, orders and scheduled changes on the old site.
2.  If anything changed since the backup, ask your host to transfer those changes while preserving the destination’s database settings. Alternatively, repeat Steps 2–5 above and the Step 6 tests with a fresh backup, a new empty directory and a new empty database. Leave both existing copies intact.
3.  Recheck the destination URLs, latest records and key pages. Keep traffic on the old site if anything is missing.
4.  Point the domain to the new host. Keep the old site read-only with scheduled jobs paused.
5.  Verify HTTPS and key pages on the live domain before accepting changes.

If checks fail, preserve and reconcile any orders or edits the new site has accepted. Then use the saved DNS settings to switch traffic back.

Resume changes, payments, email and scheduled jobs only on the verified live site. Remove temporary ZIP files and SQL exports from both hosts after verification.

If the URL changed, check the new URL in Sites Manager. [Activate your ShieldPRO licence](/start-here/shieldpro/activate-a-license/) and [enable ShieldBACKUPS](/guides/backups-and-restores/get-started-with-shieldbackups/) for that URL if needed. Confirm that a backup completes successfully after the move.

<a id="Important-Notes-OBCgr"></a>

## Important Notes

-   ShieldBACKUPS is not a dedicated migration plugin. All migration steps must be completed manually.

<a id="Need-Help-b6JXw"></a>

## Need Help?

If you need any help or support with backups, don’t hesitate to [reach out to us](/start-here/getting-help/contact-shieldpro-support/).
