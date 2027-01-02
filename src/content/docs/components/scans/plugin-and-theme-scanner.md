---
title: "Plugin and theme scanner"
---

The scanner checks your installed plugins and themes for changed files, and for files that aren't part of the original plugin or theme. It lists what it finds in **Shield → Actions Queue** and emails you about new findings by default. To change the emails, see [Alert options](/components/reports/alert-options/).

The scanner requires ShieldPRO and is off by default. To turn it on, go to **Shield → Configure → Scans → File scanning**, make sure [**WordPress File Scanner**](/components/scans/automatic-file-scanner/) is on, select **Plugins** and **Themes** under **File Scan Areas**, and save your changes.

<a id="Why-is-this-important-for-security-CJRpb"></a>

## Why is this important for security?

No security plugin can block every intrusion. If someone does gain access to your site, this scanner helps you find the plugin and theme files they changed or added.

<a id="Important-Characteristics-of-the-PluginTheme-Guard-Qu6VE"></a>

## Important Characteristics of the Plugin/Theme scanner

<a id="The-Guard-only-tracks-changes-to-active-plugins-and-themes-iagzv"></a>
<a id="the-scanner-only-tracks-changes-to-active-plugins-and-themes"></a>

#### The scanner checks all installed plugins and themes

This includes plugins and themes that aren't active, and both parent and child themes.

It checks code files such as PHP, JavaScript and CSS. It doesn't report files that are missing from a plugin or theme.

<a id="The-Guard-starts-tracking-when-pluginsthemes-are-activated-not-when--uUxzm"></a>
<a id="the-scanner-starts-tracking-when-pluginsthemes-are-activated-not-when-theyre-installed"></a>

#### What the scanner compares your files with

-   **Published originals**: For WordPress.org plugins and themes, and some premium ones, Shield compares your files with hashes (fingerprints) of the original files for your installed version. If a file was already altered when you installed Shield, the scanner can still report it.
-   **A local baseline**: If Shield can't get published hashes, it records the files as they are on your site and reports later changes. This always applies to child themes. **If a file was already infected when Shield recorded it, the scanner treats it as normal.** The [PHP malware check](#The-Guard-does-NOT-SCAN-FOR-MALWARE-ZtUFB) can help you find it.

Shield records this baseline automatically, soon after it finds a new plugin, theme or version. Install plugins and themes only from a source you trust, so that the baseline starts with clean files.

#### Updates and changes made over FTP

The scanner compares files. It doesn't know who changed them or how.

-   **The version number changes**: Shield compares the files with the published originals for the new version, or records a new baseline. A normal update shouldn't cause a warning. If you upload one over FTP, files left over from the old version may be reported.
-   **The version number stays the same**: The next scan reports files that no longer match, whether they were changed over FTP, in a WordPress file editor or by an attacker.

<a id="The-Guard-does-NOT-SCAN-FOR-MALWARE-ZtUFB"></a>

#### The scanner does NOT SCAN FOR MALWARE

The scanner looks for **changes only**, including added files. A reported change isn't always malicious, and a scan with no findings doesn't prove that a plugin or theme is clean. If you can't explain a change, [assess the file](/guides/scan-results/assess-suspected-malware/).

To check for suspicious code, also select **PHP malware** under **File Scan Areas**. It's a separate check, and Shield can send flagged files to its online service for analysis. Read about the [Malware scanner](/components/scans/malware-scanner/) before you turn it on.
