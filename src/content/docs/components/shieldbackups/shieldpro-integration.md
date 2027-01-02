---
title: "ShieldPRO integration"
---

ShieldBACKUPS keeps copies of your site that you can use to recover it. It works through the Shield plugin, so there’s no extra plugin to install. It needs the ShieldPRO [Plus plan](https://getshieldsecurity.com/pricing/) and must be [activated for your site](/guides/backups-and-restores/get-started-with-shieldbackups/).

You request and download backups in your [ShieldPRO account](https://getshieldsecurity.com/account/), not in WordPress. To check on them in Shield 22.3 or later:

-   **Last backup**: select **Shield Pro License** in Shield’s own sidebar. Once the site has run a backup, the **ShieldBACKUPS** card shows when it started and finished, its result and how long it took.
-   **Backup history**: go to **Investigate → WP Activity Log** and look for **Backup Started** and **Backup Finished**. Shield keeps these log entries for 30 days by default. Backups have their own [retention period](/components/shieldbackups/storage-and-retention/).

A backup marked **Success** has finished, but that doesn’t prove you can restore it. [Test a backup](/guides/backups-and-restores/test-a-backup/) before you need one.

<a id="Backups-and-Security-Scans-mSBdP"></a>

## Backups and Security Scans

Shield regularly [scans your site](/components/scans/scans-overview/) for security threats. Scans don’t trigger backups. Automatic backups run on their own schedule, and you can also [request one manually](/components/shieldbackups/scheduled-and-manual-backups/) when you want a more recent copy to go back to.

A backup copies your site as it is at the time. Any backup taken after an infection, including a manual one, can contain infected files.

<a id="Restoring-After-Malware-Cleanup-ZjDT9"></a>

## Restoring After Malware Cleanup

Shield doesn’t restore a backup when it finds or removes malware. You, your host or your developer [restore the site manually](/guides/backups-and-restores/restore-a-site/) from a downloaded backup.

Consider a restore if files or content are still damaged or missing after the cleanup. If you decide to restore:

-   Choose a backup from before the infection began. The date Shield found the malware may be later than that. Check [how long backups are kept](/components/shieldbackups/storage-and-retention/), as older ones are removed. If you can’t tell when the infection began, don’t assume an older backup is clean. Have a security specialist check it first, kept separate from the live site.
-   After restoring, and before you let visitors back in, fix how the attacker got in and replace any exposed passwords and keys. The restored copy can contain the same vulnerable plugin or old password.

<a id="Summary-3kVGx"></a>
<a id="summary"></a>

For the full response to a hacked site, see [Malware Infection](/guides/backups-and-restores/plan-disaster-recovery/#2---Malware-Infection-zkz87) in Plan disaster recovery.
