---
title: "Login security overview"
---

Shield's login settings help stop bots guessing passwords and creating fake accounts. Most of them are under **Shield → Configure → Login**.

[![Login settings with bot protection for login, registration and lost password forms](/downloads/ad03d50b4190d4610176.jpg)](/downloads/ad03d50b4190d4610176.jpg)

The Login tab in Shield 22.4.3. **Fake sign-ups** is now called **Sign-up checks**. The values shown are examples, not the defaults.

<a id="Login-Security-options-explanations-2GmAj"></a>
<a id="login-security-options-explanations"></a>

## Settings on the Login tab

These settings are included in the free version of Shield unless marked as needing [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/).

<a id="Brute-Force-Login-Protection-Ohw6W"></a>

### Bot protection on forms

Shield's [bot checks](/components/login-protection/bot-checks-on-login/) run in the background using [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/), so visitors don't have to solve a CAPTCHA. If Shield decides a visitor is a bot, it refuses their attempt to use the form.

-   [**Protected Forms**](/components/login-protection/protected-forms/) - Choose which types of form to protect: **Login**, **Register** or **Lost Password**. Only **Login** is selected by default.
-   [**Login Cooldown Period**](/components/login-protection/login-cooldown/) - Slow down password guessing by setting a minimum wait between attempts on the protected forms. The whole site shares one timer, so one person's attempt can make others wait. The default is 5 seconds.
-   [**User Forms Bot Detection**](/components/integrations/bot-checks-for-custom-forms/) - Choose whose forms to protect. **WordPress** is selected by default and covers WordPress's own forms. You can also select [supported plugins](/components/login-protection/third-party-login-support/), such as WooCommerce. Selecting plugins needs a ShieldPRO plan that includes third-party forms. Selecting WooCommerce also protects its checkout for signed-out customers.

### Password guessing

-   [**Failed Login**](/components/bot-detection/login-bots/) - Choose what happens when a visitor uses a valid username with the wrong password, from ignoring it to blocking their IP address immediately. By default, it counts one [offense](/components/ip-blocking/offence-limit/) towards an IP block.
-   [**Invalid Usernames**](/components/bot-detection/login-bots/) - Choose what happens when a visitor tries to log in with a username that doesn't exist. The choices are the same, but by default it's only logged.
-   [**Block Username Fishing**](/components/wordpress-apis/wordpress-obscurity-options/) - Block requests that try to discover WordPress usernames from author IDs, using addresses such as `/?author=1`. This is on by default.

<a id="Fake-sign-ups-lQTRJ"></a>
<a id="fake-sign-ups"></a>

### Sign-up checks

-   [**Validate Email Addresses**](/components/users-and-sessions/registration-spam/) - Check the email address when someone registers, and choose what happens if it's invalid: log it, count an offense or block the IP address immediately. This is off by default and needs a ShieldPRO plan that includes it.

## Login settings in other places

<a id="Hide-Login-Page-JvtTR"></a>

### Hide Login Page

Open **Configure**, then select **Hide Login** near the bottom of the Shield sidebar to [move your login page to an address you choose](/components/login-protection/hide-the-login-page/). Simple bots stop finding the login form, but the new address can still become known, so keep your other login protection on. Hide Login is included in the free version.

Visitors who try the old `wp-login.php` address normally see a "404 Not Found" page. To send them to another page on your site, use the [**WP Login & Admin Redirect**](/components/login-protection/hidden-login-redirects/) option on the same screen. Don't enter your new login address there, because that would reveal it.

<a id="Two-Factor-Authentication-2FA-General-Configuration-N9MVu"></a>

### Two-factor authentication and user sessions

Go to **Shield → Configure → Users** to set up [two-factor authentication (2FA)](/components/2fa/), which asks users to confirm who they are after entering their password. The same tab has settings for [passwords and user sessions](/components/users-and-sessions/user-protection-overview/), including how long users stay logged in. The free version includes 2FA by email or authenticator app and the session time limits. Some other options need ShieldPRO.

## Further reading

-   [Shield's WordPress login protection](https://getshieldsecurity.com/blog/shield-security-plugin-part-4-wordpress-login-protection/)
-   [How to limit login attempts to prevent login attacks in WordPress](https://getshieldsecurity.com/blog/limit-login-attempts-wordpress-shield-security-pro/)
