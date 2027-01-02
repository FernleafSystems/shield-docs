---
title: "Understand WordPress automatic updates"
---

WordPress runs automatic updates itself. Shield doesn't install them, but [some Shield settings](#what-shield-changes) affect which updates WordPress installs. If updates aren't running on your site, see [Diagnose a site that will not auto-update](/guides/installation/diagnose-a-site-that-will-not-auto-update/).

<a id="How-does-the-WordPress-Automatic-Updates-work-Hnkt6"></a>
<a id="how-does-the-wordpress-automatic-updates-work"></a>

## How do WordPress automatic updates work?

<a id="1-WP-Cron-Runs-the-Automatic-Updates-action-n2cBR"></a>

#### 1) WP Cron Runs the Automatic Updates action

WordPress runs the automatic updates process twice daily through the WP Cron system. The times depend on when the job was first scheduled on your site. By default, WP Cron only runs due jobs when someone visits the site, so they can run late on a quiet site.

-   The scheduled job is `wp_version_check`. It asks WordPress.org whether a new version of WordPress is available. If WordPress.org can't be reached, automatic updates don't start.
-   **For developers**: When that check finishes, the job fires the `wp_maybe_auto_update` action, which starts the automatic updates.
-   **Note**: Plugin and theme update checks also have their own twice-daily jobs, `wp_update_plugins` and `wp_update_themes`. These only look for updates. They don't install them.

<a id="2-Check-whether-its-disabled-or-permitted-Oik7k"></a>

#### 2) Check whether it's disabled or permitted

WordPress stops here if the whole automatic updates system has been disabled. There are 3 main ways to do that:

1.  In `wp-config.php`, set the define `DISALLOW_FILE_MODS` to true. This also stops you installing or updating plugins and themes from the WordPress admin.
2.  In `wp-config.php`, set the define `AUTOMATIC_UPDATER_DISABLED` to true.
3.  Use the WordPress filter `automatic_updater_disabled` and return true from it.

-   **Note**: The filter takes priority over the `AUTOMATIC_UPDATER_DISABLED` define, so any plugin can turn automatic updates back on by returning false from it. It can't override `DISALLOW_FILE_MODS`.
-   **Note**: Under Multisite (WPMS), automatic updates run only from the main site of the main network.
-   **Note**: Automatic updates are not available if WordPress is currently being installed.

<a id="3-A-database-lock-is-attempted-F1cCC"></a>

#### 3) A database lock is attempted

WordPress creates a lock in the database to stop two update runs overlapping. If another run created a lock within the last hour and hasn't finished, this run stops. An older lock is treated as expired and replaced.

<a id="4-Check-for-plugin-updates-and-get-list-of-available-updates-202aM"></a>

#### 4) Check for plugin updates and get list of available updates

WordPress checks for plugin updates again, unless it already checked within the last 2 hours and your installed plugins haven't changed since.

<a id="5-For-each-available-plugin-update-run-the-update-for-that-plugin-AVbI9"></a>

#### 5) For each available plugin update, run the update for that plugin

For each plugin, WordPress decides whether to install the update:

1.  It checks again whether automatic updates are disabled. It also checks that it has permission to write to the site's files, without needing FTP details, and that the site isn't under version control, such as Git. If any of these checks fails, WordPress skips the update, and the filter in item 3 can't change that.
2.  It checks whether you've selected **Enable auto-updates** for that plugin on the WordPress **Plugins** screen. This is off by default. WordPress.org can also mark an update to install automatically, even if you haven't enabled auto-updates for that plugin.
3.  It applies the `auto_update_plugin` filter, which can change the decision from item 2 for any plugin.
4.  It skips the update if it needs a newer version of PHP than your site has.

-   **For developers**: The `auto_update_plugin` filter passes 2 parameters: 1) the current decision, normally true or false; 2) an object describing the available update. To target one plugin, compare the object's `plugin` property with the plugin's file name, such as `akismet/akismet.php`. Return true or false for that plugin, and return the first parameter unchanged for all others.

<a id="6-For-each-available-theme-update-run-the-update-for-that-theme-FGsRh"></a>

#### 6) For each available theme update, run the update for that theme

WordPress repeats steps 4 and 5 for themes. You enable auto-updates in each theme's details under **Appearance → Themes**. The filter is `auto_update_theme`, and the object's `theme` property holds the theme's folder name.

<a id="7-Run-the-update-for-Core-updates-e9K8F"></a>

#### 7) Run the update for Core updates

The file permission, version control and PHP version checks in step 5 apply here too, and the matching filter is `auto_update_core`.

By default, WordPress installs minor releases automatically, such as 7.2 to 7.2.1. Sites first installed on WordPress 5.6 or later normally install major releases automatically too, such as 7.1 to 7.2. See [Update WordPress core automatically](/guides/installation/update-wordpress-core-automatically/) to check or change this.

After core, WordPress installs any available translation updates.

For more defines and filters, read [Configuring Automatic Background Updates](https://developer.wordpress.org/advanced-administration/upgrade/upgrading/#configuring-automatic-background-updates) on WordPress.org.

## What Shield changes

Shield uses the `auto_update_plugin`, `auto_update_theme` and `auto_update_core` filters to change WordPress's decision in these cases:

-   [**Update Delay**](/components/scans/update-delay/) (ShieldPRO) makes automatic core, plugin and theme updates wait for the number of days you choose, counted from when Shield first detects the update.
-   [**Automatic Updates** for vulnerable plugins](/components/scans/vulnerability-scanner/#how-to-access-the-vulnerability-scanner-options) (ShieldPRO) turns on automatic updates for plugins with known vulnerabilities, even if their auto-updates are off in WordPress. It overrides Update Delay.
-   [**Self AutoUpdate**](/components/general-settings/shield-automatic-updates/) controls whether and when Shield itself updates automatically. It overrides the choice for Shield on the **Plugins** screen. Update Delay affects Shield only when this is set to **Let The Plugin Decide** (the default). Shield then waits five days or your Update Delay, whichever is longer.

Otherwise, Shield leaves WordPress's decision unchanged.
