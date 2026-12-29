---
title: "Migrate a site"
---

While [ShieldBACKUPS](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/) isn’t a dedicated migration tool, but it can be used effectively to migrate your WordPress site by providing clean, complete backups you can manually restore on your new host.

These are the steps to migrate your WordPress site using ShieldBACKUPS:

<a id="Step-1-Ensure-Backups-Are-Active-Ral2V"></a>

## Step 1: Ensure Backups Are Active

Before you begin migration process, make sure ShieldBACKUPS is activated and meet requirements on your current site. To do that, please [read this guide here](/guides/backups-and-restores/get-started-with-shieldbackups/).

Also, check [what's excluded from backup](/components/shieldbackups/backup-coverage/).

<a id="Step-2-Create-and-Download-a-Full-Backup-Manually-Y7tH_"></a>

## Step 2: Create and Download a Full Backup Manually

Once you've completed step #1, from within your ShieldPRO [Sites Manager page](https://getshieldsecurity.com/account/sites/),

1.  locate the site you want to migrate and view available backups
2.  click to request a ZIP download of the latest backup

You will receive an email when your ZIP file is ready.

<a id="Step-3-Upload-and-Extract-Backup-on-New-Host-_SyGO"></a>

## Step 3: Upload and Extract Backup on New Host

To move your site, firstly ensure that the server meets WordPress requirements (PHP version, MySQL, etc.) and then

1.  upload the downloaded ZIP file to your new hosting account
2.  extract the ZIP file using your hosting control panel (e.g., cPanel File Manager) or SSH (unzip command)
3.  after extraction, locate the **worpdrive** directory — it contains your site files and a .sql database export

<a id="Step-4-Import-the-Database-gAWUE"></a>

## Step 4: Import the Database

To restore your database:

1.  Use a tool like phpMyAdmin or WP-CLI on your new host.
2.  Import the .sql file located in the worpdrive directory.

Make sure the new host’s database settings match what’s in your _wp-config.php._

<a id="Step-5-Update-Site-Configuration-if-needed-Ytqx3"></a>

## Step 5: Update Site Configuration (if needed)

If your domain or URL has changed:

1.  Open wp-config.php and update any WP\_HOME or WP\_SITEURL values.
2.  Log in to the WordPress admin panel.
3.  Go to Settings > General and verify your site URL settings.
4.  Navigate to Settings > Permalinks, and click Save Changes to refresh permalinks.
5.  Perform a search-and-replace on the database if your domain changed (e.g., using WP-CLI or a plugin).

<a id="Step-6-Test-the-Migrated-Site-ttZfy"></a>

## Step 6: Test the Migrated Site

After migration, test your new site:

1.  Load pages, posts, and admin dashboard
2.  Check media, plugins, and themes
3.  Verify that links work and no resources are missing

<a id="Important-Notes-OBCgr"></a>

## Important Notes

-   ShieldBACKUPS is not a dedicated migration plugin. All migration steps must be completed manually.
-   If your backup exceeds the average site size of 10GB, backups may be paused per Shield Security’s [Fair Usage Policy](/components/shieldbackups/storage-and-retention/). Please [contact us directly here](/start-here/getting-help/contact-shieldpro-support/) if you manage exceptionally large sites.

<a id="Need-Help-b6JXw"></a>

## Need Help?

If you need any help or support with backups, don’t hesitate to [reach out to us](/start-here/getting-help/contact-shieldpro-support/).
