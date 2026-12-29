---
title: "Permissions and Access"
---

> **Historical reference**

Note: The Permissions and Access feature is no longer applicable to the latest version of the Shield Security plugin and is here for reference purposes only. Disable File Editing option is now under the Firewall Zone > Obscurity component.

Permissions and Access feature provides finer control of certain WordPress permissions.

[![The older WP Lockdown Permissions tab lists Disable File Editing and Force SSL Admin.](/downloads/edba8d4a3920cc226046.png)](/downloads/edba8d4a3920cc226046.png)

The options available are as follows:

-   [Disable File Editing](/components/wordpress-apis/disable-file-editing/) - If you don't want your WordPress site users to edit files from within the dashboard, use this option.
-   [Force SSL Admin](/guides/discontinued/force-ssl-admin/) - This option forces WordPress Admin Dashboard to be delivered over SSL. With this option enabled, the WordPress login is always forced over SSL. That means the URL for submitting the login form will begin with HTTPS://. If you don’t have an SSL certificate installed on your site you’ll face login problems so only do this if you’ve sorted this part out first. Please only enable this option if you have a valid SSL certificate installed. Otherwise, you will be [locked out from your site](/guides/regain-access/check-who-can-restore-access/) and unable to login.

For more information about the WordPress file editing, [read the blog article here](https://www.icontrolwp.com/blog/block-wordpress-file-editing-security-basics-series-pt5/). 

For more information about the WordPress admin and SSL, [read the blog article here](https://www.icontrolwp.com/blog/secure-wordpress-login-admin-dashboard-ssl-https/).
