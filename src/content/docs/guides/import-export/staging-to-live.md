---
title: Copy settings from staging to live
description: Apply a tested ShieldPRO configuration to your live WordPress site with a one-time file transfer.
---

Use a file to copy your Shield settings once. If you change staging later, you'll need to export and import again. To keep selected settings up to date across several sites, use [Network Sync](/guides/import-export/network-sync/) instead.

Both sites need a ShieldPRO plan that includes file import and export. If a site's plan includes it, you'll see **Export settings** and **Import settings** under **Configure → Import/Export → Import/Export File**.

## Export from staging

The file includes staging's other Shield settings too, not only the ones you changed. It doesn't include custom security rules or blocked IPs.

1. Configure and test the settings you want to copy.
2. In Shield, open **Investigate → IP Rules** and review the manual bypass rules. The file includes up to 100 of them. Shield adds them to the live site's existing rules, and requests from those IPs will skip its security checks there. [Delete from staging any you don't want on the live site](/components/ip-blocking/investigate-ip-rules/#How-to-remove-IP-from-the-bypasswhitelist-vxlIG).
3. Open **Configure → Import/Export → Import/Export File**.
4. Under **Export settings**, select **Download**.

<a id="related-guides"></a>

## Import on the live site

> Importing overwrites the live site's Shield settings and can't be undone. Any settings the live site excludes from imports keep their current values.

1. Check that you're on the live site and ShieldPRO is active there. [Back up its current settings](/guides/import-export/back-up-settings/) before continuing, and keep that file separate from the staging one.
2. Note the live site's values for these settings, as staging's can replace them. Importing your backup later would restore them, but would also overwrite the settings you copied from staging.
   - **Security Admin PIN**, set under **Configure → Security Admins → Security Admin**, and **hidden login address**, set under **Configure → Hide Login**: make sure you know both sites' values, as you may need staging's after the import. If either is blank on staging, the import removes the live site's.
   - **IP Source**, under **Configure → Shield → General**: staging's choice can be wrong for the live site, for example if only the live site uses Cloudflare.
   - **Automatic Network Import/Export** and the master site (the site it receives settings from), under **Configure → Import/Export → Network Sync**, if either site uses Network Sync.
3. Open **Configure → Import/Export → Import/Export File**. Under **Import settings**, choose the file you downloaded from staging.
4. Check **I understand existing options will be overwritten.**, then select **Import Options** and look for **Options imported successfully**.
5. [Check that **IP Source** shows your own IP address](/components/general-settings/visitor-ip-detection/#choose-the-ip-source) straight away. If it doesn't, correct it before continuing, as the wrong source can make Shield block real visitors.
6. If either site uses Network Sync, [check the live site's connection](#check-the-network-sync-connection) now, as a master site could overwrite the settings you've copied.
7. Restore any other live values you noted and want to keep.
8. Add any custom security rules and blocked IPs you need on the live site. If staging has more than 100 bypass rules, add any that are missing.
9. Check the settings you changed against the ones you tested on staging. If one wasn't copied, the live site may exclude it from imports, even if you've never used Network Sync. [Check its exclusions](/guides/import-export/back-up-settings/#find-import-exclusions), then change the setting by hand if you want staging's value.

## Check the Network Sync connection

The import can replace the live site's connection with staging's. On the live site, open **Configure → Import/Export → Network Sync**:

1. If you see **My master site**, [disconnect the live site](/guides/import-export/network-sync/#stop-automatic-imports) straight away so the master can't overwrite the copied settings.
2. Set **Automatic Network Import/Export** to the value you noted. It must be on if the live site manages other sites, or they'll stop receiving settings. If **My master site** now appears, disconnect it.
3. To reconnect the live site to its own master, follow [Manual connection](/guides/import-export/network-sync/#manual-connection). Before joining, use **Manage options import exclusions** to exclude the settings you want to keep from staging, or the master can overwrite them.
