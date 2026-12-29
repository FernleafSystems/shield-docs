---
title: "Password policies"
---

Password Policies feature allows you to have full control over passwords used by users on your site.

<a id="How-to-set-up-this-feature-wkmLr"></a>

## How to set up Password Policies

Before you start using this feature, **please note** that it [requires PHP v5.4+ version](https://getshieldsecurity.com/blog/drop-php52/).

To set Password Policies feature, you need to enable it first, and then configure the following functionalities (options) you want:

-   **Prevent Pwned Passwords** - Prevent use of ‘pwned passwords’
-   **Minimum Strength** - Enforce minimum password strength
-   **Password Expiration** - Expire all passwords forcing all users to reset their passwords after they next login
-   **Apply To Existing Users** - Apply these policies retrospectively to existing passwords forcing users to update passwords when they login again

The all Passwords Policy options are located under the main Shield sidebar menu > Configure > Users.

[![The Users section groups password policies, compromised password checks and minimum strength settings.](/downloads/b8d2b90946122ac0be36.jpg)](/downloads/b8d2b90946122ac0be36.jpg)

Access to Password Policies options

<a id="Password-Policies-options-explanations-FykQA"></a>

## Password Policies options explanations

<a id="Option-Prevent-Pwned-Passwords-djFDc"></a>

### Option: Prevent Pwned Passwords

When enabled, this option prevents users from using any passwords found on the [public available list of "pwned" passwords](https://getshieldsecurity.com/blog/password-pwned/).

<a id="Option-Minimum-Strength-a42zh"></a>

### Option: Minimum Strength

When enabled, all passwords that a user sets must meet the minimum strength. To set the minimum strength, select one from the list.

<a id="Option-Password-Expiration-tBOFh"></a>

### Option: Password Expiration

When enabled, users will be forced to reset their passwords after the number of days specified.

Next time they try to login they'll be warned and prompted to update their password:

[![A password expiration notice asks the user to enter a new password in WordPress.](/downloads/fb020e6281638dfe0611.jpg)](/downloads/fb020e6281638dfe0611.jpg)

To disable this option, set the value to Zero(0).

<a id="Option-Apply-To-Existing-Users-lRoiZ"></a>

### Option: Apply To Existing Users

When enabled, this option will apply password policies to existing users and their passwords. It will force existing users to update their passwords if they don't meet requirements, after they next login.

> **Note**: ShieldPRO is required for the all options except ‘Pwned Passwords’. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).

To learn more about the Password Policies feature and its importance, please [read the blog release here](https://getshieldsecurity.com/blog/gdpr-wordpress-password-policy/).

To find out how to apply Shield' Password Policy for your site users logins, [read the article here](/components/users-and-sessions/apply-policies-at-login/).
