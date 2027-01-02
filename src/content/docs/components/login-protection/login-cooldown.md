---
title: "Login cooldown"
---

**Login Cooldown Period**, part of [Login Protection](/components/login-protection/login-security-overview/), slows down bots that try many passwords. It sets how long your site must go without a login attempt before Shield allows the next one.

To change it, go to **Configure > Login > Bot protection on forms**.

[![Login cooldown set to ten seconds under Bot protection on forms](/downloads/ac17e3daa4d726fa4305.jpg)](/downloads/ac17e3daa4d726fa4305.jpg)

The values shown are examples, not the defaults.

<a id="How-Login-Cooldown-work-QkoTx"></a>

## How Login Cooldown Period works

The whole site shares one timer. With the default of 5 seconds, when anyone tries to log in, everyone, including administrators, must wait 5 seconds before the next attempt. The cooldown doesn't apply to users who are already logged in or to [whitelisted IP addresses](/components/ip-blocking/scope-of-ip-exceptions/).

Every attempt starts the timer, even a successful login.

During the cooldown period:

-   Shield refuses every attempt on any [covered form](#which-forms-it-covers). Logins are refused without checking the password, even if it's correct.
-   Each refused attempt restarts the timer and [counts as an offense](/components/ip-blocking/offence-limit/) against the visitor's IP address. Too many offenses can get the address blocked.
-   A **Cooldown in effect** message appears. Ignore the number of seconds it shows. That attempt restarted the timer, so wait the full cooldown period before trying again.

[![WordPress login cooldown warning asking the visitor to wait before trying again.](/downloads/4e6ad22d3e72fd8ebf8b.jpg)](/downloads/4e6ad22d3e72fd8ebf8b.jpg)

If this message is stopping you from logging in, see [Remove a login cooldown](/guides/regain-access/remove-a-login-cooldown/).

### Which forms it covers

A login, registration or lost password form is covered only if both of these are selected on the **Bot protection on forms** screen:

-   Its type, under [**Protected Forms**](/components/login-protection/protected-forms/). Only **Login** is selected by default.
-   Its provider, under **User Forms Bot Detection**. **WordPress**, selected by default, covers WordPress's own forms and plugin forms that use the same standard process. With a ShieldPRO plan that includes third-party forms, you can also select [supported plugins](/guides/compatibility/check-membership-plugin-compatibility/), such as WooCommerce.

Checkout is covered if you select WooCommerce or Paid Memberships Pro under **User Forms Bot Detection**, whatever you choose under **Protected Forms**. A signed-out customer's order can then start the timer or be refused. The cooldown doesn't apply to WooCommerce's block-based checkout.

All covered forms share the same timer, so a password reset request can delay a login.

<a id="What-does-this-option-protect-me-from-Ti0HW"></a>

### What does this option protect me from?

It slows down password-guessing (brute force) attacks. Because the whole site shares one timer, this works even when an attack comes from many IP addresses.

An ongoing attack can also keep genuine users out, because each of its attempts restarts the timer, even those from detected bots. This lasts until the attempts slow down or Shield blocks the attacking IP addresses.

It doesn't stop attempts that are spaced further apart than the cooldown, so use it alongside [bot checks](/components/login-protection/bot-checks-on-login/) and strong passwords.

<a id="Applications-of-this-option-m6PKg"></a>

<a id="applications-of-this-option"></a>

## Choose a cooldown period

We recommend keeping the cooldown on. Under **Configure > Login > Bot protection on forms**, set **Login Cooldown Period** to 2, 5, 10, 30 or 60 seconds, or to **Off** to disable it. Then click **Save changes**.

The default of 5 seconds is a good starting point. A longer period slows attacks more, but makes genuine users more likely to be refused. If many people log in to your site at around the same time, choose a shorter one.

Read more about [Shield's login protection](https://getshieldsecurity.com/blog/shield-security-plugin-part-4-wordpress-login-protection/), [how to limit login attempts](https://getshieldsecurity.com/blog/limit-login-attempts-wordpress-shield-security-pro/) and [why limiting them helps](https://getshieldsecurity.com/blog/wordpress-limit-login-attempts/).
