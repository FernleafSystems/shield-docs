---
title: "Enable Google Authenticator"
---

Once you add Google Authenticator to your own WordPress account, Shield normally asks you to verify each login after you enter your password. A code from the app is one way to do that.

Before you start, a site administrator must [turn on authenticator apps for the site](/components/2fa/enable-totp-apps/).

1.  Install the [Google Authenticator app](https://support.google.com/accounts/answer/1066447) on your phone.
2.  In WordPress, open **Users → Profile**, or **Profile** if you don't see **Users**. Find **Multi-Factor Authentication**. If your profile doesn't have that section, [look for a separate **Login Security** page](#if-you-dont-see-the-setup-button).
3.  Next to **TOTP Authenticator Apps (e.g. Google Authenticator)**, select **Set up authenticator app**.
4.  In the app, add an account and scan the QR code. If you can't scan it, enter the key shown below it instead. Keep the QR code and key private, as anyone who has either can generate your codes.
5.  Enter the 6-digit code the app shows and select **Verify**. You don't need to save your profile.

The activation date and a **Remove** button replace the QR code. If the code is rejected, see [Troubleshoot Google Authenticator setup](/guides/troubleshooting/troubleshoot-google-authenticator-setup/).

## Test your login

1.  Stay signed in, so you can select **Remove** to undo the setup if the code doesn't work.
2.  Make sure you have a way back in if you lose your phone. [Generate and save a backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in) if your site allows them, or check that another administrator can [help you if you're locked out](/components/2fa/remove-google-authenticator/#help-a-locked-out-user).
3.  Open a private browser window and sign in with your username and password.
4.  When asked to verify your login, enter the current code from the app. Once you're in, you can close your original session.

If you aren't asked to verify your login, there are two likely causes:

-   Shield's [Remember Me](/components/2fa/remember-me/) is still skipping verification after an earlier login. It can apply even in a private window, because it recognises your IP address and browser. Try a different browser.
-   Your IP address is [whitelisted](/components/ip-blocking/scope-of-ip-exceptions/), so Shield skips verification. Ask an administrator to check.

## If you don't see the setup button

-   **Multi-Factor Authentication is missing**: look for **Login Security** under **Users** or **Profile**. Your site may keep the same controls there. If so, continue from step 3.
-   **You see "Activated on" and Remove**: an authenticator app is already set up for your account, so you can use its codes. If you've changed phones or no longer have the app, [remove it and set it up again](/components/2fa/remove-google-authenticator/).
-   **TOTP Authenticator Apps is missing**: ask your administrator to check that it's [turned on for the site](/components/2fa/enable-totp-apps/).

For background, see the [Google Authenticator overview](/components/2fa/google-authenticator-overview/).
