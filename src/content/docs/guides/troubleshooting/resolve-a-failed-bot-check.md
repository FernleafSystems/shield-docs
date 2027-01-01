---
title: "Resolve a failed bot check"
---

If the login form says **Bot Check Failed**, stop retrying. Repeated failures can lead to an IP block. Note the time and the form you used.

[![A WordPress login error warns that repeated failed bot checks can lead to an IP ban.](/downloads/e7cc2fb7e44a32e9f5c5.jpg)](/downloads/e7cc2fb7e44a32e9f5c5.jpg)

Shield's bot check, silentCAPTCHA, uses JavaScript. Check your browser's JavaScript permissions for this site. If JavaScript is blocked and you trust the site, allow it for this site only, reload the login page and try once. If that fails, stop and contact the site administrator. If you made no change, contact them without retrying. Include the message, time and login page address. If you see **Access Restricted**, [follow the IP block steps](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/).

<a id="How-to-solve-Bot-Check-failed-on-your-login-form-yfFFP"></a>

## How to solve Bot Check failed on your login form

As an administrator, keep any working session open. If you own the site and no administrator can sign in, use the [emergency access and restoration steps](/guides/regain-access/check-who-can-restore-access/) only as a last resort. The `forceoff` file suspends Shield protection for everyone and pauses normal logging. Remove it immediately after the sign-in attempt, even if it fails. A login while it's in place doesn't confirm a fix.

1. Open **Investigate → [WP Activity Log](/components/logs/review-site-activity/)**. Look for **User Bot Check Fail** at the time of the attempt. If you also see **silentCAPTCHA Fail**, compare the visitor score with the minimum recorded for that request. A score below the minimum means Shield treated the visitor as a bot. If there's no matching event, look for the request in **Investigate → Web Request Log**. If you can't find it there either, skip to step 4.
2. Check that Shield recorded the visitor's IP address. If it recorded a proxy or server address instead, [check visitor IP detection](/components/general-settings/visitor-ip-detection/) with your host before changing any rules.
3. Select the IP address to open [Investigate IP](/components/ip-blocking/investigate-ip-rules/). Under **Overview**, **Signal Analysis** shows the activity Shield uses to judge whether the visitor is human or a bot. Check **IP Blocked** separately. A high bot risk alone doesn't mean the IP is blocked.
4. Use your browser's developer tools or ask your host to check that the [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) script loads and its requests succeed on the affected form. If you suspect caching, compare the same login on a private staging copy with Shield active, first with page caching on, then off. Use a private window and an internet connection not yet used on the live or staging site, because Shield remembers checks an IP address has already passed. Clear the affected cache between tests. Test script optimisation separately if needed, from another unused connection. Restore the original settings after each comparison.
5. If the warning appears only with page caching or script optimisation on, exclude the form's page from that feature on staging, or ask your host to do it. Clear the affected cache. Retest in a new private window from another unused connection. If the warning is gone, add the same exclusion on the live site and clear the affected cache there.
6. With Shield protection on, test the same form in a private window from the affected connection without an IP bypass. Confirm that sign-in succeeds or reaches 2FA without the bot warning. If the warning returns, stop and give your host or Shield support the event details and any script errors.

Only consider resetting an IP's reputation after recording its signals and confirming the activity was legitimate. **Reset** beside **Local Reputation** clears the IP's bot signals and can also remove its automatic block.

Avoid lowering the [minimum score](/components/bot-detection/minimum-bot-score/) or changing [silentCAPTCHA Complexity](/components/bot-detection/silentcaptcha-complexity/) for one visitor. These changes affect other visitors too. [High Reputation Bypass](/components/bot-detection/high-reputation-bypass/) concerns IP blocking, so it won't fix a script that fails to load.
