---
title: "Get started with ShieldBACKUPS"
---

[ShieldBACKUPS](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/) makes automatic, off-site backups of your WordPress site.

<a id="ShieldBACKUPS-Coverage-HjG_g"></a>
<a id="shieldbackups-coverage"></a>

**Important**: Keep any existing backup method running until you’ve [tested a ShieldBACKUPS backup](/guides/backups-and-restores/test-a-backup/) and checked [what’s included and excluded](/components/shieldbackups/backup-coverage/). Keep separate copies of anything essential that isn’t covered.

<a id="ShieldBACKUPS-Requirements-fL5SK"></a>

## ShieldBACKUPS Requirements

Before you activate backups, check that:

-   Your site is running Shield 21.0 or later.
-   Your ShieldPRO account is on the [Plus plan](https://getshieldsecurity.com/pricing/).
-   Your license is active on the site. In WordPress, open the Shield Dashboard and check that Shield’s own sidebar shows **Shield Pro License**. If you see **Upgrade to Shield Pro** instead, [activate your license](/start-here/shieldpro/activate-a-license/) first.
-   Your site is online and can be reached from the internet.
-   Your site has a valid SSL/TLS certificate. Sites with missing, expired or self-signed certificates can’t be backed up.

<a id="ShieldBACKUPS-Activation-5Ks-H"></a>

## ShieldBACKUPS Activation

You activate backups once for each site, in your ShieldPRO account rather than in WordPress.

1.  Log in to your ShieldPRO account and open [Sites Manager](https://getshieldsecurity.com/account/sites/).
2.  Find your site in the table and use the button to activate backups for it. When ShieldBACKUPS is enabled, the site’s **Backups** column shows a **Manage** button.

You don’t need to install another plugin or set a schedule. Backups then [run automatically once a day](/components/shieldbackups/scheduled-and-manual-backups/).

## Check your first backup

Activation doesn’t confirm that a backup has worked. Check the next day:

1.  Open the Shield Dashboard, select **Shield Pro License** in Shield’s own sidebar and find the **ShieldBACKUPS** card. The card only appears once a backup has started. If there’s no card, or your Shield version is older than 22.3, go to step 3.
2.  Check **Result**:
    -   **Success**: the backup service reported that the backup finished.
    -   **In Progress**: the backup is still running. Check again later.
    -   **Failed**: follow [Troubleshoot backup errors](/guides/backups-and-restores/troubleshoot-backup-errors/).
3.  In [Sites Manager](https://getshieldsecurity.com/account/sites/), check that the site has a successful backup dated since you activated it. If it shows a failed backup, follow [Troubleshoot backup errors](/guides/backups-and-restores/troubleshoot-backup-errors/).
4.  [Test the backup](/guides/backups-and-restores/test-a-backup/). **Success** doesn’t prove that you can restore your site from it.

If no backup appears in Sites Manager after a day, check the [requirements](#shieldbackups-requirements) again, then [find out why no backup has started](/guides/backups-and-restores/troubleshoot-backup-errors/#no-new-backup-has-started).

<a id="How-Backups-Are-Handled-UyFXR"></a>

## How Backups Are Handled

Our backup service starts each backup, so it doesn’t rely on your site’s WordPress scheduled tasks (WP-Cron). It connects to your site to copy the files and database, then stores the backup off-site. If your site is offline or your host blocks the connection, the backup can’t run.

For more about the service, see [What is ShieldBACKUPS?](/components/shieldbackups/shieldbackups-overview/).

<a id="Backup-Limits-and-Retention-MVQRn"></a>

## Backup Limits and Retention

Older backups are removed over time, and backups may pause if the average size of the sites on your account exceeds our fair use limit. See [storage limits and how long backups are kept](/components/shieldbackups/storage-and-retention/).

<a id="Backup-Data-Security-b6vS1"></a>

## Backup Data Security

A backup can contain personal data and database credentials. See [how backups are protected and how to keep downloads safe](/components/shieldbackups/backup-data-protection/).

<a id="Need-Help-7zv_C"></a>

### Need Help?

For help with backups, [contact support](/start-here/getting-help/contact-shieldpro-support/).
