---
title: "Repair core files"
---

When Shield reports that a WordPress core file is different from the original, or missing, find out why before you replace it. Core files should match the WordPress.org originals for your installed version, and an unexplained change can be a sign that the site has been compromised.

## Repair a file from the scan results

1.  <a id="How-to-identify-a-specific-file-reported-as-a-threat--2lWf"></a><a id="how-to-identify-a-specific-file-reported-as-a-threat"></a>Go to **Shield → Actions Queue → Fix now → WordPress Files** and find the file. Its status is **Modified** or **Missing**. Check the full path, which starts at the top of the WordPress directory. For example, `index.php` and `wp-admin/index.php` are different files.
2.  For a modified file, select **View File Details** and open **Changes (Diff)** to compare it with the WordPress.org original.
3.  If you can't explain why the file changed or went missing, [assess it as suspected malware](/guides/scan-results/assess-suspected-malware/) before you repair it.
4.  [Back up the site files and database](https://developer.wordpress.org/advanced-administration/security/backup/). For a modified file, also use **Download file** in the file details to keep a private copy.
5.  If someone changed the file on purpose, ask your developer to move any change you still need out of it. Repair replaces the whole file with the WordPress.org original, so any custom changes in it are lost.
6.  Select **Repair** for that file. If you'd rather not use Shield's repair, replace the file yourself, or ask your host or developer to do it. Use the copy at the same path in the [WordPress.org ZIP](https://wordpress.org/download/releases/) for your installed version and language. For a translated version, use the releases page on your language's WordPress.org site.
7.  Check that your site works. If it doesn't, restore your backup. This also undoes the repair, so ask your developer or host to help fix the original problem. If your site works, [run a new scan](/components/scans/run-a-manual-scan/). The file should no longer be listed.

If **Repair** isn't available, or the file is reported again, see [Troubleshoot a failed repair](/guides/scan-results/troubleshoot-a-failed-repair/).

<a id="How-to-access-the-Automatic-File-Repair-options-8LJxz"></a>
<a id="how-to-access-the-automatic-file-repair-options"></a>
<a id="how-to-access-theautomatic-file-repair-options"></a>

## Repair core files automatically

With ShieldPRO, Shield can try to repair open findings for modified or missing core files after each scheduled scan. This is off by default.

Shield replaces the files without asking you first, so you won't get the chance to check what changed. It doesn't keep a copy of the old ones. Don't use automatic repair if anyone has modified core WordPress files and you still need those changes.

1.  Review any open core file findings and back up your site.
2.  Go to **Shield → Configure → Scans → File scanning**. Make sure the **WordPress File Scanner** switch is on and **WordPress core** is selected under **File Scan Areas** (shown as "WP core files" in the screenshot).
3.  Under **Automatic File Repair**, select **WP Core** and save your changes.

[![Automatic File Repair disabled for WordPress core, plugins and themes](/downloads/8c01302e7d0b8daecaba.jpg)](/downloads/8c01302e7d0b8daecaba.jpg)

Automatic repair doesn't:

-   Run after scans you start yourself
-   Repair findings you've hidden with the **Ignore** action
-   Try a finding again if the repair fails. See [Troubleshoot a failed repair](/guides/scan-results/troubleshoot-a-failed-repair/)
-   Delete [unrecognised files](/components/scans/unrecognised-file-scanner/), which are extra files that aren't part of WordPress

## Further reading

-   [A Complete Guide To The Shield Security Scans](/components/scans/guide-to-all-scans/)
-   [Investigate unexpected core differences](/guides/scan-results/investigate-unexpected-core-differences/)
-   [What is the WordPress Core File Scanner and how does it work?](/components/scans/core-file-scanner/)
