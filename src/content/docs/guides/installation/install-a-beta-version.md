---
title: "Install a beta version"
---

We make every effort to test Shield before each release, beta or not, but you may still run into problems.

**_We do not accept responsibility for any damage to your site, downtime, loss of revenue etc. Use of this plugin, beta or otherwise, is always with acceptance of the GPL license agreement and at your own risk._**

<a id="What-does-beta-mean-wcTwo"></a>

### **What does "beta" mean?**

A beta contains a finished new feature or bug fix that we'd like people to try and give feedback on before its final release.

<a id="How-to-install-a-beta-version-of-the-plugin-X38RY"></a>

## **How to install a beta version of the plugin**

Only install a beta if you're an experienced user who can follow every step below. You should also know how to disable a plugin without the WordPress dashboard, and [how to create the forceoff file](/guides/regain-access/check-who-can-restore-access/) to suspend Shield's protection if you're locked out.

Beta versions aren't supported like public releases. Only try one if you're prepared to tell us about any problems.

Before you start:

- Test the beta on a staging copy of your site, not the live site.
- Back up the files and database and confirm you can restore them. Putting the old plugin files back won't reverse database changes.
- Note the Shield version shown under **Plugins → Installed Plugins**, in case you need to go back to it.
- If [Security Admin restricts plugin changes](/components/security-admin/restriction-options/), open Shield and enter your PIN.

How you install the beta depends on how we offer it:

- **We asked you to turn on Beta Access (ShieldPRO only):** follow [Beta access](/components/general-settings/beta-access/). When a beta is available, it appears as a normal Shield update under **Dashboard → Updates**. After updating, [check the beta is running](#check-the-beta-is-running).
- **We gave you a download link:** use that link and no other, then follow the steps below.

### Install the beta ZIP file

You don't need to deactivate or delete Shield first.

1. Download the beta ZIP file. Don't extract it.
2. In WordPress, go to **Plugins → Add Plugin → Upload Plugin**, choose the ZIP and select **Install Now**.
3. Check that WordPress shows Shield and the beta version, then choose **Replace current with uploaded**. If WordPress doesn't offer that choice, stop. Don't activate a second copy of Shield. [Contact us](/start-here/getting-help/contact-shieldpro-support/) for help.
4. [Check the beta is running](#check-the-beta-is-running).

### If you can't upload the ZIP in WordPress

Use SFTP, FTP or your host's file manager to swap the plugin folders.

1. Download the beta ZIP file and extract it on your computer.
2. In the extracted files, open `icwp-wpsf.php`. Check that your site meets the **Requires at least** (WordPress) and **Requires PHP** versions near the top. If it doesn't, stop. WordPress won't check this for you when you swap folders.
3. Open your site's plugins folder, usually `wp-content/plugins/`, and create a folder named `wp-simple-firewall-beta`.
4. Upload the extracted files into that folder. If the ZIP extracted to a single sub-folder, upload that sub-folder's contents, not the sub-folder itself. `icwp-wpsf.php` should be directly inside `wp-simple-firewall-beta`. Wait for the upload to finish.
5. Rename the original Shield folder from `wp-simple-firewall` to `wp-simple-firewall-original`. Shield is off until you finish the next step. Don't open the **Plugins** screen yet, because WordPress deactivates plugins with missing files.
6. Straight away, rename `wp-simple-firewall-beta` to `wp-simple-firewall`.
7. Check that the site and dashboard load. Under **Plugins → Installed Plugins**, Shield is listed twice for now. Check that the beta version is active. If it's inactive, activate it, not the original. Then check that sign-in works, including 2FA if you use it. If a check fails, swap back straight away:
   1. Close the **Plugins** screen and keep it closed until both renames are done. Rename `wp-simple-firewall` to `wp-simple-firewall-beta`, then straight away rename `wp-simple-firewall-original` to `wp-simple-firewall`.
   2. Check that the original version is active. If it isn't, activate it.
   3. Delete `wp-simple-firewall-beta`, [tell us](/start-here/getting-help/contact-shieldpro-support/) what failed and stop here. If problems continue, restore your backup as described at the end of [To revert back to the original](#to-revert-back-to-the-original).
8. Once every check passes, download `wp-simple-firewall-original` to your computer as your rollback copy. Check the download is complete, then delete that folder from the server so that only one copy of Shield remains.
9. [Check the beta is running](#check-the-beta-is-running).

### Check the beta is running

Under **Plugins → Installed Plugins**, check that Shield is listed once, is active and shows the beta version number. Then test sign-in, including 2FA if you use it, and the feature or fix you're testing. If the site breaks, sign-in fails or Shield won't stay active, [go back to the original](#to-revert-back-to-the-original) and [tell us](/start-here/getting-help/contact-shieldpro-support/). For any other problem, just tell us. WordPress offers any later public release with a higher version number as a normal update.

### To revert back to the original

1. If you turned on **Beta Access**, [turn it off and restore your previous automatic update setting](/components/general-settings/beta-access/#turn-off-beta-access). If you can't reach the dashboard, do this once you're back in.
2. [Roll back Shield](/guides/installation/roll-back-shield/) to the version you noted. If you can't use the dashboard, swap the folders by SFTP, FTP or your host's file manager:
   1. Get the original version's files from your rollback copy or backup. If you have neither, download the version you noted from [WordPress.org](https://wordpress.org/plugins/wp-simple-firewall/advanced/) and extract it.
   2. In the plugins folder, create a folder named `wp-simple-firewall-restore` and upload the files into it. `icwp-wpsf.php` should be directly inside. Wait for the upload to finish.
   3. Keep the **Plugins** screen closed until both renames are done. Rename `wp-simple-firewall` to `wp-simple-firewall-beta`, then straight away rename `wp-simple-firewall-restore` to `wp-simple-firewall`.
   4. Check that your site loads and the original version is active. If it isn't active, activate it. Then delete `wp-simple-firewall-beta`.

If problems continue, restore the files and database together from your backup. This also removes any content, orders or other changes made since the backup.

<a id="Feedback---the-purpose-of-beta-WK3_P"></a>

### **Feedback - the purpose of beta**

If you have any problems, [get in touch](/start-here/getting-help/contact-shieldpro-support/). Tell us the beta version, what you were doing and any error message.
