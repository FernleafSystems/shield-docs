---
title: "Block expiry"
---

The **Auto Block Expiration** setting controls how long an [automatic IP block](/components/ip-blocking/automatic-ip-blocking/) lasts, counted from the blocked IP's last recorded attempt to visit your site.

It doesn't affect other blocks. [Manual blocks](/components/ip-blocking/block-an-ip-manually/) stay until you remove them, and CrowdSec decides when [its blocks](/components/bot-detection/crowdsec-integration/) expire.

<a id="Where-to-Find-and-Configure-This-Option-Eeq-q"></a>

## Where to Find and Configure This Option

**Shield → Configure → Attacks → Automatic IP blocking**

Move the **Auto Block Expiration** slider to Hour (the default), Day, Week or Month, then click **Save changes**. The change also applies to existing automatic blocks.

[![Automatic IP blocking settings show the Auto Block Expiration slider set to one hour.](/downloads/bad8e3efe892b5d4b54f.jpg)](/downloads/bad8e3efe892b5d4b54f.jpg)

<a id="What-Makes-an-IP-Address-Old-mxcJr"></a>

<a id="what-makes-an-ip-address-old"></a>

<a id="How-Auto-Expire-Works-gsHuf"></a>

## How Auto Expire Works

For example, a visitor is blocked after reaching the [Offense Limit](/components/ip-blocking/offence-limit/), and your Auto Block Expiration is set to **Hour**.

Until the IP is unblocked, each recorded attempt to visit your site from that address restarts the 1-hour countdown. Once a full hour passes with no recorded attempt, Shield unblocks the IP, usually within another hour. A persistent visitor can stay blocked indefinitely as long as they keep trying.

To see when a block expires, or to [remove it sooner](/components/ip-blocking/investigate-ip-rules/#How-to-remove-your-IP-from-the-blocklistblacklist-lrJOd), go to **Shield → Investigate → IP Rules**. The blocked IP shows a status such as "Blocked (expires: 42 minutes from now)", along with the Last Seen and Date Added timestamps. Last Seen is the latest recorded attempt.

<a id="Why-Auto-Expiration-Improves-Performance-Cz_ua"></a>

## Why Auto Expiration Improves Performance

Permanent or long-term IP blacklists can slow down your site. Allowing blocked IPs to expire automatically keeps your lists shorter and more efficient.

For the background to this feature, read the [original 2015 announcement](https://getshieldsecurity.com/blog/wordpress-security-plugin-update-automatically-block-malicious-visitors/). Its menu directions are out of date.
