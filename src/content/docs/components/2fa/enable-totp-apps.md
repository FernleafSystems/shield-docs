---
title: "Enable TOTP apps"
---

The **TOTP Authenticator Apps** setting lets your site users add an authenticator app to their WordPress account. After entering their password, they can confirm their login with a code from the app, or with any other 2FA method active on their account.

**Note**: Each user chooses whether to add an app. You can't require it.

Any app that generates time-based one-time passwords (TOTP) is supported, including Google Authenticator, LastPass Authenticator, Microsoft Authenticator and Authy.

Go to **Shield → Configure → Users → Two-factor authentication**, turn on **TOTP Authenticator Apps**, then select **Save changes**.

[![TOTP Authenticator Apps enabled in the two-factor authentication settings](/downloads/75be6f8301a23d1759e5.jpg)](/downloads/75be6f8301a23d1759e5.jpg)

**Each user** who wants to use an app must then [set up an authenticator app on their own account](/components/2fa/enable-google-authenticator/). That guide uses Google Authenticator, but the steps work for any TOTP app.
