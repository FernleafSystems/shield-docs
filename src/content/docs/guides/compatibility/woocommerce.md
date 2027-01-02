---
title: WooCommerce
---
WooCommerce and Shield check passwords separately, so one can refuse a password that the other accepts. WooCommerce uses its built-in password strength meter. Shield's [Password Policies](/components/users-and-sessions/password-policies/) can refuse new passwords on WordPress's own profile and password reset screens, but not on WooCommerce's My Account or checkout forms.

This applies to Shield 22.6 and WooCommerce 11.4.

## How Password Policies affect customers

These settings are under **Configure → Users → Passwords**. They work only when **Enforce Password Policies** is on. All the settings below except **Prevent Pwned Passwords** need ShieldPRO.

-   **Minimum Strength** and **Prevent Pwned Passwords** - On WordPress's own screens, Shield refuses new passwords that are too weak, or that have appeared in known data breaches.
-   **Apply To Existing Users** - This is off by default. If you turn it on, Shield also checks a customer's password against the settings above when they log in or register on My Account, but not when they create an account at checkout. If it fails, they can still log in or register, but Shield sends them to set a new password if they open the WordPress admin area. If they never open it, they can keep using that password.
-   **[Password Expiration](/components/users-and-sessions/password-policies/#Option-Password-Expiration-tBOFh)** - This is off by default. If you turn it on, a customer whose password has expired can't log in until they reset it, using the **Reset** link in the message they see. The link leads to WordPress's own reset screens, so Shield can refuse the new password. **Auto-Suspend Expired Passwords**, which is on by default, is what blocks the login. If you turn it off, they can log in, but are sent to set a new password if they open the WordPress admin area.

## If a password is refused

The message tells you which check it came from:

-   **"Please enter a stronger password."** This is WooCommerce's meter. On My Account forms, the customer can't submit the form until the meter shows at least Medium, which is WooCommerce's default. Classic checkout shows the message but accepts the password by default. Changing Shield's settings has no effect on this, but a developer can change the minimum with WooCommerce's `woocommerce_min_password_strength` filter. Block checkout has its own meter, which also requires at least Medium and ignores that filter.
-   **"Your security administrator has imposed requirements for password quality."** This is Shield, on a WordPress screen. The **Reason** in the message says what's wrong with the password. If the strength requirement is too strict for your site, you can lower **Minimum Strength**.

To protect WooCommerce forms from bots, see [WooCommerce protection](/components/integrations/woocommerce-protection/).
