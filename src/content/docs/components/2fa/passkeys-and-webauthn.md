---
title: "Passkeys and WebAuthn"
---

In Shield, passkeys add a second check to your WordPress login. After entering their password, users confirm it's them with something like a fingerprint, face scan or security key.

Shield doesn't support passwordless login, so users still need their password.

<a id="How-Does-Passkey-Authentication-Work-hNfnu"></a>

## How Does Passkey Authentication Work?

When you register a passkey, your device, security key or password manager creates a pair of keys. Your site stores the public key. The private key is never sent to your site. At login, your browser uses the Web Authentication (WebAuthn) and FIDO2 standards to prove to your site that you have the private key.

<a id="How-to-use-Passkey-Authentication-with-Shield-Security-sOZXs"></a>

## How to use Passkey Authentication with Shield Security

Before you start, you need:

-   **ShieldPRO**. See [what ShieldPRO includes and how to purchase](/start-here/shieldpro/compare-shieldpro-features/).
-   A site that uses HTTPS. Browsers don't allow passkeys without it.
-   The `bcmath` or `gmp` PHP extension on your server. Most servers have at least one of these.
-   Somewhere to keep your passkey, such as:
    -   Windows Hello, Apple Face ID or Apple Touch ID
    -   a compatible fingerprint reader
    -   a FIDO2 security key, such as a compatible YubiKey or Google Titan key
    -   a password manager, such as 1Password or Bitwarden

### Turn on passkeys

From the main Shield menu, go to Configure > Users > Two-factor authentication. Turn on **Allow Passkeys**, then select **Save changes**. Only users who register a passkey are asked for one when they log in.

[![Allow Passkeys enabled under Users and Two-factor authentication](/downloads/6b8473dca64ad25bec81.jpg)](/downloads/6b8473dca64ad25bec81.jpg)

The Allow Passkeys option, shown in Shield 22.4.4

### Register a passkey

Each user registers passkeys for their own account:

1.  Open your WordPress profile, or the separate [Login Security page](/components/2fa/user-configuration-pages/) if your site uses one.
2.  Under **Multi-Factor Authentication**, find **Passkeys** and select **Register New Passkey**. If **Passkeys** is missing after you've turned on **Allow Passkeys**, ask your host whether `bcmath` or `gmp` is enabled.
3.  Follow the prompts to create the passkey. When asked for a **Device Label**, enter a name of up to 16 letters, numbers, spaces, hyphens or underscores, then select **Confirm**.

Your passkey now appears under **Registered Passkeys**, where you can see when it was registered and last used. To remove it, select the **X** in the **Action** column.

You can register more than one passkey, so you can still log in if you lose one. It's also worth saving a [2FA backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/).

### Log in with a passkey

1.  Enter your username and password as usual.
2.  On the verification page, choose the **Passkey** tab if there is one. Then select **Verify Passkey** or **Verify with passkey**, whichever your site shows.
3.  Follow your browser's prompt to use your passkey.

To learn more about passkeys and watch a short demo, [read this blog article](https://getshieldsecurity.com/blog/passkeys-wordpress-login/).
