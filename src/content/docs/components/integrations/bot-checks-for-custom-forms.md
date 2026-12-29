---
title: "Bot checks for custom forms"
---

The [silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) massively improves Shield's ability to identify bad bots vs all your other "good" traffic (humans + good bots). This is important because Shield can better detect bad bots and eliminate more bot traffic from your site, including comment SPAM, contact form SPAM, login/registration bots, and checkout bots.

Many 3rd party plugins provide custom user login, registration, and lost password and checkout forms. They aren't normally checked for Bots since they require a custom integration.

Under the main sidebar menu > Configure > **Integrations,** you can select your 3rd party providers to have Shield automatically detect Bot requests to these forms.

[![Third-party user form bot checks enabled for WordPress and WooCommerce](/downloads/7c29340b158f075c2900.jpg)](/downloads/7c29340b158f075c2900.jpg)

Access to 3rd Party User Forms Bot Checking

**Important**: Only the form types (login, registration, lost password), that you have selected in the [Login Protection feature](/components/login-protection/login-security-overview/) will be checked. You also need to ensure that the silentCAPTCHA AntiBot system option is enabled in there.

> **Note**: ShieldPRO is required for this feature. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
