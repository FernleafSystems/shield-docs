---
title: "Apply policies at login"
---

Once you turn on [Password Policies](/components/users-and-sessions/password-policies/), your password requirements apply to all user roles, including [Security Admins](/components/security-admin/security-admin-overview/). What happens depends on the password:

-   **A new password** entered on one of WordPress's own screens is rejected if it doesn't meet the requirements.
-   **An existing password** that doesn't meet them still logs the user in. If **Apply To Existing Users** is on (it's off by default), Shield sends them to change it when they open the WordPress admin area.
-   **An expired password**, if you set **Password Expiration**, must be reset. By default, the user can't log in until they do this.

The exception is anyone who bypasses Shield, such as visitors on a [whitelisted IP address](/components/ip-blocking/scope-of-ip-exceptions/).

<a id="How-to-apply-Password-Policy-to-user-logins-1t4ne"></a>

## How to apply Password Policy to user logins

**Prevent Pwned Passwords**, which rejects passwords exposed in data breaches, is available on every plan. The other options under **Enforce Password Policies** require [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/).

Open **Shield → Configure → Users → Passwords**. Turn on **Enforce Password Policies** and set the options you want. Before you set **Password Expiration**, read [what happens when a password expires](#what-happens-when-a-password-expires), because some passwords may expire as soon as you save. Then click **Save changes**.

[![The Passwords panel shows enforcement, minimum strength, compromised password checks and expiry.](/downloads/d2f577d85f936b0bbd7b.jpg)](/downloads/d2f577d85f936b0bbd7b.jpg)

The examples below use a **Minimum Strength** of Very Strong.

<a id="What-happens-when-a-user-tries-to-set-a-new-password-that-doesnt-meet-gacxS"></a>

### What happens when a user tries to set a new password that doesn't meet the requirements

On WordPress's own screens, Shield checks a new password when:

-   A user changes their own password on their profile
-   An administrator changes another user's password
-   An administrator adds a new user and sets their password
-   A user resets their password

Forms added by other plugins may not be covered. For example, Shield doesn't reject new passwords entered on [WooCommerce's own forms](/guides/compatibility/woocommerce/).

**Example**: WordPress rates this new password as Strong:

[![WordPress user profile showing a masked new password rated Strong.](/downloads/21f1846b64583bb83f65.png)](/downloads/21f1846b64583bb83f65.png)

Shield rejects it:

[![Edit User warning that a Strong password does not meet the Very Strong requirement.](/downloads/2bd4e70d4f3dbc3daa42.png)](/downloads/2bd4e70d4f3dbc3daa42.png)

Shield's rating can differ from WordPress's own strength meter, so follow the reason in Shield's message.

The rejected password isn't saved, so an existing user's old password stays the same. If you were adding a user, the account isn't created until you enter a password that meets the requirements.

### What happens when an existing password doesn't meet the requirements

Shield can only check an existing password when the user next logs in with it. The login still succeeds.

If **Apply To Existing Users** is on, Shield sends the user to the WordPress password reset screen when they open the WordPress admin area. The message there says "Your password doesn't meet requirements set by your security administrator."

Users who only visit the front end of your site aren't sent there. If **Apply To Existing Users** is off, users can keep using their existing password.

### What happens when a password expires

If you set **Password Expiration**, Shield counts the days from when it first recorded the password, so some passwords may expire as soon as you save. What the user sees depends on **Auto-Suspend Expired Passwords**, which is on by default:

-   **On** - the login is refused, with a message that the account is suspended because the password has expired. The user clicks **Reset** in the message to request a password reset email.
-   **Off** - the login succeeds, but Shield sends the user to the password reset screen when they open the WordPress admin area.

Users who are already logged in when their password expires aren't logged out. They're also sent to the reset screen from the admin area, as shown here:

[![A password expiration notice asks the user to enter a new password in WordPress.](/downloads/fb020e6281638dfe0611.jpg)](/downloads/fb020e6281638dfe0611.jpg)

<a id="What-user-should-do-to-successfully-login-heoyN"></a>
<a id="what-user-should-do-to-successfully-login"></a>

### What a user should do if they can't log in

If a user's new password was rejected, they should log in with their old one. If they don't know it, they can click "Lost your password?" on the login form and follow the instructions received by email. If their password has expired, they can do the same, or click **Reset** in the message.

If the password they enter on WordPress's reset screen doesn't meet the requirements, a warning appears and they must choose a different one. Here, WordPress's meter says Medium but Shield rates the password Strong:

[![WordPress password reset warning that an example password fails the Very Strong requirement.](/downloads/1f3b9c0b7522787cdb63.jpg)](/downloads/1f3b9c0b7522787cdb63.jpg)

Once the new password is accepted, they can log in with it.

**Important**: Trying to log in with a rejected password counts as entering a wrong password. By default, each wrong password for an existing username adds a [Shield offense](/components/ip-blocking/offence-limit/), and repeated offenses can lead to an [IP block](/components/ip-blocking/automatic-ip-blocking/). Trying again too soon can also trigger the [login cooldown](/components/login-protection/login-cooldown/), which refuses all logins for a few seconds. If you do get locked out, [see who can help you get back in](/guides/regain-access/check-who-can-restore-access/).

<a id="Conclusion-cyw6c"></a>
<a id="conclusion"></a>

### More information

-   [What each Password Policies option does](/components/users-and-sessions/password-policies/)
-   [Why password policies and password quality matter](https://getshieldsecurity.com/blog/gdpr-wordpress-password-policy/) (blog article)
