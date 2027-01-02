---
title: "Register a YubiKey"
---

Register a YubiKey to your account so you can use it to verify your login (2FA) after entering your password.

Before you start, a site administrator must [activate Yubikey authentication](/components/2fa/use-a-yubikey/) on your site, with the App ID and API Key set. Your YubiKey must also [support one-time passwords](/components/2fa/yubikey-overview/#which-yubikeys-support-one-time-passwords).

1.  Go to **Users → Profile**, or just **Profile** if you don't see **Users**. Find **Yubikey Authentication**. If it isn't there, [check where else your site may keep it](#if-you-cant-find-yubikey-authentication).
2.  If you see a **Registered Yubikey devices** list, [check whether your key is already on it](#check-whether-your-key-is-already-listed) before you continue.

    > **Warning:** Don't touch a key that's already listed while you're in the **Enter One Time Password From Yubikey** field. Doing so removes the key from your account without asking you to confirm.
3.  Click the **Enter One Time Password From Yubikey** field, then touch your YubiKey. It types a one-time password and normally submits it for you. If nothing happens after the password appears, press Enter.
4.  Once the password is submitted, Shield asks for a **Device Label**. Enter one to help you recognise this key, such as "Office key", then select **Confirm**. You can use up to 16 letters, numbers, spaces, hyphens and underscores.
5.  Check that the key is now listed under **Registered Yubikey devices**. It's saved straight away, so you don't need to update your profile.

If Shield says it failed to verify the one-time password, try again with a new one. If that fails too, ask an administrator to check the App ID.

## Test your key

1.  Stay signed in here and have another way in ready, such as a [backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in), in case the key doesn't work.
2.  In a private browser window, sign in with your username and password.
3.  When you're asked to verify your login, click the YubiKey field and touch your key. If you don't see the field, first choose **YubiKey** from the methods shown. You should reach the site.

If you aren't asked to verify your login, the key hasn't been tested. [Remember Me](/components/2fa/remember-me/) may be skipping verification, even in a private window, because it recognises your IP address and browser, so try a different browser. Shield also skips it if your IP address is [whitelisted](/components/ip-blocking/scope-of-ip-exceptions/), so test from a different network.

If the test fails, check in the session you left open that this key is listed, then try again. If it still fails, ask an administrator to check that the App ID hasn't changed and that the site can connect to `api.yubico.com`. To stop using the key in the meantime, remove it with the **X** in its row.

## If you can't find Yubikey Authentication

Your site may use Shield's [separate setup page](/components/2fa/user-configuration-pages/). Choose **Login Security** under the same **Users** or **Profile** menu. Once you find **Yubikey Authentication**, continue from step 2 of registration.

If it's missing there too, ask an administrator to check that Yubikey authentication is activated.

## Check whether your key is already listed

Each entry under **Registered Yubikey devices** shows the key's label and a 12-character device ID. If you're not sure whether yours is listed, touch it in a blank text document, not in Shield's field. Compare the first 12 characters it types with the IDs in the list.

If your key is listed, it's already registered, so go to [Test your key](#test-your-key).

If your key isn't listed, continue from step 3 of registration. On the free version, which allows only one key, first remove the listed key with the **X** in its row.

<a id="Can-users-add-multiple-Yubikeys-to-their-accounts-jJu_V"></a>

## Can users add multiple Yubikeys to their accounts?

Yes. With ShieldPRO, users can add as many Yubikey devices as they like. A second key is a spare if you lose the first or it breaks. On the free version, each user can add one.

To add another key, repeat the steps above with each new key.

[Compare ShieldPRO features](/start-here/shieldpro/compare-shieldpro-features/).
