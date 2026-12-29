---
title: "Abandoned plugins"
---

Running your site using WordPress plugins that have been abandoned is an unnecessary risk. 

To learn what abandoned plugins are and problems that they might represent for you, [read this blog article here](https://getshieldsecurity.com/blog/abandoned-wordpress-plugins/).

<a id="What-is-the-Abandoned-Plugin-Scanner--UdRA"></a>

## What is the Abandoned Plugins Scanner?

The Abandoned Plugins Scanner is a part of the [Scans Zone](/components/scans/scans-overview/). It detects and alerts to presence of abandoned plugins.

You can enable it under the Shield main sidebar menu > Configure > Scans > **Vulnerable and abandoned plugins**.

[![Scan settings showing the Abandoned Plugins switch enabled.](/downloads/34ddd5dc8fddd782b5d1.jpg)](/downloads/34ddd5dc8fddd782b5d1.jpg)

  Access to the Abandoned Plugins Scanner feature

When the scanner is enabled, it'll monitor your site for plugins that have been abandoned by their authors and are no longed maintained.

This means that in at least 2 years:

-   there have been no bug fixes
-   there has been no adjustment to the code to account for changes in the WordPress core
-   there have been no code enhancements
-   if vulnerabilities were discovered, then they haven’t been patched

**Note**: Many paid plugins for WordPress that were not listed on nor purchased through WordPress.org, may only be updated by signing into the author’s site. While often kept up and current for many years, updates are only known by checking in to the site purchased from.

Because of this reason, the abandoned plugins scanner only works with WordPress.org plugin as we can't automatically determine the last update time for premium plugins.

<a id="How-does-the-Abandoned-Plugin-Scanner-work-kQVWx"></a>

## How does the Abandoned Plugin Scanner work?

For better explanation on how this scanner works, we'll use an example. 

Let's say you enabled the scanner and you have the following abandoned plugin installed on your site:

_Hocus Pocus Buttons v0.5_

If you go to the Actions Queue section > Fix Now > Abandoned Assets, you'll see a notice that the scanner has automatically detected this plugin.

[![Abandoned Assets in the Actions Queue offers Go to plugin and Ignore for each listed item.](/downloads/fa640b4a44ca4f9ac536.jpg)](/downloads/fa640b4a44ca4f9ac536.jpg)

Example: Abandoned plugin detected & action

Upon reviewing this plugin, you can remove it from your site and replace it with a actively maintained alternative.

We also highly recommend you to read [A Complete Guide To The Shield Security Scans here](/components/scans/guide-to-all-scans/).
