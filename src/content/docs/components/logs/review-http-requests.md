---
title: "Review HTTP requests"
---

HTTP Request Log Viewer is a great tool you can use to review all logs of HTTP requests made to your WordPress site, [including live site traffic logs](/components/logs/live-traffic/).

<a id="How-to-review-your-WordPress-site-traffic--mQiuC"></a>

## How to review your WordPress site traffic

To do this, simply enable configure Request Logging feature on the way you want.

Once you've done that, you may use the HTTP Request Log Viewer to get a more informed view on your site traffic.

HTTP Request Log Viewer provides a summary of each request including:

-   time/date/day
-   IP address (and User Agent)
-   request path (including any query parameters)
-   the HTTP response code for the request e.g. 200 (a successful request)
-   whether the request was offense against the Shield Security plugin

It's located under the main Shield navigation menu > Investigate > **HTTP Request log**.

**Note:** If you click the particular IP address, you can further [investigate that IP](/components/ip-blocking/investigate-ip-rules/).

You can also filter display of entries in the log table from inside the HTTP Request Log Viewer and filter log entries by:

-   Visitor IP address and status (if currently blocked or not)
-   Username
-   Request type
-   Response status code
-   Whether the request was offense or not
-   Request day
-   Use search box to search logs by certain keyword

You can also use the Ctrl button in the filters to select multiple logs.

<a id="Advanced-Logs-Filtering-2A_Ag"></a>

## Advanced Logs Filtering

HTTP Request Log table (viewer) has a powerful search capabilities. You can

-   Free-text search — search across all log entries naturally.
-   Targeted filters — search by IP address, username, email, user ID, event description, and metadata values. For an exact IP match, filter by the full IP address.
-   Search syntax help — a built-in help panel guides you through the available search options (for example ip: and user\_id:) so you don’t have to memorise anything.

Being able to quickly drill down to a specific IP address or user across thousands of log entries makes a real difference when you’re investigating an issue or responding to an incident.

> **GET and POST log entries example**

It can sometimes happen that you see logs from the same IP address that appear identical.

We're going to explain what this means.

1.  Visitor has loaded the login page:
    
    **GET**: "`/wp-login.php"`        "
    
2.  And then, the same visitor (IP) tried to login to this site:
    
    **POST**: "`/wp-login.php`         "
    
3.  The response status code for this page is 200 (a successful request).
    
    **Note**: The actual response depends on the request method used. In a POST request, the response contains an entity describing or containing the result of the action.
    
    Status codes are best described in [this article here](https://www.w3.org/Protocols/rfc2616/rfc2616-sec10.html).
    

These 2 entries seem identical. Why then the Viewer displays them both?

Even if these 2 entries seem identical, they're actually not. The difference is in **GET** and **POST**:

-   **GET: "/wp-login.php"** - means that the visitor has loaded the login page _only_ (not attempted to login).
-   **POST: "/wp-login.php"** - means that the visitor has attempted to login (entered login details).

GET and POST are best explained in the second part of [this article here](/components/firewall/firewall-overview/).

**Note**: Under the "IP Status", HTTP Request Log Viewer also indicates whether it's an offense. and the number of [offenses](/components/ip-blocking/offence-limit/) against plugin. Plus, if a visitor has exceeded the offense limit, their IP is immediate blocked from accessing your site. It will also show IP status "Blocked".

You can also switch to [live traffic logs](/components/logs/live-traffic/) if you want.

There's an option to download your traffic logs if you need to.

### What events are logged and how long are they kept?

From Shield 22, the WP Activity Log and Request Logging data is managed automatically. Shield stores important security and site events, links request details where available, and removes older records using retention tiers so the database does not grow indefinitely.

| Data stored | Default retention | What this means |
| --- | --- | --- |
| WP Activity Log - low-signal info events | 24 hours | Very low-signal informational events, when info-level local logging is enabled by debug mode or developer customisation. |
| WP Activity Log - standard events | 30 days | Normal activity and site events. |
| WP Activity Log - warning and security events | 180 days | Blocked requests, failed security checks, suspicious activity, and warning-level events. |
| WP Activity Log - high-value events | 730 days | Important security and lifecycle events kept longer for incident review and change history. |
| Request logs - transient | 7 days | Ordinary request records with no parameters, no offense, and no linked Activity Log entry. |
| Request logs - standard | 30 days | Higher-signal request records, such as requests with parameters or offenses. |
| Request logs linked to Activity Log entries | Same as the linked Activity Log entry | Shield keeps the request details while the related Activity Log entry is retained. |

**High-value events kept for 730 days:** WordPress core updates; plugin installs, activations, deactivations, uninstallations, and upgrades; theme installs, activations, uninstallations, and upgrades; login blocks; IP offenses; IP blocks; automatic IP block-list additions; and firewall blocks.

**Note:** These are Shield's default retention periods for the local database. Sites with developer customisations may use different values.

For more information about the Request Logging feature, [read the release article here](https://getshieldsecurity.com/blog/wp-shield-security-release-6-9/).
