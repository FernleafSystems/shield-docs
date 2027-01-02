---
title: "Brute force protection"
---

In a brute-force attack, an attacker tries many passwords until one works. Shield can help block these attacks on your login, registration and lost password forms by refusing attempts from bots and limiting how often anyone can try.

To identify bots, Shield uses its built-in [silentCAPTCHA system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/). It runs in the background, so visitors don't have to complete a CAPTCHA, and it's included in both the free plugin and ShieldPRO. Read more about [bot checks on login](/components/login-protection/bot-checks-on-login/).

To change the settings, go to **Configure > Login > Bot protection on forms**.

[![Bot protection on forms shows protected WordPress forms, the login cooldown and supported providers.](/downloads/db4ca41a77fa916d95a5.jpg)](/downloads/db4ca41a77fa916d95a5.jpg)

The values shown are examples, not the defaults.

<a id="Brute-Force-Login-Protection-options-explanations-OZk5E"></a>

## Brute Force Protection options explanations

Click **Save changes** after changing any of these options.

-   [**Protected Forms**](/components/login-protection/protected-forms/)

    Choose which types of form to protect. Only **Login** is selected by default. Add **Register** to help stop fake accounts, and **Lost Password** to help stop unwanted reset emails.

-   [**Login Cooldown Period**](/components/login-protection/login-cooldown/)

    After an attempt on any protected form, Shield refuses further attempts until this time has passed. The default is 5 seconds. All visitors share one timer, and every further attempt restarts it, even one from a detected bot. An ongoing attack can therefore keep genuine users waiting.

-   [**User Forms Bot Detection**](/components/integrations/bot-checks-for-custom-forms/)

    Choose whose forms to protect: WordPress's own or a plugin's. Only **WordPress** is selected by default. Keep it selected, or none of WordPress's own forms are protected.

    If another plugin, such as WooCommerce, provides your forms, select it too. This needs a [ShieldPRO](https://getshieldsecurity.com/) plan that includes third-party forms. Shield doesn't select plugins for you unless you turn on [Auto-Integrations](/components/integrations/automatic-integrations/).

    Shield protects a plugin's login, registration or lost password form only if its type is also selected under **Protected Forms**. Not every plugin has all three covered: see the [list of supported plugins](/guides/compatibility/check-membership-plugin-compatibility/).

    Selecting WooCommerce or Paid Memberships Pro also protects its checkout for signed-out customers, whatever you choose under **Protected Forms**. The login cooldown applies there too, except in WooCommerce's block-based checkout, where only the bot check applies.

Read more about [Shield's login protection](https://getshieldsecurity.com/blog/shield-security-plugin-part-4-wordpress-login-protection/) and [how to halt brute force attacks on your WordPress site](https://getshieldsecurity.com/blog/halt-brute-force-attacks-wordpress/).
