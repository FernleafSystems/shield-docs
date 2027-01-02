---
title: "Detect cloaked plugins"
---

Shield's Cloaked Plugin Detection finds plugins that are installed on your site but hidden from the WordPress **Plugins** page. It also covers [must-use plugins](https://developer.wordpress.org/advanced-administration/plugins/mu-plugins/), which WordPress runs automatically.

This matters because hidden plugins are easy to overlook and may be difficult to review, update, deactivate, or remove. Some may be legitimate, but attackers can also use them to conceal backdoors, malware, or other unwanted code.

Detection is included in the free plugin and needs WordPress 6.3 or later. There's nothing to turn on. Shield checks every hour, and whenever a plugin is installed, activated, updated or deleted. Some hidden plugins can only be detected when an administrator opens the **Plugins** page (in Network Admin on a multisite network), so open that page to check for those.

## Where Can I Find Detected Cloaked Plugins?

-   <a id="alert-email"></a><a id="1-alert-email"></a>**Alert email** - Shield emails you when it detects a cloaked plugin. This alert is called **Hidden plugins** in your [alert options](/components/reports/alert-options/) and is on by default. On a new installation, it [can be held for up to 24 hours](/components/reports/reports-overview/#How-to-use-Report-Email-option-s9v6n). Shield doesn't send reminders, so check the Actions Queue too.
-   <a id="actions-queue"></a><a id="2-actions-queue"></a>**Actions Queue** - Go to **Shield → Actions Queue → Fix now**. Detected plugins are listed under **Cloaked Plugins**.
-   <a id="wp-activity-log"></a><a id="3-wp-activity-log"></a>**WP Activity Log** - Go to **Shield → Investigate → WP Activity Log** and look for a **Cloaked Plugin Detected** event to see when Shield detected a plugin.

<a id="review-and-take-action"></a>

## How To Review Cloaked Plugins And Take Action

A detection doesn't automatically mean that the plugin is malicious, but you should always find out why it's hidden.

1.  Go to **Shield → Actions Queue → Fix now** and select the plugin's name under **Cloaked Plugins** to open its details.
2.  Note the file's **Path** and when it was **Last changed**, to share with the people you ask. **Why Shield flagged it** shows how the plugin was hidden, not whether it's safe. The author and description come from the plugin's own file and could be false, so don't rely on them.
3.  Ask anyone else who manages the site, your developer and your web host whether they installed it, and why it's hidden.
4.  Decide what to do:
    -   **You know what it is and why it's hidden, and want to keep it** - [Ignore it](#ignore-an-expected-plugin).
    -   **You know what it is and why it's hidden, but don't need it** - [Remove it](#remove-a-plugin-you-dont-need).
    -   **Nobody recognises it, or nobody can explain why it's hidden** - Don't ignore it. It could be part of a break-in, and removing it may not remove everything an attacker added. Contact your web host or a security specialist before you change anything, even if the plugin's details suggest deactivating or removing it. See [Assess suspected malware](/guides/scan-results/assess-suspected-malware/).

[![Cloaked Plugin details explaining why Site Kit was flagged and showing options to ignore it](/downloads/9d569537b2d6b4fc8e67.jpg)](/downloads/9d569537b2d6b4fc8e67.jpg)

### Ignore an expected plugin

Ignoring hides the finding. It doesn't change the plugin.

-   **Ignore** - Hides the finding until the plugin's main file changes, for example in an update. Shield then lists the plugin and alerts you again.
-   **Always ignore** - Only available in the plugin's details. Hides the finding while the plugin stays at the same path, even if its file changes. Use **Ignore** unless you're sure you don't need to know when the file changes.

To undo either one, select the **ignored** count beside the **Cloaked Plugins** heading in the **Actions Queue**, then select **Stop ignoring** for that plugin.

### Remove a plugin you don't need

Shield doesn't deactivate or remove cloaked plugins for you. If you're not used to working with your site's files, ask your developer or web host to do this.

1.  Take a full backup of your site, and check that nothing on the site depends on the plugin.
2.  If the plugin's details show that it's active, deactivate it. Because it's hidden from the **Plugins** page, your developer or web host may need to do this. Must-use plugins can't be deactivated, so go to the next step.
3.  Using SFTP or your host's file manager, move the file shown under **Path** to your computer or a folder outside your website's files, and keep it. If its folder contains only that plugin, move the whole folder. Don't move the `plugins` or `mu-plugins` folder itself.
4.  Check that your site still works. If it doesn't, put the files back and ask your developer or web host for help.
5.  Reopen the **Actions Queue**. The plugin should no longer be listed. If it is, check that you moved the right file, or ask your developer or web host for help.
