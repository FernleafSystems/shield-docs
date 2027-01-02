---
title: "Storage and retention"
---

ShieldBACKUPS backs up your WordPress files and database, apart from [some exclusions](/components/shieldbackups/backup-coverage/). It’s part of the ShieldPRO [Plus plan](https://getshieldsecurity.com/pricing/).

<a id="Backup-Retention-Policy-F1KPj"></a>

## Backup Retention Policy

Our [pricing page](https://getshieldsecurity.com/pricing/) lists standard retention as 7 days plus 12 weeks. The [2025 launch article](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/) describes the schedule:

-   Every backup is kept for 7 days.
-   After that, one backup a week is kept, going back 12 weeks (approximately 3 months).

<a id="Managing-Your-Backup-Storage-m1j_X"></a>

## Managing Your Backup Storage

You don’t have to delete old backups yourself. They’re removed when their retention period ends.

To keep a backup for longer, [request its ZIP file in your ShieldPRO account](/components/shieldbackups/scheduled-and-manual-backups/#How-To-Initiate-Manual-Backups-4blQi) and download it. Store it somewhere private, because it can contain personal data and database credentials.

Do this for any manual backup you need for more than 7 days, as it may not be kept as one of the weekly backups.

> **Warning**: Clicking **Deactivate and Delete ShieldBACKUPS** in your ShieldPRO account’s [Sites Manager](https://getshieldsecurity.com/account/sites/) permanently deletes all of that site’s backups from Shield’s storage, whatever their age. Download any you need first. If the site’s **Backups** column shows a **Manage** button, you must delete its stored backups before you can [remove its license](/start-here/shieldpro/manage-site-licenses/#how-to-remove-site-license).

<a id="Storage-Location--Security-aE-fU"></a>

## Storage Location & Security

Backups are stored on Shield’s own off-site storage, separate from your website’s server. This means:

-   Finished backups aren’t kept on your site. Shield creates temporary files on your site while a backup runs.
-   You don’t need to set up your own cloud storage.
-   You access backups through your [ShieldPRO account](https://getshieldsecurity.com/account/), not your WordPress dashboard. We recommend that you [enable Two-Factor Authentication (2FA)](https://getshieldsecurity.com/account/security/) on that account.

See [Backup data protection](/components/shieldbackups/backup-data-protection/) for more about keeping backups safe.

<a id="Backup-Size--Limits-mN0Kw"></a>

## Backup Size & Limits

Our [2025 launch article](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/) said the sites on your account should average no more than 10GB each, and that backups would be paused for sites that don’t follow the fair use policy. This may have changed, so if you have very large sites, [confirm the current limit with support](/start-here/getting-help/contact-shieldpro-support/) before you rely on ShieldBACKUPS for them.

A paused site gets no new backups, so check the date of its last one. In Shield 22.3 or later, open Shield in WordPress and select **Shield Pro License** in Shield’s own sidebar. The **ShieldBACKUPS** card shows when the last backup started and finished, and its result.

<a id="Summary-XcX_Q"></a>
<a id="summary"></a>
<a id="Need-Help-M6vOF"></a>

### Need Help?

If backups fail or stop running, see [Troubleshoot backup errors](/guides/backups-and-restores/troubleshoot-backup-errors/). For anything else, [contact our support team](/start-here/getting-help/contact-shieldpro-support/).
