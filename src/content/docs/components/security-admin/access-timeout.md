---
title: "Access timeout"
---

Once you've [turned on Security Admin](/components/security-admin/turn-security-admin-on-or-off/), your PIN unlocks Shield and [anything else it protects](/components/security-admin/restriction-options/). The Security Admin Timeout sets how long that access lasts before you need to enter the PIN again.

<a id="How-does-the-Security-Admin-Timeout-work-pjClC"></a>

## How does the Security Admin Timeout work?

The countdown starts when Shield accepts your PIN. Activity doesn't extend it.

To change the timeout, go to **Configure → Security Admins → Security Admin**. Under **Security Admin Timeout**, choose 5, 15, 30, 60 or 120 minutes, then select **Save changes**. The default is 30 minutes.

[![Security Admin settings with the session timeout set to 30 minutes.](/downloads/5bc674f677879418e380.jpg)](/downloads/5bc674f677879418e380.jpg)

The new timeout also applies to your current session, counted from when you entered your PIN. If that much time has already passed, the session expires straight away.

If you have a Shield page open, a notice appears in about the last 20 seconds of the session. That may be too late to finish and save your changes, so save as you work.

[![Security Admin warning that the current session has nearly timed out](/downloads/79f65a8d46556666a3f2.jpg)](/downloads/79f65a8d46556666a3f2.jpg)

When the session expires, an open Shield page shows the **Session Expired** message.

[![Security Admin session expiry notice with a Reload button to authenticate again.](/downloads/47f2b3e74e073a1a0ee7.jpg)](/downloads/47f2b3e74e073a1a0ee7.jpg)

Select **Reload**, then enter your PIN to continue. Unsaved changes on the page are lost when it reloads.

On other WordPress admin pages, the restrictions return without an expiry message. Open any Shield page to enter your PIN again.

There's no countdown for administrators who don't need the PIN: [persistent Security Admins](/components/security-admin/persistent-security-admins/) (ShieldPRO only) and anyone using a [whitelisted IP address](/components/ip-blocking/scope-of-ip-exceptions/).

<a id="How-to-end-Security-Admin-session-z7Ih6"></a>

## How to end Security Admin session

To lock Shield again before the timeout, open the menu at the top right of any Shield page and select **End Security Admin Session**. It appears only while you have an active session started with your PIN.

[![Security Admin settings highlighting End Security Admin Session in the top-right menu.](/downloads/247bed9234e8b14f9d82.jpg)](/downloads/247bed9234e8b14f9d82.jpg)

<a id="What-If-I-Forget-My-Security-Admin-PIN-J7ueF"></a>

## What If I Forget My Security Admin PIN?

Follow the guide to [recover a forgotten Security Admin PIN](/guides/regain-access/recover-a-forgotten-security-admin-pin/).

[Read our blog article about Security Admin in general](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-2-security-admin/).
