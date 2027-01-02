---
title: "Google Authenticator overview"
---

Google Authenticator is a phone app that generates six-digit codes that change every 30 seconds. With Shield, you can use these codes for two-factor authentication (2FA) when you sign in to WordPress.

This means that someone who gets your username and password still needs a second way to verify the login, such as a code from your app. If you have other 2FA methods active on your account, any one of them can complete the login instead.

You can also use any other app that generates time-based one-time passwords (TOTP), such as Microsoft Authenticator or Authy. The guides below apply to those apps too.

-   First, an administrator must [turn on **TOTP Authenticator Apps** for the site](/components/2fa/enable-totp-apps/)
-   Each user can then [enable Google Authenticator for their own account](/components/2fa/enable-google-authenticator/)
-   To stop using an app: [remove Google Authenticator from your user account](/components/2fa/remove-google-authenticator/)
-   To change phones, or if you've lost yours: [reset Google Authenticator for your user account](/components/2fa/reset-google-authenticator/)

**Prepare for a lost phone**: If your site allows backup codes, [create and save one](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in) once your app is set up. It replaces the app code for one login. Shield's backup codes are separate from any backup your authenticator app offers.
