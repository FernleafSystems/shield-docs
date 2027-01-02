---
title: "ShieldBACKUPS overview"
---

ShieldBACKUPS makes automatic, off-site backups of your WordPress files and database, so you have a copy to recover from if something goes wrong. It needs the ShieldPRO [Plus plan](https://getshieldsecurity.com/pricing/), and you turn it on separately for each site, from your ShieldPRO account.

-   **Off-site storage**: backups are kept away from your website’s server. The credentials for that storage [aren’t kept on your WordPress site](/components/shieldbackups/backup-data-protection/), which helps protect your backups if your site is compromised.
-   **Files and database**: each backup covers both, apart from some [excluded files and data](/components/shieldbackups/backup-coverage/).
-   **Little to set up**: once activated, backups [run automatically once a day](/components/shieldbackups/scheduled-and-manual-backups/#Backup-Automation-Frequency-kEYvP). You don’t need to set a schedule or connect your own cloud storage.
-   **Manual backups**: you can also [request a backup](/components/shieldbackups/scheduled-and-manual-backups/) from your account, for example before a major change.
-   **Downloads when your site is down**: you can download existing backups from your ShieldPRO account even if your site is offline. A new backup needs the site to be online.
-   **Version details**: each backup records the WordPress version, the active plugins and their versions, and the active theme. This helps you choose which backup to download.

Restoring is manual. You, your host or your developer [restore the site](/guides/backups-and-restores/restore-a-site/) from a downloaded backup.

A ShieldBACKUPS backup isn’t the same as a [Shield settings file](/guides/import-export/back-up-settings/), which only holds Shield’s own configuration and can’t recover your site.

<a id="The-Goal-of-ShieldBACKUPS-u4BlN"></a>
<a id="the-goal-of-shieldbackups"></a>

## Set up and check your backups

To turn on backups and check the first one, follow [Get started with ShieldBACKUPS](/guides/backups-and-restores/get-started-with-shieldbackups/).

Backups can fail or be paused, so [check the latest result in your site’s Shield plugin](/guides/backups-and-restores/get-started-with-shieldbackups/#check-your-first-backup) regularly and [test a backup](/guides/backups-and-restores/test-a-backup/) before you need one.

For the background to the service, read the [2025 ShieldBACKUPS launch article](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/).

<a id="Need-Help-kJRvg"></a>

### Need Help?

If you need any help with backups, contact [our support team](/start-here/getting-help/contact-shieldpro-support/).
