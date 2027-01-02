---
title: "Fake web crawlers"
---

Shield's **Fake Web Crawler** [bot signal](https://getshieldsecurity.com/blog/bot-signals/) detects visitors that claim to be a known crawler, such as Googlebot, when Shield can't confirm that they are. By default, Shield logs them without adding an offense. You can also choose to count them as [offenses](/components/ip-blocking/offence-limit/) or block them.

Genuine crawlers, such as Google's and Bing's, help people find your site in search results. Bad bots pretend to be one of them so that you'll let them in.

<a id="What-is-Fake-Web-Crawler-signal-BVPQ5"></a>

### What is Fake Web Crawler signal?

Browsers and crawlers identify themselves to your site with a piece of text called a user agent. The user agent of Google's search crawler contains "Googlebot". But any bot can send the same text, so it doesn't prove that the visitor is really Google's crawler.

To find out, Shield checks whether the visitor's IP address is in the IP ranges that the crawler's owner publishes, or uses DNS to check that the address belongs to them.

Unless your web host prevents the DNS check (see the **Note** below), Shield treats the visitor as a fake crawler if neither confirms it. That's a strong sign of a bad bot, but it isn't proof:

-   A genuine crawler can be mistaken for a fake one if DNS doesn't answer, because Shield counts that as unconfirmed.
-   A person whose browser is set to identify itself as Googlebot also triggers the signal.

Shield doesn't check logged-in users or [whitelisted IPs](/components/ip-blocking/scope-of-ip-exceptions/) for this signal.

<a id="How-to-detect-fake-search-engine-crawlers-and-requests-with-empty-user-xVKz5"></a>

<a id="how-to-detect-fake-search-engine-crawlers-and-requests-with-empty-user-agents"></a>

## How to detect fake web crawlers

We suggest starting with **Activity Log Only**, the default, because blocking a genuine crawler could stop a search engine from reading your site. Before choosing a stronger response, check that genuine visitors aren't being caught:

1.  Go to **Shield → Investigate → WP Activity Log** and look for "Fake Web Crawler detected".
2.  Click an entry's IP address to open the [Investigate IP panel](/components/ip-blocking/investigate-ip-rules/#ip-investigate-dialog).
3.  Click **Query IP Whois** to see who owns the address.

If an address belongs to a crawler's owner or someone you know, or you can't tell, stay on **Activity Log Only**. Otherwise, you can choose a stronger response. We suggest an offense option rather than **Immediate IP Block**, which could block a genuine crawler after a single mistaken detection.

To change the response, go to **Shield → Configure → Attacks → Bot signals**. Move the **Fake Web Crawler** slider to one of the responses explained below, then click **Save changes**.

[![Bot signals settings under Configure > Attacks, with the Fake Web Crawler slider at Activity Log Only.](/downloads/6cdddb684a7439501fff.png)](/downloads/6cdddb684a7439501fff.png)

-   **Disabled**. Shield doesn't detect or log this signal.
-   **Activity Log Only**. Shield records the signal in the [WP Activity Log](/components/logs/review-site-activity/) without adding an offense.
-   **Increment Offense Counter**. Adds 1 offense to the visitor's IP address. When its offenses reach your [Offense Limit](/components/ip-blocking/offence-limit/), Shield blocks the address from your site.
-   **Double-Increment Offense Counter**. Adds 2 offenses, so the address reaches the limit sooner.
-   **Immediate IP Block**. Blocks the IP address the first time, without waiting for it to reach the limit.

The signal only adds offenses or blocks IP addresses while [automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) is on, which it is by default. These blocks are temporary and [expire automatically](/components/ip-blocking/block-expiry/).

**Note**: Some web hosts disable the PHP functions that Shield needs for DNS checks. Shield then skips the DNS check and doesn't treat the visitor as fake, so some fake crawlers aren't logged or blocked. If this affects your site, you'll see a message in Bot signals that starts "Fake crawler detection is limited for". Ask your host to enable the functions it names.

<a id="What-is-Empty-User-Agents-signal-oV3rm"></a>

## What is Empty User Agents signal?

This setting detected requests that don't include a user agent. It's no longer in Shield, and Shield doesn't check for these requests any more.
