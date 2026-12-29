---
title: "Passkeys and WebAuthn"
---

Passkey authentication provides a secure and passwordless way to access your WordPress site. It replaces traditional username and password logins with digital credentials, making login more secure and more convenient.

Users can register Passkeys & FIDO2-compatible devices to complete their WordPress login.

<a id="How-Does-Passkey-Authentication-Work-hNfnu"></a>

## How Does Passkey Authentication Work?

It utilizes asymmetric cryptography and authenticators (hardware or software devices) to issue and verify secure credentials. Passkeys communicate with web browsers and servers using the Web Authentication API (WebAuthn) and adhere to FIDO2 standards, improving security.

<a id="How-to-use-Passkey-Authentication-with-Shield-Security-sOZXs"></a>

## How to use Passkey Authentication with Shield Security

With Shield, you can easily implement Passkey authentication. Just enable this option in the settings first under the main sidebar menu > Configure > Users > Two-factor authentication > **Allow Passkeys**.

[![Allow Passkeys enabled under Users and Two-factor authentication](/downloads/6b8473dca64ad25bec81.jpg)](/downloads/6b8473dca64ad25bec81.jpg)

Access to Allow Passkey option

Then, you can add FIDO2-compatible authenticators to your WordPress profile, track their usage, and even remove them if necessary.

Passkeys include any FIDO2-compatible devices, such as Windows Hello, Apple Face ID, Apple Touch ID, compatible fingerprint readers, FIDO2 Yubikeys, and FIDO2 Google Titan keys, as well as authenticator apps (password managers) like 1Password and BitWarden, giving you a wide range of options for improved security.

**Important**: To use Passkeys, your server will need either 'bcmath' or 'gmp' extension - most server usually have at least 1 of these.

You'll be able to see if your server has the necessary support under Passkeys option. If it isn't supported, you'll see a warning message. 

Please note that Passwordless login is not supported at the moment but may be available in future updates.

For the detailed explanation on how to setup and use Passkeys, [read this blog article or watch the video here](https://getshieldsecurity.com/blog/passkeys-wordpress-login/).

> **Note**: ShieldPRO is required for this feature. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
