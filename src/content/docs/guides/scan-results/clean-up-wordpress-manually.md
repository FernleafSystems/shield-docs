---
title: "Clean up WordPress manually"
---

Use these steps for routine maintenance. **If you suspect a break-in**, stop before changing files. Record the warnings, paths and times, preserve logs and keep a private copy of the affected files outside the web root. Don't run suspect files. Contact your host or a security specialist for help with [incident recovery](https://wordpress.org/documentation/article/faq-my-site-was-hacked/). A backup taken after a break-in may also be infected.

**Before you start**, [back up the site files and database](https://developer.wordpress.org/advanced-administration/security/backup/) and check that you can restore them. Test changes on a staging copy first. Make one change at a time and check the affected pages and features after each change. If anything breaks, stop and roll back that change.

<a id="Step-2-Enable-Shields-PluginsThemes-Guard-scanner-ifzaA"></a>
<a id="step-2-enable-shields-pluginsthemes-guard-scanner"></a>

## Step 1: Run a file scan

In **Shield → Configure → Scans → File scanning**, enable the [WordPress File Scanner](/components/scans/automatic-file-scanner/). Under **File Scan Areas**, select **WordPress core**. Add **Plugins** and **Themes** if your ShieldPRO plan includes them. **PHP malware** is a separate check.

Save your changes and [run a WordPress Filesystem Scan](/components/scans/run-a-manual-scan/). Review the findings in **Actions Queue**. In Step 2, start with plugins and themes that have findings or weren't scanned. In Step 3, check any core findings and compare your WordPress root folder.

<a id="Step-1-Clean-up-your-plugins-and-themes-files-KidWK"></a>
<a id="step-1-clean-up-your-plugins-and-themes-files"></a>

## Step 2: Check plugin and theme files

1. Identify the plugin or theme, its installed version and any customisations. Check whether the site depends on it, including whether a child theme needs its parent.
2. Download the ZIP for that version from WordPress.org or the original developer. Extract it away from the live site. Open the extracted folder and a copy of the installed folder in a folder comparison tool. Review extra files, missing files and changes at matching paths. Ask the developer whether extra files are needed. For any that aren't, follow Step 3, item 3. If you can't obtain the original, ask the developer to check your copy.
3. Take clean copies of the files that need restoring from the ZIP. For widespread damage, use the entire clean plugin or theme folder. Have the developer merge verified customisations and preserve site data first. On staging, replace the affected files or folder at the same paths. Uninstalling a plugin can remove its data.

<a id="Step-3-Clean-up-your-WordPress-Core-files-and-folders-GMH6_"></a>

## Step 3: Clean up your WordPress Core files and folders

1. Use the WordPress.org ZIP for your installed version and language to confirm which core files are missing or modified. [Repair core files](/guides/scan-results/repair-core-files/) only after checking what would be replaced. **Automatic File Repair** is optional and won't remove extra files.
2. Compare the files and folders in your WordPress root with the top level of the extracted `wordpress/` folder. Review your content and uploads folders separately. Your host or developer may use custom paths. Files such as `wp-config.php`, `.htaccess` and `.user.ini` can be legitimate even when absent from the ZIP. Ask your host or developer to identify [unfamiliar files](/guides/scan-results/check-unfamiliar-wordpress-files/) before removing anything.
3. If your host or developer confirms an extra file is unnecessary, move it outside the web root on staging and test the site. Keep a private copy for rollback.

Apply only the tested file changes to the live site, one at a time. Avoid copying the staging database or uploads over newer live data. Test the site again and rerun the scan. Investigate any remaining or recurring findings.

## Further reading

-   [A Complete Guide To The Shield Security Scans](/components/scans/guide-to-all-scans/)
-   [Run A WordPress Security Audit In 10 Steps](https://getshieldsecurity.com/blog/run-wordpress-security-audit/)
-   [Top 27 WordPress Security Vulnerabilities You Need To Know](https://getshieldsecurity.com/blog/wordpress-security-vulnerabilities/)
-   [Easy How-To Guide For Removing Malware From Your WordPress Website](https://getshieldsecurity.com/blog/how-to-remove-malware-from-wordpress/)
