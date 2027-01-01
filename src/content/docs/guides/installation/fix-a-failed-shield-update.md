---
title: "Fix a failed Shield update"
---

**Don't delete or reset Shield to retry an update.** [You could lose local Shield data](/guides/installation/reset-shield-settings/).

Note the exact error and time. Check whether the site still loads. If you can't reach the dashboard, skip to the instructions for your host after step 4.

Check the Shield version under **Plugins → Installed Plugins**. WordPress may have restored the previous version. If the new version is active and working, skip to the final checks.

1. Ask your host to check free space, server errors at the time of the update and whether WordPress can write to `wp-content/plugins/`, `wp-content/plugins/wp-simple-firewall/` and `wp-content/upgrade/`.
2. Confirm you have a restorable backup of the site files and database. If the previous version still works, retry the update after fixing the cause.
3. If the retry fails or files are missing or damaged, download a fresh [Shield ZIP from WordPress.org](https://wordpress.org/plugins/wp-simple-firewall/). Go to **Plugins → Add Plugin → Upload Plugin**, choose the ZIP and select **Install Now**.
4. If WordPress says Shield is already installed, check the plugin name and version before choosing **Replace current with uploaded**.

**If the upload fails or you can't reach the dashboard**, ask your host to back up the site files and database, then restore only Shield's files from a trusted package or a backup made before the update. Don't roll back the database.

Afterwards, check that the expected version is active, verify your Shield settings and test sign-in, including 2FA if enabled.
