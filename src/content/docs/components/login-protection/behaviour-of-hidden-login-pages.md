---
title: "Behaviour of hidden login pages"
---

If you use the [Hide WordPress Login Page feature](/components/login-protection/hide-the-login-page/) the following behavioral changes will occur on your website:

If you are **NOT LOGGED IN** and:

1.  ... you try to access the 'wp-login.php' page of your site, you will receive a 404 Not Found error page.
2.  ... you try to access any page within the 'wp-admin' section of your site, you will receive a 404 Not Found error page.

The offense will not be triggered, your [WP Activity Log](/components/logs/review-site-activity/) will just log this activity for you to review if you need to.

This restricted access to the wp-admin also applies to any links you may receive from other plugins that direct you to wp-admin.  If you're not logged in, these links will fail.

**Important Points To Note**

-   The only way to access your WordPress login page is through the new URL you have created.
-   If you forget the new URL or for some reason it doesn't seem to work for you, please follow the [guide outlined in this article here](/guides/regain-access/check-who-can-restore-access/).
-   If you've moved WordPress to a subdirectory while leaving site URL to root and then you go to yoursite.com/wordpress/”yourloginstring” and try to log in, you may get a 404 Not Found error page.
    
    In this case, URL is yoursite.com/”yourloginstring”, skipping subdirectory in the URL.
    
-   If you have _**your IP whitelisted**_ in Shield, you'll be able to **_login via wp-login.php_** and if you load your _**renamed login URL, you'll get 404**_.

To have this feature applied to you, you'll need to [remove your IP from the whitelist](/components/ip-blocking/investigate-ip-rules/).

<a id="Redirections-w6hfT"></a>

## How about redirections?

Shield never redirects to the custom login page... it's not designed to do that. It's designed to hide the original login page so if a user goes to the original login page they'll get a 404.

This feature for renaming the normal WordPress login page is **NOT a redirection** feature. It's a **hiding** feature.

This means that if you use Shield to change the default WordPress login URL (which is /wp-login.php by default), then Shield will output a 404 page for the original login page.

This is because Shield "hides" the login page. If you use Shield to hide the login page, you should expect a 404 error on the default login page.

Because you've hidden the login page, only people who know the correct URL will be able to login.

If your login page is _"/login/"_, please note that WordPress, by default, handles _"/login/"_ and automatically redirects it to the login page. You can see this here, for example:

[https://getshieldsecurity.com/login/](https://getshieldsecurity.com/login/)

We don't have a WordPress page for this. WordPress does this automatically.

Because WordPress redirects _"/login/"_ to the login page automatically, Shield will stop this behaviour if you select to rename your login page. You'll get 404.

So, summary: **If you want** <strong>"/login/"</strong> <strong>to work normally and redirect to your</strong> <strong>wp-login.php</strong> <strong>page, best is not using Shield's "Hide Login" feature.</strong>

<a id="WP-Login--Admin-Redirection-URL-u3sly"></a>

## WP Login & Admin Redirection URL option

You can choose to redirect the visitor to a particular page, or a custom 404 page. To achieve this, you may use the ['redirect' option](/components/login-protection/hidden-login-redirects/) within Shield.

<a id="Advanced-Custom-Setting-l14qu"></a>

## Advanced Custom Setting

If you are familiar with PHP and know how to add custom code to your website, you may use the following WordPress filter to set a Redirect URL instead of sending a 404 Error Page (mentioned in points 1 and 2 above).

1.  The filter name is: icwp\_shield\_renamewplogin\_redirect\_url
2.  Simply return a URL to this filter - note that the URL will be cleaned and validated, and failure to validate the URL will result in default 404 Error Page behaviour.
