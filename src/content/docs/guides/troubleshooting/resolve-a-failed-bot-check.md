---
title: "Resolve a failed bot check"
---

When you use the [silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/), you may have get the following warning message when you try to login:

[![A WordPress login error warns that repeated failed bot checks can lead to an IP ban.](/downloads/e7cc2fb7e44a32e9f5c5.jpg)](/downloads/e7cc2fb7e44a32e9f5c5.jpg)

The silentCAPTCHA is tracking each IP address and the actions they take on the site. If a visitor or user is triggering Shield defenses too often, eventually they'll reduce their reputation and eventually Shield will see them as a bot.

Your first step when you can't login is to [use a forceoff method](/guides/regain-access/check-who-can-restore-access/). This will keep plugin active allowing you to get back into your site and once you are in, check your [WP Activity Log](/components/logs/review-site-activity/). 

If you look at your WP Activity Log and filter for your IP address, you'll see notification for why your IP was prevented from logging-in. The **silentCAPTCHA Fail** entry will say _your bot score was too low_ and didn't meet the [minimum reputation score](/components/bot-detection/minimum-bot-score/).

When the silentCAPTCHA is in place, visitors get a "bot score" and if they make a request that falls below the score, the request will be rejected. Shield creates a "bot score" by using over 20 different signals to build a bot score for each IP address, including our unique "Not-Bot" system.

You can review the bot signals and total reputation score in the [Investigate IP dialog](/components/ip-blocking/investigate-ip-rules/) > Overview tab. 

So this will help you to understand what this particular IP address (visitor) is trying to do and what Shield offenses were triggered. 

<a id="How-to-solve-Bot-Check-failed-on-your-login-form-yfFFP"></a>

## How to solve Bot Check failed on your login form

Firstly, as we mentioned above, if you are unable to access your site due to this warning message, use a [forceoff method](/guides/regain-access/check-who-can-restore-access/) to get back in and then **disable page caching plugin** temporarily. Then, test to see if this helps. 

If it doesn't, keep [forceoff](/guides/regain-access/check-who-can-restore-access/) in place and proceed with the below steps.

**1)** Log into your site and review the WP Activity Log when it happens to see what it's saying when your IP is blocked

**2)** Use the Investigate IP dialog to get more information about the bot score and signals.

Also, use **Reset** under Local Reputation on the Overview tab to reset your bot score.

3) Set the [minimum NotBot score](/components/bot-detection/minimum-bot-score/) to a much lower number, such as 5.

4) Review and change the [High Reputation Bypass option](/components/bot-detection/high-reputation-bypass/) setting

5) Review and change [silentCAPTCHA Complexity option](/components/bot-detection/silentcaptcha-complexity/) setting

6) If you have a "forceoff" file in place, remove it and test to see if the Bot Check failed warning is gone.
