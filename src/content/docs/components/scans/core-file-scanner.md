---
title: "Core file scanner"
---

<a id="What-is-the-WordPress-Core-File-Scanner-RhD59"></a>
<a id="what-is-the-wordpress-core-file-scanner"></a>
<a id="What-are-the-WordPress-Core-files-sBjKn"></a>
<a id="what-are-the-wordpress-core-files"></a>

WordPress core files are the files installed with WordPress that run your website and its admin interface. The Core File Scanner, part of the [Automatic WordPress File Scanner](/components/scans/automatic-file-scanner/), checks them against the official files for your installed version. It reports any that have been modified or are missing.

These files shouldn't normally change between WordPress updates, so investigate any difference. A modified file may contain code that shouldn't be there. Review what the scanner finds in **Shield → Actions Queue**, then see [how to investigate and repair core files](/guides/scan-results/repair-core-files/). The scanner doesn't change files unless you repair a file yourself or turn on automatic repair.

Extra files in the **wp-admin** and **wp-includes** folders are reported by the [Unrecognised File Scanner](/components/scans/unrecognised-file-scanner/). That scanner doesn't remove them. You decide whether to keep or delete each one.

<a id="How-does-the-WordPress-Core-File-Scanner-work-SfQqK"></a>
<a id="how-does-the-wordpress-core-file-scanner-work"></a>

## Scan and repair settings

These options are under **Shield → Configure → Scans → File scanning → WordPress File Scanner**:

-   **WordPress core** - Found under **File Scan Areas**. It turns on both the core file check and the unrecognised file check. It's included in the free plugin and is on by default. Scans run once a day unless you choose [a more frequent schedule](/components/scans/daily-frequency/), which requires ShieldPRO. You can also [run a manual scan](/components/scans/run-a-manual-scan/).
-   **Automatic File Repair** - Requires ShieldPRO and is off by default. With its **WP Core** choice selected, Shield tries to replace modified core files, and restore missing ones, after each scheduled scan. Scans you run yourself don't trigger it. It uses the official WordPress files and doesn't delete unrecognised files.

**Important**: A repair replaces the whole file, so any changes in it are lost. Automatic repair doesn't ask first. Before you turn it on, back up your site and check whether any reported file contains changes you need. If one does, leave automatic repair off.

<a id="What-does-the-Core-File-Scanner-not-do-wUpjB"></a>

## What does the Core File Scanner not do?

It doesn't check plugins or themes, including those that ship with WordPress, such as Akismet, Hello Dolly and the Twenty-something themes. The [Plugin and Theme Scanner](/components/scans/plugin-and-theme-scanner/) checks plugins and themes separately and requires ShieldPRO.

<a id="I-need-further-help-and-information-kipRY"></a>
<a id="i-need-further-help-and-information"></a>

## Further reading

-   [Investigate unexpected core differences](/guides/scan-results/investigate-unexpected-core-differences/)
-   [A Complete Guide To The Shield Security Scans](/components/scans/guide-to-all-scans/)
-   [Monitor WordPress Core Files For Hacks](https://getshieldsecurity.com/blog/wordpress-core-file-scanner-automatic-repair/) (the scanner's original 2016 announcement)
