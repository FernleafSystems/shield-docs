---
title: "Password policies"
---

Password Policies let you set rules for the passwords used on your site, such as a minimum strength or how long they last before expiring.

<a id="How-to-set-up-this-feature-wkmLr"></a>

## How to set up Password Policies

1.  Open **Shield → Configure → Users → Passwords**.
2.  Turn on **Enforce Password Policies**. It is off by default, and none of the options below work until it is on.
3.  Set the options you want. If you want passwords to expire, first [read how password expiration works](#Option-Password-Expiration-tBOFh), because some users may be unable to log in until they reset their password.
4.  Click **Save changes**.

| Option | Default | Available in |
| --- | --- | --- |
| **Enforce Password Policies** | Off | Free and ShieldPRO |
| **Minimum Strength** | Very Weak | ShieldPRO |
| **Apply To Existing Users** | Off | ShieldPRO |
| **Prevent Pwned Passwords** | On | Free and ShieldPRO |
| **Password Expiration** | Off | ShieldPRO |
| [**Auto-Suspend Expired Passwords**](#Option-Password-Expiration-tBOFh) | On, but only works when Password Expiration is set | ShieldPRO |

[See what ShieldPRO adds](/start-here/shieldpro/compare-shieldpro-features/).

<a id="Password-Policies-options-explanations-FykQA"></a>

## Password Policies options explanations

Minimum Strength and Prevent Pwned Passwords are checked when a new password is set on WordPress's own screens for editing a profile, adding a user or resetting a password. If the new password fails, it is rejected and an existing user's old password still works. Forms added by other plugins may accept passwords that fail these rules. For WooCommerce's forms, see [the WooCommerce guide](/guides/compatibility/woocommerce/).

To apply these two rules to passwords already in use, see [Apply To Existing Users](#Option-Apply-To-Existing-Users-lRoiZ).

None of these policies apply to users who bypass Shield, such as those on a [whitelisted IP address](/components/ip-blocking/scope-of-ip-exceptions/).

<a id="Option-Prevent-Pwned-Passwords-djFDc"></a>

### Option: Prevent Pwned Passwords

Rejects new passwords set on the WordPress screens listed above if they appear on the [publicly available list of "pwned" passwords](https://getshieldsecurity.com/blog/password-pwned/), which are passwords exposed in data breaches.

<a id="Option-Minimum-Strength-a42zh"></a>

### Option: Minimum Strength

Rejects new passwords set on the WordPress screens listed above if they are weaker than the level you choose: Very Weak, Weak, Medium, Strong or Very Strong. The default, Very Weak, accepts a password of any strength.

<a id="Option-Password-Expiration-tBOFh"></a>

### Option: Password Expiration

Users must reset their passwords after the number of days you choose. This applies to all users, whether or not Apply To Existing Users is on.

The age of a password is counted from when Shield first recorded it, not from when you turn this option on. That's usually when the password was set or, if it's older than your Shield installation, when Shield first saw that user. Some passwords may therefore expire as soon as you save.

What a user sees when their password expires depends on **Auto-Suspend Expired Passwords**:

-   **On (default)**: the user can't log in. The login page says the account is suspended because the password has expired, and links to the password reset page. Resetting the password restores access.
-   **Off**: the user can log in, but is sent to the screen below to set a new password when they open the WordPress admin area. Users who only visit the front end of your site can keep using the expired password.

With either setting, users who are already logged in when their password expires stay logged in, but are sent to this screen when they open the admin area.

[![A password expiration notice asks the user to enter a new password in WordPress.](/downloads/fb020e6281638dfe0611.jpg)](/downloads/fb020e6281638dfe0611.jpg)

> **Important**: With Auto-Suspend Expired Passwords on, users need the WordPress password reset email to get back in. Check that your site can send email before you turn on expiration.

<a id="Option-Apply-To-Existing-Users-lRoiZ"></a>

### Option: Apply To Existing Users

Applies Minimum Strength and Prevent Pwned Passwords to passwords that users already have. Shield checks a user's password the next time they log in with it. If it doesn't meet your requirements, they can still log in, but are sent to set a new password when they open the WordPress admin area. While Enforce Password Policies is on, Shield makes this check at login even if this option is off. Users whose password has already failed it are sent to set a new one the next time they open the admin area after you turn this option on. Users who only visit the front end of your site aren't sent to set a new password.

You may want to warn users before you turn this on.

## Further reading

-   [What users see when a password is rejected or expires](/components/users-and-sessions/apply-policies-at-login/)
-   [Why password policies and password quality matter](https://getshieldsecurity.com/blog/gdpr-wordpress-password-policy/) (blog article)
