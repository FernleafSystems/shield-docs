---
title: "OTP timeout"
---

After entering a correct password, a user with [2FA](/components/login-protection/authentication-portal/) has 5 minutes by default to complete verification, for example by entering a one-time password (OTP). If the time runs out, they'll need to log in again.

Some email providers can be slow to deliver, and 5 minutes isn't always long enough. Shield has no setting for this, so to allow more time, add the `shield/login_intent_timeout` filter to your site's code. It works with Shield Free and ShieldPRO.

The filter changes how long the login request lasts, so an emailed code also stays usable for longer. It doesn't change how often an authenticator app replaces its codes. If emailed codes never arrive, [check your site's email delivery](/components/2fa/test-email-delivery/) instead.

<a id="How-to-extend-2FA-OTP-timeout-HLW8l"></a>

## How to extend 2FA (OTP) timeout

Add the filter to your active [child theme's](https://developer.wordpress.org/themes/advanced-topics/child-themes/) _functions.php_ file, or to a [small custom plugin](https://developer.wordpress.org/plugins/plugin-basics/) if you don't use a child theme. Don't add it to a theme that receives updates, because an update can overwrite your change.

**Important**: A mistake in this code can stop your whole site from loading. Keep your FTP connection open until you've checked the site, so you can put the original file back.

These steps use FTP and a child theme:

1.  Log into your FTP space for this website (we use FileZilla)
2.  Browse to your active child theme's folder: _./wp-content/themes/your-child-theme_
3.  Locate the _functions.php_ file and download a copy to keep as your backup
4.  Right click on the file and select View/Edit. The screenshot shows the Twenty Twenty theme, but open the file in your child theme.

    [![FTP client showing View/Edit for the Twenty Twenty theme’s functions file](/downloads/8787e5b5a0f66af36499.png)](/downloads/8787e5b5a0f66af36499.png)

5.  Add this code at the end of the file. If the last line is `?>`, add the code above that line.

    ~~~php
    add_filter( 'shield/login_intent_timeout', function () {
        return 10; // minutes
    } );
    ~~~

6.  Change `10` to the number of minutes you want. Use a whole number, 1 or higher.
7.  Save the file, then confirm the upload when your FTP client asks

To check it, keep your current session open and enter your username and password in a private browser window. Wait more than 5 minutes, but less than your new limit, then complete verification. It should still work. If the site doesn't load, upload your backup copy of _functions.php_.

**Note**: If you added this filter some time ago, check its name. The older `icwp-wpsf-login_intent_timeout` no longer has any effect, so replace it with `shield/login_intent_timeout`.
