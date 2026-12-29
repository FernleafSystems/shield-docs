---
title: "Hide the login page"
---

Hide WordPress Login Page feature hides your **wp-login.php** page from brute force attacks and hacking attempts - if your login page cannot be found, no-one can login.

**Important**: This is not required for complete security and if your site has irregular or inconsistent configuration it might not work for you. Before you use this feature, we [highly recommend to learn what behavior you may expect first](/components/login-protection/behaviour-of-hidden-login-pages/). 

<a id="How-to-hide-your-WordPress-login-page-c2eKr"></a>

## How to hide your WordPress login page

Simply go to the Shield main sidebar > Configure > **Hide Login** and supply a string of text (only letters and numbers are permitted) and this will immediately become your new, custom login URL.

Here you'll also see your custom login URL.

For example, your current login page URL is " `www.example.com`".

If you rename it to the "**secureurltest**", then your new login URL will be:

[https://your-site.com/secureurltest](https://your-site.com/secureurltest)

You do not need to put in your WordPress URL. We automatically use your WordPress URL and display your new login URL beneath the text box.

The value you put into this option is **only the last part of the URL path**.

-   You don't not need to put in your WordPress site URL
-   You don't need to put in a forward slash

Example of possible values for this options:

-   mysecretloginurl
-   abc123def456
-   ilikethisplugin
-   securityiscool

**Please note**

-   If you use any other characters, they will be filtered out.
-   The only way to access your WordPress login page is through the new URL you have created.
-   This will not rename the original wp-login.php file. Also, this original file will not and can't be deleted.
-   You cannot delete the wp-login.php file, as Shield includes this file when a visitor attempts to access the "new" login URL. When a visitor attempts to access the original login URL directly, Shield will intercept the request and block it, presenting a pseudo-404 response as if the file doesn't exist. (see the screenshot below)

[![Visiting the standard WordPress login path returns a Not Found error.](/downloads/d6ad8079dceeee6511c8.jpg)](/downloads/d6ad8079dceeee6511c8.jpg)

To test it, you can login into your site on 1 web browser, and temporarily change the login URL. You won't be logged out.

You can then use a different web browser to try and access the old and new URLs to see how they work for you. If you don't like how it functions, you can use your original browser to turn off the feature.

For more information on how to use Hide WordPress Login Page feature, [read the article here](/components/login-protection/hide-the-login-page/).

You may also [read our blog article about this here](https://getshieldsecurity.com/blog/security-rename-wordpress-wp-login-php/).

If you use this feature and it doesn't work on your site as expected, you can always [regain access to your site using forceOff](/guides/regain-access/check-who-can-restore-access/).

We also recommend you to read:

-   [How to Modify Your WordPress Login URL for Enhanced Security](https://getshieldsecurity.com/blog/how-to-modify-your-wordpress-login-url-for-enhanced-security/)
