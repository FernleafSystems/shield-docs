---
title: "Unrecognised file summary"
---

The Unrecognised Files Scanner is a part of the [Automatic WordPress File Scanner](/components/scans/automatic-file-scanner/).

<a id="How-does-the-Unrecognised-File-Scanner-work-cMicj"></a>

## How does the Unrecognised File Scanner work?

The [Unrecognised Files Scanner](/components/scans/unrecognised-file-scanner/) flags, but doesn't remove, files in the `wp-admin` and `wp-includes` folders that aren't on the [WordPress Core File](/components/scans/core-file-scanner/) list. (Core files are the WordPress installation files)

<a id="What-are-the-Unrecognised-files-GkM_K"></a>

## What are the Unrecognised files?

Unrecognised files are the files in the `wp-admin` and `wp-includes` folders that are not part of your WordPress core installation. 

In other words, non-standard files stored in those folders are identified as unrecognised.

<a id="What-Unrecognised-files-should-be-removed-XWPZR"></a>

## What Unrecognised files should be removed?

The Unrecognised File Scanner will detect Unrecognised files. They may be harmless or malicious, so review each one under the Actions Queue section of the Shield plugin. Then you decide whether to remove or to keep them. Select **Delete** to remove a file, or **Ignore** to keep it and hide it from the results.

If you need to exclude file or folder paths from scans, you can use the [Scan Exclusions option](/components/scans/exclude-files-and-folders/), which requires ShieldPRO.

If you are still unsure which unrecognised files you should keep or remove, please talk to your web host and they'll help you determine what's best for your site.

To learn more about the Unrecognised Files Scanner, [read our blog article here](https://getshieldsecurity.com/blog/eliminate-hacker-files-wordpress/).

We also highly recommend you to read [A Complete Guide To The Shield Security Scans here](/components/scans/guide-to-all-scans/).
