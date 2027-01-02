---
title: "Persistent Security Admins"
---

Persistent Security Admins are administrators who don't need to enter the Security Admin PIN to change Shield's settings or anything else the [Security Admin system](/components/security-admin/security-admin-overview/) protects.

> **Note**: This option requires ShieldPRO. [Compare ShieldPRO features](/start-here/shieldpro/compare-shieldpro-features/).

**Only list admins who need ongoing Security Admin access.** Shield won't ask a listed account for the PIN, so anyone who gets into that account can change everything the PIN protects.

Before you start:

-   [Turn on Security Admin](/components/security-admin/turn-security-admin-on-or-off/) if you haven't already.
-   On the WordPress **Users** page, check that everyone you want to list has the Administrator role.

<a id="How-to-use-Persistent-Security-Admins-option-l0iJw"></a>

## How to use Persistent Security Admins option

1.  In Shield, go to **Configure → Security Admins → Security Admin**.
2.  The **Security Admins** field holds your list of Persistent Security Admins. Enter each admin's username, email address or user ID (a number, such as 17). Put one admin on each line.
3.  Select **Save changes**.
4.  Reload the page to check the saved list. When you save, Shield keeps valid entries, converting email addresses and user IDs to usernames. It removes any entry that doesn't match an existing administrator.

Listed admins no longer need the PIN from the next page they load.

To remove someone later, delete their entry and save again. They'll need the PIN from the next page they load, unless they entered it earlier and that access hasn't [timed out](/components/security-admin/access-timeout/).
