---
title: "Backup FAQ"
---

<a id="Q1-What-is-the-purpose-of-ShieldBACKUPS-G5m07"></a>

## Q1: What is the purpose of ShieldBACKUPS?

Once activated for a site, ShieldBACKUPS automatically backs up its WordPress files and database off-site once a day, so you have a copy to recover from if something goes wrong with your site.

Some [files and data are left out](/components/shieldbackups/backup-coverage/), such as archives, logs, caches and very large files.

A backup can't run if your site is offline or your host blocks the connection. Backups may also be paused if the [average size of the sites on your account](/components/shieldbackups/storage-and-retention/#Backup-Size--Limits-mN0Kw) is too large. If backups fail or stop, see [Troubleshoot backup errors](/guides/backups-and-restores/troubleshoot-backup-errors/).

Restoring is manual: you, your host or your developer [restore the files and database](/guides/backups-and-restores/restore-a-site/) from a downloaded backup. [Test a backup](/guides/backups-and-restores/test-a-backup/) before you need one, to check that you can recover your site from it.

<a id="Q2-Who-needs-ShieldBACKUPS-jYn-s"></a>

## Q2: Who needs ShieldBACKUPS?

Anyone who would struggle to replace their WordPress site or its data, and doesn't already have off-site backups that they've tested.

<a id="Q3-Where-is-your-WordPress-site-backup-data-gathered-by-ShieldBACKUP-fHyGm"></a>

## Q3: Where is your WordPress site backup data (gathered by ShieldBACKUPS) stored?

Backups are stored on Shield's own off-site storage, separate from your website's server. You can't choose a different storage location, but you can [download a copy of a backup](/components/shieldbackups/scheduled-and-manual-backups/#how-to-initiate-manual-backups) and keep it elsewhere. See [Storage and retention](/components/shieldbackups/storage-and-retention/) for how long backups are kept.

<a id="Q4-How-can-you-get-access-to-ShieldBACKUPS-X-1yS"></a>

## Q4: How can you get access to ShieldBACKUPS?

You need the ShieldPRO [Plus plan](https://getshieldsecurity.com/pricing/).

-   There is no additional cost to activate ShieldBACKUPS on this plan.
-   There is no separate ShieldBACKUPS plugin. It's part of the Shield Security plugin.
-   For questions about upgrading, [contact support](/start-here/getting-help/contact-shieldpro-support/).

Once you're on the plan, follow [Get started with ShieldBACKUPS](/guides/backups-and-restores/get-started-with-shieldbackups/) to activate backups for each site.
