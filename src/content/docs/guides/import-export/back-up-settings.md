---
title: Back up settings to a file
description: Download a copy of your ShieldPRO configuration and restore it from the Import/Export File tab.
---

Download a copy of your Shield settings before you change them, so you can import the saved values later. You'll still need a separate site backup for WordPress files and database content.

You need a ShieldPRO plan that includes file import and export, both to download the file and to restore it. If your plan includes it, you'll see **Export settings** and **Import settings** on the **Import/Export File** tab.

## Download your settings

1. In Shield, open **Configure → Import/Export**.
2. Select the **Import/Export File** tab.
3. Under **Export settings**, select **Download**. Store the file privately, as it includes sensitive settings such as your hidden login address. Keep a record of the site and date.

![The Import/Export File tab with Download highlighted in the Export settings row above the file import form.](../../../../assets/export-settings.jpg)

The file also includes up to 100 manual IP bypass rules. These let requests from the listed IPs skip Shield's security checks. If you have more than 100, keep a separate list of them all. The file leaves out custom security rules and blocked IPs.

## Restore a saved configuration

> Importing overwrites existing settings and can't be undone. Settings [excluded from imports](#find-import-exclusions) keep their current values. Download the current settings first if you might need them again.

- **Security Admin PIN and hidden login address:** both return to their saved values. Make sure you know them, or you could be locked out of [Shield's settings](/guides/regain-access/recover-a-forgotten-security-admin-pin/) or [your login page](/guides/regain-access/regain-access-to-your-site/#the-login-page-is-missing-or-sign-in-wont-last). If you had no PIN when you saved the file, the import removes your current one.
- **Network Sync connection:** [Network Sync](/guides/import-export/network-sync/) lets a site receive Shield settings from another site, called its master site. If you've used it, the **Automatic Network Import/Export** switch and the master site connection return to their saved state. If this site is then connected to a master, the next sync can overwrite the settings you've restored.

1. On the **Import/Export File** tab, choose your saved file under **Import settings**. Check that it's the right file.
2. Tick **I understand existing options will be overwritten.**
3. Select **Import Options** and look for **Options imported successfully**. If you see an error instead, follow its message before trying again.
4. If your plan includes Network Sync, open the **Network Sync** tab and check that the switch and master site are what you want now. To stop a master overwriting the restored settings, [disconnect this site from it](/guides/import-export/network-sync/#stop-automatic-imports).
5. Open a setting you changed after saving the file and check that it has its saved value. If it doesn't, it may be [excluded from imports](#find-import-exclusions).
6. The import adds back any bypass rules from the file that you've deleted since saving it, with labels starting **Imported-**. It keeps any you've added since. Check **Investigate → IP Rules** and [delete any you don't want](/components/ip-blocking/investigate-ip-rules/#How-to-remove-IP-from-the-bypasswhitelist-vxlIG).

### Find import exclusions

Settings this site excludes from imports keep their current values. Older Shield versions let you exclude settings without using Network Sync, so you may have some even if you've never used it.

To see them, open the **Network Sync** tab and look for **Manage options import exclusions** under **Join a network** or **My master site**. The button only shows while **Automatic Network Import/Export** is on, but exclusions apply even when it's off. To restore an excluded setting, change it by hand; you don't need the button.

## Related guides

- [Copy settings from staging to live](/guides/import-export/staging-to-live/)
- [Set up automatic network sync](/guides/import-export/network-sync/)
