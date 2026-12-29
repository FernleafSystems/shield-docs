---
title: "ShieldNET"
---

  

> **Important**: Individual "ShieldNET" option is removed from the plugin's settings. This system is enabled (running) automatically in the background by default.

<a id="What-is-the-ShieldNET-zs0cl"></a>

## What is the ShieldNET?

ShieldNET is the all-encompassing term that covers the technology and features that we use to gather security and threat information from across our entire WordPress ecosystem.

By collecting information from all active Shield Security plugins, we can offer this information back as threat intelligence to all sites running Shield.

The responsibility of identifying threats is then shifted away from individual sites to the collective.

A single site only knows what it knows. But when 10,000 sites get together and share information, they each know what 10,000 sites know.

This is massive. It completely transforms what’s possible when mitigating threats to our WordPress sites.

For more information about ShieldNET, [read the release blog post or watch the video here](https://getshieldsecurity.com/blog/shieldnet-wordpress-network-threat-intelligence/). 

<a id="How-does-the-ShieldNET-work-0yW9X"></a>

## How does the ShieldNET work?

ShieldNET is enabled in the background by default.

Once the IP triggers the Shield [offense](/components/ip-blocking/offence-limit/) or get blocked entirely, the [IP Analysis section](/components/ip-blocking/investigate-ip-rules/) will show ShieldNET IP Reputation Score. You'll also see a small link which will direct you to the bot or not info page.

For example, a visitor triggered the plugin offenses x4 times - not entirely blocked yet. ShieldNET reputation score is highlighted in **yellow** in this example and the total score is **\-121**.

This is probably a bad bot. If you click 'See Details' link, it'll direct you to the ShieldNET - IP Info / Bot or Not page.

Under the Bot Signals tab for this IP, we can also see that, based on bot signals, the Total Reputation Score is **\-125** and bad bot probability **100%**.

**Note**: It may happen that you see that the IP is blocked entirely, but the ShieldNET reputation score is zero and that the info page shows insufficient data.

This just means the data isn't available - it really depends on if sites have reported the data to our API. Reverse DNS will fail sometimes too and there's nothing we can do with that.

Read more about the [silentCAPTCHA Bot Minimum Score here](/components/bot-detection/minimum-bot-score/) and [high reputation score here](/components/bot-detection/high-reputation-bypass/).
