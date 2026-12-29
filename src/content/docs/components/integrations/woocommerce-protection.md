---
title: "WooCommerce protection"
---

ShieldPRO provides advanced protection for WooCommerce stores by integrating with all user forms to prevent bots, spam, fake orders, and fraudulent activity. Using [**silentCAPTCHA**](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/), ShieldPRO’s invisible antibot technology, it blocks automated attacks while distinguishing between bots and legitimate users. Combined with optional Two-Factor Authentication (2FA), this keeps your store secure without affecting customer experience.

<a id="How-silentCAPTCHA-Protects-WooCommerce-1wE7Z"></a>

## How silentCAPTCHA Protects WooCommerce

Once the WooCommerce integration is enabled and the relevant forms are selected, silentCAPTCHA protects your store, including checkout, login, registration, lost password, and social login forms. It helps:

-   Block bots from automating checkout orders and fake purchases
-   Prevent automated spam registrations and fake accounts
-   Stop automated login attempts
-   Stop automated lost password requests
-   Protect WooCommerce social login forms

Learn more about SilentCAPTCHA [here](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/).

<a id="How-To-Start-Protecting-WooCommerce-56k1s"></a>

## How To Start Protecting WooCommerce

To get started, you'll need to enable the integration first by following the below steps.

1.  Navigate to ShieldPRO sidebar menu > Configure > Integrations
2.  Select "WooCommerce" under the "3rd Party User Forms Bot Checking" tab and click to save settings.

[![WooCommerce is checked in the third-party user forms bot detection list.](/downloads/d96c8409fed0b92c02d9.jpg)](/downloads/d96c8409fed0b92c02d9.jpg)

Enable WooCommerce integration

Once enabled, ShieldPRO applies silentCAPTCHA to your WooCommerce forms.

For full protection, select the user forms you want to protect in the Login Zone, including login, registration, lost password, and checkout (checkout is included by default).

<a id="How-To-Protect-WooCommerce-User-Forms-FqoNn"></a>

## How To Protect WooCommerce User Forms

To do this, please follow these steps:

1.  Go to the main sidebar menu > Configure > select Login.
2.  Click Configure next to "Limit Attempts: Login, Register & Lost Password Forms" component.
3.  Select user forms from the Protected Forms list.
4.  Click to save settings
    
    (see the screenshot below)
    

**Note**: We highly recommend selecting the all forms: login/registration/lost password. This will also protect your WooCommerce checkout form, as silentCAPTCHA is automatically applied to all ShieldPRO sites.

[![Login settings with protection enabled for login, registration and lost password forms.](/downloads/576cfe94d6dd2fb6f78b.jpg)](/downloads/576cfe94d6dd2fb6f78b.jpg)

Access to Protected Forms options

For detailed instructions, you can visit the Protected Forms guide [here](/components/login-protection/protected-forms/).

Protecting these forms helps prevent automated login attempts, fake registrations, spam password resets, and fraudulent checkout orders.

Once integration is enabled and the user forms are selected (checkout included), Shield’s silentCAPTCHA antibot system will monitor and keep your store protected from bots and fake orders while letting legitimate customers browse and use your store normally.

<a id="How-To-Monitor-WooCommerce-Protection-qr1uP"></a>

## How To Monitor WooCommerce Protection

You can monitor and confirm ShieldPRO's silentCAPTCHA is protecting your WooCommerce forms by using your [WP Activity Log](/components/logs/review-site-activity/).

For examples, when someone attempts to log in through your WooCommerce login form, silentCAPTCHA evaluates the request and the WP Activity Log logs it. You may see entries like:

> **silentCAPTCHA Pass**
> 
> Request passed the silentCAPTCHA Test with a Visitor Score of 100 (minimum score: 40).

Or, if it's a bot, then you'll see something like:

> **silentCAPTCHA Fail**
> 
> Request failed the silentCAPTCHA Test with a Visitor Score of 0 (minimum score: 40).

<a id="Determine-if-an-IP-belongs-to-a-bot-or-legitimate-customer-0eInq"></a>

### Determine if an IP belongs to a bot or legitimate customer

When you see a silentCAPTCHA Fail event, that usually means the submission was from a bot. In the log entry you can click the IP address to open up Investigate IP dialog and look at the Overview tab. For example, a Total Reputation Score of **_\-105_** with bad bot probability _**100%**_ is a strong sign this was an automatic bad bot that Shield has blocked for you.

When you see a silentCAPTCHA Pass event, that almost always means the submission came from a real visitor. This shows that Shield is allowing legitimate visitors through while still blocking bad bots in the background.

If you are unsure whether the visitor is legitimate, you can [contact us](/start-here/getting-help/contact-shieldpro-support/) and send along the screenshots of the WP Activity Log and Investigate IP dialog (Overview tab) for that IP and we'll gladly take a look and make suggestions what you need to do.

<a id="Add-Spam-User-Registration-Protection-v3dQc"></a>

## Add Spam User Registration Protection

ShieldPRO protects your WooCommerce registration forms from spam and bot accounts. This is especially useful if your store requires customers to register to make purchases, though it can also help if guest checkout is allowed.

You can validate email addresses at registration and block disposable or invalid emails, preventing fake accounts from entering your system.

To enable it, go to Shield main sidebar menu > Configure > **Block SPAM User Registrations**. Turn on email validation and choose how the system should respond to suspicious attempts — log them, mark IPs, or block immediately.

[![Block SPAM User Registrations lists email validation checks under Users.](/downloads/b8d9d7111b3642fcbe25.jpg)](/downloads/b8d9d7111b3642fcbe25.jpg)

Access to Block SPAM User Registrations options

<a id="Further-WooCommerce-Login-Protection-JTWgz"></a>

## Further WooCommerce Login Protection

To improve WooCommerce login security, you can enable [Email-based 2FA](/components/2fa/enforce-email-2fa/), which can be enforced for specific user roles. You may also allow customers to opt in via the [Allow Any User option](/components/2fa/let-users-manage-email-2fa/).

Additional optional 2FA methods include:

-   Google Authenticator
-   YubiKey
-   Passkeys (WebAuthn)

When 2FA is enabled:

-   Users provide a second verification step during login.
-   Accounts remain secure even if credentials are compromised.

All 2FA methods settings can be located under the Shield main sidebar menu > Configure > [**Login**](/components/login-protection/login-security-overview/)<strong>.</strong>

<a id="Additional-WooCommerce-Tips-and-Resources-xvW72"></a>

### Additional WooCommerce Tips and Resources

To support a secure and smoothly running WooCommerce store, we’ve compiled a selection of blog articles you may find valuable:

-   [How to Protect WooCommerce from Hacking Attempts](https://getshieldsecurity.com/blog/woocommerce-hack/)
-   [The Definitive Guide to WooCommerce Security](https://getshieldsecurity.com/blog/woocommerce-security/)
-   [Tools to Keep Your WooCommerce Store Running Smoothly](https://getshieldsecurity.com/blog/run-woocommerce-store-smoothly/)
