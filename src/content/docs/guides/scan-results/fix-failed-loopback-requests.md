---
title: "Fix failed loopback requests"
---

If Shield says the site can't connect to itself, select **Open Site Health**. You can also open **Tools → Site Health → Status** in WordPress.

<a id="What-does-this-mean-and-what-can-you-do-about-it-kuxoH"></a>

## What does this mean and what can you do about it?

A loopback request is a web request your site sends to itself. If the WordPress Site Health loopback test fails, Shield can't start dashboard scans or normal scheduled scans.

1. Find the loopback test in Site Health. Copy the error and note when it happened.
2. Send your host the error and time, and ask them to find and fix the cause. To check for blocking, they can search the logs for the source IP your site's server used. If a rule such as an IP restriction in `.htaccess` blocks it, ask them to allow only that request without turning off the firewall or certificate checks. If the error mentions TLS or SSL, ask them to check the certificate and TLS settings used for that request.
3. After the fix, check that the loopback test passes. Return to Shield and [run a manual scan](/components/scans/run-a-manual-scan/).

If your host runs WordPress cron through WP-CLI, scheduled scans can still run without a loopback request. To check that they're running, open **Shield → Actions Queue → Run scans** and look at **Last ran** for each scan under **Choose scans**.
