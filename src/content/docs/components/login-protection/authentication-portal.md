---
title: "Authentication portal"
---

If you've arrived at the screen asking for your two-factor authentication (2FA) code and you're stuck, this is the place to start.

<a id="What-is-the-Login-Authentication-Portal-Wkamh"></a>

## What is the Login Authentication Portal?

Shield’s Login Authentication Portal is the screen that appears after you enter your password if your account uses 2FA. It shows the methods active on your account, and you only need to complete one of them.

[![Login verification portal offering email, passkey, authenticator and backup code options.](/downloads/46ac989f1649f2ee7268.jpg)](/downloads/46ac989f1649f2ee7268.jpg)

Example of Shield's custom page. Your site may use a simpler WordPress-style form instead.

<a id="What-if-youve-lost-your-authentication-device-ktjE8"></a>

## What if you've lost your authentication device?

If you can't use your authenticator app, passkey or YubiKey:

1. Try another method on the screen. If email is offered, select **Send OTP Code** and enter the code you receive. Get help if [the email doesn't arrive](/guides/regain-access/find-a-missing-2fa-email/) or [your code is rejected](/start-here/basics/common-questions-about-shield/#2fa-the-following-message-displays-one-time-password-otp-was-not-valid-please-try-again).
2. If you saved a backup code before you lost access, [sign in with it](/guides/regain-access/sign-in-with-a-2fa-backup-code/).
3. If neither works, ask your site administrator to [verify your identity and reset 2FA for your account](/components/2fa/remove-google-authenticator/#help-a-locked-out-user). A reset removes your 2FA methods, except emailed codes if your role requires them. If [those emails aren't arriving](/guides/regain-access/find-a-missing-2fa-email/), a reset won't fix that. After a reset, sign in with your username and password, plus the emailed code if required, then set up 2FA again.

If you're an administrator and no administrator can sign in, follow the [emergency access steps](/guides/regain-access/check-who-can-restore-access/). You need access to the site's files, so ask the site owner or host for help if you don't have it.

<a id="What-if-you-cant-browse-the-site-2W_kt"></a>
<a id="what-if-you-cant-browse-the-site"></a>

## What can you do before you verify?

You aren't signed in until you complete verification. You can still visit the site's public pages, but not anything that requires you to be signed in. To leave the verification screen, select **Cancel Login**, or **Cancel** on the WordPress-style form.

By default, you have 5 minutes to verify. If the time runs out, sign in again with your username and password.

<a id="How-to-enable-two-factor-authentication-for-your-WordPress-site-jIAR3"></a>

## How to enable two-factor authentication for your WordPress site

Administrators can turn on 2FA methods under **Shield → Configure → Users → Two-factor authentication**. Follow the guide for each method you want to offer, and save your changes:

- [Email](/components/2fa/set-up-email-verification/). Users in the roles you select don't need to set anything up.
- [Authenticator app](/components/2fa/enable-totp-apps/)
- [Passkey](/components/2fa/passkeys-and-webauthn/) (ShieldPRO)
- [YubiKey](/components/2fa/use-a-yubikey/)

Anyone who wants to use an authenticator app, passkey or YubiKey must also set it up on their own account.

To let users [create a backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in) for emergencies, turn on **Allow Backup Codes** under **Configure → Users → Advanced options** and select **Save changes**.
