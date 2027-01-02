---
title: "Bot checks for custom forms"
---

Many third-party plugins, such as WooCommerce and BuddyPress, add their own login, registration, lost password or checkout forms. Shield can check supported plugins' forms for bots using [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/), which runs in the background. If Shield identifies a visitor as a bot, it refuses the attempt.

This needs a [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) plan that includes third-party forms. Without one, Shield can still check forms that use WordPress's [standard login, registration or lost password process](/components/login-protection/custom-login-forms/).

Contact forms have a separate setting. See [Protect a contact form](/components/integrations/protect-a-contact-form/).

To turn on the checks:

1.  Check that your plugin is on the [list of supported plugins](/guides/compatibility/check-membership-plugin-compatibility/). If it isn't, [find out whether Shield can still check its forms](/components/login-protection/custom-login-forms/).
2.  Go to **Configure > Login > Bot protection on forms**.
3.  Under **Protected Forms**, select each type of form to check: **Login**, **Register** and **Lost Password**. Only **Login** is selected by default.
4.  Under **User Forms Bot Detection**, select your plugin. Keep **WordPress** selected too, or WordPress's own forms won't be checked.
5.  Click **Save changes**.

[![Bot protection on forms, with Protected Forms at the top and the User Forms Bot Detection plugin list below](/downloads/011057010f8c406ea888.png)](/downloads/011057010f8c406ea888.png)

The default selections. Scroll down for more plugins.

**Important**: Selecting a plugin doesn't mean all its forms are checked:

-   **Login, registration and lost password:** Shield checks only the types you select under **Protected Forms**, and some integrations don't cover all three. For example, the BuddyPress integration checks registration only.
-   **Checkout:** **Protected Forms** doesn't control this. Shield has checkout checks only for WooCommerce and Paid Memberships Pro (3.5.1 or later). They run whenever you select those plugins, but only for visitors who aren't logged in.

To check that it works, submit one of your plugin's protected forms while logged out. Then look for **silentCAPTCHA Pass** or **silentCAPTCHA Fail** at that time in **Investigate > [WP Activity Log](/components/logs/review-site-activity/)**. Either one shows that Shield ran a check. A Fail means Shield refused the attempt as a bot's. If it was yours, [resolve the failed bot check](/guides/troubleshooting/resolve-a-failed-bot-check/).

If you see neither:

-   Review your selections above. If they're right, Shield's integration may not cover the form you tested.
-   Make sure your [IP address isn't whitelisted](/components/ip-blocking/scope-of-ip-exceptions/), because Shield doesn't check whitelisted addresses.
-   Go to **Configure > Attacks > silentCAPTCHA** and make sure the [silentCAPTCHA Bot Minimum Score](/components/bot-detection/minimum-bot-score/) is above 0. Setting it to 0 turns the checks off. The default is 45.

For two-factor authentication on a plugin's login form, or for social logins, see [Third-party login support](/components/login-protection/third-party-login-support/).
