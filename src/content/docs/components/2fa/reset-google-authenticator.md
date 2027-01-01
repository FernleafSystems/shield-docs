---
title: "Reset Google Authenticator"
---

If you can sign in, keep your session open and [replace the app on your account](#replace-the-app-on-your-account).

## If you can't sign in

Try another registered method on the verification screen or [sign in with a saved backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/).

If neither works, ask an authorised administrator to [verify your identity and help you recover your account](/components/2fa/remove-google-authenticator/#help-a-locked-out-user). An administrator reset removes all active 2FA methods for your account. If your role requires email verification, you'll still need access to that mailbox.

If you own the site and no administrator can sign in, follow the [emergency access and restoration steps](/guides/regain-access/check-who-can-restore-access/). The `forceoff` file suspends Shield protection for everyone. If you use it, sign in, replace the app and **remove the file immediately, even if sign-in or setup fails**. Test only after protection resumes.

## Replace the app on your account

1. Have Google Authenticator ready on your phone. Open **Users → Profile** or **Profile** and find **Multi-Factor Authentication**. If your site uses a separate setup page, open **Login Security** under **Users** or **Profile**.
2. If the [old app registration](/components/2fa/remove-google-authenticator/#remove-the-app-from-your-account) is still listed, select **Remove** beside **TOTP Authenticator Apps** and confirm. If the app controls are missing, ask your administrator to check **Configure → Users → Two-factor authentication → [TOTP Authenticator Apps](/components/2fa/enable-totp-apps/)**.
3. Select **Set up authenticator app**, scan the new QR code with Google Authenticator, enter the six-digit code and select **Verify**.
4. If you used a backup code or an administrator reset your account's 2FA, [save a new backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in) if available. With Shield protection on, test sign-in with the new app in a private window. If Shield doesn't ask for 2FA, your IP address may be [exempt](/components/ip-blocking/scope-of-ip-exceptions/). Try another connection, such as mobile data. Keep your original session open until the code works.
