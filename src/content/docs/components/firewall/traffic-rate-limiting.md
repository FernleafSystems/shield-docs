---
title: "Traffic rate limiting"
---

The Traffic Rate Limiting feature helps you to put a stop to bots and visitors that abuse your website and your hosting resources. It requires [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/).

You set a limit on the number of requests from a single IP address within a certain period of time. Shield doesn't refuse the extra requests. Once an IP address goes over the limit, it gets an offense for each further request that uses an application password or comes from a visitor who isn't logged in. When its offenses reach your [Offense Limit](/components/ip-blocking/offence-limit/), Shield blocks the IP address.

**Important**: Use this feature with care. You could block legitimate visitors who load too many pages in quick succession on your site.

<a id="Option-Max-Request-Limit-QMqrU"></a>

### Option: Max Request Limit

This is the maximum number of requests allowed from one IP address within the **Request Limit Time Interval**.

**Important**: Use a larger maximum request limit to reduce the risk of blocking legitimate visitors.

<a id="Request-Limit-Time-Interval-4Gb2J"></a>

### Request Limit Time Interval

This is the period, in seconds, over which Shield counts requests.

**Important**: Use a smaller interval to reduce the risk of blocking legitimate visitors. With the same request limit, a shorter interval gives visitors less time to reach it.

## Set up rate limiting

First, [check that the visitor IP address source is correct](/components/general-settings/visitor-ip-detection/). If it's wrong, Shield could count or block the wrong visitors.

Go to **Shield → Configure → Attacks → Rate limiting**. Turn on **Enable Rate Limiting**, set the two options, then click **Save changes**.

If you're unsure what to set, start with the default of 60 requests within 60 seconds, or a higher **Max Request Limit**.

When you set the limit, allow for:

-   **The WP REST API**: If your site uses it extensively, set the limit high enough for normal API use from each IP address. Unlike other requests from logged-in users, requests that use an [application password](/guides/compatibility/use-application-passwords/) can add offenses.
-   **AJAX**: Some plugins and themes send AJAX requests from your public pages, so a visitor can make several requests from a single page.

Once rate limiting is on, check the [Web Request Log](/components/logs/review-http-requests/) to see how often visitors make requests, then adjust the limit if needed.

<a id="How-does-the-Traffic-Rate-Limiting-feature-work-k2AuS"></a>

## How does the Traffic Rate Limiting feature work?

Let’s take an example where you limit to 5 requests within 15 seconds and your Offense Limit is 7. These low numbers keep the example short.

[![Rate limiting enabled for five requests per fifteen seconds](/downloads/731f9c222930f880f319.jpg)](/downloads/731f9c222930f880f319.jpg)

Access to Rate Limiting with example settings

Page loads, login attempts and comments all count as requests. Images, scripts and stylesheets don't normally count, because web servers usually send them without loading WordPress. Each time a request arrives, Shield checks how many it has already recorded from that IP address in the last 15 seconds.

Say a visitor who isn't logged in, with no earlier offenses, sends 14 requests one after another within 15 seconds:

1.  **Requests 1 to 6** add no offenses. Request 6 is over the limit, but Shield has only recorded 5 requests when it arrives.
2.  **Request 7** adds the first offense, because Shield has now recorded 6 requests.
3.  **Requests 8 to 12** add 1 offense each, which makes 6.
4.  **Request 13** adds the 7th offense. This reaches the Offense Limit, so Shield blocks the IP address.
5.  **Request 14** is refused. The visitor sees a block page instead of your site.

The request count only covers the last 15 seconds, but offenses last longer. If the visitor slows down and later goes over the request limit again, the new offenses are added to the earlier ones, unless those have [been cleared](/components/ip-blocking/offence-limit/#how-it-works).

Logged-in users (except requests that use an application password), whitelisted IP addresses and search engines that Shield trusts don't get rate limiting offenses. Requests from logged-in users still count toward the total for their IP address, so they can use up the limit for logged-out visitors who share it. Some visitors, such as those with a high reputation, get offenses but [aren't blocked](/components/ip-blocking/offence-limit/#who-isnt-blocked).

The [WP Activity Log](/components/logs/review-site-activity/) shows the rate limit offenses and the final IP block. If a genuine visitor gets blocked, [clear the IP block](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/#find-the-cause-as-an-administrator).

To learn more, [read our blog article on rate limiting](https://getshieldsecurity.com/blog/shield-rate-limiting-protection-wordpress/).
