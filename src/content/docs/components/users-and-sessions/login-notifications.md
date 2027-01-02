---
title: "Login notifications"
---

Shield can send two separate emails when someone logs in. Both are off by default, and neither needs ShieldPRO.

-   The **Admin Login** alert tells you when an administrator's username and password have been accepted, so you can spot logins you weren't expecting. It goes to your [**Report Email**](/components/reports/reports-overview/#How-to-use-Report-Email-option-s9v6n), or to the site administration address if you leave that blank.
-   The **User Login Notification Email** tells each user when their own account has been used to log in.

<a id="How-to-access-UserAdmin-Login-Notification-feature-51stp"></a>

## User Login Notification Email option

Go to **Shield → Configure → Users → Sessions**, turn on **User Login Notification Email** and select **Save changes**.

[![Login settings with User Login Notification Email enabled under Session Hijacking Protection.](/downloads/281b088765351169ad04.jpg)](/downloads/281b088765351169ad04.jpg)

The screenshot shows an older menu layout, so follow the route above.

The user email is **not sent** if:

-   The user has any active 2-factor authentication (2FA) method, such as an authenticator app, a passkey or email codes.
-   An Admin Login alert for the same login goes to the user's own address. They get the alert, but not a second email.
-   The login comes from an [IP address whitelisted with Shield](/components/ip-blocking/investigate-ip-rules/).

None of these stops the Admin Login alert.

Email subject: _\[Site Name\] Notice - A login to your WordPress account just occurred_

## Admin Login Notification (Alert) option

Go to **Shield → Reports → Reporting & Alerts Configuration → Email notifications**. Select **Customise alerts**, turn on **Admin Login** and select **Save changes**.

[![Reporting and Alerts Configuration with the Admin Login instant alert set to email.](/downloads/1fab21ba3ada4d780d25.jpg)](/downloads/1fab21ba3ada4d780d25.jpg)

The screenshot shows an older layout, so follow the route above.

If the administrator has to pass a 2FA check, an alert is sent at each stage of the login:

-   **One alert**: the username and password were accepted, but the 2FA check hasn't been completed.
-   **Two alerts**: the 2FA check may have been passed too.

Each time the password is accepted, another alert is sent, so two alerts can also mean two attempts. To check, look for **2FA Verify Success** for that user in the [activity log](/components/logs/review-site-activity/), around the time of the alert.

If Shield doesn't ask for 2FA, one alert means the administrator is logged in.

If you don't recognise the login, someone may have the password, even if there was only one alert. Change that user's password, then [delete any sessions you don't recognise](/components/users-and-sessions/manage-active-sessions/) and check the 2FA methods on their WordPress profile.

Email subject: _\[Site Name\] — Login detected for \[username\]_

<a id="How-to-change-the-roles-for-login-notification-emails-ARUJl"></a>

### How to change the roles for login notification emails

By default, the Admin Login alert covers administrators and above. To change the minimum role, use the WordPress filter **icwp-wpsf-login-notification-email-role**. It doesn't affect the User Login Notification Email.

Alerts cover the role you choose and every role above it. The supported roles, from highest to lowest, are:

-   network\_admin
-   administrator (default)
-   editor
-   author
-   contributor
-   subscriber

To use the filter, add it to a small custom plugin or your child theme's _functions.php_ file. This example sends alerts for editors, administrators and network administrators:

```php
add_filter( 'icwp-wpsf-login-notification-email-role', function ( $role ) {
	return 'editor';
} );
```
