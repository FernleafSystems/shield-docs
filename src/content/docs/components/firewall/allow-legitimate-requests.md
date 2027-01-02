---
title: "Allow legitimate requests"
---

The Shield Firewall blocks requests that match certain patterns, based on the rules you choose. Sometimes a legitimate request matches too, such as one from a 3rd party service.

First confirm that the blocked request is legitimate. Then add an exception for only the page and parameter (the named field in the request) that need it.

<a id="First-you-need-to-find-the-block-fns48"></a>

## First, you need to find the block

1. Repeat the action that fails, or ask the service to send its request again. Use a staging site if you can. Each firewall block counts as an [offence](/components/ip-blocking/offence-limit/) against the sender's IP address, and repeated offences can get it blocked. Don't test from a [whitelisted IP address](/components/ip-blocking/scope-of-ip-exceptions/), because the firewall won't check it.
2. Go to **Investigate → [WP Activity Log](/components/logs/review-site-activity/)** and search for `firewall`. Find the **Firewall Block** event from the time of your test. Its IP address should be yours, or the service's if it sent the request. If there's no such event, [check what else may have stopped the request](/components/firewall/understand-a-blocked-request/#Step-1-Go-to-your-WP-Activity-Log-rKBuC).
3. Note the firewall rule, parameter and value in the message. [These examples](/components/firewall/review-firewall-log-entries/) show how to read one. Select the icon in the **Meta** column to see the request path, and note that too.
4. Check that the request came from the action or service you tested, and that it should send this parameter with this kind of value. Ask the service or plugin developer if you aren't sure. **Leave the request blocked if you can't explain it.**

If the message names one of your custom rules rather than a built-in firewall rule, review that rule in **Configure → Custom Rules Manager** instead of following the steps below.

<a id="Second-unblock-all-future-requests-5_GYn"></a>
<a id="second-unblock-all-future-requests"></a>

## Second, allow the parameter on that page

1. Go to **Configure → Attacks → Advanced options** and find **[Whitelist Parameters](/components/firewall/page-and-parameter-exceptions/)**.
2. On a new line, enter the request path, a comma and the parameter name. Keep any existing lines. Leave out the domain name and anything from a `?` onwards. For example, if a service sends `order_note` to `/payment-update/`, enter:

   ~~~
   /payment-update/, order_note
   ~~~

   The firewall then ignores `order_note` on any path that contains `/payment-update/`. It still checks the other parameters. Use as much of the path as you can. Don't enter only `/`, because it matches every page.

3. Select **Save changes**.
4. Repeat the request. Check that it works and that the WP Activity Log has no new **Firewall Block** event for it. If the log now names a different parameter, check that one in the same way, then add it to the end of the line after another comma.
5. If the request still fails, [check whether the sender's IP address is blocked](/components/ip-blocking/investigate-ip-rules/). If it is, clear the block and repeat the request.
6. If the IP address isn't blocked, check the WP Activity Log for your latest attempt:

   - **A Firewall Block event names the same parameter.** Correct any difference between your exception and the log entry, save and repeat the request. If they already match, remove only the parameter you added, save and [contact Shield support](/start-here/getting-help/contact-shieldpro-support/).
   - **There's no Firewall Block event.** Keep the exception and [check what else may have stopped the request](/components/firewall/understand-a-blocked-request/#Step-1-Go-to-your-WP-Activity-Log-rKBuC).

If you tested on a staging site, add the working exception to your live site too.

## If you need a wider exception

These options remove more protection. Use them only if an exception for one page can't solve the problem.

- **Ignore the parameter on every page.** Use this if the same legitimate parameter is sent to many different pages. In **Whitelist Parameters**, enter `*` instead of the path:

  ~~~
  *, name_of_your_parameter
  ~~~

- **Turn off the firewall rule.** Use this only if no exception works. It removes that check from every request to your site. Go to **Configure → Attacks → [Firewall rules](/components/firewall/request-filtering-options/)**, turn off the rule named in the log and select **Save changes**.

Repeat the request and check the log after either change. If it didn't help, undo the change and save.
