---
title: "Automatic file scanner"
---

The Automatic WordPress File Scanner is a part of the [Scans Zone](/components/scans/scans-overview/). It scans and monitors WordPress files for changes. 

It automatically scans the integrity, detects and repairs your core WordPress folders, plugin & theme files and PHP malware.

This is a single filesystem scanner, which is a combination of the 4 scanners:

-   [WordPress Core File Scan](/components/scans/core-file-scanner/)
-   [Unrecognised Core File Scan](/components/scans/unrecognised-file-scanner/)
-   [Plugin/Theme Scan](/components/scans/plugin-and-theme-scanner/)
-   [Malware Scan](/components/scans/malware-scanner/)

<a id="How-to-access-the-Automatic-WordPress-File-Scanner-and-how-it-works-BaHH4"></a>

## How to access the Automatic WordPress File Scanner

The Automatic WordPress File Scanner is located under the Shield main navigation menu > Configure > Scans > **WordPress File Scanner**.

[![File scanning settings show the WordPress File Scanner enabled and the selected scan areas.](/downloads/b8d29b142367d83e5d2b.jpg)](/downloads/b8d29b142367d83e5d2b.jpg)

When it runs, it’ll run all the available scanners together in 1 single pass, including any extras we add further down the line.

The scanner also tightly integrates with our [ShieldNET Hashes API](https://wphashes.com/), meaning results are far more accurate, especially for premium plugins and themes.

To learn how to configure this scanner and how it works in practice, we highly recommend you to read [A Complete Guide To The Shield Security Scans here](/components/scans/guide-to-all-scans/).

We also recommend you to read:

-   [What are WordPress Vulnerabilities and How Can I Address Them?](https://getshieldsecurity.com/blog/wordpress-vulnerabilities-and-how-to-address-them/)
