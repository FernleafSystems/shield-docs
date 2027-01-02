---
title: "Security Admin overview"
---

<a id="What-is-the-Security-Admin-System-V3dF3"></a>

## What is the Security Admin System?

Security Admin uses its own PIN, separate from your WordPress password, to protect Shield against tampering or accidental changes by other administrators. It can also protect key WordPress settings and administrator accounts.

It's off until you [set a PIN](/components/security-admin/turn-security-admin-on-or-off/) under **Shield → Configure → Security Admins**.

[![Security Admin settings include the PIN, session timeout, email override and persistent admins.](/downloads/dd903c26f580ba85cf9d.jpg)](/downloads/dd903c26f580ba85cf9d.jpg)

<a id="What-does-Security-Admin-do-yv93m"></a>

## What does Security Admin do?

**When Security Admin is on, an administrator can only open Shield if they:**

-   enter the PIN, which gives them access until the [session times out](/components/security-admin/access-timeout/)
-   are listed as a [persistent Security Admin](/components/security-admin/persistent-security-admins/) (ShieldPRO only, no PIN needed), or
-   connect from a [whitelisted IP address](/components/ip-blocking/scope-of-ip-exceptions/) (no PIN needed)

Any other administrator sees a PIN prompt instead. They also can't deactivate or uninstall Shield from the WordPress admin.

By default, Security Admin also stops them changing key WordPress settings, such as the site URL, permalinks and default user role. On WordPress Multisite, it protects fewer settings: for example, the site URL, permalinks and default user role aren't included.

Security Admin can also stop them creating, demoting or deleting other administrator accounts, or promoting users to administrator. This is off by default.

You can [choose what the PIN protects](/components/security-admin/restriction-options/), including actions on plugins, themes, posts and pages (all off by default).

If you forget the PIN and **Allow Email Override** is on, Shield can email a link to turn Security Admin off. See [how to recover a forgotten PIN](/guides/regain-access/recover-a-forgotten-security-admin-pin/).

For more background, read [our blog article about Security Admin](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-2-security-admin/).
