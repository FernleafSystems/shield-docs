---
title: Activity and traffic logs
description: Review WordPress activity and web requests, check log retention and download traffic logs and IP lists.
---

Open **Investigate → WP Activity Log** to check what changed on your site. Use **Investigate → Web Request Log** to see which URL a visitor requested and when.

If you're investigating an incident, save the relevant entries now. Some request records can be removed after two days, so [download the Web Request Log](/components/logs/download-traffic-logs-and-ip-lists/). The WP Activity Log has no download button. Copy or screenshot the entries you need. Dates are shown as relative times, such as "2 hours ago", so hover over each one and note the exact time.

## WordPress activity

- [Activity logging overview](/components/logs/activity-logging-overview/)
- [Review site activity](/components/logs/review-site-activity/)
- [Activity log glossary](/components/logs/activity-log-glossary/)

## HTTP requests and live traffic

- [Request logging overview](/components/logs/request-logging-overview/)
- [Review HTTP requests](/components/logs/review-http-requests/)
- [Live traffic](/components/logs/live-traffic/)
- [Download traffic logs and IP lists](/components/logs/download-traffic-logs-and-ip-lists/)

## How long Shield keeps logs

These defaults apply to Shield's local database.

| Log and record type | Default retention |
| --- | --- |
| Web Request Log — requests with no offence and no linked activity entry | 2 days |
| Web Request Log — requests with an offence or a linked activity entry | 7 days, or longer while any linked activity entry remains |
| WP Activity Log — info events, if recorded | 24 hours |
| WP Activity Log — WordPress core updates, plugin and theme installs, activations, upgrades and removals, plus plugin deactivations | 730 days |
| WP Activity Log — other notices, such as **Blocked: XML-RPC** | 30 days |
| WP Activity Log — other warnings, such as **Login Blocked** | 180 days |

**What gets recorded.** Shield doesn't record every request. By default, the activity log stores notices and warnings. WordPress debug mode adds info events.

**Custom settings.** Developers can change retention with `shield/request_logs/policy` and `shield/activity_logs/policy`. The `shield/activity_logs/db_write_levels` filter controls which activity levels are written locally.

## Extend the activity log

- [Developer guides](/guides/developer-guides/)
- [Add custom activity events](/guides/developer-guides/add-custom-activity-events/)
