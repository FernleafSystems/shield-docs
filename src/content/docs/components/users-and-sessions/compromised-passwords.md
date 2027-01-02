---
title: "Compromised passwords"
---

A ‘pwned’ password is one that has been exposed in a data breach. Shield can check passwords against the [Pwned Passwords](https://haveibeenpwned.com/Passwords) database, a public collection of these leaked passwords.

Never use a leaked password again. Use a different password for every site, so a leak from one doesn't put your other accounts at risk.

<a id="Where-to-find-this-option-Zgo9i"></a>
<a id="how-to-access-this-option"></a>

## How to turn on this option

**Prevent Pwned Passwords** is available on every plan, including Free.

1.  Go to **Shield → Configure → Users → Passwords**.
2.  Turn on **Enforce Password Policies**. It is off by default, and no password is checked while it is off.
3.  Make sure **Prevent Pwned Passwords** is on. It is on by default.
4.  Review the other settings on that screen. **Enforce Password Policies** also turns on any other [password policies](/components/users-and-sessions/password-policies/) you have set.
5.  Click **Save changes**.

## What happens when a password is found in the database

-   **New passwords**: the password is rejected with an error and isn't saved. The user must choose a different one. This applies when a password is set or changed on a WordPress profile, when an administrator adds a user, or on the reset screen.
-   **Existing passwords**: Shield checks these the next time the user logs in with their password. The login still succeeds. By default, the user isn't asked to change the password, and neither they nor an administrator is told about it. To make these users change their password, turn on [Apply To Existing Users](/components/users-and-sessions/password-policies/#Option-Apply-To-Existing-Users-lRoiZ) (ShieldPRO), which also applies your minimum password strength to existing passwords. The users are then sent to the password reset screen when they open the WordPress admin area.

Shield sends only the first 5 characters of the password's SHA-1 hash (a scrambled form of the password) to the Pwned Passwords service, never the password itself. If the service is unavailable, Shield skips this check, so logins and password changes aren't blocked by it.

Passwords aren't checked for anyone who bypasses Shield, such as people using a [whitelisted IP address](/components/ip-blocking/scope-of-ip-exceptions/).

For background, read our [blog article on Shield's pwned password feature](https://getshieldsecurity.com/blog/password-pwned/).
