---
title: "Roll back Shield"
---

Use an older release temporarily if a Shield update caused a problem. Check that the version supports your WordPress and PHP versions and test it on a staging copy first. Older releases can lack security fixes. Replacing files won't reverse database changes.

If you can't reach the dashboard, ask your host to back up the site and restore only Shield's files from the previous release. If your host has already restored Shield's files, skip the ZIP installation. Check automatic updates (step 2), then verify the rollback (step 6).

If Security Admin restricts settings or plugin updates, enter your PIN or ask the Security Admin to perform the rollback.

You don't need to deactivate or delete Shield to install the ZIP. [Deactivating Shield with Delete Plugin Settings enabled can erase local data](/guides/installation/reset-shield-settings/).

1. Back up the files and database and confirm you can restore them.
2. If automatic updates would reinstall the problem release, go to **Configure → Shield → Advanced options**. Note the current [**Self AutoUpdate**](/components/general-settings/shield-automatic-updates/) setting, then choose **Disabled** and save. Check whether your host manages updates separately.
3. On [WordPress.org](https://wordpress.org/plugins/wp-simple-firewall/advanced/), scroll to **Previous Versions**, select the version you want and click **Download**.
4. In WordPress, go to **Plugins → Add Plugin → Upload Plugin**, choose the ZIP and select **Install Now**.
5. Check that WordPress shows Shield and the intended version, then choose **Replace current with uploaded**. If WordPress doesn't offer that choice, stop and ask your host for help.
6. Confirm the installed version is active. Test the affected feature, sign-in and 2FA. Check your settings, protection and ShieldPRO licence if applicable.

If the rollback fails, use the backup with your host's help.

Once you have tested and installed a fixed release, restore your previous **Self AutoUpdate** setting if you changed it.
