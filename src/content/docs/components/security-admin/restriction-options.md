---
title: "Restriction options"
---

[Security Admin](/components/security-admin/security-admin-overview/) restriction options limit access to key WordPress areas for anyone who hasn't entered the Security Admin PIN. Administrators can lift the restrictions for themselves by opening Shield and entering the PIN. The restrictions don't apply to [persistent Security Admins](/components/security-admin/persistent-security-admins/), who don't need the PIN, or to anyone using a [whitelisted IP address](/components/ip-blocking/scope-of-ip-exceptions/).

**Important**: To use these options, [turn on Security Admin by creating your PIN](/components/security-admin/turn-security-admin-on-or-off/) first.

<a id="What-are-the-Security-Admin-Restriction-Zones-Options-X0eCV"></a>

## What are the Security Admin Restriction Options?

In Shield, go to **Configure → Security Admins → What the PIN protects**. Choose what to restrict, then select **Save changes**. Only **WordPress Options** is on by default.

[![Security Admin restrictions for WordPress settings, administrators, plugins, themes and pages](/downloads/6b300044f25200c9fb66.jpg)](/downloads/6b300044f25200c9fb66.jpg)

Shown with every option turned on

-   [**WordPress Options**](https://getshieldsecurity.com/blog/lock-down-important-wordpress-options/) - Prevents changes to these WordPress settings: site title, tagline, WordPress and site addresses, administration email address, membership (anyone can register), new user default role, permalink structure, new comment emails, manual comment approval and search engine visibility. Multisite covers fewer settings, as noted below.
-   **Admin Users** - Prevents creating or deleting administrator accounts, promoting other users to administrator, and demoting other administrators. It doesn't stop changes to another administrator's profile, email address or password.
-   **Plugins** - Restricts the actions you select: **Activate**, **Install**, **Update** and **Delete**. Selecting **Activate** also restricts the other three and blocks the Plugins page, so plugins can't be deactivated there.
-   **Themes** - Restricts the actions you select: **Activate**, **Edit Theme Options**, **Install**, **Update** and **Delete**. Selecting both **Activate** and **Edit Theme Options** also restricts the other three.
    -   **Edit Theme Options** covers menus, widgets and most theme settings in the Customizer, though the Customizer itself can still open. This option doesn't cover editing theme files. For that, see [Disable file editing](/components/wordpress-apis/disable-file-editing/).
-   **Pages** - Restricts the actions you select for both posts and pages: **Create/Edit**, **Publish** and **Delete**. Selecting **Create/Edit** also restricts the other two.
    -   This affects editors and authors too. They can't use the PIN, so they stay restricted even after an administrator enters it.
    -   It may not block every way of editing or deleting a post or page that already exists.

**On a WordPress Multisite network**:

-   **WordPress Options** covers only three settings. It blocks changes to each site's administration email address. It also locks the **Network Title** and **Allow new registrations** fields on the Network Settings screen, but doesn't block other ways of changing them.
-   **Plugins**, **Themes** and **Pages** don't restrict super admins.
-   **Admin Users** doesn't stop super admins deleting administrator accounts from the network.

For background, see [Further WordPress Admin Access Lockdown](https://getshieldsecurity.com/blog/further-wordpress-admin-access-lockdown/) on our blog.
