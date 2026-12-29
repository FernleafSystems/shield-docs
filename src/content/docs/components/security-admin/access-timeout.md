---
title: "Access timeout"
---

After you have [enabled the Security Admin system](/components/security-admin/turn-security-admin-on-or-off/), going forward you will be prompted to enter your Security Admin PIN (that you specified when you enabled the option).

From the moment you supply the PIN to 'unlock' admin access to the plugin, a countdown timer will begin after which you will be locked-out again.

Any further access to the plugin admin will prompt you to [enter your security PIN](/components/security-admin/turn-security-admin-on-or-off/).

So, the Security Admin Timeout is how long that countdown timer will last. 

**Note**: This does not apply until you enter your PIN again.

<a id="How-does-the-Security-Admin-Timeout-work-pjClC"></a>

## How does the Security Admin Timeout work?

The Security Admin Timeout allows you to set an automatic timeout interval for Security Admin access.

To specify this interval, go to the main sidebar menu > Configure > Security Admins > **Security Admin Timeout**. Then, choose how long you want countdown time will last. Default: 30 minutes.

[![Security Admin settings with the session timeout set to 30 minutes.](/downloads/5bc674f677879418e380.jpg)](/downloads/5bc674f677879418e380.jpg)

Access to Security Admin Timeout option & interval example

When the Security Admin timeout (session) is about to expire, you'll be notified as shown in the screenshot below.

[![Security Admin warning that the current session has nearly timed out](/downloads/79f65a8d46556666a3f2.jpg)](/downloads/79f65a8d46556666a3f2.jpg)

This is just a reminder that you'll need to re-enter your security PIN soon.

Once the session expires, Shield will prompt you.

The image below illustrates what you should see on your screen.

[![Security Admin session expiry notice with a Reload button to authenticate again.](/downloads/47f2b3e74e073a1a0ee7.jpg)](/downloads/47f2b3e74e073a1a0ee7.jpg)

You can simply click "Reload" button and Shield will display a new window where you can re-authorise (re-enter) with your security PIN.

<a id="How-to-end-Security-Admin-session-z7Ih6"></a>

## How to end Security Admin session

If you don't want to wait for the session timeout to expire and want to end the Security Admin session immediately, you can do so anywhere within the Shield admin area, under additional actions menu.

[![Security Admin settings highlighting End Security Admin Session in the top-right menu.](/downloads/247bed9234e8b14f9d82.jpg)](/downloads/247bed9234e8b14f9d82.jpg)

Example: End Security Admin session on the Security Admins page

<a id="What-If-I-Forget-My-Security-Admin-PIN-J7ueF"></a>

## What If I Forget My Security Admin PIN?

If you happen to have lost or forgotten your PIN, please [follow the guide outlined in this article here](/guides/regain-access/recover-a-forgotten-security-admin-pin/).

**Note**: You can also use the [Persistent Security Admins](/components/security-admin/persistent-security-admins/) option to specify/whitelist security admins that do not need to authenticate with the security PIN.

For more background on the Security Admin system, [read our blog article here](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-2-security-admin/).
