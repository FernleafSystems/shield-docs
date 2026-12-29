---
title: "AntiBot Forms"
---

> **Historical reference**

Note: This option is no longer applicable to the latest version of the Shield Security plugin and is here for reference purposes only. It's included in the newest silentCAPTCHA AntiBot system

AntiBot Forms option is a part of the [Login Protection feature](https://getshieldsecurity.com/blog/shield-security-plugin-part-4-wordpress-login-protection/) (Brute Force Login Protection).You can use AntiBot JS includes for custom 3rd party form.

**Important**: This option is depreciated and we highly recommend using the [silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) instead.

You can use the "AntiBot Forms" field to enter the selectors of the 3rd party login forms for use with AntiBot JS. Example selectors:

-   form#ihc\_login\_form
-   form#createuser

**Note**: IDs are prefixed with "#". Classes are prefixed with ".".

IDs are preferred over classes.

[![Deprecated Login Protection options highlighting the AntiBot Forms selector field.](/downloads/13503e147ab83f979421.png)](/downloads/13503e147ab83f979421.png)

If you have some additional registration forms that you'd like the "I am Human" checkboxes to add, the setting that does this is 'Bot Protection'.

But this only support standard login/register/password forms on WordPress. If you have custom login forms, you can use the Antibot JS to add the protection also - however, depending on the custom form, it may not make a difference if Shield doesn't support it.

**Note**: ShieldPRO is required for this feature. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
