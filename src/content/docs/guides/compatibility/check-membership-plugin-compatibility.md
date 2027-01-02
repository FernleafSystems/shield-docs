---
title: "Check membership plugin compatibility"
---

Shield's [Login Protection](/components/login-protection/login-security-overview/) can check forms from the plugins below and refuse submissions that look automated. The checks run in the background, using [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/).

This needs a [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) plan that includes bot checks for third-party forms. The list doesn't cover [two-factor authentication](#two-factor-authentication).

-   ARMember (lite)
-   BuddyBoss
-   BuddyPress
-   Easy Digital Downloads
-   Classified Listing
-   LearnPress
-   LifterLMS
-   MemberPress
-   Paid Memberships Pro
-   Paid Member Subscriptions
-   Profile Builder
-   ProfilePress
-   Restrict Content Pro
-   Simple Membership
-   Ultimate Member
-   WooCommerce
-   WP Members

Shield doesn't check every form in each plugin. For example, it checks only registration for BuddyPress and Easy Digital Downloads. See [bot checks by form type, including checkout](/components/integrations/bot-checks-for-custom-forms/). Checks for all the listed plugins are off by default. See how to [turn on bot checks for a plugin](/components/login-protection/third-party-login-support/#turn-on-bot-checks-for-a-plugin).

If your plugin or one of its forms isn't covered, or you don't have ShieldPRO, its forms can still be checked if they use WordPress's standard login, registration or lost password process. See [Custom login forms](/components/login-protection/custom-login-forms/) for how to find out.

## Two-factor authentication

Whether two-factor authentication (2FA) works with a plugin's login form depends on how the form logs people in, not on whether the plugin is listed above. See how to [use 2FA with a plugin's login form](/components/login-protection/third-party-login-support/#use-2fa-with-a-plugins-login-form) and test yours.
