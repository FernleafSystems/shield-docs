---
title: "Email verification"
---

First, you need to understand what exactly 2-Factor Authentication is - you can [read this blog article here explaining that](https://getshieldsecurity.com/blog/security-multi-two-factor-authentication-wordpress/).

Shield Security Plugin has integrated easy-to-use two-factor authentication. By forcing users to confirm their identity, it locks-down WordPress account access to the verified account owners only.

<a id="How-to-access-2FA-By-Email-option-jlxPx"></a>

## How to access 2FA By Email option

This option is located under the Shield main sidebar > Configure > Users > Two-factor authentication > **Enable Email Authentication**.

[![Enable Email Authentication switched on under Users and Two-factor authentication](/downloads/95de4aefb6be5f743262.jpg)](/downloads/95de4aefb6be5f743262.jpg)

Access to "Enable Email Authentication" option

When 2-factor authentication by email is enabled, and a user attempts to log into their account, the system will ask:

-   Does the user have a valid, two-factor authentication session that was set by the plugin?
-   If so, It will query the database for the unique authentication code that the cookie should have and try to match them.

If the answer is 'Yes' and the stored authentication code is valid, then the login will be permitted.

If the answer is 'No', login will be temporarily rejected,.

This effectively tells the Shield plugin that:

-   The person with that email address, connecting to the site using this particular browser is actually who they say they are

In this way, you determine that every user that logs in is valid.

<a id="What-if-you-havent-received-user-verification-email-NkDZM"></a>

## What if you haven't received user verification email?

Please read this [help article here](/guides/regain-access/find-a-missing-2fa-email/).

To learn how to set-up 2-Factor Authentication by email properly, please read this [step-by-step settings guide here](/components/2fa/set-up-email-verification/).
