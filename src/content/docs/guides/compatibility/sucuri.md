---
title: "Sucuri"
---

If you run the Sucuri plugin alongside Shield, it can report activity that Shield has already blocked, [much like Wordfence](/guides/compatibility/wordfence/). Don't rely on Sucuri's reports to tell you what Shield did.

For example, when Shield's bot check blocks a login, WordPress treats it as a failed login. Sucuri records failed logins, and emails you about them if you've turned on those alerts. The report means someone tried to log in. It doesn't mean they got in.

## Check what happened to a request

1. Note the time, IP address and any username in the Sucuri alert, or in its entry under **Sucuri Security → Events Reporting → Audit Logs**.
2. In Shield, open **Investigate → [WP Activity Log](/components/logs/review-site-activity/)** and look for an event from the same IP address at about the same time. Hover over a date to see the exact time.
3. Check the event name. **Login Blocked** means Shield blocked the login. **Firewall Block** means its firewall blocked the request, and the message gives the reason. For any other event, read the message, because not every event means that Shield blocked something. To see which URL was requested, select the icon in the **Meta** column.

If you can't find a matching event, Shield may not have acted on the request, or may not have recorded it. If something still looks strange, [contact Shield support](https://getshieldsecurity.com/support/).

## What Shield emails you about

Sucuri may email you about a request when Shield doesn't. Shield doesn't email you about every blocked request by default, because an attack could fill your inbox. Its weekly [security summary](/components/reports/security-summary/) includes totals for firewall and IP blocks. If you do want an email for each firewall block, turn on [**Firewall Blocks**](/components/reports/alert-options/#how-the-firewall-blocks-option-works). There's no similar alert for blocked logins.
