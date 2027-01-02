---
title: "Diagnose a blank admin page"
---

When you open one of Shield's admin pages, you may see a blank screen, an empty area or a panel that never finishes loading.

In this example from an older version of Shield, the heading loads but the area beneath it stays empty:

[![An older Shield page with its heading visible and an empty grey area where the content should be.](/downloads/2fa3627494dd53f09ce0.png)](/downloads/2fa3627494dd53f09ce0.png)

<a id="What-to-do-when-you-are-you-getting-a-blank-screen-on-the-Shields-adm-7Tf_1"></a>
<a id="what-to-do-when-you-are-you-getting-a-blank-screen-on-the-shields-admin-page"></a>

## What to do when you get a blank screen on Shield's admin page

First, check that you're running the [latest version of Shield](https://wordpress.org/plugins/wp-simple-firewall/). If you aren't, update it and reload the page. If the problem started during an update, [fix the failed update](/guides/installation/fix-a-failed-shield-update/) instead.

If the page is still blank, note the time and check what's missing:

- **The whole browser window is blank, or WordPress reports a critical error:** the page itself failed, usually because of a PHP or database error. Look in your [server's error logs](/start-here/getting-help/find-the-error-logs/) for entries at that time, then [find the cause](#find-the-cause). If you can't reach the WordPress admin at all, check the site administrator's email for a Recovery Mode link or ask your host for help.
- **The WordPress menu appears, but Shield's content is empty, keeps loading or says it's unable to load:** check the page's background requests.

### Check the background requests

Shield loads many panels and tables separately from the main page, using background requests (AJAX). If one fails, its part of the page can stay empty. To find it:

1. On the problem page, open your browser's developer tools (usually F12) and select the **Network** tab.
2. Select the **Fetch/XHR** filter (**XHR** in Firefox).
3. Keep the tools open and reload the page. If the problem only appears when you open a panel or table, open it again.
4. Look for requests named `admin-ajax.php`. WordPress and other plugins use this name too, so select each one and open **Payload** (**Request** in Firefox). Shield's requests include `shield_action`.
5. Check the status of each Shield request, then open its **Response** tab.

Payloads and responses can contain private data and security tokens. Don't share them in full. If you need support, send only the status and any error message, with private details removed.

Shield puts `##APTO_OPEN##` before its answer and `##APTO_CLOSE##` after it. Extra text outside these markers doesn't normally stop Shield reading the answer.

| What you see | What to do |
| --- | --- |
| Status 500 or above | The server failed to complete the request. Check the [error logs](/start-here/getting-help/find-the-error-logs/) for that time. |
| Status 401 or 403 | The request was refused. Reload the page, sign in again if asked and enter your PIN if [Security Admin](/components/security-admin/security-admin-overview/) has locked Shield's settings. If it's still refused, ask your host whether a firewall or security service is blocking it. |
| Status 200, and the response contains `##APTO_OPEN##{"success":true` and `##APTO_CLOSE##` | Shield answered normally. Check the other Shield requests, then look for red errors in the **Console** tab. A script error can stop the content appearing. |
| The response contains `"success":false` | Shield returned an error. Read the `message` that follows. If it doesn't help, include it in your support request. |
| The response is empty or missing either marker, whatever its status | Something replaced or cut off Shield's answer. Any readable text, such as a PHP error or a sign-in page, may show what. Check the error logs too. |
| The request stays pending or fails without a status | The server may not have answered. Check the error logs for that time, or ask your host. |
| No Shield requests | Look for red errors in the **Console** tab, then check the error logs. |

### Find the cause

Another plugin or your theme can cause an error that stops Shield's content loading. If an error names only Shield or its folder, `wp-simple-firewall`, go straight to a [support request](/start-here/getting-help/prepare-a-support-request/). Otherwise, test on a private staging copy, starting with any plugin or theme the error names. Don't test on your live site, because disabling plugins there can break it or leave it unprotected. If you don't have a staging copy, ask your host to create one.

1. Check that the same page is blank on staging. If it isn't, ask your host to compare the two sites and check the live site's error logs.
2. Keep Shield active. Disable one other plugin, then reload the page. If it's still blank, reactivate that plugin and try the next.
3. If no plugin is responsible, switch briefly to a default WordPress theme and reload.
4. When the page loads, reactivate the last plugin or theme you changed. If the page goes blank again, you've found the likely cause. Update it or report the error to its developer.

After fixing the cause on your live site, open the same Shield page or panel and check that its content appears.

If you can't find the cause, [prepare a support request](/start-here/getting-help/prepare-a-support-request/). Include the page, the time, the request's status and any error message, with private details removed.
