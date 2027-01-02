---
title: "Suspend users automatically"
---

Shield can automatically suspend two kinds of user account:

-   **idle accounts**: no login or password change for the number of days you choose, in the user roles you select
-   **accounts with an expired password**: the password is older than the limit you set, in any user role

The two work independently, so you can use either or both. They require [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/).

A suspended user can't log in until their password is reset. Their account and content stay on your site. You can also [suspend a user manually](/components/users-and-sessions/suspend-a-user-manually/).

<a id="How-to-automatically-suspend-WordPress-users-lqDd9"></a>

## How to automatically suspend WordPress users

**Important**: Users normally regain access through a password reset email. Before you turn on either option, check that your site can send these emails. Both options can suspend administrators, including you.

**Note**: Automatic suspension doesn't block logins from an IP address on Shield's [bypass list](/components/ip-blocking/scope-of-ip-exceptions/).

### Suspend idle accounts

1.  Go to **Shield → Configure → Users → Suspended accounts**.
2.  Set **Auto-Suspend Idle Users** to the number of days after which an account is idle: 30, 60, 90, 180 or 365. It is Off by default.
3.  Under **Auto-Suspend Idle User Roles**, select the roles to include. Administrator, Editor and Author are selected by default.
4.  Click **Save changes**.

[![Auto-Suspend Idle Users set to 2 days, with the Editor, Author, Subscriber and Customer roles selected](/downloads/96da13ab576aa74b4174.jpg)](/downloads/96da13ab576aa74b4174.jpg)

Suspended accounts settings in an earlier Shield version. The 2-day limit is no longer available, and the roles shown are an example, not the defaults.

Shield checks for inactivity when the user logs in, so it doesn't sign out anyone who is already logged in. Accounts that are already idle when you save are refused at their next login. Shield goes by its own records, so it doesn't count time before it was installed. A user with an idle account sees this message:

[![WordPress inactivity suspension notice with a password reset link](/downloads/80767eb3238eb64ce771.jpg)](/downloads/80767eb3238eb64ce771.jpg)

### Suspend accounts with expired passwords

This option depends on your [password expiration policy](/components/users-and-sessions/password-policies/#Option-Password-Expiration-tBOFh), and applies to all user roles.

1.  Go to **Shield → Configure → Users → Passwords**.
2.  Turn on **Enforce Password Policies**. This also turns on any other password policies you've set, and [**Prevent Pwned Passwords**](/components/users-and-sessions/compromised-passwords/), which is selected by default and rejects new passwords that have been exposed in data breaches.
3.  Set **Password Expiration** to the number of days a password can be used. Shield counts from when it first recorded the user's current password, usually when the password was set, so some users may be refused the next time they log in after you save.
4.  Make sure **Auto-Suspend Expired Passwords** is on. It is on by default, but does nothing until steps 2 and 3 are done. If it's off, users with an expired password can still log in, but are sent to reset it when they open the WordPress admin area.
5.  Click **Save changes**.

Users who are already logged in aren't signed out, but are sent to reset an expired password when they open the WordPress admin area. Anyone who tries to log in with an expired password sees this message:

[![WordPress suspension notice with a reset link for an expired password](/downloads/899b58ae391b3199e252.jpg)](/downloads/899b58ae391b3199e252.jpg)

## How a suspended user gets back in

For either kind of suspension, the user clicks the **Reset** link in the message and resets their password using the email WordPress sends. They can then log in with the new password.

If the email doesn't arrive, an administrator who can still log in can set a new password for them on their WordPress user profile. If no administrator can log in, [see who can help you get back in](/guides/regain-access/check-who-can-restore-access/). If you use the `forceoff` file described there, set a new password on your profile before you remove the file.

Read our blog article on [what to do about inactive WordPress accounts](https://getshieldsecurity.com/blog/block-inactive-wordpress-users/).
