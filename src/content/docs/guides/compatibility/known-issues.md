---
title: "Known issues"
---

<a id="CloudFlare--PHP-81--Query-Monitor-plugin--Shield-bsAWu"></a>

## **CloudFlare + PHP 8.1 + Query Monitor plugin + Shield**

We've seen Cloudflare 502 errors with this combination. They affected certain requests, such as when Shield's configuration panels loaded in the background (via AJAX). A 502 usually means Cloudflare couldn't establish contact with your web server. We suspected that Query Monitor's output about PHP deprecation notices triggered the error, but we never confirmed it.

If you see the same problem:

1. Open your [browser's Network tab](/guides/troubleshooting/diagnose-a-blank-admin-page/#check-the-background-requests), repeat the action and note the time. If the failed request's status isn't 502, stop here and follow [Debug a plugin conflict](/guides/compatibility/debug-a-plugin-conflict/) instead.
2. Deactivate Query Monitor and try the same action again. If the error clears, reactivate it and repeat the action. If the error returns, Query Monitor is probably involved. Leave it deactivated when you don't need it. If the error doesn't return, the test hasn't identified the cause.
3. If the error continues with Query Monitor off, comes back later, or you don't use Query Monitor, look in your [server's error logs](/start-here/getting-help/find-the-error-logs/) for entries at the time of the error. Contact your hosting provider with any entries you find, the time and what you were doing.

Cloudflare's [guide to 502 errors](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-502-504/) lists common causes and the details to collect.
