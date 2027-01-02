---
title: "Unrecognised file summary"
---

<a id="How-does-the-Unrecognised-File-Scanner-work-cMicj"></a>
<a id="how-does-the-unrecognised-file-scanner-work"></a>
<a id="What-are-the-Unrecognised-files-GkM_K"></a>
<a id="what-are-the-unrecognised-files"></a>

Unrecognised files are files in the `wp-admin` and `wp-includes` folders that aren't part of your [WordPress core](/components/scans/core-file-scanner/) installation. The [Unrecognised File Scanner](/components/scans/unrecognised-file-scanner/), part of the [Automatic WordPress File Scanner](/components/scans/automatic-file-scanner/), flags these files but doesn't remove them.

<a id="What-Unrecognised-files-should-be-removed-XWPZR"></a>

## What Unrecognised files should be removed?

Unrecognised files may be harmless or malicious, so review each one in **Shield → Actions Queue → Fix now → WordPress Files**. What to do depends on the file:

- **Left over from a WordPress update:** It's usually best to remove it. First, [check that it really is a leftover](/guides/scan-results/check-unrecognised-files-after-an-upgrade/).
- **Needed by your site:** Select **Ignore** to keep it and hide it from the results.
- **Suspicious, or you're unsure:** Don't select **Delete** or **Ignore** yet. [Find out what the file is](/guides/scan-results/check-unfamiliar-wordpress-files/), or ask your web host to help.

**Before you delete any file**, including a leftover, check with your web host or developer that your site doesn't need it, then [back up your files and database](https://developer.wordpress.org/advanced-administration/security/backup/), because Shield can't restore a deleted file. Then select **Delete**.

If you need to exclude file or folder paths from scans, you can use the [Scan Exclusions option](/components/scans/exclude-files-and-folders/), which requires ShieldPRO.

For more, see the [guide to all Shield scans](/components/scans/guide-to-all-scans/) or our [2017 blog article announcing the Unrecognised File Scanner](https://getshieldsecurity.com/blog/eliminate-hacker-files-wordpress/).
