---
title: "Remove Google Authenticator"
---

Lost your phone? When asked to verify your login, try another registered method or [use a saved backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/). If neither works, ask an administrator to [help you recover your account](#help-a-locked-out-user). If you're the only administrator, follow the [site owner recovery steps](/guides/regain-access/check-who-can-restore-access/).

## Remove the app from your account

1. Open **Users → Profile** or **Profile** and find **Multi-Factor Authentication**. If your site uses a separate setup page, choose **Login Security** under **Users** or **Profile**.
2. If the app is your only active 2FA method, Shield won't ask for 2FA once you remove it. A backup code alone doesn't keep 2FA on. Next to **TOTP Authenticator Apps**, select **Remove** and confirm. This affects your account only.
3. To change phones, select **Set up authenticator app**. Scan the new QR code with your replacement app, enter its six-digit code and select **Verify**.
4. Test sign-in in a private window before closing your original session. If you used a backup code, generate and save a replacement.

If the app controls are missing, ask your administrator to check **Configure → Users → Two-factor authentication → TOTP Authenticator Apps**.

## Help a locked-out user

**Verify the person's identity through a trusted channel first.** Use this reset only if they can't sign in another way and are ready to set up 2FA again. It removes all active 2FA methods for that account, including any active backup code. If their role requires email verification, it still applies. Check that they can access that mailbox before proceeding.

1. Sign in as a WordPress administrator authorised to manage Shield. Enter the Security Admin PIN if asked. Open **Users → All Users** and edit the affected account.
2. Under **Multi-Factor Authentication**, check you have the right account, then select **Remove All MFA Providers From This User Profile** and confirm. If the section is missing, check that **WP User Profile Page** is selected under **Configure → Users → Advanced options → 2FA User Config Page**.
3. Have the user sign in immediately, complete any required email verification and set up the replacement app. If backup codes are enabled, have them [save a new one](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in). Ask them to test sign-in with 2FA before closing their session.
