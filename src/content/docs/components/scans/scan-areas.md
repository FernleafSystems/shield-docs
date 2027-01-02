---
title: "Scan areas"
---

File Scan Areas lets you choose which checks Shield runs when it scans your site's files. **WordPress core** is included in the free plugin and is the only area selected by default. The other areas require a ShieldPRO plan that includes them.

<a id="List-of-scan-areas--_YbW5"></a>

### List of scan areas

-   **WordPress core** - Compares your core files with the official files for your WordPress version and reports any that are modified or missing. It also looks for files that shouldn't be in the `/wp-admin/` and `/wp-includes/` directories. It doesn't look within the `/wp-content/` directory.

-   **Plugins** - Compares the files of all installed plugins, active or not, with the published files for the installed version of each plugin, and reports any that are modified or unrecognised. It doesn't include must-use plugins (mu-plugins), which WordPress loads automatically from a separate directory. Only the **PHP malware** area checks those.

    Premium plugins are also supported. If Shield can't get the published file details for the installed version, it checks for changes since it first recorded the files. Shield can't tell whether they had already been changed before that.

-   **Themes** - Checks all installed themes, including premium themes, in the same way as plugins.

-   **PHP malware** - Scans PHP files for malware patterns, including those in plugins, themes and the `/wp-content/` directory. It scans these files even if you don't select the other areas, but it doesn't replace those areas' own checks. Before you turn it on, read how Shield can [store a copy of a flagged file and send it for analysis](/components/scans/malware-scanner/).

-   **WP Content directory** - Many plugins and themes store working files in `/wp-content/`, and Shield has no originals to compare them with. This area lists `.php`, `.php5`, `.php7` and `.js` files, and any `.ico` or `.mo` files that contain PHP code, for you to review. It doesn't cover the plugins, themes and must-use plugins directories. Expect to see legitimate files listed.

-   **WordPress site root** - Checks the same file types as **WP Content directory**, but only in the main WordPress directory, not its subdirectories. It reports files that aren't part of WordPress, except `wp-config.php` and a few others. Attackers can hide files here among legitimate ones. Hosts and plugins also keep files here, so a reported file isn't necessarily malicious.

<a id="How-to-use-The-File-Scan-Areas-feature-l5Idh"></a>
<a id="how-tousethe-file-scan-areas-feature"></a>

## How to use The File Scan Areas feature

1.  Go to **Shield → Configure → Scans → File scanning**.
2.  Make sure **WordPress File Scanner** is on.
3.  Under **File Scan Areas**, select the areas you want to scan, then save your changes. The more areas you select, the longer the scan takes.

This screenshot is from an earlier version, so some names and the layout differ.

[![File Scan Areas under WordPress File Scanner in the Scans settings, with all six areas selected](/downloads/7dea57a1d2d433e410cb.jpg)](/downloads/7dea57a1d2d433e410cb.jpg)

The next scheduled scan uses your new selection, or you can [run a scan yourself](/components/scans/run-a-manual-scan/). Results appear in **Shield → Actions Queue**. Files reported only by the **WP Content directory** check are under **Review next**. Other files that need attention are under **Fix now**. [Assess any file you don't recognise](/guides/scan-results/assess-suspected-malware/) before you delete it.

The [Guide to all scans](/components/scans/guide-to-all-scans/) explains all of Shield's scans.
