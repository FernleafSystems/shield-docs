---
title: "Update delay"
---

[ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) is required for **Update Delay**. It postpones core, plugin and theme updates that WordPress would otherwise install automatically. It doesn't enable automatic updates. See [when automatic plugin updates follow different rules](#how-does-this-feature-work).

Waiting gives you time to check for problems with a release, but it can delay urgent security fixes for WordPress core, plugins and themes. You can install those fixes manually without waiting.

In **Configure → Scans → Vulnerable and abandoned plugins**, set **Update Delay** to **Off** or choose 1, 2, 3, 5 or 7 days. Select **Save changes**.

[![Vulnerable and abandoned plugins settings with Update Delay set to two days.](/downloads/0cc26b715c3155683a62.jpg)](/downloads/0cc26b715c3155683a62.jpg)

The default is **Off** (0 days).

<a id="How-does-this-feature-work-l1LN3"></a>

## How does this feature work?

The delay starts when Shield first detects an update on your site. It starts again if Shield detects a newer version. With the two-day setting shown above, the wait ends 48 hours after detection. WordPress can then install the update on its next automatic update run.

- **Vulnerable plugins.** If you enable **Automatic Updates** under [**Vulnerability Scanner**](/components/scans/vulnerability-scanner/), the delay doesn't apply to plugins the scanner flags as vulnerable. During an automatic update run, Shield asks WordPress to update them even if you've disabled their auto-updates on the WordPress **Plugins** screen. This exception doesn't apply to Shield itself, WordPress core or themes.
- **Shield itself.** [**Self AutoUpdate**](/components/general-settings/shield-automatic-updates/) controls when WordPress can update Shield automatically. With **Let The Plugin Decide** (the default), Shield waits five days if **Update Delay** is **Off** or set to five days or less. If you choose **7 days**, the total wait is seven days. **As Soon As Possible** skips the delay, and **Disabled** turns off automatic updates for Shield.

For more information about this feature, [read the release article here](https://getshieldsecurity.com/blog/wp-shield-security-release-6-3/).
