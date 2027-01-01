---
title: "Troubleshoot installation and upgrades"
---

Note the exact WordPress message, plugin name and time. Check **Plugins → Installed Plugins** for the installed version and whether the plugin is active.

## What could interrupt the upgrade/install process?

WordPress needs to download, unpack and write the plugin files. A failed download, insufficient disk space, file permissions or a server timeout can interrupt the process. Ask your host to check free space, write permissions on `wp-content/plugins/` and `wp-content/upgrade/`, and the server logs for the recorded time.

## What are the consequences of an interrupted plugin install?

If you were updating an existing plugin, WordPress may have restored the previous version. If files are missing, the plugin or the site may fail to load. Before retrying, check the public site, WordPress admin and the installed version:

- **The site and admin load, and the expected version is installed:** don't retry. Activate the plugin if needed and check that it works.
- **The site and admin load, but the previous version is still installed or a new plugin isn't listed:** fix the cause (see above), confirm you have a restorable backup, then retry.
- **The site or admin fails to load, the plugin doesn't work or a retry fails:** [follow the repair steps](#what-to-do-with-a-corrupted-plugin-install).

## What to do with a corrupted plugin install?

Preserve the error details and confirm you have a restorable backup of the files and database. If a fatal error blocks dashboard access, check the site administrator's email for a WordPress Recovery Mode link. If the link is missing or you still can't sign in, ask your host to restore the affected plugin's files from a trusted ZIP or backup.

For Shield, [repair the failed update](/guides/installation/fix-a-failed-shield-update/) without deactivating the plugin. Deactivating Shield with **Delete Plugin Settings** enabled can erase local data.

For other plugins, follow the developer's reinstall instructions. If you can't use the dashboard, use your host's file manager or FTP to replace the affected plugin's files from a fresh ZIP.
