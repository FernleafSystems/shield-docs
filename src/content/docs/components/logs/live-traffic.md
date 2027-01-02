---
title: "Live traffic"
---

Shield's [standard request logging](/components/logs/request-logging-overview/) usually leaves out ordinary page views, such as a visitor opening your homepage. With [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/), Live Traffic temporarily records every request that reaches WordPress and lists the latest ones as they arrive, which can help you debug an issue.

Without ShieldPRO, you can't turn on Live Traffic Logging, and the list shows only the requests Shield normally records.

> **Important**: Recording every request puts extra load on your database and server. It can also substantially increase the size of your database, especially on high-traffic sites. Make sure your hosting can handle it before you turn it on, and use it only for short checks.

<a id="How-to-use-the-Life-Traffic-feature-MwCsm"></a>
<a id="how-to-use-the-life-traffic-feature"></a>

## How to use the Live Traffic feature

1.  Open **Investigate → Live Traffic**.

    [![Live Traffic tab under Investigate, with the Live Traffic Logging switch turned off](/downloads/2f496fa6018242a550e8.png)](/downloads/2f496fa6018242a550e8.png)

2.  Turn on **Live Traffic Logging**.
3.  Watch the list. It shows up to 200 of the latest requests and updates about every 5 seconds. Each entry shows the time, IP address, requested path and response code, plus any logged-in user or [offense](/components/ip-blocking/offence-limit/). Your own admin requests appear too, including the ones this page makes to update the list.

    The list pauses while you're in another tab or window, but Shield keeps recording.
4.  To find out more about a visitor, select their IP address. This opens the [Investigate IP panel](/components/ip-blocking/investigate-ip-rules/#ip-investigate-dialog).
5.  Turn off **Live Traffic Logging** when you've finished.

If you leave it on, logging stops automatically after 30 minutes to limit database growth. Reload the page to see whether logging is still on.

**If the list stops updating**, reload the page to restart it. Updates stop about 20 minutes after you open the **Live Traffic** tab, even if logging is still on.

Pages served from a cache or CDN may not appear because those requests might not reach WordPress.

To review the recorded requests later, open **Investigate → [Web Request Log](/components/logs/review-http-requests/)**. By default, most requests are [removed after 2 days](/components/logs/#how-long-shield-keeps-logs).
