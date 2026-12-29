---
title: "Enable Google Authenticator"
---

Before you can perform the steps outlined here, you must ensure that the [Google Authenticator system for your WordPress site is enabled](/components/2fa/enable-totp-apps/).

Once the system has been enabled on the WordPress site, you can then turn on Google Authentication for your particular WordPress account from within the profile edit page (Users menu > Your Profile).

You will see a new option provided at the bottom of your Profile page.

To enable Google Authenticator for your WordPress user account, please follow these steps:

1.  Install [Google Authenticator app](https://support.google.com/accounts/answer/1066447) on your phone and use it to activate this login
2.  Scan the QR code with your phone and enter the code generated from the app into the box provided.

If it was successful, the QR code image will no longer be visible and you'll be left with the checkbox option to [disable/remove the Google Authenticatior](/components/2fa/remove-google-authenticator/).

**Important**: If you've had Google Authenticator set for your profile in the past, you'll not be able to see this option on your Profile page, The reason for this is that Google Authenticator is already set and you can use it.

**Note**: If you're unable to activate Google Authenticator for your WordPress site/user account, [read the article here](/guides/troubleshooting/troubleshoot-google-authenticator-setup/).

To learn more about the Google Authenticator, [read the blog article here](https://getshieldsecurity.com/blog/google-authenticator-easy-wordpress-login-security/).
