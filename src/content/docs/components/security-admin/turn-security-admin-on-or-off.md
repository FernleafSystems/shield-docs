---
title: "Turn Security Admin on or off"
---

[Security Admin](/components/security-admin/security-admin-overview/) protects Shield with a PIN that you create. Administrators must enter it to open Shield or change [anything else the PIN protects](/components/security-admin/restriction-options/). This stops other admins altering settings they don’t understand and, if an admin account is compromised, makes it harder to switch off your security.

<a id="How-To-Turn-On-the-Security-Admin-qd6Ug"></a>

## How To Turn On the Security Admin

1.  Go to **Configure → Security Admins → Security Admin** and check that **Allow Email Override** is on. If you forget your PIN, Shield can then email a link to turn Security Admin off. The link goes to your [Report Email](/components/reports/reports-overview/) address, or the site administration email address if that's blank, so check that you can open that inbox.
2.  Create a PIN and enter it in both **Security Admin PIN** fields. It works like a password, so it can include letters and symbols as well as numbers. Keep it somewhere safe.
3.  Use [Security Admin Timeout](/components/security-admin/access-timeout/) to choose how long access lasts after you enter your PIN.
4.  Select **Save changes** to turn Security Admin on. The page reloads and Shield asks for your PIN, unless you're using a [whitelisted IP address](/components/ip-blocking/scope-of-ip-exceptions/).
5.  Enter the PIN to check that it works. If Shield doesn't ask because your IP address is whitelisted, check instead that **Disable Security Admin** now appears on the **Security Admins** page.

[![Security Admin settings show the PIN and confirmation fields above the timeout slider.](/downloads/bc7d7232dc06c1f7fe4f.jpg)](/downloads/bc7d7232dc06c1f7fe4f.jpg)

Where to set the PIN and timeout, shown with Security Admin already on

On ShieldPRO, you can also list [Persistent Security Admins](/components/security-admin/persistent-security-admins/), administrators who don't need to enter the PIN.

<a id="How-To-Turn-Off-the-Security-Admin-ouTsU"></a>

## How To Turn Off the Security Admin

If you know your PIN, [follow these steps to turn it off](/components/security-admin/disable-a-known-pin/). This deletes your PIN and clears the list of persistent Security Admins. Shield's settings, and anything else the PIN protects, are unrestricted until you set a new PIN.

<a id="What-If-I-Forget-My-Security-Admin-PIN-VuGE3"></a>

## What If I Forget My Security Admin PIN?

[Recover a forgotten Security Admin PIN](/guides/regain-access/recover-a-forgotten-security-admin-pin/).

For more about Security Admin in general, read [our Security Admin blog article](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-2-security-admin/).
