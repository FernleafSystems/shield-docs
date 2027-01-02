---
title: "Troubleshoot backup errors"
---

The ShieldBACKUPS service starts each backup by sending requests to the Shield plugin on your site. If a backup has failed, stalled or not run, start with the last backup's status. If a backup succeeded but the restore has gone wrong, go to [Restoration Errors](#Restoration-Errors-giE-M).

## Check the last backup

ShieldBACKUPS needs the [ShieldPRO Plus plan](https://getshieldsecurity.com/pricing/). The ShieldBACKUPS card, the backup events and the WP-CLI commands on this page need Shield 22.3 or later. If your version is older, update Shield and allow up to a day for the next backup before using these checks.

In WordPress, open the Shield Dashboard and select **Shield Pro License** in Shield's own sidebar. Look for the ShieldBACKUPS card, which shows **Last Backup Started**, **Last Backup Finished**, **Result** and **Duration**.

If the sidebar shows **Upgrade to Shield Pro** in place of **Shield Pro License**, Pro is off and the site can't answer backup requests. [Activate your license](/start-here/shieldpro/activate-a-license/) first.

| What you see | What it means | What to do |
| --- | --- | --- |
| No card, with Shield 22.3 or later and Pro active | This site has no backup on record. | [Check why no backup has started](#no-new-backup-has-started). |
| **Last Backup Started** is more than a day old | The latest daily backup hasn't started. The **Result** is for an older backup. | [Check why no backup has started](#no-new-backup-has-started). |
| **In Progress** | The backup started and Shield hasn't been told it has finished. | Wait, then reload the page. If it's still unfinished after 8 hours, Shield marks it as **Failed**. |
| **Failed** | The service reported a failure, or the backup didn't finish within 8 hours. | [Find out why it failed](#Backup-Failed-Solutions-lCd7s). |
| **Success** with a recent date | The service reported that the backup finished. | [Test the backup](/guides/backups-and-restores/test-a-backup/) to check that you can use it. |

If your plan includes [WP-CLI commands](/guides/developer-guides/use-wp-cli-commands/), you can run this from your WordPress directory instead:

```sh
wp shield backups status
```

It shows the same details, plus whether backups are switched on for this site (`Backups`) and whether the backup service has paused them (`Remote pause`). If they're off or paused, see [Check for refused requests](#check-for-refused-requests) for what to do.

## No new backup has started

Work through these checks in order. Once you've fixed a problem, [confirm that backups work again](#confirm-that-backups-work-again).

1.  **Is ShieldBACKUPS enabled?** Find the site in [Sites Manager](https://getshieldsecurity.com/account/sites/). A **Manage** button in the **Backups** column means it's enabled. If there isn't one, follow the [requirements and activation steps](/guides/backups-and-restores/get-started-with-shieldbackups/). Don't disable and re-enable ShieldBACKUPS as a fix. Disabling it permanently deletes that site's backups.
2.  **Did Shield refuse the request?** [Check for refused requests](#check-for-refused-requests).
3.  **Can the backup service reach your site?** [Check that your site can be reached](#check-that-your-site-can-be-reached).
4.  **Do your sites average more than the size limit?** If they do, backups may be paused, and Shield doesn't show this. Check the [backup size limits](/components/shieldbackups/storage-and-retention/#Backup-Size--Limits-mN0Kw).

If you still can't find the cause, [contact support](#Need-Help-How-to-Contact-Our-Support-with-Debug-Data-BUjka).

### Check for refused requests

Open **Investigate → WP Activity Log** and look around the time the backup should have run. Automatic backups run once a day. If you don't know the time, check the last day or two.

| Event | What it means | What to do |
| --- | --- | --- |
| **Backup Request Refused: Backups Off** | Backups are switched off in Shield on this site. This switch is separate from enabling ShieldBACKUPS in Sites Manager, and using it doesn't delete backups. | Find out whether someone did this on purpose. To switch them back on, run `wp shield backups on`. There's no switch in the dashboard, so contact support if you can't use WP-CLI. |
| **Backup Request Refused: Backups Paused** | The backup service has paused backups for all sites, not just yours. | You can't lift this from WordPress. Ask support why and when backups will resume. |
| **Backup Request Refused: Unknown IP** | The request had the correct backup key, which Shield uses to check that a request is genuine, but Shield didn't recognise its IP address. The key may have been exposed. | Don't add an exception for that address. [Report it to support](/components/shieldbackups/backup-ip-addresses/) promptly. |

If there's no refusal, continue with the next check. The request may have been blocked before it reached Shield.

### Check that your site can be reached

1.  Open your site's `https://` address in a private browser window, on a different network if you can. It should load without a certificate warning or a password prompt from your server. ShieldBACKUPS needs a valid TLS (SSL) certificate.
2.  If the site is offline, in maintenance mode or behind a server password, restore normal access before you try another backup.
3.  If it loads normally, a firewall could still be blocking the backup service. [Ask your host to check for a block](/components/shieldbackups/backup-ip-addresses/) at the backup time. Don't turn the firewall off.

<a id="Backup-Failed-Solutions-lCd7s"></a>

## "Backup Failed" Solutions

Note the **Last Backup Started** and **Last Backup Finished** times. First, [check for refused requests](#check-for-refused-requests) between them, as a refusal can also stop a backup that's already running. Then [check that your site can be reached](#check-that-your-site-can-be-reached).

If neither explains the failure, [find your server's error logs](/start-here/getting-help/find-the-error-logs/), or ask your host for them. Where to look depends on **Duration**:

-   **Under 8 hours**: look for errors between the start and finish times.
-   **8 hours or more**: the backup stalled, and **Last Backup Finished** is only when Shield marked it as failed. Start with errors soon after **Last Backup Started**.

Use the section below that matches what you find. After any fix, [confirm that backups work again](#confirm-that-backups-work-again). If nothing matches, leave your server settings alone and [contact support](#Need-Help-How-to-Contact-Our-Support-with-Debug-Data-BUjka).

<a id="1-Server-Timeouts-Wi5tI"></a>

### 1) Server Timeouts

Look for either of these at the time of the backup:

-   A PHP error such as `Maximum execution time of 30 seconds exceeded`.
-   A 504 or other timeout error on a request whose address contains `worpdrive` (spelled this way). Shield's backup requests use that name.

Send the error to your host and ask which limit was reached and why. Shield splits a backup into many short requests, so a longer `max_execution_time` may not help. Change it only if your host confirms that's the limit being reached.

<a id="2-Permission-Issues-mQrFN"></a>

### 2) Permission Issues

Look for `Permission denied`, `No space left on device` or a similar error about reading or writing a file.

Ask your host to correct the ownership or permissions of the file or folder named in the error, or to free up disk space. Don't reset permissions across the whole site. The right values depend on your server.

## Confirm that backups work again

1.  [Request a manual backup](/components/shieldbackups/scheduled-and-manual-backups/#How-To-Initiate-Manual-Backups-4blQi) from your ShieldPRO account, or wait for the next daily backup.
2.  [Check the last backup](#check-the-last-backup) again. **Last Backup Started** should be later than your fix and **Result** should be **Success**.
3.  [Test the new backup](/guides/backups-and-restores/test-a-backup/). **Success** doesn't prove that you can restore from it.
4.  Check the status again the next day to make sure the daily backup ran too.

If the new backup fails or doesn't start, [contact support](#Need-Help-How-to-Contact-Our-Support-with-Debug-Data-BUjka) with the times of the backups you've tried.

<a id="Restoration-Errors-giE-M"></a>

## Restoration Errors

Don't try out fixes on your live site. [Restore the backup to an isolated test site](/guides/backups-and-restores/restore-a-site/#restore-to-an-isolated-site), then use the checks below there. Once the test site works, follow [Return to service](/guides/backups-and-restores/restore-a-site/#return-to-service) to restore the live site. If your live site is already affected, stop making changes and ask your host to help you return to a working copy.

If a restore or database import stops with an error, don't continue. Note the exact error and the step you reached, then ask your host or support.

If files or records are missing, check [what backups leave out](/components/shieldbackups/backup-coverage/).

<a id="1-Plugin-or-Theme-Conflicts--4aWTl"></a>

### 1) Plugin or Theme Conflicts

If the restored test site shows an error, check its error logs for the name of a plugin or theme. Disable that plugin or switch to another theme on the test site, then reload the page. If the error goes away, ask the plugin or theme's developer for a compatible version before you restore the live site.

<a id="2-Version-Compatibility--PMY8Q"></a>

### 2) Version Compatibility

Errors can appear if you restore only the database and your current WordPress, plugin or theme files are newer than the backup. On the test site, try the files and database from the same backup together. If that works, the versions are the likely cause. You can restore both together, but you'll lose any changes made to the files since that backup. If you need to keep the newer files, ask your developer or host which ones will work with the older database.

Also check that the test server's PHP version suits the restored WordPress, plugins and theme.

<a id="3-Clear-Cache-jxt-m"></a>

### 3) Clear Cache

Cached pages and files from before the restore can conflict with the restored site. After any restore, clear the site's caching plugin, server and CDN caches. Then reload the page in a private browser window.

<a id="Need-Help-How-to-Contact-Our-Support-with-Debug-Data-BUjka"></a>

## Need Help? How to Contact Our Support with Debug Data

If you can't fix the problem, send [our support team](/start-here/getting-help/contact-shieldpro-support/) the details below.

<a id="1-Gather-Logs-and-Screenshots-iU8xd"></a>

### 1) Gather Logs and Screenshots

-   A screenshot of the ShieldBACKUPS card, or the output of `wp shield backups status`.
-   Any backup events from the WP Activity Log, with their exact times.
-   The server error log lines from the time of the backup, not the whole log.
-   For a restore, a screenshot of the error and the step you reached.

Before you send anything, remove passwords, keys, email addresses and other personal details. Never send `wp-config.php`, a backup ZIP or its download link.

<a id="2-Provide-a-Clear-Description-q7eAR"></a>

### 2) Provide a Clear Description

-   Your site's URL.
-   When the backup or restore ran, with the time zone.
-   Whether it was a daily backup, a manual backup or a restore.
-   The exact error message, and when backups last worked.
-   What you've already checked or changed, and recent changes to your hosting, firewall, plugins or theme.
