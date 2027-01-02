---
title: "Abandoned plugins"
---

<a id="What-is-the-Abandoned-Plugin-Scanner--UdRA"></a>

## What is the Abandoned Plugins Scanner?

The Abandoned Plugins Scanner finds plugins from WordPress.org that haven't been updated there for more than 2 years.

It's included in the free plugin and is on by default. To turn it on or off, use the **Abandoned Plugins** switch under **Shield → Configure → Scans → Vulnerable and abandoned plugins**.

[![Scan settings showing the Abandoned Plugins switch enabled.](/downloads/34ddd5dc8fddd782b5d1.jpg)](/downloads/34ddd5dc8fddd782b5d1.jpg)

The scanner checks only the date of the last update. A finding doesn't prove that a plugin is unsafe or that its author has stopped maintaining it. But since that update:

-   bugs may not have been fixed
-   the code may not have been adjusted for changes in WordPress core
-   any vulnerabilities discovered may not have been patched

Read more about [the risks of abandoned plugins](https://getshieldsecurity.com/blog/abandoned-wordpress-plugins/).

**Note**: The scanner gets update dates from WordPress.org, so it doesn't check plugins that get their updates from elsewhere. That includes many paid plugins. Check with the author or seller to see whether those are still maintained.

Email alerts for abandoned plugins are off by default. To receive them, turn on **Abandoned plugins** in your [alert options](/components/reports/alert-options/).

<a id="How-does-the-Abandoned-Plugin-Scanner-work-kQVWx"></a>
<a id="how-does-the-abandoned-plugin-scanner-work"></a>

## Review abandoned plugins

After each scan, any abandoned plugins are listed under **Shield → Actions Queue → Fix now → Abandoned Assets**. You can [run a scan yourself](/components/scans/run-a-manual-scan/) instead of waiting for the next one.

[![Abandoned Assets in the Actions Queue offers Go to plugin and Ignore for each listed item.](/downloads/fa640b4a44ca4f9ac536.jpg)](/downloads/fa640b4a44ca4f9ac536.jpg)

**Go to plugin** opens your site's **Plugins** page. Before you decide what to do, find the plugin on WordPress.org and check its last update and recent support replies. Then:

-   **If you don't need it**, back up your site, then deactivate and delete the plugin. Deleting a plugin can also delete its settings and data.
-   **If you need what it does**, look for an actively maintained alternative. Back up your site and test the replacement, ideally on a staging copy. Move any data you need before you delete the old plugin.
-   **If you decide to keep it for now**, click **Ignore** so it no longer counts as an issue to fix. This doesn't change the plugin or make it any safer, and later scans keep it ignored. To undo this, click the **1 ignored** button (the number varies) beside **Abandoned Assets**, then click **Stop ignoring**.

To set up and review Shield's other scans, see the [guide to all scans](/components/scans/guide-to-all-scans/).
