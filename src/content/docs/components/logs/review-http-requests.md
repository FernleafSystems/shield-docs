---
title: "Review HTTP requests"
---

Open **Investigate → Web Request Log** to review requests Shield recorded. Which requests appear depends on [request logging](/components/logs/request-logging-overview/). Some requests can be removed after two days, so [download a copy](/components/logs/download-traffic-logs-and-ip-lists/) of any you need.

<a id="How-to-review-your-WordPress-site-traffic--mQiuC"></a>

## How to review your WordPress site traffic

1. Narrow the list to the time of the incident. Check the visitor IP, current IP status, request method, path, response code and any [offences](/components/ip-blocking/offence-limit/).
2. Entries for the same path may not be duplicates. For example, `GET /wp-login.php` can load the login form and `POST /wp-login.php` can submit it. A `200` response alone doesn't tell you whether the login succeeded.
3. To see whether Shield recorded what happened, look for an event with the same time and IP address in the [WP Activity Log](/components/logs/review-site-activity/).

   For the login example, **Login Blocked** records a blocked attempt and **Bots: Failed Login** records a failed one. **User Login** means WordPress accepted the sign-in. If Shield then asked for [two-factor authentication (2FA)](/components/2fa/), check nearby entries for **2FA Verify Success**, which shows that the user passed. A missing event doesn't prove that the login failed.

4. Select an IP address to [investigate it](/components/ip-blocking/investigate-ip-rules/).

To watch requests as they arrive, open **Investigate → [Live Traffic](/components/logs/live-traffic/)**.

<a id="Advanced-Logs-Filtering-2A_Ag"></a>

## Advanced Logs Filtering

Filter the table by request type, response code, offence or day. To find an IP address or user, search with a filter such as `ip:192.0.2.10` or `user_name:alice`. The IP filter allows partial matches, so check the full address in the results. **Search Help** lists more search filters.

<a id="what-events-are-logged-and-how-long-are-they-kept"></a>

### How long are logs kept?

Check the [default retention periods and rules for linked requests](/components/logs/#how-long-shield-keeps-logs).
