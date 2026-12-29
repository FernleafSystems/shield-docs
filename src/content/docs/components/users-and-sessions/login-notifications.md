---
title: "Login notifications"
---

The Admin Login Notification feature helps you to be aware of when a WordPress administrator has logged into your site when you are not expecting it.

This feature can also be set to send email notification to each user upon successful login. 

**Important**: Admin or user login notification email will not be sent if their [IP is whitelisted with Shield](/components/ip-blocking/investigate-ip-rules/). 

<a id="How-to-access-UserAdmin-Login-Notification-feature-51stp"></a>

## User Login Notification Email option

This option is located under the main Shield sidebar menu > Configure > Login > Session Hijacking Protection > **User Login Notification Email**.

[![Login settings with User Login Notification Email enabled under Session Hijacking Protection.](/downloads/281b088765351169ad04.jpg)](/downloads/281b088765351169ad04.jpg)

Access to User Login Notification Email option

"User Login Notification Email" has a couple of points that you should note:

-   Notification email is **not sent** if 2-factor authentication is enabled (this prevents 2FA emails + login notification emails)
-   If the email address of the “admin notification email” is the same as the email address for the user logging on, a 2nd notification email will not be sent.

User login notification email subject will be:

_\[Site Name\] Notice - A login to your WordPress account just occurred_

## Admin Login Notification (Alert) option

This option is located under the main Shield sidebar menu > Reports > Reporting & Alerts Configuration > Instant Alerts > **Admin Login.**

[![Reporting and Alerts Configuration with the Admin Login instant alert set to email.](/downloads/1fab21ba3ada4d780d25.jpg)](/downloads/1fab21ba3ada4d780d25.jpg)

Access to Admin Login notification (alert) email option

When activated, you'll be alerted every time an administrator user logs into your WordPress site.

Admin login notification email subject will be:

_\[Site Name\] Alert: Admin Login Detected_

<a id="How-to-change-the-roles-for-login-notification-emails-ARUJl"></a>

### How to change the roles for login notification emails

The WordPress filter you can use to change the minimum role for this notification is:

**icwp-wpsf-login-notification-email-role**

We only currently support the following 5 roles:

-   network\_admin
-   administrator
-   editor
-   author
-   subscriber

Also, selecting any role will result in notifications for any users at that role or above.  E.g. 'editor' will result in email notifications for editor, administrator, and network\_admin.
