---
title: Copy settings from staging to live
description: Apply a tested ShieldPRO configuration to your live WordPress site with a one-time file transfer.
---

Use a file to copy your Shield settings once. Subsequent changes on staging won't carry over through the file.

## Export from staging

1. Make sure ShieldPRO is active on the staging site. Configure and test the settings you want to copy.
2. In Shield, open **Configure → Import/Export → Import/Export File**.
3. Under **Export settings**, select **Download**. Keep this staging file separate from your live backup.

## Import on the live site

1. Check that you're on the live site and ShieldPRO is active there. [Back up its current settings](/guides/import-export/back-up-settings/) before continuing.
2. Open **Configure → Import/Export → Import/Export File**. Under **Import settings**, choose the file you downloaded from staging.
3. Confirm that you want to overwrite the live settings, then select **Import Options**. Check the settings you changed against the ones you tested on staging.

To keep selected settings up to date across several sites, [set up automatic network sync](/guides/import-export/network-sync/) instead.

- [Back up settings to a file](/guides/import-export/back-up-settings/)
- [Set up automatic network sync](/guides/import-export/network-sync/)
