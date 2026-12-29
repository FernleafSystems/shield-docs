---
title: "Test a backup"
---

Backups are only helpful if they work when you need them. With ShieldBACKUPS, you can safely confirm that your backups contain everything required—without risking your live WordPress site.

<a id="Why-Should-You-Test-Backups-ptlce"></a>

## Why Should You Test Backups?

Most backup tools assume everything is fine once the backup is created. But unless you've tested it, you can't be sure.

Restoring a backup to a live site can feel risky. What if it breaks something?

ShieldBACKUPS offers safer ways to verify your backup data without impacting your production site.

<a id="Step-1-Check-the-Contents-of-Your-Backup-AKJvu"></a>

### Step 1: Check the Contents of Your Backup

Each ShieldBACKUPS archive includes:

-   Your WordPress database
-   Your site files (themes, plugins, uploads, etc.)
-   Metadata like plugin versions and the active theme

**Important**: Please also check [what's excluded and why](/components/shieldbackups/backup-coverage/).

To inspect your backup contents:

1.  Activate ShieldBACKUPS by following steps in [Backup Activation guide here](/guides/backups-and-restores/get-started-with-shieldbackups/).
2.  [Manually download](/components/shieldbackups/scheduled-and-manual-backups/) your most recent backup archive.
3.  Unzip the file and browse its contents.

This lets you confirm that your site data is being backed up as expected.

<a id="Step-2-Optional-Test-a-Restore-on-a-Staging-Site-xF-5t"></a>

### Step 2: (Optional) Test a Restore on a Staging Site

For a full backup test:

1.  Use a staging site or a local development environment.
2.  [Restore your backup](/guides/backups-and-restores/restore-a-site/) files and database there.

This lets you:

-   Simulate a real restore
-   Confirm plugin/theme functionality
-   Ensure everything works before disaster strikes
-   Especially helpful if you’re [running WooCommerce](/components/shieldbackups/woocommerce-support/) or other complex setups.

To practice restoration without risk, see our guide on [How To Restore Your WordPress Site With ShieldBACKUPS](/guides/backups-and-restores/restore-a-site/). If you have questions, our [FAQs for ShieldBACKUPS](/components/shieldbackups/) may also help.

<a id="Need-Help-Downloading-or-Testing-a-Backup-HMWnC"></a>

### Need Help Downloading or Testing a Backup?

If you’re unsure how to access your ShieldBACKUPS files or need any help, [contact us](/start-here/getting-help/contact-shieldpro-support/) any time. We are always here to guide you.
