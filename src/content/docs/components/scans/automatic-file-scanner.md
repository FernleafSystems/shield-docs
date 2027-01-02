---
title: "Automatic file scanner"
---

The Automatic WordPress File Scanner, one of [Shield's scans](/components/scans/scans-overview/), checks your files and reports changes, unexpected files and suspicious code.

By default, it scans only WordPress core files, once a day. The other scan areas, including plugins, themes and PHP malware, require a [ShieldPRO plan](/start-here/shieldpro/compare-shieldpro-features/) that includes them, and you must select each one.

It combines 4 scans:

-   [WordPress Core File Scan](/components/scans/core-file-scanner/) - modified or missing WordPress files
-   [Unrecognised Core File Scan](/components/scans/unrecognised-file-scanner/) - extra files in the WordPress core folders
-   [Plugin/Theme Scan](/components/scans/plugin-and-theme-scanner/) (ShieldPRO)
-   [Malware Scan](/components/scans/malware-scanner/) (ShieldPRO)

<a id="How-to-access-the-Automatic-WordPress-File-Scanner-and-how-it-works-BaHH4"></a>

## How to access the Automatic WordPress File Scanner

Go to **Shield → Configure → Scans → File scanning**. The **WordPress File Scanner** switch is on by default.

[![File scanning settings show the WordPress File Scanner enabled and the selected scan areas.](/downloads/b8d29b142367d83e5d2b.jpg)](/downloads/b8d29b142367d83e5d2b.jpg)

This screenshot is from an earlier version, so some names and the layout differ.

-   **File Scan Areas** - Choose what to scan, then save your changes. **WordPress core** covers both core scans in the list above. [Scan areas](/components/scans/scan-areas/) describes each choice.
-   **Automatic File Repair** - Requires ShieldPRO and is off by default. After each scheduled scan, Shield tries to restore modified files, and missing WordPress core files. An area is repaired only if you select it both here and under **File Scan Areas**. Shield can repair plugins and themes only if they come from WordPress.org. It doesn't delete unrecognised files.

**Important**: Automatic repair replaces the whole file without asking you, so any changes in it are lost. Before you turn it on, back up your site and [run a scan](/components/scans/run-a-manual-scan/) with the areas you want to repair selected under **File Scan Areas**. Then check whether any file reported in **Shield → Actions Queue** contains changes you need. If one does, leave automatic repair off for that area.

Review what the scanner finds in **Shield → Actions Queue**. For help with each type of finding, read [A Complete Guide To The Shield Security Scans](/components/scans/guide-to-all-scans/).

Shield compares WordPress core files with the official ones for your version. For plugins and themes, it compares your files with reference hashes (file fingerprints) for the installed version where it can get them. These are available for some premium plugins and themes too. Otherwise, it compares them with its own earlier record of your files. That record can reveal later changes, but not whether a file was altered before Shield first recorded it.

The file scanner doesn't check for known vulnerabilities. The [Vulnerability Scanner](/components/scans/vulnerability-scanner/) does that separately.
