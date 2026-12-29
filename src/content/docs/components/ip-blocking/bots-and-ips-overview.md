---
title: "Bots and IPs overview"
---

The Bots & IPs Security allows you to whitelist IP addresses and configure auto-blacklist rules.

it's accessible under the Shield main sidebar menu > Configure > **Attacks**.

[![Automatic IP Blocking settings with an offence limit, expiry and self-unblock choices](/downloads/73a95fb724927c16e0ba.jpg)](/downloads/73a95fb724927c16e0ba.jpg)

Access to Bots & IPs Security

This feature is designed of the following components:

-   [Automatic IP Blocking rules](/components/ip-blocking/automatic-ip-blocking/)
-   [CrowdSec IP Blocking](/components/bot-detection/)
-   [silentCAPTCHA AntiBot system](/components/bot-detection/minimum-bot-score/)
-   [Bot Signals](/components/bot-detection/common-bot-behaviours/)
-   [IP Management and Analysis tool](/components/ip-blocking/investigate-ip-rules/) 

  

**Important**: Before you take any action, you should carefully review the Auto Blocking Rules settings. 

<a id="The-Auto-Blocking-Rules-settings-KtYP-"></a>

## Automatic IP Blocking rules options

The Bots & IPs feature's main part is the [Automatic IP Black List system](/components/ip-blocking/automatic-ip-blocking/). It tracks bad behavior over a set period of time and as soon as it reaches the threshold, the Shield blocks it. No more lengthy and unmaintainable IP black lists.

To set-up the Automatic IP Black List system, use the following options:

-   [Offense Limit](/components/ip-blocking/offence-limit/) - Visitor IP address will be Black Listed after X bad actions on your site
-   [Auto Block Expiration](/components/ip-blocking/block-expiry/) - After 1 "X" a black listed IP will be removed from the black list

For more information about the Automatic Black List System, read the blog article [here](https://getshieldsecurity.com/blog/wordpress-security-plugin-update-automatically-block-malicious-visitors/).

There are additional options available for the Automatic IP Blocking:

-   [User Auto Unblock](/components/ip-blocking/visitor-self-unblocking/) - Allow visitors to unblock their IP automatically.
-   [Request Path Whitelist](/components/ip-blocking/allow-request-paths/) - Add paths that will never trigger an offense.
