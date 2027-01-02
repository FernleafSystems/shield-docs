---
title: "Scheduled and manual backups"
---

<a id="Setup--Configuration-BGy4E"></a>
<a id="setup--configuration"></a>

ShieldBACKUPS backs up your WordPress site automatically every day. Each backup covers your WordPress files and database, apart from [some exclusions](/components/shieldbackups/backup-coverage/). You can also request a manual backup from your ShieldPRO account, for example before a major change. Both need Shield 21.0 or later, the ShieldPRO [Plus plan](https://getshieldsecurity.com/pricing/) and [ShieldBACKUPS activated for the site](/guides/backups-and-restores/get-started-with-shieldbackups/).

<a id="Backup-Automation-Frequency-kEYvP"></a>

## Backup Automation Frequency

Automatic backups are scheduled to run **once every 24 hours**. You can’t change how often they run or choose the time.

The backup service must be able to reach your site. If your site is offline when the backup is due, that day’s automatic backup is skipped.

> **Note**: If once a day isn’t enough, [ask support](/start-here/getting-help/contact-shieldpro-support/) whether more frequent backups are available.

<a id="Backup-Retention--Storage-h5Svx"></a>

## Backup Retention & Storage

Backups are stored off-site, so you don’t need to connect your own cloud storage.

The [2025 launch article](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/) says every backup is kept for 7 days, then one a week for 12 weeks. Download a copy of any backup you need for more than 7 days, including manual ones, as it may not be kept as one of the weekly backups. See [Storage and retention](/components/shieldbackups/storage-and-retention/) for size limits and details.

<a id="Manual-Backups-Why-and-When-You-Should-Use-Them-qPc6q"></a>

## Manual Backups: Why and When You Should Use Them

Your latest automatic backup could be up to a day old, or older if a backup was skipped or failed. A manual backup captures your site’s current content before you change it.

<a id="Best-Practices-for-Manual-Backups-jepYl"></a>

### Best Practices for Manual Backups:

-   **Before making code changes:** If you’re planning to edit your site’s code (e.g., functions.php), request a backup and download its ZIP file first. You can then get the original file back if the change goes wrong.
-   **Before importing a large amount of content:** For example, blog posts, products or media.
-   **Before moving or migrating your site:** This includes switching hosts or domains. [Migrate a site](/guides/backups-and-restores/migrate-a-site/) covers when to take the backup.
-   **Before using restoration or migration tools:** These can overwrite the site’s current state.

<a id="How-To-Initiate-Manual-Backups-4blQi"></a>

### How To Initiate Manual Backups

You request manual backups in your ShieldPRO account. There’s no backup button in the Shield plugin or your WordPress dashboard.

**Request the backup**

1.  Log in to your ShieldPRO account and open [Sites Manager](https://getshieldsecurity.com/account/sites/).
2.  Find your site and check that its **Backups** column shows a **Manage** button. This means ShieldBACKUPS is enabled. If it isn’t, [activate it](/guides/backups-and-restores/get-started-with-shieldbackups/) first.
3.  Request a new backup for that site and note the time, so you can recognise it later. If you can’t find the option, [contact support](/start-here/getting-help/contact-shieldpro-support/).

**Confirm that it finished**

If your site runs a Shield version older than 22.3, check Sites Manager for a new successful backup.

On Shield 22.3 or later:

1.  In WordPress, open the Shield Dashboard and select **Shield Pro License** in Shield’s own sidebar.
2.  Find the **ShieldBACKUPS** card. If there’s no card, the site hasn’t recorded a backup yet. Reload the page later.
3.  Check that **Last Backup Started** is later than your request. If it isn’t, the card still shows an earlier backup.
4.  Check **Result** for the new backup:
    -   **Success**: the backup service reported that the backup finished.
    -   **In Progress**: the backup is still running. Reload the page later.
    -   **Failed**: follow [Troubleshoot backup errors](/guides/backups-and-restores/troubleshoot-backup-errors/).

Wait for the new backup to succeed before you make your change. If it hasn’t succeeded by the time you need to start, hold the change and [troubleshoot the backup](/guides/backups-and-restores/troubleshoot-backup-errors/). A successful result doesn’t prove that you can restore the site, so [test a backup](/guides/backups-and-restores/test-a-backup/) before you rely on it.

**Download a copy**

Creating a backup doesn’t download it. If you want your own copy, request the ZIP separately:

1.  In Sites Manager, find the site and request the ZIP for the successful backup you want. This can be a manual or an automatic backup.
2.  Check your account email for a download link. When the ZIP is ready, download it to a private location. The ZIP can contain personal data and database credentials, so keep it and any link confidential.

To recover a site from the ZIP, follow [Restore a site](/guides/backups-and-restores/restore-a-site/).

<a id="Need-Help-OpBKU"></a>

### Need Help?

If you need any help with backups, contact [our support team](/start-here/getting-help/contact-shieldpro-support/).
