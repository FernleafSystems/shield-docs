---
title: "Understand a blocked request"
---

The [Firewall](/components/firewall/firewall-overview/) of the Shield Security plugin is an Application Level Firewall. This means it only acts, and can only act, at the WordPress level.

It's designed to analyse data sent to your WordPress site and block any requests that appear to be malicious.

We don’t write to the core _.htaccess_ files on principle, so we don’t affect how Apache handles web requests. Instead, we examine the data in these requests and then allow or block WordPress from loading depending on the rules you have chosen.

Shield analyses the information contained within the GET and POST data sent to your site. [This is explained in more detail here](/components/firewall/firewall-overview/).

When a value matches an enabled firewall rule, Shield can stop that request. A single denied action doesn't mean the IP is blocked. Repeated offences can lead to a separate [automatic IP block](/components/ip-blocking/automatic-ip-blocking/).

**Important**: **Aggressive Rules** may cause more false positives. Turning it off removes those checks across the site. Investigate the specific request first.

<a id="How-to-stop-Shield-Firewall-block-CfdW_"></a>

## How to stop Shield Firewall block

If other pages still open, note the time, action and message. Visitors should give these details to the site owner. If other pages open but you can't sign in to manage the site, [follow the lockout steps below](#you-are-locked-out-as-the-result-of-firewall-what-should-you-do). If you can't access the site at all, [check the recovery steps for your message](/guides/regain-access/regain-access-to-your-site/).

<a id="Step-1-Go-to-your-WP-Activity-Log-rKBuC"></a>

### Step #1: Go to your WP Activity Log

1. Open **Investigate → [WP Activity Log](/components/logs/review-site-activity/)** and search for `firewall`. Look for **Firewall Block** at the same time and IP address.
2. Check the rule and parameter in the message and open **Meta** for the request path.
3. If there's no matching event, check the [Web Request Log](/components/logs/review-http-requests/) before changing any settings.

For example, a **Directory Traversals** event might identify `test-firewall-block-rule` as the offending parameter.

<a id="Step-2-Whitelist-the-offending-parameter-or-turn-off-the-firewall-r-m0L7N"></a>
<a id="step-2-whitelist-the-offending-parameter-or-turn-off-the-firewall-rule-option"></a>

### Step #2: Check whether the request needs an exception

**Leave unexplained requests blocked.** If a custom rule caused the block, review that rule in **Custom Rules Manager**.

1. If you don't have a staging site, ask your host to set one up. Reproduce the legitimate action on staging from a connection without a Shield bypass. Check that the same rule and parameter appear again.
2. For a confirmed false positive in a built-in check, open **Configure → Attacks → Advanced options → [Whitelist Parameters](/components/firewall/page-and-parameter-exceptions/)**.
3. Put the request path first, then a comma and the parameter name. For example, a form that submits `test-firewall-block-rule` to `/contact/` would use this entry.

   ```
   /contact/, test-firewall-block-rule
   ```

   This skips checks on every value of that field wherever the path contains `/contact/`, including `/contact/thanks/`. The path comparison is case-sensitive. The full field name matches regardless of case. Using `*` instead of the path would exclude that field everywhere. Switching off **Directory Traversals** would remove that check for everyone.

4. If the scope is appropriate, add only the entry for your form on a new line. Keep existing entries and select **Save changes**.
5. Repeat the original action and check the log again. Confirm the action works and the exception doesn't affect other requests you need to protect. If either check fails, remove the exception, save and ask the plugin developer or Shield support for help.

**Note**: You may also want to read [How to interpret Firewall entries in the Activity Log and whitelist parameters (examples)](/components/firewall/review-firewall-log-entries/).

<a id="You-are-locked-out-as-the-result-of-firewall-What-should-you-do-y4eAX"></a>

## You are locked out as the result of firewall. What should you do?

Use any recovery option offered on the block page or ask another authorised administrator to help. If the message indicates an IP block, [check the IP and any covering range](/components/ip-blocking/investigate-ip-rules/) and remove only a confirmed mistaken block. Removing an IP block won't correct a firewall match.

If no administrator can sign in and normal recovery fails, the site owner can [follow the emergency recovery guide](/guides/regain-access/check-who-can-restore-access/). Using `forceoff` suspends protection and normal logging for everyone. If you already know the cause, correct it as soon as you get in. **Remove `forceoff` immediately after the attempt, even if sign-in fails.** Never leave it in place while troubleshooting.

Confirm protection is back on. Keep any working session open while you retest sign-in in a private window without a Shield bypass. Once you're back in, follow Steps 1 and 2 above to investigate the block and retest the original action with protection on.

To learn more about the Shield's Firewall, [read this article here](/components/firewall/firewall-overview/).
