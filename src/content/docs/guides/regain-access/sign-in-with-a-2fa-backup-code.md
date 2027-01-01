---
title: "Sign in with a 2FA backup code"
---

You need an unused backup code you saved for this account **before** you were locked out. You can't create one from the login screen.

<a id="The-Allow-Backup-Code-feature-How-to-recover-your-login-with-2FA-back-m8HER"></a>
<a id="how-to-recover-your-login-with-2fa-backup-codes"></a>

## Use a saved code

1. Sign in to WordPress with your username and password. Your backup code alone completes the 2FA step.
2. On **Verify your login**, choose **Backup code**, enter your code and select **Verify My Login**. On the WordPress-style form, enter your code in **Backup Code** and select **Complete Login** instead.

   [![Login verification with Backup code selected and an empty code field](/downloads/a3157236285320324aa3.jpg)](/downloads/a3157236285320324aa3.jpg)

3. Once you're in, check that your usual 2FA method works or set up a replacement. Your backup code won't work again, so [create a new one](#create-a-backup-code-while-signed-in).

**No code, or no Backup code option?** Try another method offered on the screen. If none works, contact the site administrator or [check your recovery options](/guides/regain-access/regain-access-to-your-site/).

<a id="How-to-create-a-backup-code-for-a-user-profile-xP1KM"></a>
<a id="how-to-create-a-backup-code-for-a-user-profile"></a>

## Create a backup code while signed in

Backup codes are available in Shield Free and ShieldPRO. They're off by default. A site administrator can turn on **Allow Backup Codes** under **Configure → Users → Advanced options → Two-factor authentication** and select **Save changes**. Each user then creates their own code.

[![Allow Backup Codes is enabled under advanced two-factor authentication options.](/downloads/da03b4f573f430df56f3.jpg)](/downloads/da03b4f573f430df56f3.jpg)

1. Open **Users → Profile** or **Profile** and find **Multi-Factor Authentication**. If your site uses a separate setup page, choose **Login Security** under **Users** or **Profile**. Another 2FA method must be active before you can generate a backup code, so set one up first if needed.
2. Find **Backup Login Code** and select **Generate backup code**.
3. Copy the code immediately and store it somewhere secure that you can reach without your usual device. Shield shows it only once.

Only one code is active per account. If you lose an unused code, select **Remove** beside **Backup Login Code** and confirm to invalidate it. Generate and save a new one before signing out.
