---
title: "Review site activity"
---

Open **Investigate → WP Activity Log** to look for a recorded event, such as a plugin update or a blocked login.

<a id="The-Activity-Log-Viewer-configuration-krH3U"></a>
<a id="review-your-site-activities-with-the-activity-logs-viewer"></a>

## Find an event

1. Start with the time of the change or incident. Check the event, message, username and IP address where available.
2. Select the icon in the **Meta** column to see request details such as the path and response code.
3. Select the IP address to [investigate it](/components/ip-blocking/investigate-ip-rules/). Check the [Web Request Log](/components/logs/review-http-requests/) for the same time and IP. Some requests can be removed after two days.

<a id="Advanced-Logs-Filtering-bo0bq"></a>

### Advanced Logs Filtering

Search for an event or use a filter such as `user_id:42` or `ip:192.0.2.10`. The IP filter allows partial matches, so check the full address in the results. **Search Help** lists more search filters.

### What events are logged?

The [activity log](/components/logs/activity-logging-overview/) covers selected WordPress and security events, such as post edits and login attempts with invalid usernames. By default, Shield records notices and warnings locally. **Email Send Attempt** appears only with info logging on. It means WordPress was asked to send an email. It doesn't confirm sending or delivery. A missing entry doesn't prove that nothing happened.

<a id="what-events-are-logged-and-how-long-are-they-kept"></a>

### How long are logs kept?

See the [default retention periods and logging levels](/components/logs/#how-long-shield-keeps-logs).

<a id="What-does-Unidentified-and-not-authenticated-mean-3XO9T"></a>
<a id="what-does-unidentified-and-not-authenticated-mean"></a>

### Why is a service or username missing?

Shield may not recognise the service behind an IP address. A login request can start without a signed-in user even if the login succeeds.

<a id="Activity-Log-Glossary-iJ6u9"></a>

## Activity Log Glossary

Use the [activity log glossary](/components/logs/activity-log-glossary/) to interpret events or [review firewall entries](/components/firewall/review-firewall-log-entries/) to investigate a blocked request.
