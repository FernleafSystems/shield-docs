---
title: "Force SSL Admin"
---

> **Historical reference**

Note: This option/feature is no longer applicable to the latest version of the Shield Security plugin and is here for reference purposes only.

Managing WordPress over a non-secure web connections is inherently a security risk, because your authenticated user session is transmitted within your cookies and is visible to prying eyes.

This is why you should use this plugin's [Login Guard features](/components/login-protection/login-security-overview/) to prevent login from non-validated IP addresses.

This is the default action for WordPress.  And so it should be, because most sites do not have SSL certificates installed.

**Important**: Please only enable this option if you have a valid and tested SSL certificate for your site.  If you enable this option and you don't have SSL enabled, you will be [locked out from your site](/guides/regain-access/check-who-can-restore-access/) and unable to login.

This setting is the equivalent of adding the FORCE\_SSL\_ADMIN definition to the wp-config.php.  For more details [read the blog article here](https://www.icontrolwp.com/blog/secure-wordpress-login-admin-dashboard-ssl-https/).

We also recommend you to read:

-   [How to Get Your Website SSL Certified, Force WordPress to use the Encryption and Fix Insecure Content](https://getshieldsecurity.com/blog/how-to-get-a-ssl-and-fix-insecure-content/)
