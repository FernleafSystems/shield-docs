---
title: "Guide to all scans"
---

Shield Security helps you to detect and eliminate Infected/malware files and prevent future hacks completely automatically, using its powerful [Scans zone](/components/scans/scans-overview/) which is composed of various components - automatic scanners.

Here, we’ve put together an informative, complete guide to the Shield scans. By following the steps outlined in this guide, you will learn how to 

-   configure scans through Scans zone
-   set email alert reporting from scans
-   run scans and what to do next
-   review scan results details & take actions (with examples)

We also answer most common questions related to scans. 

Before we get started, **please note** that the certain scanners & options are [available in ShieldPRO only](/start-here/shieldpro/compare-shieldpro-features/). 

<a id="1-Configuration--CjRLH"></a>

## #1 Configuration

Start by configuring your scanners in the Scans zone in the plugin Configure section, adjust the scan options, then save the settings.

<a id="The-File-Scans-and-Malware-section-Lujc7"></a>

#### The 'WordPress File Scanner' section

[![File scanning settings show the WordPress File Scanner enabled and the selected scan areas.](/downloads/b8d29b142367d83e5d2b.jpg)](/downloads/b8d29b142367d83e5d2b.jpg)

> **1) Enable 'WordPress File Scanner' (recommended)**

This is a single filesystem scanner which is a combination of the 4 scanners:

-   [WordPress Core File Scan](/components/scans/core-file-scanner/)
-   [Unrecognised Core File Scan](/components/scans/unrecognised-file-scanner/)
-   \[Pro Only\] [Plugin/Theme Scan](/components/scans/plugin-and-theme-scanner/)
    
    Shield also detects changes in many premium plugins and themes (using crowd-sourced checksum data).
    
-   \[Pro Only\] [Malware Scan](/components/scans/malware-scanner/), including the [AI-based Malware scanner](https://getshieldsecurity.com/blog/malai-artifical-intelligence-php-malware-wordpress).
-   [Cloaked Plugin Detection](/components/scans/detect-cloaked-plugins/)
    
    Identifies plugins that are installed on your site but hidden from the WordPress Plugins interface.
    
    Cloaked Plugin Detection is a  part of Shield’s plugin and theme integrity monitoring. It's not a separate scan and doesn't require separate configuration.
    

> **2) Select file scan areas** <strong>(recommended)</strong>

Select which areas of your WordPress site you want to be scanned.

[![File Scan Areas with all six locations selected under Scans](/downloads/7dea57a1d2d433e410cb.jpg)](/downloads/7dea57a1d2d433e410cb.jpg)

> **3) Repair files automatically (optional)**

If you're a beginner, best is not to do that for now. We suggest getting familiar with the entire scan process first and then you can let the Shield do this automatically for you later on.

[![Automatic File Repair disabled for WordPress core, plugins and themes](/downloads/8c01302e7d0b8daecaba.jpg)](/downloads/8c01302e7d0b8daecaba.jpg)

Access to the Automatic File Repair options

> **4)** <strong>Auto filter results/scan exclusions (optional)</strong>

\[Pro Only\] You can [exclude file/folder paths](/components/scans/exclude-files-and-folders/) you don't want to be scanned by the 'WordPress File Scanner' (optional).

[![Advanced scan settings show the Scan Exclusions list for file and folder paths.](/downloads/f654078d221a954c4a05.jpg)](/downloads/f654078d221a954c4a05.jpg)

Access to Scan Exclusions option

**Important**: If there is an empty file, it won't show in the scan results. This type of file is irrelevant, does not pose any security risk and will be excluded automatically.

> **5)** <strong>Plugin And Theme Maintenance Items (optional)</strong>

Under Configure > Scans > Advanced Options, you can find Review Next Items options. Here you can choose which plugin and theme maintenance items the Actions Queue asks you to review.

[![Advanced scan options with plugin and theme updates selected for Review Next in the Actions Queue.](/downloads/0b307e153e0d46489f86.jpg)](/downloads/0b307e153e0d46489f86.jpg)

Access to Review Next Items options

Items you leave out are no longer counted or reported anywhere, including the Actions Queue, the WordPress dashboard widget and reports.

Vulnerable and abandoned plugins are always reported.

<a id="The-Vulnerabilities-Plugins-Themes-section-ej7RZ"></a>

#### **The 'Vulnerable and abandoned plugins' section**

[![Scan settings for vulnerable and abandoned plugins, automatic updates and update delay.](/downloads/1b4279cd8f7d6d787e9b.jpg)](/downloads/1b4279cd8f7d6d787e9b.jpg)

> **1)** \[Pro Only\] **Configure '**[**Update Delay**](/components/scans/update-delay/)**' feature (recommended)**

Shield will delay upgrades until the new update has been available. This helps ensure updates are more stable before they're automatically applied to your site.

[![Vulnerable and abandoned plugins settings with Update Delay set to two days.](/downloads/0cc26b715c3155683a62.jpg)](/downloads/0cc26b715c3155683a62.jpg)

Access to Update Delay option

> **2) Enable the '**[Abandoned Plugins Scanner](/components/scans/abandoned-plugins/)**' (recommended)**

This will scan plugins on your site for whether they've been abandoned.

> **3)** \[Pro Only\]  **Enable the '**[Vulnerability Scanner](/components/scans/vulnerability-scanner/)**' (recommended)**

This will scan your list of the installed plugins/themes and compare their current versions against a list of known plugin/theme vulnerabilities.

\[Pro Only\] You can also apply updates automatically to vulnerable plugins/themes.

#### **The 'FileLocker' section**

**1) Lock files against tampering and changes (recommended)**

\[Pro Only\] Enable ' [File Locker](https://getshieldsecurity.com/blog/shieldpro-feature-file-locker/)'.

[![FileLocker settings with the WordPress configuration, theme functions and root files selected](/downloads/5fc22757713a743b91dd.jpg)](/downloads/5fc22757713a743b91dd.jpg)

This will detect changes to the most important files, then lets you examine contents and revert as required. 

<a id="The-Scan-Options-section-B4Pb_"></a>

#### **The 'Scan Schedule' section**

> **1)** \[Pro Only\] **Set the** [daily scan frequency](/components/scans/daily-frequency/) **(recommended)**

To improve security, increase the number of times to run all scans per day.

[![The scan schedule is set to four scans per day, one every six hours.](/downloads/de3738a05aca466a80e9.jpg)](/downloads/de3738a05aca466a80e9.jpg)

By default, the hour at which the cron is set to run is 3 a.m. You can override the hour at which the Shield crons run, including the scans by using this filter:

[https://gist.github.com/paulgoodchild/6a4d299a21246ca1c058335dfb352a29](https://gist.github.com/paulgoodchild/6a4d299a21246ca1c058335dfb352a29)

  

<a id="2-Set-email-alerts-from-your-site-scans-Xtxi-"></a>

## #2  Set email alerts from your site scans

This is accessible from within the Shield main navigation menu > Configure > Reports.

choose an alert profile or pick which scan findings and site changes trigger an email. Set a separate schedule for your security summary, including custom alerts.

[Read more about this here.](/components/reports/alert-options/)

<a id="3-Run-scans-lMlPO"></a>

## #3 Run scans

You can let the scans run automatically for you. How often they'll run depends on your 'Scan Frequency' setting (explained above).

Each time the scans are completed, the results will be displayed in the Fix Now.

If you want to do manual scans, for any reason, you can do that from within Actions Queue section as shown in the screenshot below.

[![Manual scan selection for WordPress files, vulnerabilities and abandoned plugins](/downloads/9c37f274db6cf76f5603.jpg)](/downloads/9c37f274db6cf76f5603.jpg)

<a id="4-Review-scan-results-details--take-actions-OPpUt"></a>

## #4 Review scan results details & take actions

So, when the scans are completed (either automatically or manually by you), you'll need to 

1.  Go to Actions Queue section > Fix Now  (see the screenshot below)
2.  Review the scan results details through Scan Results page
3.  Take actions (decide what you want to do with them)

  

[![Actions Queue with Fix now selected while a WordPress filesystem scan is running.](/downloads/3be038b099f96c7eaf55.jpg)](/downloads/3be038b099f96c7eaf55.jpg)

Here are examples of the **Scan Results page** for each scanner and what actions are available. 

> **1) WP Core File Scanner**

If there are modified, missing, or unidentified WP core files detected, they will be flagged in the "WordPress Core Files" scan results.

Before you take any action, best is to review a file first. You can click on it from within scan results table to open it to see the original file content, the differences and other info. Or, download it.

Then you can decide if you want to ignore/unignore, delete or repair it.

[![WordPress Files results highlighting the Ignore action for a selected unidentified file.](/downloads/31b4d9f766c0bf8b1c0f.jpg)](/downloads/31b4d9f766c0bf8b1c0f.jpg)

  Example: Ignore unidentified file

If ignored, file will be accepted (whitelisted) by the scanner and won't show up in the scan results in a future. 

Unidentified files in _wp-content_ with no other findings appear together under Review next and no longer trigger critical alerts.

[![Actions Queue shows unidentified files under Review next, with a button to view them.](/downloads/b25c9102355a602fe862.jpg)](/downloads/b25c9102355a602fe862.jpg)

Review next: Access to Unidentified files in wp-content

You can also filter these files by folder and file type, preview the matches, and ignore them all in one step.

[![Unidentified Files results can be filtered by folder and file type.](/downloads/ca789f7cbb000d65f53c.jpg)](/downloads/ca789f7cbb000d65f53c.jpg)

Unidentified files in wp-content: Filter & action options

> **2) Unrecognised File Scanner**

Unrecognised files detected in the WP core. Review the file and then you can delete or ignore it. For example:

[![WordPress Files results highlighting repair, deletion and ignore actions for an unrecognised file.](/downloads/5e5bb31ba6f26b206155.jpg)](/downloads/5e5bb31ba6f26b206155.jpg)

Example: Delete, ignore unrecognised file

If you're unsure which unrecognised core files you should keep or delete, talk with your web host and they'll help you determine what's best for your site.

> **3) Plugin/Theme Scanner -  plugin files**

Modified plugin file detected. Review the file first and then you can repair or ignore it.

If you personally made changes to this file and you're sure it's legit, you can ignore it. 

The unrecognised plugin file can be deleted or ignored. 

[![Modified Classic Editor file with repair, delete and ignore actions highlighted](/downloads/7ab9f0681c4278f15a44.jpg)](/downloads/7ab9f0681c4278f15a44.jpg)

Example: Ignore, repair modified plugin file

If you're unsure which unrecognised plugin files you should keep (ignore) or delete, you may reach out the plugin author and ask them if those files are legit or not. If legit, you can click to ignore them. If not, you can delete.

> **Plugin/Theme Scanner - theme files**

Modified theme file detected. Review the file first. You can repair or ignore modified file, or delete or ignore the unrecognised one. 

[![Modified Twenty Twenty-Five theme file with repair, delete and ignore actions](/downloads/a4bc791922d91bfc19fd.jpg)](/downloads/a4bc791922d91bfc19fd.jpg)

Example: Ignore, repair modified theme file

Same as for plugin files - if you personally made changes to this theme file and you're sure it's legit, you can ignore it. 

If you're unsure which unrecognised theme files you should keep (ignore) or delete, you may reach out the theme author and ask them if those files are legit or not. If legit, you can click to ignore them. If not, you can delete.

> **4) Vulnerabilities Scanner**

Known plugin vulnerabilities detected. You'll need to upgrade plugin to the latest version. Just click the 'Go to updates' link and upgrade. If no updates available yet, best is to remove the plugin for now. 

There is also a "Vulnerabilities Lookup" link you can use to view the list of vulnerabilities and other info.

[![Actions Queue showing vulnerable plugins under Fix now, with update and vulnerability lookup buttons.](/downloads/17028bfa5f9eccc5addd.jpg)](/downloads/17028bfa5f9eccc5addd.jpg)

Example: Vulnerable plugin & actions

The vulnerable plugins will be flagged on the Plugins page as well.

[![Installed Plugins highlighting the Vulnerable filter and a plugin update warning with a More Info link.](/downloads/34327538fe14f52957cd.jpg)](/downloads/34327538fe14f52957cd.jpg)

Example: Vulnerable plugin highlighted & More Info link

> **5) The Abandoned Plugin Scanner**

The abandoned plugin detected. You can ignore the alert (not recommended) or replace this plugin with an alternative because it can pose a security risk.

[![Abandoned Assets in the Actions Queue offers Go to plugin and Ignore for each listed item.](/downloads/fa640b4a44ca4f9ac536.jpg)](/downloads/fa640b4a44ca4f9ac536.jpg)

Example: Abandoned plugin detected & action

> **6) Malware Scanner**

WP core, plugin, theme files suspected of being malware. 

PHP Malware is a complex topic and scanning for malware is not simple. Please take a moment to [read some of the help around this topic](/components/scans/malware-scanner-faq/). 

Also, read about the Shield's AI-based Malware scanner [here](https://getshieldsecurity.com/blog/malai-artifical-intelligence-php-malware-wordpress). 

You can click detected files directly from within scan results table and check it with the AI-based Malware scanner as well. This will give an estimation as to whether a file is malware, or clean of malicious code.

[![Malware lookup tab showing file submission warnings and the required acknowledgement.](/downloads/3d4f05465ebd3594487d.jpg)](/downloads/3d4f05465ebd3594487d.jpg)

Example file: AI-based Malware lookup

So, you can examine these files first and then click to ignore, repair or delete them. 

Before you take any action, we highly recommend you to examine the files and read this help article:

[Is This Malware?](/guides/scan-results/assess-suspected-malware/)

[![A selected PHP malware finding offers Repair or delete and Ignore actions.](/downloads/bf169835a054ca1c8fe8.jpg)](/downloads/bf169835a054ca1c8fe8.jpg)

Example: The unrecognised malware file detected in WP core. Delete/ignore actions.

Shield hides malware matches marked 'Predicted clean' by default. You can still see them in the malware results.

[![PHP malware scan menu for showing predicted clean, ignored, repaired or deleted results](/downloads/887fce64ee5fe2792cd4.jpg)](/downloads/887fce64ee5fe2792cd4.jpg)

Access to Show Predicted Clean Results option

> **7) Cloaked Plugins**

[Review cloaked plugins](/components/scans/detect-cloaked-plugins/) and take action.

[![Actions Queue highlighting cloaked plugins and the Ignore and Always ignore controls.](/downloads/39304b6fa4937c783082.jpg)](/downloads/39304b6fa4937c783082.jpg)

Review cloaked plugins and actions

Every cloaked plugin includes an Ignore option. Use it only when you recognise the plugin and have confirmed that it's expected on your site.

**Note**: Not all cloaked plugins will have the same available actions. Every detected plugin can be ignored, but the Manage Plugin and Deactivate Plugin options are only available where they apply to that individual plugin.

> **8) File Locker**

For example, if your theme’s functions.php file changes, you can review the changes and accept them or restore the original file contents.

We hope that the above steps/details were helpful for you. Now, we are going to answer most common questions related to scans...

<a id="5-Most-common-questions-1p3Bc"></a>

## #5 Most common questions

<a id="How-can-I-adjust-scanner-notices-about-plugintheme-updateactive-stat-dsoqt"></a>

##### **How can I adjust scanner notices about plugin/theme update/active status?**

You can use filters to adjust whether Shield warns about inactive plugins/themes or those with updates. 

<a id="I-received-alert-report-by-email-What-should-I-do-next-4NLw2"></a>

##### **I received alert report by email. What should I do next?**

The alert email report contains a summary of the most recent scans on your site.

Inside this email, click the “View Report” link to open the Security Alert (Scan Report) HTML page, where you can review all scan results in detail.

Then, review the scan results and take actions (please see "#4 Review scan results details & take actions" above).

If there is nothing in scan results, please note that, depending on previous actions taken on the site or file system changes, the results received in alert email report may no longer be available to view.

<a id="Where-can-I-find-the-list-of-filesplugins-detected-by-the-scans-80AHp"></a>

##### Where can I find the list of files/plugins detected by the scans?

This can be seen in your [WP Activity Log](/components/logs/review-site-activity/) entries, under Investigate section.

<a id="Where-can-I-see-what-filesplugins-have-been-deletedrepairedupdated-uu4pT"></a>

##### Where can I see what files/plugins have been deleted/repaired/updated?

This can be also seen in your [Activity Log](/components/logs/review-site-activity/). Here are few examples:

- Item (file) repaired

- Item (file) deleted

- Plugin upgraded (e.g. vulnerable plugin)

**Hint**: If you need any information about scans activities, best is to use your [Activity Log](/components/logs/review-site-activity/). 

<a id="How-can-I-get-instant-alerts-on-the-vulnerable-pluginsthemes-and-File-VeI_c"></a>

#### How can I get instant alerts on the vulnerable plugins/themes and File Locker changes?

You can use "Instant Alerts" options [detailed here](/components/reports/alert-options/).

<a id="File-is-flagged-as-malware-but-it-isnt-What-should-I-do-_ST95"></a>

##### File is flagged as "malware" but it isn't. What should I do?

If you examined a file and you're sure it's legit, you may click to ignore it in the Scan Results. When you do this, it sends that as a "false positive" signal to ShieldNET, so that in the future it probably won't be picked up on the scans. You may [read more about this here](https://getshieldsecurity.com/blog/shieldnet-wordpress-network-threat-intelligence/).

<a id="How-can-I-reveal-the-ignored-scan-results-SZ0wE"></a>

##### How can I ignore scan results in bulk?

You can do this by using the 'Ignore All Results' option, from within scan results table.

[![WordPress file scan results with Ignore all results highlighted](/downloads/8e1969001fad83ef2ef6.jpg)](/downloads/8e1969001fad83ef2ef6.jpg)

Example: Ignore all WP files

<a id="How-can-I-reveal-the-ignored-scan-results-cNJkI"></a>

##### How can I reveal the ignored scan results?

You can do this by using the 'Clear Ignore Flags' option, under the the Run Manual Scan.

Just select this option and click to run scans. The all previously ignored scan results will show up in the Scan Results page.

[![Clear Ignore Flags is checked on the manual scan screen to reveal previously ignored results.](/downloads/f77b71a92b7238fc4858.jpg)](/downloads/f77b71a92b7238fc4858.jpg)

Clear Ignore Flags option

For example, if you are sure that there is a modified WP core file and that you may have ignored it, use this option to reveal it. 

You can also reveal individual files by using "Unignore" option directly form within the scan results table.

[![WordPress Files results highlighting repair, deletion and ignore actions for an unrecognised file.](/downloads/5e5bb31ba6f26b206155.jpg)](/downloads/5e5bb31ba6f26b206155.jpg)

Example: Unignore WP files

<a id="How-to-un-hide-the-ignored-repaired-and-deleted-scan-results-GsWYh"></a>

#### How to un-hide the ignored, repaired and deleted scan results

You can use "Display Results" [detailed here](/guides/scan-results/show-ignored-or-repaired-results/).

<a id="What-is-the-difference-between-unrecognised-modified-and-unident-2yp__"></a>

##### What is the difference between "unrecognised", "modified" and "unidentified" file?

The unrecognised file is a file that's been added to your site. This file is not a part of your original WP core, plugin or theme installation files. It can be manually deleted or ignored.

Modified file is a file that's been changed either by you or someone else. It can be automatically or manually repaired or manually ignored.

Unidentified file is a file that can't be defined. It's likely false-positive but best is to review it first, use MAL{ai} Lookup to ensure it's clean (see <strong><em>#</em></strong><strong>_6) Malware Scanner_</strong>).

It's unlikely that it'll contain malware code but if it does, you can ask your host to remove that file for you. If the MAL{ai} lookup scan shows it's clean, you can click to ignore it from Scan Results table.

<a id="Can-I-set-scanners-to-auto-repair-or-delete-modifiedunrecognised-file-zx7vI"></a>

##### Can I set scanners to auto repair or delete modified/unidentified files?

You can set scanners to [auto repair modified files](/guides/scan-results/repair-core-files/).

However, the unrecognised/unidentified files detected in the WP core, plugins, themes can't be set to auto delete because this is too risky. Maybe you need those files for the normal function of your site and if you auto delete it accidentally, site may break 

So, to remove these type of files, you'll need to do that manually through Scan Results page by using either "Repair or delete" option or "Delete" icon.

[![WordPress Files scan highlighting the repair or delete action for an unrecognised file.](/downloads/1a043a0b9080eceede14.jpg)](/downloads/1a043a0b9080eceede14.jpg)

Example: Unrecognised WP file select/delete

<a id="How-does-Shield-repair-ie-plugin-files-lI4Lm"></a>

##### How does Shield repair i.e. plugin files?

If the plugin is on wordpress.org then we can download the files. if we can download the files we can replace the files on the site.

If we can replace the files on the site, we can repair the files by removing the existing file and replacing it with the file from wordpress.org.

<a id="Where-can-I-find-more-information-about-Shield-scans-BpI05"></a>

##### Where can I find more information about Shield scans?

You may use our [Knowledge Base here](/components/scans/) or use a "Search Box" inside the plugin area or help widget.

Or, you can press Ctrl+K on any Shield page, to find a setting by name and see where it lives and its current value.

Apart from this, there are "info/blog" help links for each of the options.

The Scans section also links to the complete guide to scans.

If you still need help, [this is how to reach out to us](/start-here/getting-help/contact-shieldpro-support/).
