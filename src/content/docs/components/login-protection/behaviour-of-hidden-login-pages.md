---
title: "Behaviour of hidden login pages"
---

[Hiding your WordPress login page](/components/login-protection/hide-the-login-page/) changes how your site behaves while **Configure → Hide Login** says "Your login page is hidden". If it says "A new address is set, but it isn't in use", [see why](/components/login-protection/hide-the-login-page/#if-the-new-address-isnt-in-use).

**These changes don't apply if your IP is [whitelisted in Shield](/components/ip-blocking/scope-of-ip-exceptions/).** You log in via wp-login.php as normal, and the new login URL gives you a 404. [Removing your IP from the whitelist](/components/ip-blocking/investigate-ip-rules/#How-to-remove-IP-from-the-bypasswhitelist-vxlIG) applies this feature to you, along with Shield's other protections, such as IP blocking and two-factor authentication.

**If you aren't logged in**, you can only reach the WordPress login page at the new login URL. Opening wp-login.php or any wp-admin page gives a 404 Not Found error page, unless you've set up a [redirect](#WP-Login--Admin-Redirection-URL-u3sly).

-   Links to wp-admin from other plugins, such as those in emails, fail too. Log in at your new login URL first, then open the link.
-   WordPress's own login and password reset links, including those in emails, use the new login URL. The exception is a link created from a whitelisted IP, for example when an administrator there adds a user or sends a password reset. It uses wp-login.php, so it fails for anyone whose IP isn't whitelisted. They can request a new link with **Lost your password?** at the new login URL.
-   Background (AJAX) requests that your theme and plugins send through wp-admin aren't blocked.
-   Blocked attempts are recorded in your [WP Activity Log](/components/logs/review-site-activity/). They don't count as [offenses](/components/ip-blocking/offence-limit/), which can get an IP address blocked if there are too many.

**If you're already logged in**, wp-login.php and wp-admin work as normal, but _"/login/"_ is [still blocked](#Redirections-w6hfT).

<a id="Redirections-w6hfT"></a>
<a id="how-about-redirections"></a>

## If you need /login/

**Don't use Hide Login if you want _"/login/"_ to keep redirecting to wp-login.php, or you need your own page at that address.**

WordPress normally redirects _"/login/"_ to the login page, even if you don't have a page there. While your login page is hidden, _"/login/"_ gives a 404 or your redirect, whether or not you're logged in and even if you've created your own page at that address.

## If the new login URL is lost or doesn't work

-   If your IP is whitelisted in Shield, log in at wp-login.php instead.
-   If you forget the new login URL, ask an administrator who is logged in to check it under **Configure → Hide Login**.
-   If WordPress is installed in a subdirectory but your **Site Address (URL)** in **Settings → General** is the root of your domain, don't include the subdirectory when you open your new login URL. Go to yoursite.com/yourloginstring, where "yourloginstring" is the text you entered in Shield. With yoursite.com/wordpress/yourloginstring, you may get a 404 Not Found error page.
-   If nobody can log in, or the new login URL still doesn't work for you, follow the guide to [getting back into your own site](/guides/regain-access/check-who-can-restore-access/).

<a id="WP-Login--Admin-Redirection-URL-u3sly"></a>
<a id="wp-login--admin-redirection-url-option"></a>

## WP Login & Admin Redirect option

Shield doesn't redirect visitors from the original login page to your new one, because that would reveal the new login URL. To send them to another page on your site, such as a custom 404 page, instead of the default 404, use the [**WP Login & Admin Redirect** option](/components/login-protection/hidden-login-redirects/).

<a id="Advanced-Custom-Setting-l14qu"></a>

## Advanced Custom Setting

If you know how to add custom PHP code to your website, you can set the redirect URL with the WordPress filter `shield/renamewplogin_redirect_url`.

Return a full URL from your filter. It can be on another website, and is used instead of any page set in the **WP Login & Admin Redirect** option. Return an empty string to show the default 404 error page.

The older filter name, `icwp_shield_renamewplogin_redirect_url`, still works. If you use both, the value returned by `shield/renamewplogin_redirect_url` is used.
