---
title: "Login security overview"
---

Shield Security plugin offers extremely effective protection against WordPress login attacks, and provides tried and tested methods for verifying the identity of users active on the system. 

The Login Security Zone is quite large and is comprised of several components.

It's accessible under the Shield main sidebar menu > Configure > **Login**.

[![Login settings with bot protection for login, registration and lost password forms](/downloads/ad03d50b4190d4610176.jpg)](/downloads/ad03d50b4190d4610176.jpg)

Access to Login Zone

<a id="Login-Security-options-explanations-2GmAj"></a>

## Login Security options explanations

Login Security Zone provides protection for user logins alongside session hijacking prevention.

<a id="Hide-Login-Page-JvtTR"></a>

### Hide Login Page

Hides your wp-login.php page from brute force attacks and hacking attempts - if your login page cannot be found, no-one can login. 

Read more about [Hide WP Login Page and how to use this feature](/components/login-protection/hide-the-login-page/).

You can also automatically redirect requests to your new created location for the hidden pages by using "[WP Login & Admin Redirect](/components/login-protection/hidden-login-redirects/)" option.

<a id="Brute-Force-Login-Protection-Ohw6W"></a>

### Bot protection on forms

Designed for login protection. It blocks brute force hacking attacks against your login, lost password, and registration pages. 

The options available are as follows: 

-   [**Block Bots**](/components/login-protection/bot-checks-on-login/)

Use Shield's built-in [silentCAPTCHA system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) to identify malicious bots and block all requests to your WordPress login.

silentCAPTCHA is ShieldPRO's exclusive bot-detection technology that removes the needs for CAPTCHA and other challenges.

-   [**Protected Forms**](/components/login-protection/protected-forms/)

You can choose the forms for which bot protection measures will be deployed

-   login form
-   registration form
-   lost password form
-   Checkout-WooCommerce)
    
    Enabled in the background by default. Activated on WooCommerce sites.
    
    Use with [3rd party systems](/components/login-protection/third-party-login-support/) such as WooCommerce, requires a [Pro license](https://getshieldsecurity.com/).
    

-   [**Login Cooldown Period**](/components/login-protection/login-cooldown/)

Limits login attempts to every X seconds. WordPress will process only 1 account access attempt per number of seconds specified.

-   [**User Forms Bot Detection**](/components/integrations/bot-checks-for-custom-forms/) (3rd-party support)

This helps you to add support for 3rd-party login, register, and password reset forms such as Woocommerce, BuddyPress and Easy Digital Downloads. The 3rd-Party Support feature is enabled by default on [Pro sites](https://getshieldsecurity.com/).

The full list of the integrated 3rd-party forms can be found under [the Integrations section](/components/integrations/bot-checks-for-custom-forms/)

<a id="Two-Factor-Authentication-2FA-General-Configuration-N9MVu"></a>

### Password Guessing

The options available are as follows:

-   [**Failed Login**](/components/bot-detection/login-bots/) - Penalise a visitor when they try to login using a valid username but with the wrong password.
-   [**Invalid Usernames**](/components/bot-detection/login-bots/) - Identify a Bot when it tries to login with a non-existent username.
-   [**Block Username Fishing**](/components/wordpress-apis/wordpress-obscurity-options/) - Block the ability to discover WordPress usernames based on author IDs.

  

<a id="Fake-sign-ups-lQTRJ"></a>

### Fake sign-ups

-   [**Validate Email Addresses**](/components/users-and-sessions/registration-spam/) - Validate email addresses when user attempts to register.

  

To learn more about Login Security Zone, [read our blog article here](https://getshieldsecurity.com/blog/shield-security-plugin-part-4-wordpress-login-protection/).

We also recommend you to read:

-   [How to limit login attempts to prevent login attacks in WordPress](https://getshieldsecurity.com/blog/limit-login-attempts-wordpress-shield-security-pro/)
