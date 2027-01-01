---
title: "Unrecognised file scanner"
---

The Unrecognised File Scanner is a part of the [Automatic WordPress File Scanner](/components/scans/automatic-file-scanner/). 

It identifies files that aren't on the WordPress Core File list. It doesn't remove them. 

Using the same list of official files (as from the [Core File scanner](/components/scans/core-file-scanner/)) it identifies files that aren't on the list. Non-standard files stored inside the WordPress core installation may be harmless or malicious, so review each one before deciding whether to keep or remove it.

<a id="How-does-the-Unrecognised-File-Scanner-work-r77DO"></a>

## How does the Unrecognised File Scanner work?

It scans for files in your core WordPress folders that are not part of your WordPress installation.

The Unrecognised File Scanner will scan " **wp-admin**" and "**wp-includes**" folders. 

Once the scanner detects the unrecognised files, they will be flagged in Shield's Actions Queue. Then, you can [keep or remove them](/components/scans/guide-to-all-scans/). Select **Ignore** to keep a file and hide it from the results, or **Delete** to remove it.

To learn more about the Unrecognised File Scanner [read our blog article here](https://getshieldsecurity.com/blog/eliminate-hacker-files-wordpress/).

**Important**: After the WordPress upgrade, the scanner could report a certain number of files as "unrecognised" but they could be left over from an earlier WordPress version. For more information on this, [read the article here](/guides/scan-results/check-unrecognised-files-after-an-upgrade/).

<a id="How-to-exclude-file-or-folder-paths-from-scans-84CdG"></a>

### How to exclude file or folder paths from scans

To do this, you can use the Scan Exclusions option, which requires ShieldPRO and is best explained in [this article here](/components/scans/exclude-files-and-folders/).

We also highly recommend you to read [A Complete Guide To The Shield Security Scans here](/components/scans/guide-to-all-scans/).
