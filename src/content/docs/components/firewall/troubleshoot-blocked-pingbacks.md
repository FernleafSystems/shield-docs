---
title: "Troubleshoot blocked pingbacks"
---

You may see an entry in your [WP Activity Log](/components/logs/review-site-activity/) that contains `pingback.ping`, for example:

~~~
\r\n\r\n pingback.ping\r\n \r\n \r\n .............. \r\n \r\n
~~~

A pingback is a way for one site to tell another that it has linked to their content. WordPress receives pingbacks through XML-RPC, using its `pingback.ping` method. [Some apps and services also use XML-RPC](/components/wordpress-apis/effects-of-disabling-xml-rpc/).

Seeing `pingback.ping` alone doesn't show which Shield setting acted or prove that your site is under attack. Check the event name first.

## Check which setting acted

Open **Investigate → WP Activity Log** and find the entry. One request can create more than one event, so check for others at the same time from the same IP address.

| Event | What it means | Setting |
| --- | --- | --- |
| **Firewall Block** | A firewall rule matched and Shield blocked the request. The message names the rule, pattern and parameter. If it names one of your custom rules, review that rule in **Configure → Custom Rules Manager** instead. | **Configure → Attacks → [Firewall rules](/components/firewall/request-filtering-options/)** |
| **Blocked: XML-RPC** | **Disable XML-RPC** is on and blocked an XML-RPC request. This could be any XML-RPC request, not only a pingback. | **Configure → Attacks → [XML-RPC and REST API](/components/wordpress-apis/xml-rpc-and-rest-api-settings/)** |
| **Bots: XML-RPC** | A signed-out visitor accessed XML-RPC. By default, Shield only logs this. | **Configure → Attacks → Bot signals → [XML-RPC Access](/components/bot-detection/probing-bots/)** |

**If one of the built-in firewall rules blocked a request containing `pingback.ping`, leave it blocked.** These rules don't read the format WordPress uses for pingbacks, so this entry didn't come from a normal pingback. You don't need to do anything else, and you don't need a firewall exception to receive pingbacks.

## If you don't need pingbacks

- **If nothing else needs XML-RPC** ([check what uses it](/components/wordpress-apis/effects-of-disabling-xml-rpc/)): Turn on **Disable XML-RPC** and select **Save changes**. This blocks pingbacks along with all other XML-RPC methods.
- **If an app or service needs XML-RPC:** Leave **Disable XML-RPC** off. In WordPress, open **Settings → Discussion**, clear **Allow link notifications from other blogs (pingbacks and trackbacks) on new posts** and save. This only affects new posts. Turn pingbacks off for existing posts too: select the posts under **Posts**, choose **Bulk edit** (**Edit** before WordPress 7.0) from **Bulk actions**, select **Apply**, set **Pings** to **Do not allow** and select **Update**.

New **Blocked: XML-RPC** entries show that **Disable XML-RPC** is working, not that it has failed.

## If you need pingbacks

1. If the event is **Blocked: XML-RPC**, review [how attackers misuse pingbacks](#how-attackers-misuse-pingbacks) and [what else uses XML-RPC](/components/wordpress-apis/effects-of-disabling-xml-rpc/). If you accept the risk of allowing XML-RPC requests across the whole site, turn **Disable XML-RPC** off and select **Save changes**.
2. Changing **XML-RPC Access** requires ShieldPRO. Check that it's set to **Activity Log Only** or **Disabled**, which don't block anything. **Disabled** turns off this bot signal, not XML-RPC itself. The other responses can lead to an IP block for sites that send you pingbacks.
3. In WordPress, check that pingbacks are allowed in the discussion settings of the post being linked to.
4. To test, use another WordPress site you manage as the sending site. Under **Settings → Discussion** on that site, make sure **Attempt to notify any blogs linked to from the post** is on. Then publish a post there that links to the post from step 3.
5. Allow a few minutes, then look for the pingback under **Comments** on the receiving site. It may be awaiting approval. If it's missing, check the log for a new event and [check whether the sending site's IP address is blocked](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/#find-the-cause-as-an-administrator).

## How attackers misuse pingbacks

When WordPress receives a pingback, it makes a request back to the source page to check that the link is actually there. Attackers can name a genuine post on your site as the target and a page on a victim's site as the source. Your site then sends an HTTP request to the victim.

This is a kind of HTTP reflection attack. By sending small requests to many WordPress sites, an attacker can direct a flood of traffic at the victim (a DDoS attack). Turning on **Disable XML-RPC**, or turning pingbacks off for every post in WordPress, stops your site being used in this way.

If your own site is the one being flooded, a WordPress plugin can't stop the requests from reaching your server, because it only runs once a request has arrived. To stop such an attack earlier, we recommend running every site you manage through Cloudflare.

Further reading:

-   [WordPress XML-RPC – why and how to block attacks](https://getshieldsecurity.com/blog/block-wordpress-xmlrpc/)
-   [What’s the #1 thing I can do for my domain?](https://getshieldsecurity.com/blog/ask-paulie-anything-episode-7/) (video)
