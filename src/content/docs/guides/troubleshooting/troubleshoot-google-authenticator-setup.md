---
title: "Troubleshoot Google Authenticator setup"
---

These fixes work for Google Authenticator and other authenticator apps that generate time-based codes (TOTP).

**Can't sign in, or lost your phone?** Try another method on the verification screen or [sign in with a saved backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/). If neither works, [follow the recovery steps](/components/2fa/reset-google-authenticator/#if-you-cant-sign-in).

<a id="What-issues-could-arise-with-the-Google-Authenticator-GXuNM"></a>

## What issues could arise with the Google Authenticator?

-   **Your Google Authenticator codes are not working**

    During setup, you see **That code didn't match. Check the newest code in the app and try again.** When signing in, you see **Could not verify your 2FA codes**.

    1.  Check that you're using the app entry for this site and WordPress account. If you've set it up more than once, use the newest entry.
    2.  Set your phone's date, time and time zone to update automatically. Codes depend on the correct time. See **Fix an incorrect code** in [Google's Authenticator guide](https://support.google.com/accounts/answer/1066447).
    3.  Wait for a new code and enter it straight away. During setup, a wrong code doesn't cancel the QR code, so you don't need to scan it again.

    If codes still fail and your phone's time is correct, ask your administrator or host to check the server's clock. If the clock is right and the app is already active on your account, [reset Google Authenticator](/components/2fa/reset-google-authenticator/#replace-the-app-on-your-account) to remove the old setup and scan a new QR code. If you're still setting it up, delete the entry for this site and WordPress account from the app and scan the QR code again.

-   **You don't see the QR code**

    Open your own profile under **Users → Profile** or **Profile**. You can't set up the app for another user. Under **Multi-Factor Authentication**, find **TOTP Authenticator Apps**:

    -   **Set up authenticator app** is shown: select it to see the QR code. If you can't scan it, enter the key shown below the QR code into the app instead. Keep both private, as anyone who has either can generate your codes.
    -   **Activated on** and **Remove** are shown: an app is already set up, so use its codes. If you no longer have that app, [reset Google Authenticator](/components/2fa/reset-google-authenticator/#replace-the-app-on-your-account).
    -   **TOTP Authenticator Apps** is missing: ask an administrator to [turn it on for the site](/components/2fa/enable-totp-apps/).

    If there's no **Multi-Factor Authentication** section, look for **Login Security** under **Users** or **Profile**. Your site may keep the same controls there. If you can't find either, ask an administrator for help.

-   **Shield doesn't ask for a code when you sign in**

    First, check that your profile shows **Activated on** under **TOTP Authenticator Apps**. If it doesn't, [finish setting up the app](/components/2fa/enable-google-authenticator/). If it does, there are two likely causes:

    -   You selected [Remember Me](/components/2fa/remember-me/) at an earlier login, so Shield skips verification for a set number of days on the same browser and IP address.
    -   Your IP address is [whitelisted](/components/ip-blocking/scope-of-ip-exceptions/), so Shield skips the code. An administrator can check for a whitelisted address or range in [IP Rules](/components/ip-blocking/investigate-ip-rules/).

-   **You didn't receive a verification code**

    Authenticator codes appear in the app and are never sent. If you were expecting an email, [find your missing 2FA email](/guides/regain-access/find-a-missing-2fa-email/).

-   **App passwords are not working**

    These aren't authenticator codes. For a password that connects an app to your site, see [WordPress application passwords](/guides/compatibility/use-application-passwords/). For problems with 2-Step Verification on your Google Account, see [Google's troubleshooting guide](https://support.google.com/accounts/answer/185834).

To confirm that it's fixed, [test your login](/components/2fa/enable-google-authenticator/#test-your-login) in a private window. Keep your current session open until it works, so you can still change the setup.

<a id="How-does-the-Google-Authenticator-work-UexOo"></a>

## How does the Google Authenticator work?

When you link the app to your WordPress account, it saves a secret key from Shield, usually by scanning a QR code. The app uses that key and the current time to generate a new six-digit code every 30 seconds.

For more background, see the [Google Authenticator overview](/components/2fa/google-authenticator-overview/).

<a id="How-to-set-up-Google-Authenticator-for-WordPress-3Q2tc"></a>

## How to set-up Google Authenticator for WordPress?

1.  An administrator [turns on authenticator apps for the site](/components/2fa/enable-totp-apps/).
2.  Each user [sets up the app on their own account](/components/2fa/enable-google-authenticator/).
