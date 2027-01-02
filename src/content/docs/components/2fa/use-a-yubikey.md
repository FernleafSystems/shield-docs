---
title: "Use a YubiKey"
---

To let users verify their login with one-time passwords (OTPs) from a YubiKey, first connect your site to Yubico, the company that makes YubiKeys. A site administrator does this once.

You need a YubiKey that supports Yubico OTP, such as one from the YubiKey 5 Series. The Security Key Series and YubiKey Bio Series don't support it. With ShieldPRO, you can [use those as passkeys](/components/2fa/passkeys-and-webauthn/) instead. For other models, or to compare one-time passwords with passkeys, see the [YubiKey overview](/components/2fa/yubikey-overview/).

If the site setup is already done, go straight to [registering your YubiKey](/components/2fa/register-a-yubikey/).

1.  Go to [Yubico's API key page](https://upgrade.yubico.com/getapikey/) to generate your application ID and API key.
2.  Enter your email address, then click in the **YubiKey OTP** field and touch your YubiKey to fill it in. Accept the terms and select **Get API key**.
3.  Save the application ID and API key somewhere secure, such as a password manager. Keep the API key private.
4.  In WordPress, go to **Shield → Configure → Users → Two-factor authentication** and turn on **Allow Yubikey OTP**.
5.  Enter your application ID in **Yubikey App ID** and your API key in **Yubikey API Key**, then select **Save changes**.

[![YubiKey OTP enabled with empty app ID and API key fields](/downloads/903494f65493e8857517.jpg)](/downloads/903494f65493e8857517.jpg)

This doesn't add a YubiKey to anyone's account. Each user, including you, then needs to [register their own YubiKey](/components/2fa/register-a-yubikey/).
