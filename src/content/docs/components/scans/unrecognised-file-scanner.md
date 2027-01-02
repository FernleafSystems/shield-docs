---
title: "Unrecognised file scanner"
---

The Unrecognised File Scanner is part of the [Automatic WordPress File Scanner](/components/scans/automatic-file-scanner/). It reports files in the **wp-admin** and **wp-includes** folders that aren't on the official WordPress file list, which the [Core File Scanner](/components/scans/core-file-scanner/) also uses. The Unrecognised File Scanner doesn't remove any files.

<a id="How-does-the-Unrecognised-File-Scanner-work-r77DO"></a>
<a id="how-does-the-unrecognised-file-scanner-work"></a>

## Review unrecognised files

Go to **Shield → Actions Queue → Fix now → WordPress Files**. Unrecognised files may be harmless or malicious, so review each one before deciding whether to keep or remove it.

Some may be left over from an earlier WordPress version. [Check for leftover files after an upgrade](/guides/scan-results/check-unrecognised-files-after-an-upgrade/).

If you're unsure about a file, don't select **Ignore** or **Delete** yet. [Assess the file](/guides/scan-results/assess-suspected-malware/) first.

-   **Ignore** keeps the file and hides it from the results. It can stay hidden even if the file changes later, but [you can undo this](/guides/scan-results/show-ignored-or-repaired-results/).
-   **Delete** removes the file, and Shield can't restore it. **Before you delete a file**, check with your web host or developer that your site doesn't need it. Then [back up your files and database](https://developer.wordpress.org/advanced-administration/security/backup/).

<a id="How-to-exclude-file-or-folder-paths-from-scans-84CdG"></a>

## How to exclude file or folder paths from scans

Use [Scan Exclusions](/components/scans/exclude-files-and-folders/), which requires ShieldPRO. Shield doesn't check excluded files at all, including for malware.

## Further reading

-   [A Complete Guide To The Shield Security Scans](/components/scans/guide-to-all-scans/)
-   [Eliminate Hacker Files With The WordPress File Security Bouncer](https://getshieldsecurity.com/blog/eliminate-hacker-files-wordpress/) (the scanner's original 2017 announcement)
