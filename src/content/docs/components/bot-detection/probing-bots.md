---
title: "Probing bots"
---

Many bots, which are automated programs, probe websites for weaknesses that an attacker can exploit later. Shield can detect this probing and block the IP addresses it comes from.

A [bot signal](https://getshieldsecurity.com/blog/bot-signals/) is something a visitor does that suggests it may be a bot, such as requesting pages that don't exist. One signal isn't proof, because genuine visitors can trigger some of them too. Several signals together make a bot more likely.

<a id="How-to-detect--capture-probing-bots-MUzjo"></a>

## Probing Bots options

Shield uses 4 bot signals to detect probing bots. You choose [how Shield responds to each one](#responses), from only logging it to blocking the visitor's IP address. Users logged in through their browser don't trigger any of them, and [whitelisted IPs](/components/ip-blocking/investigate-ip-rules/) aren't blocked by them.

### XML-RPC Access

XML-RPC lets outside apps and services, such as the WordPress mobile apps and Jetpack, connect to your site. If you use one of these, its requests can be legitimate. If you don't, repeated requests are more likely to come from bots. If you're not sure, see [how to check whether your apps and services need XML-RPC](/components/wordpress-apis/effects-of-disabling-xml-rpc/).

We recommend starting with **Activity Log Only**. Once the [Activity Log](/components/logs/review-site-activity/) shows that you won't block valid requests, you can switch to a stronger response.

To learn more, read [how to block XML-RPC attacks](https://getshieldsecurity.com/blog/block-wordpress-xmlrpc/).

### 404 Detect

Detect when a visitor tries to load a non-existent page.

Genuine visitors trigger this signal when they follow a broken link. Fix any broken links on your site before you choose a stronger response. 

404 errors for the following file types don't trigger this signal, so they aren't logged and don't add an offense:

_js, css, gif, jpg, jpeg, png, map, ttf, woff, woff2_

The exception is a request for a file in the folder of a plugin or theme that isn't installed on your site. This does trigger the signal, whatever the file type.

If your WordPress permalinks are set to **Plain**, Shield doesn't detect requests for missing addresses such as _/missing-page/_. It still detects requests for missing posts and pages by ID, such as _/?p=123_, but the Activity Log entry leaves out the ID and shows something like _404 detected at '/'._

### Link Cheese

Detect a bot when it follows a fake, invisible link that Shield adds to your site's pages. Shield tells crawlers not to follow the link. Legitimate crawlers obey, so a bot that follows it is probably a bad one.

This feature is also called the Mouse Trap. It doesn't work on every site, so [check what it needs](/components/bot-detection/mouse-trap/#How-to-capture-bad-bots-LWzyd) before you turn it on.

### Invalid Script Load

Detect when a bot tries to load WordPress directly from a file that isn't normally used to load WordPress.

For example, loading _your-site.com/wp-load.php_ while logged out triggers this signal. Visitors have no need to load that file directly, so the request is probably from a bot. But some plugins, themes and custom integrations can also trigger this signal, so check the Activity Log before choosing a stronger response. 

## How to detect & capture probing bots

Go to **Shield → Configure → Attacks → Bot signals**. Move the **XML-RPC Access**, **404 Detect**, **Link Cheese** and **Invalid Script Load** sliders to the responses you want, then click **Save changes**.

[![Bot signal controls for XML-RPC access, missing pages, Link Cheese and invalid script loads.](/downloads/5cd841224ab57800ff15.jpg)](/downloads/5cd841224ab57800ff15.jpg)

The image shows all 4 signals set to **Increment Offense Counter**, which isn't the default. By default, **Link Cheese** is **Disabled** and the other 3 are set to **Activity Log Only**.

<a id="responses"></a>

Each signal has the same 5 responses:

-   **Disabled**. Shield doesn't detect or log this signal.
-   **Activity Log Only**. Shield records the signal in the [WP Activity Log](/components/logs/review-site-activity/) without adding an offense. Use this to check that genuine visitors aren't being caught before choosing a stronger response.
-   **Increment Offense Counter**. Adds 1 offense to the visitor's IP address. When its offenses reach your [Offense Limit](/components/ip-blocking/offence-limit/), Shield blocks the address from your site.
-   **Double-Increment Offense Counter**. Adds 2 offenses, so the address reaches the limit sooner.
-   **Immediate IP Block**. Blocks the IP address the first time, without waiting for it to reach the limit. With **404 Detect**, that includes a genuine visitor who follows a broken link.

Signals only add offenses or block IP addresses while [automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) is on, which it is by default.

If a signal blocks a genuine visitor, you can [unblock their IP address](/components/ip-blocking/investigate-ip-rules/#How-to-remove-your-IP-from-the-blocklistblacklist-lrJOd).
