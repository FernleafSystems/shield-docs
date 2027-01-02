---
title: "WooCommerce protection"
---

Shield can check WooCommerce's login, registration, lost password and checkout forms for bots, to help stop automated logins, fake accounts and fake orders. It uses [**silentCAPTCHA**](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/), which works in the background, so customers don't see a CAPTCHA or checkbox. You can also add email checks for new accounts and two-factor authentication (2FA).

Checking WooCommerce's registration and checkout forms needs a [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) plan that includes third-party forms. Its login and lost password forms can be checked without one, because they also use WordPress's standard process.

<a id="How-silentCAPTCHA-Protects-WooCommerce-1wE7Z"></a>

## How silentCAPTCHA Protects WooCommerce

When someone submits a protected form, Shield compares their visitor score with your [minimum bot score](/components/bot-detection/minimum-bot-score/). If the score is too low, Shield refuses the submission and the customer sees an error that includes **Bot Check Failed**.

In the steps below, you choose what's checked. Each form needs the selections in both columns of its row:

| WooCommerce form | Under **User Forms Bot Detection** | Under **Protected Forms** |
| --- | --- | --- |
| Login | **WooCommerce** or **WordPress** | **Login** |
| Registration | **WooCommerce** | **Register** |
| Lost password | **WordPress** | **Lost Password** |
| Checkout, classic or block | **WooCommerce** | Nothing needed |

Checkout is checked only for customers who aren't signed in. [Whitelisted IP addresses](/components/ip-blocking/scope-of-ip-exceptions/) aren't checked on any form.

Shield has no specific bot check for social logins, such as signing in to WooCommerce with Google. See [Social logins](/components/login-protection/third-party-login-support/#social-logins).

<a id="How-To-Start-Protecting-WooCommerce-56k1s"></a>
<a id="How-To-Protect-WooCommerce-User-Forms-FqoNn"></a>
<a id="how-to-protect-woocommerce-user-forms"></a>

## How To Start Protecting WooCommerce

1.  Go to **Configure > Login > Bot protection on forms**.
2.  Under **Protected Forms**, select **Login**, **Register** and **Lost Password**. Only **Login** is selected by default. We recommend all three, because bots target each of these forms.
3.  Under **User Forms Bot Detection**, keep **WordPress** selected, because it covers WooCommerce's lost password form and WordPress's own forms. If your plan includes third-party forms, also select **WooCommerce**.
4.  Click **Save changes**.

[![Protected Forms with Login, Register and Lost Password all selected.](/downloads/d36482ac6f758fbe6b08.jpg)](/downloads/d36482ac6f758fbe6b08.jpg)

Your **Protected Forms** choices apply to WordPress's own forms too. They don't affect checkout. For more detail, see the [Protected Forms guide](/components/login-protection/protected-forms/).

<a id="How-To-Monitor-WooCommerce-Protection-qr1uP"></a>

## How To Monitor WooCommerce Protection

To review the bot checks, go to **Investigate > [WP Activity Log](/components/logs/review-site-activity/)**.

If a bot check fails on a WooCommerce form, look for **User Bot Check Fail**. It names the form, such as `woocommerce-login`, `woocommerce-register` or `woocommerce-checkout`:

> **User Bot Check Fail**
>
> 'WooCommerce' submission for form 'woocommerce-login' with username 'jane' failed Bot check.

A failed lost password request names `wordpress-lostpassword` instead. If you haven't selected **WooCommerce**, a failed login names `wordpress-login`.

Shield doesn't record the matching **User Bot Check Pass** by default. You'll still see the general result, **silentCAPTCHA Pass** or **silentCAPTCHA Fail**, which shows the visitor score and your minimum score but not the form.

<a id="Determine-if-an-IP-belongs-to-a-bot-or-legitimate-customer-0eInq"></a>

### Determine if an IP belongs to a bot or legitimate customer

A **silentCAPTCHA Fail** event usually means the submission was from a bot. Click the IP address in the log entry to open the [Investigate IP dialog](/components/ip-blocking/investigate-ip-rules/) and look at the **Overview** tab. **Signal Score** is the visitor's score before Shield limits it to between 0 and 100, so it can be negative. For example, a **Signal Score** of **-105** with a **Bot Risk** of **100%** is a strong sign of an automated bot.

A failed check doesn't mean the IP address is blocked. **IP Blocked**, on the same tab, shows whether it is. If a genuine customer keeps failing, see [how to resolve a failed bot check](/guides/troubleshooting/resolve-a-failed-bot-check/).

A **silentCAPTCHA Pass** event means the visitor scored high enough to be treated as human. That's usually right, but it isn't proof.

If you are unsure whether the visitor is legitimate, you can [contact us](/start-here/getting-help/contact-shieldpro-support/) with screenshots of the WP Activity Log and the Investigate IP dialog (Overview tab) for that IP.

<a id="Add-Spam-User-Registration-Protection-v3dQc"></a>

## Add Spam User Registration Protection

Bot checks don't look at the email address. ShieldPRO can also check the address used for each new account, including accounts created on WooCommerce's registration form or during checkout. This helps you catch invalid and disposable addresses.

It's off by default. Once it's on, the same checks and response also apply when a customer or administrator updates an existing account. To turn it on:

1.  Go to **Configure > Login > Sign-up checks**.
2.  Under **Validate Email Addresses**, choose what happens when an address fails. Start with **Log Only** if you're not sure: the registration continues, and the WP Activity Log records **Invalid User Email Registration**. With **Immediate Block and Kill**, a genuine customer whose address fails is stopped and their IP address is blocked from your store. This can also happen to you if you update an account whose address fails.
3.  Under **Email Validation Checks**, select what to test. Without any selected, Shield doesn't test anything.
4.  Click **Save changes**.

[![Sign-up checks with Validate Email Addresses set to Increment Offense Counter and all 5 Email Validation Checks selected.](/downloads/4ff0d8225cf16520fe62.jpg)](/downloads/4ff0d8225cf16520fe62.jpg)

Sign-up checks. The values shown are examples, not the defaults.

Read more about [what each response and check does](/components/users-and-sessions/registration-spam/).

<a id="Further-WooCommerce-Login-Protection-JTWgz"></a>

## Further WooCommerce Login Protection

To help protect accounts if a password is stolen, add a second login step under **Configure > Users > Two-factor authentication**. You don't need to select WooCommerce for this.

With [email 2FA](/components/2fa/enforce-email-2fa/), you can enforce a login code for specific user roles. With ShieldPRO, you can also let customers opt in with [**Allow Any User**](/components/2fa/let-users-manage-email-2fa/).

Other optional 2FA methods, which each user sets up for their own account, are:

-   [**TOTP Authenticator Apps**](/components/2fa/enable-totp-apps/), such as Google Authenticator
-   [**Allow Yubikey OTP**](/components/2fa/use-a-yubikey/)
-   [**Allow Passkeys**](/components/2fa/passkeys-and-webauthn/) (ShieldPRO)

With ShieldPRO, you can [add the 2FA controls to a customer page](/components/2fa/embed-2fa-controls/), so customers can set up their own methods there.

<a id="Additional-WooCommerce-Tips-and-Resources-xvW72"></a>

### Additional WooCommerce Tips and Resources

-   [How to Protect WooCommerce from Hacking Attempts](https://getshieldsecurity.com/blog/woocommerce-hack/)
-   [The Definitive Guide to WooCommerce Security](https://getshieldsecurity.com/blog/woocommerce-security/)
-   [Tools to Keep Your WooCommerce Store Running Smoothly](https://getshieldsecurity.com/blog/run-woocommerce-store-smoothly/)
