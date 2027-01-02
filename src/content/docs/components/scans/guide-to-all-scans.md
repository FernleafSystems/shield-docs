---
title: "Guide to all scans"
---

[Shield's scans](/components/scans/scans-overview/) look for changed or unexpected files, malware, known vulnerabilities and abandoned plugins. They report what they find so that you can decide what to do about it.

**Note**: Scanners and options marked \[Pro Only\] require a [ShieldPRO plan](/start-here/shieldpro/compare-shieldpro-features/) that includes them.

<a id="1-Configuration--CjRLH"></a>

## #1 Configuration

Go to **Shield → Configure → Scans**, adjust the scan options described below, then save your changes.

Some screenshots are from an earlier version. **Scan schedule** is now part of **File scanning**, and **FileLocker** is now called **Critical File Locker**.

<a id="The-File-Scans-and-Malware-section-Lujc7"></a>

#### The 'WordPress File Scanner' section

[![File scanning settings show the WordPress File Scanner enabled and the selected scan areas.](/downloads/b8d29b142367d83e5d2b.jpg)](/downloads/b8d29b142367d83e5d2b.jpg)

> **1) Keep 'WordPress File Scanner' on (recommended)**

It's on by default, under **File scanning**, and combines 4 scans:

-   [WordPress Core File Scan](/components/scans/core-file-scanner/)
-   [Unrecognised Core File Scan](/components/scans/unrecognised-file-scanner/)
-   \[Pro Only\] [Plugin/Theme Scan](/components/scans/plugin-and-theme-scanner/), including premium plugins and themes
-   \[Pro Only\] [Malware Scan](/components/scans/malware-scanner/). Some plans add an [AI-based malware assessment](https://getshieldsecurity.com/blog/malai-artifical-intelligence-php-malware-wordpress).

Shield also finds [cloaked plugins](/components/scans/detect-cloaked-plugins/), which are installed on your site but hidden from the WordPress **Plugins** page, so they're easy to overlook. This is a separate check with nothing to turn on.

> **2) Select file scan areas** <strong>(recommended)</strong>

Under **File Scan Areas**, select what you want to scan. Only WordPress core is selected by default, and it covers the first two scans above. The [other scan areas](/components/scans/scan-areas/) are \[Pro Only\].

If you select **PHP malware**, Shield can store a copy of a flagged file and send it for analysis without asking you. [Read about this](/components/scans/malware-scanner/) first.

[![File Scan Areas with all six locations selected under Scans](/downloads/7dea57a1d2d433e410cb.jpg)](/downloads/7dea57a1d2d433e410cb.jpg)

> **3) Repair files automatically (optional)**

\[Pro Only\] **Automatic File Repair**, under **File scanning**, is off by default. After each scheduled scan, Shield tries to restore the original versions of modified files, and missing WordPress core files, in the areas you select for repair. It can repair plugins and themes only if they come from WordPress.org.

**Important**: A repair replaces the whole file without asking you, so any changes you've made to it are lost. We suggest leaving this off until you're familiar with your scan results. Before you turn it on, back up your site and [review any open findings](/guides/scan-results/repair-core-files/).

[![Automatic File Repair disabled for WordPress core, plugins and themes](/downloads/8c01302e7d0b8daecaba.jpg)](/downloads/8c01302e7d0b8daecaba.jpg)

> **4)** <strong>Scan exclusions (optional)</strong>

\[Pro Only\] Under **Advanced options**, you can [exclude file/folder paths](/components/scans/exclude-files-and-folders/) from the 'WordPress File Scanner'. Shield won't report problems in the files you exclude.

[![Advanced scan settings show the Scan Exclusions list for file and folder paths.](/downloads/f654078d221a954c4a05.jpg)](/downloads/f654078d221a954c4a05.jpg)

**Note**: Shield automatically [leaves out PHP files that are empty or have no code to run](/guides/scan-results/identify-irrelevant-files/). If a WordPress, plugin or theme PHP file has been emptied, it won't be reported as modified.

> **5)** <strong>Review Next Items (optional)</strong>

Also under **Advanced options**, **Review Next Items** chooses which less urgent items the **Actions Queue**, Shield's list of issues to review, asks you to look at. These are configuration issues, plugins and themes with updates, and inactive plugins and themes. All of them are selected by default.

[![Advanced scan options with plugin and theme updates selected for Review Next in the Actions Queue.](/downloads/0b307e153e0d46489f86.jpg)](/downloads/0b307e153e0d46489f86.jpg)

Some items are deselected in this example.

Items you leave out are no longer counted or reported anywhere, including the Actions Queue, the WordPress dashboard widget and reports.

This setting doesn't affect vulnerable or abandoned plugins.

<a id="The-Vulnerabilities-Plugins-Themes-section-ej7RZ"></a>

#### **The 'Vulnerable and abandoned plugins' section**

[![Scan settings for vulnerable and abandoned plugins, automatic updates and update delay.](/downloads/1b4279cd8f7d6d787e9b.jpg)](/downloads/1b4279cd8f7d6d787e9b.jpg)

> **1)** \[Pro Only\] **Configure '**[**Update Delay**](/components/scans/update-delay/)**' feature (optional)**

Shield can make automatic WordPress core, plugin and theme updates wait for up to 7 days. This gives you time to check for problems with a release, but it can also delay urgent security fixes unless you install them yourself. It's off by default.

[![Vulnerable and abandoned plugins settings with Update Delay set to two days.](/downloads/0cc26b715c3155683a62.jpg)](/downloads/0cc26b715c3155683a62.jpg)

> **2) Keep the '**[Abandoned Plugins Scanner](/components/scans/abandoned-plugins/)**' on (recommended)**

This finds plugins from WordPress.org that haven't been updated there for more than 2 years. It's on by default.

> **3)** \[Pro Only\] **Keep the '**[Vulnerability Scanner](/components/scans/vulnerability-scanner/)**' on (recommended)**

This compares the versions of your installed plugins and active theme against a list of known vulnerabilities. It's on by default with ShieldPRO.

You can also turn on **Automatic Updates** for vulnerable plugins. It's off by default and doesn't include themes. These updates install without asking you and ignore **Update Delay**, so make sure your site is backed up regularly.

<a id="the-filelocker-section"></a>

#### **The 'Critical File Locker' section**

> **1) Detect changes to important files (recommended)**

\[Pro Only\] Select the files you want [File Locker](/components/scans/file-locker/) to watch. None are selected by default. Shield saves a copy of each file as it is now, so first make sure it contains only code you trust.

[![FileLocker settings with the WordPress configuration, theme functions and root files selected](/downloads/5fc22757713a743b91dd.jpg)](/downloads/5fc22757713a743b91dd.jpg)

If a file changes, you can compare the two versions, then keep the change or restore the saved copy. File Locker doesn't stop a file from being changed.

<a id="The-Scan-Options-section-B4Pb_"></a>
<a id="the-scan-schedule-section"></a>

#### **Scan schedule**

> **1)** \[Pro Only\] **Set the** [daily scan frequency](/components/scans/daily-frequency/) **(recommended)**

All the scans you've turned on run once a day by default. To find problems sooner, go back to **File scanning** and increase **Daily Scan Frequency**, up to 24 times a day.

Shield picks a random start time between 1 a.m. and 8 a.m. in your site's timezone. You can [change the start hour](/components/scans/daily-frequency/#change-the-start-hour).

<a id="2-Set-email-alerts-from-your-site-scans-Xtxi-"></a>

## #2 Set email alerts from your site scans

Go to **Shield → Reports → Reporting & Alerts Configuration → Email notifications**.

The **Recommended** alert profile is selected by default. Choose another profile, or pick which scan findings and site changes trigger an email. See [Alert options](/components/reports/alert-options/) for what each profile includes. Shield emails you once about new findings, so check the **Actions Queue** for any that are still open.

You can also set a separate schedule for your [security summary](/components/reports/security-summary/).

<a id="3-Run-scans-lMlPO"></a>

## #3 Run scans

Scans run automatically once a day, unless you change [**Daily Scan Frequency**](#the-scan-schedule-section).

To [run a scan yourself](/components/scans/run-a-manual-scan/), go to **Shield → Actions Queue → Run Manual Scan**, choose your scans and select **Run Scans Now**. File Locker and cloaked plugin checks run separately, so they aren't in this list.

[![Manual scan selection for WordPress files, vulnerabilities and abandoned plugins](/downloads/9c37f274db6cf76f5603.jpg)](/downloads/9c37f274db6cf76f5603.jpg)

<a id="4-Review-scan-results-details--take-actions-OPpUt"></a>

## #4 Review scan results details & take actions

When a scan has finished:

1.  Go to **Shield → Actions Queue → Fix now**. Less urgent items, such as unidentified files in _wp-content_, are under **Review next**
2.  For file findings, select **View files** (the button includes the number of files) to open the results table
3.  Review each finding, then decide what to do with it

[![Actions Queue with Fix now selected while a WordPress filesystem scan is running.](/downloads/3be038b099f96c7eaf55.jpg)](/downloads/3be038b099f96c7eaf55.jpg)

Files can be marked as [modified, unrecognised or unidentified](#What-is-the-difference-between-unrecognised-modified-and-unident-2yp__). Select a file in the table to see its details and contents. For a modified file, **Changes (Diff)** compares it with the original, if Shield can get one. If you can't explain a file or a change, leave the finding open and [assess it as suspected malware](/guides/scan-results/assess-suspected-malware/).

**Before you repair or delete a file**, back up your site's files and database, and use **Download file** in the file details to keep a private copy.

-   **Repair** replaces the whole file with the original, so any changes you need in it are lost. It's available only for modified or missing WordPress core files, and modified files in some WordPress.org plugins and themes.
-   **Delete** removes the file from your site.
-   **Repair or delete** repairs the selected files where repair is available. If it isn't, files that are unrecognised, unidentified or flagged as malware may be deleted.
-   **Ignore** hides the finding. It doesn't make the file safe, and the finding can stay hidden even if the file changes later.

> **1) WP Core File Scanner**

Modified or missing WordPress core files are listed under **WordPress Files**. See [how to repair core files](/guides/scan-results/repair-core-files/).

\[Pro Only\] If you scan the **WordPress site root**, files there that aren't part of WordPress are also listed, as **Unidentified**. Your host or a plugin may have added them. Ignore a file only if you know what it is and expect it to be there.

[![WordPress Files results highlighting the Ignore action for a selected unidentified file.](/downloads/31b4d9f766c0bf8b1c0f.jpg)](/downloads/31b4d9f766c0bf8b1c0f.jpg)

\[Pro Only\] If you scan the **WP Content directory**, unidentified files in _wp-content_ with no other findings appear together under **Review next** and don't trigger critical alerts.

[![Actions Queue shows unidentified files under Review next, with a button to view them.](/downloads/b25c9102355a602fe862.jpg)](/downloads/b25c9102355a602fe862.jpg)

You can filter these files by folder and file type. Choose a folder and review the matches. If you expect them all to be there, select **Ignore \[number\] in this folder**. Files that don't match your filters aren't ignored.

[![Unidentified Files results can be filtered by folder and file type.](/downloads/ca789f7cbb000d65f53c.jpg)](/downloads/ca789f7cbb000d65f53c.jpg)

> **2) Unrecognised File Scanner**

Extra files in the `wp-admin` and `wp-includes` folders are also listed under **WordPress Files**, as **Unrecognised**. Some may be [left over from an earlier WordPress version](/guides/scan-results/check-unrecognised-files-after-an-upgrade/). Review each file, then delete or ignore it, or leave the finding open if you're unsure.

[![WordPress Files results highlighting the delete and ignore actions for an unrecognised file.](/downloads/5e5bb31ba6f26b206155.jpg)](/downloads/5e5bb31ba6f26b206155.jpg)

Your web host can help you work out whether your site needs a file.

> **3) Plugin/Theme Scanner - plugin files**

\[Pro Only\] Results are listed under each plugin's name. Modified files can be ignored, or repaired if Shield offers **Repair**. Unrecognised files, which aren't part of the plugin, can be deleted or ignored.

If you changed a file yourself and you're sure it's legitimate, you can ignore it. Updating or repairing the plugin can still overwrite your change.

[![Modified Classic Editor file with repair, delete and ignore actions highlighted](/downloads/7ab9f0681c4278f15a44.jpg)](/downloads/7ab9f0681c4278f15a44.jpg)

If you're unsure about an unrecognised file, ask the plugin author whether it belongs to your version of the plugin. Leave the finding open until you know. If they don't recognise it, [assess it as suspected malware](/guides/scan-results/assess-suspected-malware/) before you delete it.

> **Plugin/Theme Scanner - theme files**

\[Pro Only\] Theme files work the same way as plugin files. If you're unsure about one, ask the theme author.

[![Modified Twenty Twenty-Five theme file with repair, delete and ignore actions](/downloads/a4bc791922d91bfc19fd.jpg)](/downloads/a4bc791922d91bfc19fd.jpg)

> **4) Vulnerability Scanner**

\[Pro Only\] Plugins and themes with known vulnerabilities are listed under **Vulnerabilities**. Select **Vulnerability Lookup** to read about the vulnerability. You can't ignore these findings.

Back up your site, then:

-   **If you see "Go to updates"**, select it and install the update.
-   **If you see "Go to plugin" or "Go to theme"**, WordPress has no update for it. Check with its developer for a fixed version. Until you can install one, the safest option is to [delete the plugin or replace the theme](/components/scans/vulnerability-scanner/#what-to-do-when-a-vulnerability-is-found). Deleting a plugin can also delete its settings and data.

[![Actions Queue showing vulnerable plugins under Fix now, with update and vulnerability lookup buttons.](/downloads/17028bfa5f9eccc5addd.jpg)](/downloads/17028bfa5f9eccc5addd.jpg)

Vulnerable plugins are flagged on the WordPress **Plugins** page as well.

[![Installed Plugins highlighting the Vulnerable filter and a plugin update warning with a More Info link.](/downloads/34327538fe14f52957cd.jpg)](/downloads/34327538fe14f52957cd.jpg)

> **5) The Abandoned Plugin Scanner**

Plugins that haven't been updated on WordPress.org for more than 2 years are listed under **Abandoned Assets**. This doesn't prove that a plugin is unsafe, but any vulnerabilities found since its last update may not have been fixed.

We recommend [replacing the plugin, or removing it if you don't need it](/components/scans/abandoned-plugins/#how-does-the-abandoned-plugin-scanner-work). Back up your site first. If you decide to keep it for now, you can ignore the finding.

[![Abandoned Assets in the Actions Queue offers Go to plugin and Ignore for each listed item.](/downloads/fa640b4a44ca4f9ac536.jpg)](/downloads/fa640b4a44ca4f9ac536.jpg)

> **6) Malware Scanner**

\[Pro Only\] Files containing code that looks like malware are listed under **PHP Malware**. Legitimate code can also be flagged, so [assess each file](/guides/scan-results/assess-suspected-malware/) before you repair, delete or ignore it. To learn more, read the [Malware scanner FAQ](/components/scans/malware-scanner-faq/).

[![A selected PHP malware finding offers Repair or delete and Ignore actions.](/downloads/bf169835a054ca1c8fe8.jpg)](/downloads/bf169835a054ca1c8fe8.jpg)

Example: An unrecognised file in WP core classified as malware.

Plans that include [MAL{ai}](/components/scans/malware-scanner-faq/#What-is-MALai-4wz-v), Shield's AI-based malware analysis, can show whether a flagged file is likely to be malicious. A prediction is an estimate, not proof.

Shield hides malware matches marked 'Predicted clean' by default. To see them, select **Display results → Show Predicted Clean Results**.

[![PHP malware scan menu for showing predicted clean, ignored, repaired or deleted results](/downloads/887fce64ee5fe2792cd4.jpg)](/downloads/887fce64ee5fe2792cd4.jpg)

On the same plans, you can also request an assessment of a PHP file that isn't flagged as malware, such as an unidentified file. Open its details and select **MAL{ai} Lookup**. Make sure the file contains no private data, then tick the box to accept the warnings and select **Run MAL{ai} Query**. This sends the file to Shield's MAL{ai} service.

[![Malware lookup tab showing file submission warnings and the required acknowledgement.](/downloads/3d4f05465ebd3594487d.jpg)](/downloads/3d4f05465ebd3594487d.jpg)

> **7) Cloaked Plugins**

Plugins hidden from the WordPress **Plugins** page are listed under **Cloaked Plugins**. Select a plugin's name to see its details, then follow [how to review cloaked plugins](/components/scans/detect-cloaked-plugins/#review-and-take-action).

[![Cloaked Plugin details explaining why Site Kit was flagged and showing options to ignore it](/downloads/9d569537b2d6b4fc8e67.jpg)](/downloads/9d569537b2d6b4fc8e67.jpg)

Ignore a plugin only if you recognise it and have confirmed that it's expected on your site. Shield doesn't deactivate or remove cloaked plugins for you.

> **8) File Locker**

\[Pro Only\] If a file you selected changes, such as your theme's `functions.php`, it's listed under **Critical File Locker**. Compare the two versions and download any you may need, then choose:

-   **Restore File** overwrites the current file with the saved copy.
-   **Accept Changes** keeps the current file and replaces the saved copy with it.

See [how to review a changed file](/components/scans/file-locker/#review-a-changed-file).

<a id="5-Most-common-questions-1p3Bc"></a>

## #5 Most common questions

<a id="How-can-I-adjust-scanner-notices-about-plugintheme-updateactive-stat-dsoqt"></a>

##### **How can I adjust scanner notices about plugin/theme update/active status?**

Go to **Shield → Configure → Scans → Advanced options** and choose what to include under **Review Next Items**.

<a id="I-received-alert-report-by-email-What-should-I-do-next-4NLw2"></a>

##### **I received alert report by email. What should I do next?**

A scan alert email summarises the new findings from a scan. Select **Review scan results** in the email to open the **Actions Queue**, then follow [#4 Review scan results details & take actions](#4-Review-scan-results-details--take-actions-OPpUt) above.

A finding may no longer be listed if it has been resolved or ignored since the email was sent.

<a id="Where-can-I-find-the-list-of-filesplugins-detected-by-the-scans-80AHp"></a>

##### Where can I find the list of files/plugins detected by the scans?

Current findings are in the **Actions Queue**. For earlier scans, look for **Items Found In Scan** events in your [WP Activity Log](/components/logs/review-site-activity/), under **Investigate**. Each event lists up to 30 items.

<a id="Where-can-I-see-what-filesplugins-have-been-deletedrepairedupdated-uu4pT"></a>

##### Where can I see what files/plugins have been deleted/repaired/updated?

These are also in your [WP Activity Log](/components/logs/review-site-activity/). Look for these events:

- **Scan Item Repair Success**

- **Scan Item Delete Success**

- **Plugin Upgraded**

<a id="How-can-I-get-instant-alerts-on-the-vulnerable-pluginsthemes-and-File-VeI_c"></a>
<a id="how-can-i-get-instant-alerts-on-the-vulnerable-pluginsthemes-and-file-locker-changes"></a>

#### How can I get alerts about vulnerable plugins/themes and File Locker changes?

\[Pro Only\] Both email alerts are on by default. You can change them in your [alert options](/components/reports/alert-options/). Neither is instant. Shield sends vulnerability alerts after a scan finds something new, and File Locker alerts after it detects a change.

<a id="File-is-flagged-as-malware-but-it-isnt-What-should-I-do-_ST95"></a>

##### File is flagged as "malware" but it isn't. What should I do?

First, [check that it's a false positive](/guides/scan-results/review-false-positives/#how-do-i-check-a-finding). If it is, you can ignore that file in the scan results. This hides the finding on your site. It doesn't report the file to Shield as clean.

<a id="How-can-I-reveal-the-ignored-scan-results-SZ0wE"></a>

##### How can I ignore scan results in bulk?

Review every result first, because this can hide real problems. To ignore some of them, select their rows in the results table, then select **Ignore**. To ignore them all, select **Ignore all results**. It also ignores results you haven't selected and results hidden by a search.

[![WordPress file scan results with Ignore all results highlighted](/downloads/8e1969001fad83ef2ef6.jpg)](/downloads/8e1969001fad83ef2ef6.jpg)

<a id="How-can-I-reveal-the-ignored-scan-results-cNJkI"></a>
<a id="how-can-i-reveal-the-ignored-scan-results"></a>
<a id="How-to-un-hide-the-ignored-repaired-and-deleted-scan-results-GsWYh"></a>
<a id="how-to-un-hide-the-ignored-repaired-and-deleted-scan-results"></a>

##### How can I reveal ignored, repaired or deleted scan results?

Above the file results table, open **Display results** and select **Show Ignored Results**, **Show Repaired Results** or **Show Deleted Results**. This changes only what the table shows. If there's no table to open, see [Show ignored or repaired results](/guides/scan-results/show-ignored-or-repaired-results/).

To stop ignoring a file, select the eye icon (**Unignore**) in its row.

[![An ignored Classic Editor file appears in scan results with the Unignore action highlighted.](/downloads/f836b4ee18e5900c9f98.jpg)](/downloads/f836b4ee18e5900c9f98.jpg)

To stop ignoring everything at once, use the [**Clear Ignore Flags**](/guides/scan-results/show-ignored-or-repaired-results/#clear-ignore-flags-with-a-new-scan) option when you run a manual scan. It clears every ignored result for the scans you select, and Shield doesn't keep a list of what you had ignored. Any problems the scan still finds are then listed again.

[![Clear Ignore Flags is checked on the manual scan screen to reveal previously ignored results.](/downloads/f77b71a92b7238fc4858.jpg)](/downloads/f77b71a92b7238fc4858.jpg)

<a id="What-is-the-difference-between-unrecognised-modified-and-unident-2yp__"></a>

##### What is the difference between "unrecognised", "modified" and "unidentified" file?

-   **Unrecognised** - An extra file inside WordPress's own folders, a plugin or a theme. It isn't one of the files Shield expects there.
-   **Modified** - A WordPress, plugin or theme file whose contents differ from the original. If Shield can't get the original, it means the file has changed since Shield first recorded it.
-   **Unidentified** - A file in _wp-content_ or the main WordPress folder that Shield has no original to compare with. Plugins and hosts often create these, so the status alone doesn't mean the file is harmful or safe. Find out what created it before you ignore it.

<a id="Can-I-set-scanners-to-auto-repair-or-delete-modifiedunrecognised-file-zx7vI"></a>

##### Can I set scanners to auto repair or delete modified/unidentified files?

\[Pro Only\] You can set Shield to [repair modified files, and missing WordPress core files, automatically](/guides/scan-results/repair-core-files/#How-to-access-the-Automatic-File-Repair-options-8LJxz). It replaces them without asking you first.

Shield never deletes unrecognised or unidentified files automatically, because your site may need them to work.

To remove one yourself, first make sure your site doesn't need it and back up your site. Then:

-   **Unrecognised files** - Select the **Delete** icon in the file's row.
-   **Unidentified files under WordPress Files** - Select the file's row, then **Repair or delete**.
-   **Unidentified files under Review next** - Shield has no delete option here. Delete the file with your host's file manager, or ask your host to do it.

[![WordPress Files scan highlighting the repair or delete action for an unrecognised file.](/downloads/1a043a0b9080eceede14.jpg)](/downloads/1a043a0b9080eceede14.jpg)

<a id="How-does-Shield-repair-ie-plugin-files-lI4Lm"></a>
<a id="how-does-shield-repair-ie-plugin-files"></a>

##### How does Shield repair plugin files?

If the plugin is from WordPress.org, Shield downloads the original file for your installed version and replaces the one on your site. Any changes you've made to it are lost.

Some WordPress.org plugins can't be repaired this way. See [why **Repair** may be missing](/guides/scan-results/troubleshoot-a-failed-repair/#if-repair-is-missing).

<a id="Where-can-I-find-more-information-about-Shield-scans-BpI05"></a>

##### Where can I find more information about Shield scans?

See all our [scan guides](/components/scans/). Inside Shield, you can use the search box in the menu, or press Ctrl+K on any Shield page, to find a setting by name.

Most scan options also have a **?** icon that links to help.

If you still need help, [contact ShieldPRO support](/start-here/getting-help/contact-shieldpro-support/).
