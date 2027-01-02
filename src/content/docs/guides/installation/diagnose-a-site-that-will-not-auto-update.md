---
title: "Diagnose a site that will not auto-update"
---

If an available update isn't installing by itself, work through these checks in order. When you find a cause, fix it, then allow a day for WordPress's next automatic runs, plus any time Shield is set to wait. Then check whether the item's version has changed. If it hasn't, continue. If the update is urgent, back up your site and install it yourself from **Dashboard → Updates** instead of waiting.

If only a premium plugin or theme is affected, start with [Check premium plugin and theme updates](/guides/installation/check-premium-plugin-and-theme-updates/).

1.  **Check that automatic updates are on for that item.** WordPress has a separate choice for each:

    -   **WordPress core:** minor updates are automatic by default. **Dashboard → Updates** shows whether major versions are too. To change this, see [Update WordPress core automatically](/guides/installation/update-wordpress-core-automatically/).
    -   **Plugins:** on the **Plugins** screen, find the plugin and select **Enable auto-updates** if you see it.
    -   **Themes:** in **Appearance → Themes**, open the theme's details and do the same.
    -   **Shield:** make sure Shield's own [Self AutoUpdate](/components/general-settings/shield-automatic-updates/) setting isn't **Disabled**. By default, Shield waits five days after it first detects a new version before updating itself, or seven if **Update Delay** (step 2) is set to **7 days**. Setting **Self AutoUpdate** to **As Soon As Possible** skips the wait.

    On multisite, use the **Network Admin** screens. The **Themes** screen there has an **Automatic Updates** column.

    **Disable auto-updates** means they're already on. If you see **Auto-updates disabled** with no link, or no auto-update choices at all, or **Dashboard → Updates** says the site won't receive automatic updates, continue with the checks below. The likely causes are in steps 2 and 4 to 6.

2.  **Check whether Shield is delaying the update.** If you use ShieldPRO, look at **Configure → Scans → Vulnerable and abandoned plugins → [Update Delay](/components/scans/update-delay/)**. If it's set to a number of days, automatic core, plugin and theme updates wait that long after Shield first detects them. The wait is expected, so you can leave it, install the update yourself or change the setting. Plugins flagged as vulnerable skip the wait if **Automatic Updates** is on under [Vulnerability Scanner](/components/scans/vulnerability-scanner/). Shield's own updates follow **Self AutoUpdate** (step 1).

3.  **Check that scheduled jobs are running.** WordPress relies on its scheduled jobs (WP-Cron) to start automatic updates. To see whether they're running, and what to fix if they aren't, follow section 1 of [Check scheduled update jobs](/guides/installation/check-scheduled-update-jobs/#1---check-that-scheduled-jobs-are-running). If they're running, continue with step 4.

4.  **Check Site Health and your PHP version.** Go to **Tools → Site Health** and look for **Background updates are not working as expected** or **Background updates may not be working properly**. Open the result to see the reason, such as files WordPress can't write to. If you can't fix it, ask your host to. This test mainly covers WordPress core, so a pass doesn't rule out a problem with one plugin or theme.

    WordPress also skips an update that needs a newer version of PHP than your site has. **Dashboard → Updates** tells you if this applies to the update. If it does, ask your host to update PHP.

5.  **Check for settings that turn automatic updates off.** These are usually in your `wp-config.php` file, but can also be in your theme's `functions.php`:

    -   `DISALLOW_FILE_MODS` or `AUTOMATIC_UPDATER_DISABLED` set to `true` stops all automatic updates. `DISALLOW_FILE_MODS` also stops updating from the WordPress admin.
    -   `WP_AUTO_UPDATE_CORE` set to `false` stops automatic WordPress core updates. Set to `'minor'`, it allows maintenance and security releases only.

    Your host or developer may have added these on purpose, so ask before you change them. WordPress explains the update settings in [Configuring Automatic Background Updates](https://developer.wordpress.org/advanced-administration/upgrade/upgrading/#configuring-automatic-background-updates).

6.  **Check for a plugin or theme that interferes.** Another plugin, or custom code in your theme, can also turn automatic updates off. Look for update settings in your other plugins first.

    If you need to disable plugins or switch themes to find the cause, do it on a staging copy where the update is still waiting, not your live site. Visit the staging site so its scheduled jobs can start, and allow a day, plus any remaining Shield delay, to confirm that the update doesn't install there either. If it does install, this test can't identify the cause, so follow the advice after this step. Otherwise, make one change at a time, visiting and waiting in the same way after each. If the update then installs, the last thing you changed is the likely cause. Change its update setting, or ask its developer for help.

If every check passes, back up your site and install the update yourself from **Dashboard → Updates**. If `DISALLOW_FILE_MODS` is set, ask your host or developer to do it. Then ask your host, or the item's developer, why automatic updates aren't running. If an update breaks your site, see [“Error Page” after updating plugins in WordPress](https://getshieldsecurity.com/blog/error-page-after-updating-plugins-wordpress/).

For how WordPress decides which updates to install, see [Understand WordPress automatic updates](/guides/installation/understand-wordpress-automatic-updates/).
