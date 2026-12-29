---
title: "Missing login checkbox"
---

> **Historical reference**

Note: The option to use Google reCAPTCHA and hCAPTCHA for login/lost password/registration forms has been deprecated. This option is replaced with the silentCAPTCHA system and completely removed since Shield v18.5. This article is for refference use only..

The checkbox in-question here is a checkbox that is automatically inserted into the WordPress login form.

This plugin is founded on using standard WordPress API/hooks/filters. If you are using a custom login form that doesn't use these standards, then it's possible that the form doesn't fire the necessary WordPress hook that allows us to insert the checkbox.

If this is the case, you have 2 options:

1.  Turn off the GASP option (Bot Protection) within the [Login Protection](/components/login-protection/login-security-overview/) since your custom login form doesn't support it; or
2.  Don't use a custom login plugin/theme or use one that supports standard WordPress login hooks.

The other possibility is that your browser may not be setup to support Javascript. Your options are:

1.  enable Javascript on the browser; or
2.  disable the GASP option.

[Read more about GASP option here.](/guides/discontinued/gasp-login-protection/)

For further reading on GASP protection for WordPress login, [read the blog article here](https://getshieldsecurity.com/blog/shield-wordpress-brute-force-ddos/).

## Is there any other solution?

You can trying out our Antibot Detection System. They're the newer, better way to protect the forms.

This completely removes the need for login form CAPTCHAs, and Shield’s own GASP “I’m a human” checkbox. We’re passively testing a visitor’s status (no direct interaction required from the visitor), and we build their Bot Score and allow or deny the request.

This system is best explained in our [release blog posts here](https://getshieldsecurity.com/blog/wordpress-anti-bot-detection-engine/).
