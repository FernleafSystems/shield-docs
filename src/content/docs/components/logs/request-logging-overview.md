---
title: "Request logging overview"
---

Request Logging is always on and records selected web requests to your WordPress site. To see them, open **Shield → Investigate → Web Request Log**.

<a id="Why-would-you-need-the-Request-Logging-gANtj"></a>
<a id="why-would-you-need-the-request-logging"></a>

## Why would you need Request Logging?

If your site suddenly slows down or you think it's under attack, check the log. It shows the URL, IP address, time and response code of each recorded request. This can help you spot patterns such as many requests from one IP address or repeated login attempts. [Review HTTP requests](/components/logs/review-http-requests/) explains how to search it. The log [usually leaves out ordinary page views](#which-requests-are-recorded).

## Which requests are recorded?

Shield records a request when at least one of these applies:

-   The URL has parameters, such as `/?s=shoes`, or the request submits form data, such as a login attempt.
-   Shield adds an entry to the [WP Activity Log](/components/logs/review-site-activity/) during the request.
-   [Rate limiting](/components/firewall/traffic-rate-limiting/) is turned on. Ordinary page views are then recorded too.

Shield skips some routine background and admin requests from logged-in users, even when they have parameters or rate limiting is on. Examples are WordPress's regular background checks in the admin area and visits to Shield's own pages.

Without rate limiting or [Live Traffic Logging](#Option-Live-Traffic-dENW4), ordinary page views usually aren't recorded, so a missing request doesn't prove that nobody visited the page.

## Does it affect performance?

Shield saves each record to your database at the end of the request. This is usually a small amount of work, but it matters more on a busy site or if your database is already slow.

<a id="Option-Live-Traffic-dENW4"></a>

## Option: Live Traffic

With ShieldPRO, you can turn on **Live Traffic Logging** under **Shield → Investigate → Live Traffic** to record every request that reaches WordPress, including those Shield normally skips. Use it only while you investigate a problem, because recording everything adds to your database. Live Traffic Logging turns off automatically after 30 minutes. See [how to use Live Traffic](/components/logs/live-traffic/).

## How long are requests kept?

By default, Shield keeps a request for 2 days, or 7 days if it involved an [offense](/components/ip-blocking/offence-limit/) or if Shield added a WP Activity Log entry during it. If the WP Activity Log entry is kept for longer, so is the request. See [how long Shield keeps logs](/components/logs/#how-long-shield-keeps-logs).
