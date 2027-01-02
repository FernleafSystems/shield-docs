---
title: "Email verification"
---

With email two-factor authentication (2FA), a user signs in with their password and then a code sent to their email address. When it's active for an account, someone who has only the password can't complete the login. For more background, see [how 2FA works](/components/2fa/how-2fa-works/).

<a id="How-to-access-2FA-By-Email-option-jlxPx"></a>

## How to access 2FA By Email option

To turn on email 2FA, follow the [step-by-step setup guide](/components/2fa/set-up-email-verification/) and [test a login](/components/2fa/set-up-email-verification/#test-a-login-before-you-sign-out) before you sign out. If codes don't reach your own mailbox, you could be locked out.

Go to **Shield → Configure → Users → Two-factor authentication** and find **Enable Email Authentication**.

[![Enable Email Authentication switched on under Users and Two-factor authentication](/downloads/95de4aefb6be5f743262.jpg)](/downloads/95de4aefb6be5f743262.jpg)

The roles selected in this screenshot are only an example.

Email 2FA works only when the option is on and both of these are true:

-   **The site must be able to send email.** The first time you turn on the option and save, Shield sends a one-off verification email to the site's [Report Email](/components/reports/reports-overview/#How-to-use-Report-Email-option-s9v6n) address, or to the WordPress administration email address if no Report Email is set. Email 2FA stays off until an administrator opens the link in that email or skips the check, which leaves email delivery untested. Even a passed check doesn't prove that codes reach users' own mailboxes. If your site has already passed or skipped the check, email 2FA applies as soon as you save.
-   **Email 2FA must apply to the user.** You can [require it for their role](/components/2fa/enforce-email-2fa/). Contributor, Author, Editor and Administrator are selected by default. With ShieldPRO, you can also [let users turn it on themselves](/components/2fa/let-users-manage-email-2fa/).

## What happens when a user logs in

1.  The user enters their username and password.
2.  Shield shows a verification page with the 2FA methods active for their account. They only need to complete one, even if their role requires email 2FA.
3.  Shield emails a six-character code to the address on their WordPress account. If email is their only method, apart from any [backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/), this happens automatically. If they have other methods, they need to select **Send OTP Code**.
4.  The user enters the code to complete the login. If you've turned on [auto-login links](/components/2fa/email-auto-login-links/) (ShieldPRO), they can open the link in the email instead.

By default, the user has 5 minutes to finish before they must log in again. If they request another code, only the newest one works.

<a id="What-if-you-havent-received-user-verification-email-NkDZM"></a>

## What if you haven't received user verification email?

-   **A user's login code:** see [Find a missing 2FA email](/guides/regain-access/find-a-missing-2fa-email/).
-   **The site's verification email:** see [Test email delivery](/components/2fa/test-email-delivery/).
