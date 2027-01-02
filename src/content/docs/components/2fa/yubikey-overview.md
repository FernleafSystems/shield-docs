---
title: "YubiKey overview"
---

A YubiKey is a small hardware security key made by Yubico. Shield can use it for [two-factor authentication](/components/2fa/how-2fa-works/): after entering your username and password, you touch the key to confirm it's you.

There are two ways to use a YubiKey with Shield:

-   **One-time passwords (Yubico OTP).** The key types a new code into the login page each time you touch it. Shield checks the code with Yubico's servers. Each user can register one YubiKey, or more than one with ShieldPRO.
-   **Passkeys.** Your browser communicates with the key directly, so there is no code. This needs ShieldPRO and a key that supports FIDO2, such as the YubiKey 5 Series. See [Passkeys and WebAuthn](/components/2fa/passkeys-and-webauthn/).

Registering a YubiKey for one of these doesn't set it up for the other.

## Which YubiKeys support one-time passwords?

-   **Supported:** YubiKey 5 Series, YubiKey 4 Series and YubiKey NEO.
-   **Not supported:** Yubico's Security Key Series and YubiKey Bio Series. These support passkeys instead.

If you're not sure about your key, check it on Yubico's [Testing Yubico OTP](https://support.yubico.com/s/article/Testing-Yubico-OTP) page.

## Using a YubiKey alongside other 2FA methods

If your account has more than one 2FA method set up, such as email and a YubiKey, you only need one of them to log in. So if you lose your YubiKey, you can still log in with another method.

If the YubiKey is your only method, save a [2FA backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in) before you rely on it. If your site doesn't allow backup codes, set up another 2FA method.

## Set up YubiKey one-time passwords

1.  **Site owner, once per site:** [Use a YubiKey](/components/2fa/use-a-yubikey/) shows how to get an App ID and API Key from Yubico and turn on **Allow Yubikey OTP**. Users aren't offered this method until both the App ID and API Key are saved.
2.  **Each user, for their own account:** [Register a YubiKey](/components/2fa/register-a-yubikey/) shows how to add a key to your profile. Users who don't register one keep logging in as they do now.
