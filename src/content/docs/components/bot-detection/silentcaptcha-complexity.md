---
title: "silentCAPTCHA complexity"
---

silentCAPTCHA Complexity sets how hard a visitor's browser must work to pass silentCAPTCHA, Shield's background bot challenge.

Go to **Shield → Configure → Attacks → silentCAPTCHA**. Move the **silentCAPTCHA Complexity** slider, then click **Save changes**.

[![The silentCAPTCHA Complexity slider is set to Adaptive under Attacks.](/downloads/de7a723ef6b1fea39743.jpg)](/downloads/de7a723ef6b1fea39743.jpg)

This example shows Adaptive; the default is Medium.

The challenge is a calculation that the visitor's browser solves in the background. Visitors have nothing to solve themselves. Bots typically won't do the work, and this helps Shield tell bots and humans apart.

<a id="What-Complexity-to-choose-Am1n7"></a>

## What Complexity to choose

A more complex challenge costs more processing power for any bot that attempts it, but takes longer to solve on slower or older devices. A visitor who logs in or comments before it's solved may score lower, making them more likely to be treated as a bot. From left to right, the slider's levels are:

-   **None**: sends no challenge. Avoid this while your [minimum bot score](/components/bot-detection/minimum-bot-score/) is above 0. Passing the challenge raises a visitor's score. Without it, real visitors may score below the minimum and be treated as bots. To turn off the score check, set the minimum score to 0 instead.
-   **Adaptive**: uses Medium for mobile browsers and High for all others. Choose it if you want mobile visitors to get an easier challenge than everyone else. It doesn't measure device speed, so older desktop computers also get High.
-   **Low**: the easiest challenge. Consider it only if most of your visitors use slower or older devices. Shield will suggest increasing it, but you can keep Low.
-   **Medium** (default): a balance between Low and High. Keep this if you're unsure.
-   **High**: the toughest challenge for bots. Consider it only if few of your visitors use slower or older devices.

Some visitors get a harder challenge than the level you choose. If Shield has no record of their IP address loading a page on your site in the past hour, it raises Low to Medium, and Medium to High. On Adaptive, mobile browsers then get High too. Opening a page or post normally creates this record, but not for logged-in visitors, and a cached page may not create one.

To learn more about silentCAPTCHA, [read the blog article here.](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/)
