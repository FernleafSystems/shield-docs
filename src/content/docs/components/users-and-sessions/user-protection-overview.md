---
title: "User protection overview"
---

Shield's user protection settings control how people verify their logins, which passwords they can use, how long they stay logged in and when their accounts are suspended. You can also [see who is logged in](#How-can-you-see-who-is-actively-logged-in-to-your-WordPress-site-E4RzH).

Find them under **Shield → Configure → Users**.

[![The Users tab opens two-factor authentication settings with email verification by role.](/downloads/b5d56f0dfe6d906ae8ec.jpg)](/downloads/b5d56f0dfe6d906ae8ec.jpg)

The roles selected here are an example, not the defaults, and your tabs may differ slightly.

Options you can turn on or off are off by default unless noted below. Those marked **Pro** need [ShieldPRO](https://getshieldsecurity.com/).

<a id="Two-Factor-Authentication-W-iZN"></a>

### Two-Factor Authentication

With two-factor authentication (2FA), users confirm who they are after entering their password.

-   [**Enable Email Authentication**](/components/2fa/email-verification/)

Turns on 2FA by email. It applies only to the users covered by the next two options.

-   [**Enforce - Email Authentication**](/components/2fa/enforce-email-2fa/)

Select the user roles that must verify their login. They can use a code sent by email, or another 2FA method they've set up. Administrator, Editor, Author and Contributor are selected by default.

-   [**Allow Any User**](/components/2fa/let-users-manage-email-2fa/) (Pro)

Lets any user turn on 2FA by email from their profile.

-   [**Enable Auto-Login Links**](/components/2fa/email-auto-login-links/) (Pro)

Adds a link to 2FA emails that logs the user in without entering the code.

-   [**SureSend Emails**](/components/integrations/suresend/) (Pro)

Sends 2FA emails to administrators through Shield's own delivery service, to make them more reliable.

-   [**TOTP Authenticator Apps**](/components/2fa/enable-totp-apps/)

Lets users verify with a code from any app that generates time-based one-time passwords (TOTP), including [Google Authenticator](/components/2fa/enable-google-authenticator/), LastPass Authenticator, Microsoft Authenticator and Authy.

-   [**Allow Passkeys**](/components/2fa/passkeys-and-webauthn/) (Pro)

Lets users register passkeys and FIDO2-compatible devices to use after their password. Passkeys don't replace the password.

-   [**Allow Yubikey OTP**](/components/2fa/yubikey-overview/)

Lets users verify with a one-time password from a YubiKey. You first need to [get a Yubikey App ID and API Key and turn this on](/components/2fa/use-a-yubikey/). Each user must then [register their own YubiKey](/components/2fa/register-a-yubikey/).

<a id="Passwords-yq4DG"></a>

### Passwords

-   [**Enforce Password Policies**](/components/users-and-sessions/password-policies/)

Turns on your password rules. [**Prevent Pwned Passwords**](/components/users-and-sessions/compromised-passwords/), which rejects new passwords known from data breaches, is selected by default and included in the free version. Setting a minimum strength, expiring passwords and applying your rules to existing passwords are Pro.

<a id="Sessions-cCT2l"></a>

### Sessions

-   [**Session Lifetime Override** and **Idle Timeout**](/components/users-and-sessions/session-options/)

Set the longest time a login can last, and how long a user can be inactive before they're logged out. Both are 2 days by default.

-   [**User Session Lock**](/components/users-and-sessions/session-locking/) (Pro)

Logs a user out if the IP address, browser or site hostname changes during their session, which helps protect against stolen sessions. You choose which to check. None are selected by default.

-   [**User Login Notification Email**](/components/users-and-sessions/login-notifications/)

Emails users when their account is used to log in.

<a id="Suspended-Accounts-GzeGZ"></a>

### Suspended Accounts

-   [**Auto-Suspend Idle Users**](/components/users-and-sessions/suspend-users-automatically/) (Pro)

Blocks login for accounts that haven't been used for the number of days you set, until the user resets their password. You choose which roles it applies to.

-   [**Allow Manual User Suspension**](/components/users-and-sessions/suspend-a-user-manually/) (Pro)

Lets you suspend individual accounts to prevent login.

<a id="Advanced-options-ImJ9i"></a>

### Advanced options

These are extra 2FA settings. [Advanced verification settings](/components/2fa/advanced-verification-settings/) covers them together.

-   [**2FA Remember Me**](/components/2fa/remember-me/) (Pro)

Lets users skip 2FA for a set number of days after they've verified, on the same browser and IP address.

-   [**Allow Backup Codes**](/guides/regain-access/sign-in-with-a-2fa-backup-code/)

Lets users generate a backup code to use if their other 2FA methods are unavailable.

-   **2FA Verification Page** - Choose whether users verify their login on the WordPress login page (default) or on Shield's own page.
-   [**2FA User Config Page**](/components/2fa/user-configuration-pages/) - Choose whether users set up 2FA on their WordPress profile (default), a separate admin page, or both.

<a id="How-does-WordPress-user-sessions-work-vyhwG"></a>
<a id="how-does-wordpress-user-sessions-work"></a>

## How do WordPress user sessions work?

WordPress doesn't use PHP sessions. Instead, it keeps its own record of each login, called a session, in the database.

<a id="How-does-it-do-that-2wedB"></a>

### How does it do that?

With cookies. When you log into WordPress, it sets cookies in your browser that identify you and your session. On each page load, WordPress checks that they match a session that hasn't expired. If the session has ended, you have to log in again.

Each login has its own session, so one can be ended without affecting other logged-in users.

<a id="How-do-the-WordPress-Shield-Security-user-sessions-work-GKUxr"></a>

## How do the WordPress Shield Security user sessions work?

Shield uses the same WordPress sessions and adds its own details to them, such as the time of last activity. Turning Shield on doesn't log you out, as long as your WordPress session is still valid and within Shield's session limits.

Shield uses these details for the idle timeout and session lock described under [Sessions](#Sessions-cCT2l).

<a id="How-can-you-see-who-is-actively-logged-in-to-your-WordPress-site-E4RzH"></a>

## How can you see who is actively logged in to your WordPress site?

Go to **Shield → Investigate → User Sessions**. The table lists sessions that haven't expired, and shows:

-   username
-   IP address (which links to the IP Analysis dialog) and user agent
-   when the session expires
-   whether the user is a [Security Admin](/components/security-admin/security-admin-overview/)
-   last activity time
-   login time

Listed users may not be active now, so check the last activity time.

To recognise your own session in the table, [find your IP address](https://getshieldsecurity.com/my-ip/).

You can filter by user. To log someone out, select their session, then **Delete Selected**. See [Manage active sessions](/components/users-and-sessions/manage-active-sessions/).

Further reading: [User Sessions – Who’s Logged Into My WordPress?](https://getshieldsecurity.com/blog/user-sessions-whos-logged-wordpress/)
