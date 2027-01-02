---
title: "Plugin badge"
---

The Shield Security plugin badge is optional and is turned off by default.

<a id="What-is-it-ST7PN"></a>

## What Is It?

It promotes Shield Security to visitors who may not be using a WordPress security plugin.

When you turn it on, a small floating badge appears in the bottom-left corner of your site's public pages and the WordPress login page. It shows the plugin logo, and expands to show "Protected By" and the plugin name when a visitor points to it. Clicking it opens a page about Shield on our website in a new tab.

Visitors can close the floating badge with the **x** that appears when it expands. It then stays hidden in that browser for 24 hours.

<a id="Why-would-you-use-it-egjXb"></a>

## Why Would You Use It?

1.  To introduce your visitors to the free Shield plugin. Many people aren't aware of WordPress security as an issue, and the badge helps to share that knowledge.
2.  To show your visitors that you take security seriously, and that you have put measures in place to protect your site.

## Turn the Badge On or Off

1.  Go to **Configure → Shield → General** and find **Plugin Badge**.
2.  Select **Light** or **Dark** to show the floating badge in that style, or **Disabled** to remove it.
3.  Select **Save changes**.

[![Dark Shield Security PRO badge, expanded in the lower-left corner of a photo gallery, with a close button.](/downloads/14a951c7a9840a7d118b.jpg)](/downloads/14a951c7a9840a7d118b.jpg)

You can also [adjust the badge's text and design](/guides/developer-guides/adjust-the-plugin-badge/) with code. If you use White Label to put your own brand on Shield, the badge takes its name, logo and link from your [White Label settings](/components/tools/white-label-options/#Custom-Plugin-Badge-Ijb6h).

<a id="Is-this-SPAM-zSDrv"></a>

## Is This SPAM?

No. Shield doesn't add the badge to your site unless you choose to show it.

To learn more, read the blog article [WordPress Shield Security Badge](https://getshieldsecurity.com/blog/feature-plugin-badge/).

<a id="Plugin-Badge-Shortcode-j8GUi"></a>

## Plugin Badge Shortcode

To show the badge within your own content, add this shortcode to any post or page:

~~~
 [SHIELD_BADGE /]
~~~

This badge sits in your content and has no close button. It's separate from the floating badge, so it still appears when **Plugin Badge** is set to **Disabled**. It uses the Dark style if you've selected **Dark**, and the Light style otherwise.

<a id="Using-Shield-plugin-badge-for-affiliate-rewards-SRUkj"></a>

## Using Shield plugin badge for affiliate rewards

[ShieldPRO](https://getshieldsecurity.com/) customers can register for affiliate rewards, to earn from recommending Shield to other people. If a visitor clicks your badge and goes on to buy ShieldPRO, your affiliate reference in the badge's link identifies you as the referrer.

Shield adds the reference to the link in both the floating badge and the shortcode automatically, once it's attached to your site's ShieldPRO licence. If White Label is turned on, the badge uses your White Label link instead, without the affiliate reference. To check, copy the badge's link address: it contains `ref=` when the reference is in place. If you've registered, White Label is off and it's missing, [contact support](/start-here/getting-help/contact-shieldpro-support/).

For how to register, reward rates, renewals and payout conditions, read [Introducing Affiliate Rewards For Shield Security PRO](https://getshieldsecurity.com/blog/introducing-affiliate-rewards/). That article says rates may change, so check the current terms when you register.
