---
title: "Update delay"
---

[ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) is required for **Update Delay**. It postpones core, plugin and theme updates that WordPress would otherwise install automatically. It doesn't enable automatic updates.

Waiting gives you time to check for problems with a release, but it can delay urgent security fixes for WordPress core, plugins and themes. You can install those fixes manually without waiting. See the [exceptions for plugin updates](#how-does-this-feature-work).

In **Configure → Scans → Vulnerable and abandoned plugins**, set **Update Delay** to **Off** or choose 1, 2, 3, 5 or 7 days. Select **Save changes**.

[![Vulnerable and abandoned plugins settings with Update Delay set to two days.](/downloads/0cc26b715c3155683a62.jpg)](/downloads/0cc26b715c3155683a62.jpg)

The screenshot shows a two-day example. The default is **Off** (0 days).

<a id="How-does-this-feature-work-l1LN3"></a>

## How does this feature work?

Shield counts the delay from when it first detects each new version on your site. With a two-day delay, WordPress can install the update on its next automatic update run after 48 hours.

- **Vulnerable plugins.** If you enable **Automatic Updates** under **Vulnerability Scanner**, Shield asks WordPress to update other plugins it identifies as vulnerable without waiting for the delay. This exception doesn't apply to WordPress core or themes.
- **Shield itself.** With [**Self AutoUpdate**](/components/general-settings/shield-automatic-updates/) set to **Let The Plugin Decide**, Shield waits five days or the configured Update Delay, whichever is longer. A two-day setting leaves the wait at five days. **As Soon As Possible** skips the delay, and **Disabled** turns off automatic updates for Shield.

For more information about this feature, [read the release article here](https://getshieldsecurity.com/blog/wp-shield-security-release-6-3/).
