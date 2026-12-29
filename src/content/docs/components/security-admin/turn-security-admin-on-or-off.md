---
title: "Turn Security Admin on or off"
---

The [Security Admin system](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-2-super-admin/) is a powerful security layer that [restricts access](/components/security-admin/restriction-options/) to the Shield Security plugin, preventing unauthorized changes to your security settings. This feature is designed to stop other admins on your site from altering settings they don’t understand, or, if an admin account is compromised, to make it harder to switch off security restrictions.

<a id="How-To-Turn-On-the-Security-Admin-qd6Ug"></a>

## How To Turn On the Security Admin

The Security Admin system is accessible from within the main sidebar menu > Configure > Security Admins. Then, just enter your PIN in the Security Admin PIN field to turn the system on.

Once you've done that, use the [Security Admin Timeout](/components/security-admin/access-timeout/) option to specify an automatic timeout interval for Security Admin access.

[![Security Admin settings show the PIN and confirmation fields above the timeout slider.](/downloads/bc7d7232dc06c1f7fe4f.jpg)](/downloads/bc7d7232dc06c1f7fe4f.jpg)

Access to Security Admin system & PIN and timeout

**Important Points**

1.  The Security PIN is a password that you create. It can be anything you want.
2.  If you do not enter a Security PIN, the system will not be enabled.
3.  You must remember the Security PIN; if you forget it, you will not be able to access the plugin's settings.

<a id="How-To-Turn-Off-the-Security-Admin-ouTsU"></a>

## How To Turn Off the Security Admin

To turn it off, please [follow these steps here](/components/security-admin/disable-a-known-pin/).

<a id="What-If-I-Forget-My-Security-Admin-PIN-VuGE3"></a>

## What If I Forget My Security Admin PIN?

If you happen to have lost or forgotten your PIN, please [follow the guide outlined in this article here](/guides/regain-access/recover-a-forgotten-security-admin-pin/).

**Note**: You can also use the [Persistent Security Admins](/components/security-admin/persistent-security-admins/) option to specify/whitelist security admins that do not need to authenticate with the security PIN.

For more background on the Security Admin system, [read our blog article here](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-2-security-admin/).
