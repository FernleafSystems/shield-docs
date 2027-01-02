---
title: "Check scheduled update jobs"
---

If automatic updates aren't running, your site's scheduled jobs may have stopped. WordPress, not Shield, installs automatic updates. It starts them with its own scheduler, called WP-Cron. Shield's scheduled scans and WordPress scheduled posts use WP-Cron too, so they can also stop.

## 1 - Check that scheduled jobs are running

1. Go to **Shield → Configure → [Debug Info](/components/tools/open-debug-info/)**.
2. Under **Recent Events Log**, find **Test Cron Run**. Shield records it once a day, when its own daily job runs.
   - **A time within the last day or so** means WP-Cron ran Shield's job then. It doesn't show that WordPress ran or installed an update.
   - **An older time or "Not yet recorded"** means Shield's job hasn't run recently. If you've just installed Shield, allow a day for the first run.
3. In WordPress, open **Tools → Site Health → Status** and find the result for scheduled events. Look under **Passed tests** too.
   - **Scheduled events are running** means no jobs are overdue.
   - **A scheduled event is late** or **A scheduled event has failed** means a job is overdue. The details name one overdue job, but there may be others.

If **Test Cron Run** is recent and Site Health says scheduled events are running, go to [section 2](#2---your-automatic-updates-are-still-not-running). Otherwise, continue below.

WP-Cron normally runs when someone visits your site, so jobs can run late on a quiet site. Visit a few pages, wait a few minutes and repeat both checks. If they now pass, allow a day for the update to install. If it doesn't, go to section 2.

If either check still shows a problem, check these causes, or ask your host to:

- `DISABLE_WP_CRON` is set to `true` in `wp-config.php`, but no [server cron job](https://developer.wordpress.org/plugins/cron/hooking-wp-cron-into-the-system-task-scheduler/) runs WP-Cron instead.
- Your site can't connect to itself. WordPress normally starts WP-Cron by sending a request to its own site. See [Fix failed loopback requests](/guides/scan-results/fix-failed-loopback-requests/).

If you fix either cause, repeat both checks. If neither is the cause and Site Health still names a late or failed job, send its name to your host and ask them to check the error logs. If it's `wp_version_check`, automatic updates are affected, because that job starts them. If Site Health shows no late or failed jobs, go to section 2.

<a id="2---Your-automatic-updates-are-still-not-running-vw-DV"></a>

## 2 - Your automatic updates are still not running...

If scheduled jobs are running, check whether a setting is holding the update back:

- **WordPress:** On the **Plugins** screen, or in the theme's details under **Appearance → Themes**, **Enable auto-updates** means they're off for that item. Select it to turn them on. On multisite, use the **Automatic Updates** column on the **Plugins** and **Themes** screens in **Network Admin**. For WordPress itself, see [Update WordPress core automatically](/guides/installation/update-wordpress-core-automatically/).
- **Shield:** [**Update Delay**](/components/scans/update-delay/) (ShieldPRO) postpones automatic updates for WordPress, plugins and themes. [**Self AutoUpdate**](/components/general-settings/shield-automatic-updates/) controls Shield's own updates, which wait at least five days by default. If either setting is delaying an update, wait or install it yourself. If **Self AutoUpdate** is **Disabled**, you'll need to update Shield yourself.
- **`wp-config.php`:** Look for the settings described in [Configuring Automatic Background Updates](https://developer.wordpress.org/advanced-administration/upgrade/upgrading/#configuring-automatic-background-updates).
- **Another plugin or your theme:** Either can turn off automatic updates. To test this, disable the plugin or switch the theme you suspect on a staging copy of your site. Visit the staging site so its scheduled jobs can run, allow a day, then see whether the update installs.

For other causes, continue from step 4 of [Diagnose a site that will not auto-update](/guides/installation/diagnose-a-site-that-will-not-auto-update/).
