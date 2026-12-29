---
title: "Apply policies at login"
---

Once you have [Password Policies feature](/components/users-and-sessions/password-policies/) turned on and the password quality requirements set, all users roles (including Security Admin) must meet those requirements - there's no exceptions whatsoever. Otherwise, they will not be able to login. 

<a id="How-to-apply-Password-Policy-to-user-logins-1t4ne"></a>

## How to apply Password Policy to user logins

First, you need to enable and then configure the relevant Passwords Policy options located under the main Shield sidebar menu > Configure > Users > Passwords. (see the screenshot below)

[![The Passwords panel shows enforcement, minimum strength, compromised password checks and expiry.](/downloads/d2f577d85f936b0bbd7b.jpg)](/downloads/d2f577d85f936b0bbd7b.jpg)

Access to Password Policies options

To explain how to apply Password Policy to user logins, best is to use an example. 

Your main Password Policy settings (password quality requirements) are:

-   Minimum Password Strength - "**Very** <strong>Strong</strong>"
-   Apply Password Policies To Existing Users and Their Passwords - "**Enable**"

These settings mean that, if any existing user or a new user set their new password with strength less then "**very** <strong>strong</strong>", they will not be able to login.

The above password quality requirements will be applied when i.e.:

-   Super Admin tries to update his own existing password
-   Super Admin tries to update other users' existing passwords
-   Super Admin tries to add a new user and set their password
-   Other user (i.e. Editor, Subscriber....) tries to update their existing passwords

<a id="What-happens-when-a-user-tries-to-set-a-new-password-that-doesnt-meet-gacxS"></a>

### What happens when a user tries to set a new password that doesn't meet the requirements

**Example**: Does not meet minimum strength

User tries to set strong or medium level password strength:

[![WordPress user profile showing a masked new password rated Strong.](/downloads/21f1846b64583bb83f65.png)](/downloads/21f1846b64583bb83f65.png)

New password will be blocked:

[![Edit User warning that a Strong password does not meet the Very Strong requirement.](/downloads/2bd4e70d4f3dbc3daa42.png)](/downloads/2bd4e70d4f3dbc3daa42.png)

When a user tries to login with that password anyway, WP login form will display an error - incorrect password and the [Shield offense](/components/ip-blocking/offence-limit/) will be triggered. 

**Important**: If you have [Login Cooldown Interval](/components/login-protection/login-cooldown/) and  [Auto IP Blacklist](/components/ip-blocking/automatic-ip-blocking/) set, unsuccessful login attempts may lock you out or you can get blacklisted. If that happens, please follow the [guide outlined in the article here](/guides/regain-access/check-who-can-restore-access/).

<a id="What-user-should-do-to-successfully-login-heoyN"></a>

### What user should do to successfully login

As user is not able to login with their new password, they will need to reset it - simply click "Lost your password?", and follow the instructions received by email.

So, user will be prompted to reset, create a new password. If their new password does not meet the password quality requirements set (see above), the following warning might display within WP login form:

[![WordPress password reset warning that an example password fails the Very Strong requirement.](/downloads/1f3b9c0b7522787cdb63.jpg)](/downloads/1f3b9c0b7522787cdb63.jpg)

**Note**: Only new password that meets the requirements will be accepted. 

Once the user's new updated/created password meets the requirements (see the settings above), they will be able to update it/login.

Same applies to **expired passwords (if you have Password Expiration option enabled)**. Users will be forced to reset their passwords after the number of days specified.  (see an example screenshot below)

[![A password expiration notice asks the user to enter a new password in WordPress.](/downloads/fb020e6281638dfe0611.jpg)](/downloads/fb020e6281638dfe0611.jpg)

<a id="Conclusion-cyw6c"></a>

### Conclusion

Shield's Password Policies feature provides a very powerful security protection for you and your site users - all users will be enforced to meet the password quality requirements set by Security Administrator.

This feature is created for those that need to take their Security to the next level, and is highly recommended. 

To learn how to enable and use Shield's Password Policies feature, please [read the article here](/components/users-and-sessions/password-policies/).

For more information on Password Policy and the password quality importance, please [read the blog article here](https://getshieldsecurity.com/blog/gdpr-wordpress-password-policy/).

> **Note**: ShieldPRO is required for the above Password Policy options. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
