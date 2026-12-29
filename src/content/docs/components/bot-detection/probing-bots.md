---
title: "Probing bots"
---

Bots are those small chunks of software designed to perform simple, the repetitive automated tasks quickly. 

Many bot attacks are simply probing for vulnerabilities that the attacker can exploit later. It's very important to detect and capture these probing bots.

Shield Security is focused on helping you detect and block bad bots, whatever they're up to. To achieve this, we use bot detection rules, or "[bot signals](https://getshieldsecurity.com/blog/bot-signals/)".

Signals are just behaviours that bots have which indicate that they could be a bot. With enough of these behaviours, we can get more confident that a particular visitor is a bad bot.

<a id="How-to-detect--capture-probing-bots-MUzjo"></a>

## Probing Bots options

Shield Bot Actions component provides 4 effective ways ("bot signals") for detecting & capturing probing bots:

> **1) Identify a bot when it accesses XML-RPC**

Your site likely gets pinged with legitimate XML-RPC requests even though you have no use for it. But it’s also a tempting place for bots to hit-up and so repeated requests at your XML-RPC endpoint is likely a bot too.

**Note**: If you don't use XML-RPC, there's no reason anything should be accessing it.

Be careful the ensure you don't block legitimate XML-RPC traffic if your site needs it.

We recommend offense here in-case of blocking valid request unless you're sure.

To learn more about XML-RPC attacks and how to block them, [read the blog article here](https://getshieldsecurity.com/blog/block-wordpress-xmlrpc/).

> **2) Identify a bot when it hits a 404**

Detect when a visitor tries to load a non-existent page.

**Note**: If you haven’t been keeping your site’s URLs and links in-sync, you could well have legitimate 404 links on your site which normal users are going to click. 404s are definitely best considered a “signal” and not a definitive bot request. But, if you’re absolutely sure you’re on top of your broken links and you’re handling everything properly, you could treat it as more than just a signal. 

**Important**: 404 errors generated for the following file types won't trigger an offense:

_js, css, gif, jpg, jpeg, png, map, ttf, woff, woff2_

> **3) Link Cheese - Tempt a bot with a fake link to follow (Mouse Trap)**

Detect a bot when it follows a fake 'no-follow' link. This works because legitimate web crawlers respect 'robots.txt' and 'nofollow' directives.

**Note**: This is a [Mouse Trap feature](/components/bot-detection/mouse-trap/). It works by leaving a bit of “cheese” in the form a link that alerts Shield to a bad bot whenever it’s been accessed.

> **4) Invalid Script Load**

Detect when a bot tries to load WordPress directly from a file that isn't normally used to load WordPress.

If you look at your WP files you'll see for example _index.php_, _wp-config.php_, _wp-load.php_, _wp-settings.php_ and so on. Generally, _index.php_ is the main file that always loads, but there are others in other scenarios. Like _wp-comments-post.php_ if you're posting a comment.

A bot might try to load _wp-settings.php_, or it tried _wp-load.php_. There's no need to load these files directly. If they do, this is probably a bot.

I.e.. if you load _your-site.com/_<em>**wp-load.php**</em>, you'll trigger this offense.

**Please note** that these settings will _not_ apply to the [whitelisted IPs](/components/ip-blocking/investigate-ip-rules/). 

## How to detect & capture probing bots

To detect & capture probing bots, you may go to the Shield main sidebar menu > Configure > Attacks > Bot Signals and configure the probing bots options.

[![Bot signal controls for XML-RPC access, missing pages, Link Cheese and invalid script loads.](/downloads/5cd841224ab57800ff15.jpg)](/downloads/5cd841224ab57800ff15.jpg)

Access to Bot Signals: Probing bots options

Here you'll be able to configure each of bot signals independently from each other and you’ll also be able to decide how you want Shield to respond. You’ll have 4 options to choose from:

-   **Activity Log Only**. This option lets you see the activity of these bots on the Activity Log before applying any offenses or blocks to offenders. It’ll let you test-drive the signal before making it take effect.
-   **Increment Offense** **Counter** (by 1). This option puts another black mark against an IP. As always with the offense system, once the limit is reached for an IP address, it is blocked from accessing the site.
-   **Double-Increment Offense** **Counter** (by 2). We’ve added the ability to give weight to certain behaviours. By allowing the offense counter to increment by 2, the IP will reach the limit more quickly, and be blocked sooner.
-   **Immediate IP Block**. If you decide that a particular signal on your site is severe enough, you can have Shield immediately mark that IP as blocked.

Read more about the [offense limit here](/components/ip-blocking/offence-limit/) and the [Automatic IP Blacklist System here](/components/ip-blocking/automatic-ip-blocking/).

For example, if you configured Activity Log Only for 404 Detect option, and a visitor is trying to load a non-existent page (404), they'll **not** get blocked / blacklisted. Each 404 page load attempt will be recorded with the [WP Activity Log](/components/logs/review-site-activity/) only.

Or, let's say you configured Double-Increment Offense Counter for Invalid Script Load option, and you have offense limit **set to 6**. Each time a visitor tries to load restricted page, instead of incrementing the offense count by 1, it increments by **2**. The visitor's IP will reach the limit (6) more quickly, and be blocked sooner. You can see these activities in your [Activity Log](/components/logs/review-site-activity/) as well.

**Note**: You can review and analyse the blacklisted IP by using the [IP Management and Investigate tool](/components/ip-blocking/investigate-ip-rules/).

**Important**: If permalinks are set to "plain", 404 tracking may not be possible. The WP Activity Log will show something like _404 detected at "/"._

Or, if you configured Immediate block for 404 Detect option, and you have offense limit set to i.e. 6, a visitor will be blocked / blacklisted immediately.  

**Hint**: You may also want to use [Web Request Log](/components/logs/review-http-requests/) to review all logs of HTTP requests made to your WordPress site.

We also recommend you to read:

-   [Am I Being Attacked By Bots?!](https://getshieldsecurity.com/blog/ask-paulie-anything-episode-6/)
-   [Creating A Mouse Trap To Capture Bad Bots](https://getshieldsecurity.com/blog/mouse-trap-bad-bots-shield-security-pro/)

> **Note**: ShieldPRO is required for these bots actions. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
