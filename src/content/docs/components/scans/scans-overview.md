---
title: "Scans overview"
---

Shield's scans look for changed or unexpected files, malware, known vulnerabilities and abandoned plugins. Some scans require ShieldPRO, as marked below. Enabled scans run automatically, once a day by default. You can also run them yourself.

By default, scans only report what they find. Review each finding in **Shield → Actions Queue** before you repair, delete or ignore it. Ignoring a finding hides it but doesn't fix it. Shield can also [email you about new findings](/components/reports/alert-options/).

## Scan settings

Go to **Shield → Configure → Scans**.

[![Configure opens the Scans tab with file scanning areas and repair settings.](/downloads/d69e7c561d26130a6889.jpg)](/downloads/d69e7c561d26130a6889.jpg)

This screenshot is from an earlier version. **Daily Scan Frequency**, shown there under **Scan schedule**, is now in **File scanning**, and **FileLocker** is now called **Critical File Locker**.

**File scanning**

-   [**WordPress File Scanner**](/components/scans/automatic-file-scanner/) - on by default for WordPress core files. It combines 4 scans:
    -   [WordPress Core File Scan](/components/scans/core-file-scanner/) - modified or missing WordPress files.
    -   [Unrecognised Core File Scan](/components/scans/unrecognised-file-scanner/) - extra files in the WordPress core folders.
    -   [Plugin/Theme Scan](/components/scans/plugin-and-theme-scanner/) (ShieldPRO) - changed or unexpected plugin and theme files.
    -   [Malware Scan](/components/scans/malware-scanner/) (ShieldPRO) - files containing suspicious code. Some plans add an [AI-based malware assessment](https://getshieldsecurity.com/blog/malai-artifical-intelligence-php-malware-wordpress).
-   [**File Scan Areas**](/components/scans/scan-areas/) - choose what is scanned. Only WordPress core is selected by default. With ShieldPRO, select the other areas to scan them too, including plugins, themes and PHP malware.
-   [**Automatic File Repair**](/guides/scan-results/repair-core-files/#How-to-access-the-Automatic-File-Repair-options-8LJxz) (ShieldPRO) - off by default. After scheduled scans, Shield tries to restore the original versions of modified files in the areas you select for repair. This overwrites any changes you've made to those files. If you select WordPress core, Shield also tries to restore missing core files.
-   [**Daily Scan Frequency**](/components/scans/daily-frequency/) - once a day by default. More frequent scans require ShieldPRO.

**Vulnerable and abandoned plugins**

-   [**Abandoned Plugins**](/components/scans/abandoned-plugins/) - on by default. Finds WordPress.org plugins that haven't been updated for over 2 years.
-   [**Vulnerability Scanner**](/components/scans/vulnerability-scanner/) (ShieldPRO) - on by default. Checks your plugins and active theme for known vulnerabilities.
-   [**Update Delay**](/components/scans/update-delay/) (ShieldPRO) - off by default. Makes automatic updates wait a set number of days, so you have time to check for problems with a release.

**Critical File Locker**

-   [**File Locker**](/components/scans/file-locker/) (ShieldPRO) - off by default. Detects changes to important files you choose, such as `wp-config.php`, so you can accept them or restore the original.

**Advanced options**

-   [**Scan Exclusions**](/components/scans/exclude-files-and-folders/) (ShieldPRO) - exclude file or folder paths from file scans.

[Compare the free plugin and ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/).

Shield also does these automatically, with nothing to set here:

-   Shield detects [**Cloaked Plugins**](/components/scans/detect-cloaked-plugins/), which are hidden from the WordPress **Plugins** screen.
-   Shield leaves [irrelevant results](/guides/scan-results/identify-irrelevant-files/), such as empty files, out of file scan results.

## Run a scan and review the results

Go to **Shield → Actions Queue → Run Manual Scan** to [run a scan yourself](/components/scans/run-a-manual-scan/).

[![Manual scan selection for WordPress files, vulnerabilities and abandoned plugins](/downloads/9c37f274db6cf76f5603.jpg)](/downloads/9c37f274db6cf76f5603.jpg)

When the scan finishes, return to the **Actions Queue** to review what it found. In a file results table, use [**Display results**](/guides/scan-results/show-ignored-or-repaired-results/) to show findings that were ignored, repaired or deleted.

For help with each type of finding, read [A Complete Guide To The Shield Security Scans](/components/scans/guide-to-all-scans/).
