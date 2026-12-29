---
title: "Unrecognised file scanner"
---

The Unrecognised File Scanner is a part of the [Automatic WordPress File Scanner](/components/scans/automatic-file-scanner/). 

It identifies and eliminates all files that aren't on the WordPress Core File list. 

Using the same list of official files (as from the [Core File scanner](/components/scans/core-file-scanner/)) it identifies files that aren't on the list. Any non-standard files stored inside the WordPress core installation are simply in the wrong place and should be removed.

<a id="How-does-the-Unrecognised-File-Scanner-work-r77DO"></a>

## How does the Unrecognised File Scanner work?

It scans for any files in your core WordPress folders that are not part of your WordPress installation.

The Unrecognised File Scanner will scan " **wp-admin**" and "**wp-includes**" folders. 

Once the scanner detects the unrecognised files, they will be flagged in Scan Results. Then, you can [keep them or remove manually](/components/scans/guide-to-all-scans/).

To learn more about the Unrecognised File Scanner [read our blog article here](https://getshieldsecurity.com/blog/eliminate-hacker-files-wordpress/).

**Important**: After the WordPress upgrade, the scanner could report a certain number of files as "unrecognised" but they could be part of the WordPress core installation files. For more information on this, [read the article here](/guides/scan-results/check-unrecognised-files-after-an-upgrade/).

<a id="How-to-exclude-file-or-folder-paths-from-scans-84CdG"></a>

### How to exclude file or folder paths from scans

To do this, you can use Scan Exclusions options which is best explained in [this article here](/components/scans/exclude-files-and-folders/).

We also highly recommend you to read [A Complete Guide To The Shield Security Scans here](/components/scans/guide-to-all-scans/).
