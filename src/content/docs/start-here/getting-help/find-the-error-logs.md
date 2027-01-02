---
title: "Find the error logs"
---

When something goes wrong on your site, PHP, WordPress or the web server may record the error in a log file.

The location and name of each log depend on your host and its configuration. Check these places, using your host's file manager or SFTP to look for files:

- **PHP error log:** look for a file named **error\_log** or **php\_error\_log**. Start with your website's main folder, often `public_html`, and your WordPress folder (the one that contains `wp-admin`) if it's different. The file could also be in a logs folder beside `public_html` or, less often, inside `wp-admin`.
- **WordPress debug log:** look for `wp-content/debug.log`. It's normally only there if WordPress debug logging has been turned on, and it can include PHP errors. Don't turn on debugging on a live site just to create it, because visitors may see error details.
- **Web server error log:** your hosting control panel may show it, sometimes with PHP errors included. In cPanel, for example, look for **Errors** under **Metrics**. If your hosting account has a logs folder, check there too. If you manage your own Linux server, Apache and Nginx logs are usually in a folder under `/var/log`, such as `/var/log/apache2` or `/var/log/nginx`.

Look for entries at the time the problem happened. The log may use a different time zone from yours, so allow for any difference.

If you can't find the logs, or they have no entries for that time, ask your hosting provider where errors are recorded and whether error logging is turned on. Give them the time of the problem and your time zone.

**Before you share anything from a log,** copy only the relevant lines. Don't send the whole file. Logs can contain private information, such as IP addresses, email addresses and access tokens, so remove anything private first.
