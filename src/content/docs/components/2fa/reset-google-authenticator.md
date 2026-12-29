---
title: "Reset Google Authenticator"
---

If you have Google Authenticator set for your user account but you are **unable** to log into your site (for any reason), you can reset Google Authenticator for your user account by following these steps:

1.  Disable Shield's features by creating "forceoff" file [outlined in this guide here](/guides/regain-access/check-who-can-restore-access/).
2.  Log into your site
3.  Go to the Shield main sidebar menu > Configure > Users > Two-factor authentication > TOTP Authenticator Apps, and make sure that [Google Auth system for your WordPress site is enabled](/components/2fa/enable-totp-apps/).
4.  Go to your WordPress profile page to [disable Google Authenticator for your user account](/components/2fa/remove-google-authenticator/), and then save
5.  Remove a "forceoff" file
6.  Go back to your WordPress profile page to [configure Google Autheticator for your user account](/components/2fa/enable-google-authenticator/) (scan the QR code and enter your current Google Auth app code). 

If you're **able** to log into your site and you just want to reset it, please follow the steps #3. 4, 6 only.
