---
title: "Update WordPress core automatically"
---

WordPress can install its own core updates. You choose in **Dashboard → Updates** whether it installs every new version or only maintenance and security releases.

<a id="Understanding-WordPress-Versions-bZFqE"></a>

## Understanding WordPress Versions

In WordPress version 3.8.1, the first two numbers, **3.8**, are the major version. The last number, **1**, is the minor release.

-   **3.8.1 to 3.8.2 is a minor update,** and so is 3.9 to 3.9.1. The first two numbers stay the same. WordPress calls these maintenance and security releases, normally bug and security fixes.
-   **3.8.1 to 3.9 is a major update.** One of the first two numbers changes. These releases bring new features and bigger changes.

<a id="Automatic-Updates-For-Major-and-Minor-Versions-GnYDd"></a>

## Automatic Updates For Major and Minor Versions

WordPress installs minor updates automatically by default. The default for major updates [depends on when WordPress was first installed](https://developer.wordpress.org/advanced-administration/upgrade/upgrading/#core-updates):

-   **WordPress 5.6 or later:** major updates are normally automatic too.
-   **Before 5.6:** major updates aren't automatic unless someone has turned them on.

After a major update, a plugin or theme may not work with the new version. Keep regular backups if major updates are automatic.

To check or change this:

1.  Sign in as an administrator and go to **Dashboard → Updates**. On a multisite network, use the **Updates** screen in Network Admin.
2.  Find the sentence that describes your site's automatic updates:
    -   "This site is automatically kept up to date with each new version of WordPress." means major and minor updates are automatic.
    -   "This site is automatically kept up to date with maintenance and security releases of WordPress only." means only minor updates are automatic.
    -   "This site will not receive automatic updates for new versions of WordPress." means both are off. WordPress shows no link to change this, so see [If there's no link, or updates don't install](#if-theres-no-link-or-updates-dont-install).
3.  To change it, select the link below that sentence. Only the option you're not using appears:
    -   **Enable automatic updates for all new versions of WordPress.**
    -   **Switch to automatic updates for maintenance and security releases only.**
4.  Check that the sentence has changed to match your choice.

After an automatic core update, WordPress normally emails the site's **Administration Email Address**. The subject includes "Your site has updated to WordPress" and the version number. While Shield is active, it sends this email to your [**Report Email**](/components/reports/reports-overview/#How-to-use-Report-Email-option-s9v6n) address instead.

### If there's no link, or updates don't install

If there's no link, something else controls the setting. This can be a line in `wp-config.php`, such as [`WP_AUTO_UPDATE_CORE`](https://developer.wordpress.org/advanced-administration/upgrade/upgrading/#configuration-via-wp-config-php), a plugin, or your host. WordPress also turns automatic updates off if the site's files are under version control (such as Git), and says so on the **Updates** screen. Ask your host or developer before changing whatever controls it.

If the setting is right but an update hasn't installed, check whether [**Update Delay**](/components/scans/update-delay/) is on. This ShieldPRO setting can postpone automatic core updates for up to 7 days. Otherwise, see [Diagnose a site that will not auto-update](/guides/installation/diagnose-a-site-that-will-not-auto-update/).
