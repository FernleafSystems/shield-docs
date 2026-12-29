---
title: "Login cooldown"
---

The Login Cooldown Period option is a part of the [Login Protection feature](/components/login-protection/login-security-overview/). It's located under the Shield main sidebar menu > Configure > Login > **Bot protection on forms**.

[![Login cooldown set to ten seconds under Bot protection on forms](/downloads/ac17e3daa4d726fa4305.jpg)](/downloads/ac17e3daa4d726fa4305.jpg)

Access to Login Cooldown Period option

<a id="How-Login-Cooldown-work-QkoTx"></a>

## How Login Cooldown Period works

This option is like a bouncer who will only let 1 person in at a time, and within a certain period of time.

So, for example, if you set your login cooldown to be 5 seconds (default), only 1 user _may attempt_ to log into your site within 5 seconds.

That is to say, regardless of whether or not login details are correct, whoever that user is (administrator or otherwise), as soon as the login procedure for WordPress is triggered, the login cooldown starts.

During the Login Cooldown period:

-   All attempts to log into the site during the cooldown period will be rejected
-   WordPress wont even have the chance to check login user credentials - the login process will be rejected immediately.
-   The logging in user will be given a notice to say how long they must wait before attempting to login again.

[![WordPress login cooldown warning asking the visitor to wait before trying again.](/downloads/4e6ad22d3e72fd8ebf8b.jpg)](/downloads/4e6ad22d3e72fd8ebf8b.jpg)

Login Cooldown warning on the login form

**Note**: Valid or Invalid login attempts trigger the cooldown period - so if you successfully login, another user will still have to wait for the cooldown period to finish before being able to attempt a login.

<a id="What-does-this-option-protect-me-from-Ti0HW"></a>

### What does this option protect me from?

It protects your site from brute force login attacks as it completely blocks large-scale attempts to log into the site.

<a id="Applications-of-this-option-m6PKg"></a>

### Applications of this option

This option should be always enabled! There is no reason not to have a cooldown period, if only even for 1 second.

Depending on the number of users or type of WordPress site you run, you may need to tweak this setting a little to get a timing that works best for you.

To learn more about the Login Protection feature, [read this article here](https://getshieldsecurity.com/blog/shield-security-plugin-part-4-wordpress-login-protection/). 

We also recommend you to read

-   [How to limit login attempts to prevent login attacks in WordPress](https://getshieldsecurity.com/blog/limit-login-attempts-wordpress-shield-security-pro/)
-   [Why You Should Consider Limiting Login Attempts in WordPress](https://getshieldsecurity.com/blog/wordpress-limit-login-attempts/)
