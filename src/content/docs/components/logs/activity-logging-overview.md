---
title: "Activity logging overview"
---

The WP Activity Log records certain events on your site, such as plugin updates, post edits and blocked logins. Use it to look back at what happened and work out what may have gone wrong.

To view it, open **Investigate → WP Activity Log**. To search and filter entries, see [Review site activity](/components/logs/review-site-activity/).

<a id="How-does-the-WordPress-Activity-Log-work-qvBNv"></a>

## How does the WordPress Activity Log work?

By default, Shield saves two kinds of event in your site's database: notices, such as plugin updates and post edits, and warnings, such as blocked logins. [Older entries are removed automatically](/components/logs/#how-long-shield-keeps-logs).

The log records changes to posts and pages, but not to custom post types.

Shield can also record attempts to send email, including the PHP file that made each one, so you can trace where it came from. By default, it saves these only when WordPress debug mode is on. To save them without debug mode, a developer can use the [`shield/activity_logs/db_write_levels` filter](/components/logs/#how-long-shield-keeps-logs).

To spot unusual activity as you work, go to Shield's **Dashboard** and select **Live Monitor** in the sidebar. Its **WP Activity** list shows recent plugin, theme and WordPress core changes, blocked logins, firewall blocks, blocked IP addresses, and [offenses](/components/ip-blocking/offence-limit/), the actions that count towards an IP block. It doesn't show every event in the log.

With ShieldPRO, developers can [add custom activity events](/guides/developer-guides/add-custom-activity-events/).

To learn more about Shield's WP Activity Log, [read the blog article](https://getshieldsecurity.com/blog/wordpress-security-activity-log/).
