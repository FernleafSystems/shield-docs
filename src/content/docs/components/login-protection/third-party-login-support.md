---
title: "Third-party login support"
---

Shield's [login protection](/components/login-protection/login-security-overview/) also works with plugins that have their own user forms, such as WooCommerce, BuddyPress and Easy Digital Downloads. Shield provides:

-   [**Bot checks**](/components/login-protection/bot-checks-on-login/), which refuse attempts by detected bots on the plugin's own forms, such as login, registration or WooCommerce checkout. This needs a [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) plan that includes third-party forms. Forms that use WordPress's [standard login, registration or lost password process](/components/login-protection/custom-login-forms/) can be checked without ShieldPRO.
-   **Two-factor authentication (2FA)** for users and customers. This doesn't need ShieldPRO, although some 2FA options do.

## Turn on bot checks for a plugin

See the [list of supported plugins](/guides/compatibility/check-membership-plugin-compatibility/). Shield doesn't check every form in each plugin. For example, the BuddyPress and Easy Digital Downloads integrations check registration only. If your plugin isn't listed, see [Custom login forms](/components/login-protection/custom-login-forms/).

1.  Go to **Configure > Login > Bot protection on forms**.
2.  Under **User Forms Bot Detection**, keep **WordPress** selected. It covers WordPress's own forms and plugin forms that use the same standard process. If your plugin is listed and your plan includes third-party forms, select it too.
3.  Under **Protected Forms**, select the types of form to check. WooCommerce checkout isn't listed there because it's checked for signed-out customers whenever WooCommerce is selected.
4.  Click **Save changes**.

To have Shield select supported plugins for you, including contact form plugins, turn on [**Auto-Integrations**](/components/integrations/automatic-integrations/) under **Configure > Integrations**. It's off by default. You still need to choose the types of form in step 3.

## Use 2FA with a plugin's login form

You don't need to select the plugin to use 2FA. [Set up 2FA](/components/2fa/) as you would for any WordPress user. With ShieldPRO, you can also [add the 2FA controls to a customer page](/components/2fa/embed-2fa-controls/), so customers can set up their own 2FA methods there.

Shield asks for 2FA when the plugin uses WordPress's standard login process. It doesn't ask when a form logs people in through WordPress AJAX, as some pop-up login forms do. To check yours, log in through the form with a test account that has 2FA set up. Use an IP address that isn't [whitelisted](/components/ip-blocking/scope-of-ip-exceptions/), because Shield skips 2FA for whitelisted addresses. If you use [**2FA Remember Me**](/components/2fa/remember-me/), test in a browser where that account hasn't recently completed 2FA.

If Shield doesn't ask for 2FA, anyone with the account's password can log in through that form without it. Disable or replace the form, and have users log in through one that does ask, such as the WordPress login page.

## Social logins

Shield has no bot check integration for social logins, such as signing in to WooCommerce with Google. It may still ask for 2FA afterwards, depending on how the social login plugin logs people in, so [test it in the same way](#use-2fa-with-a-plugins-login-form). If it doesn't ask, those logins rely on the security of the social account. To require Shield's 2FA, turn off social login and have users log in through a form that does ask.
