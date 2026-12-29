---
title: "silentCAPTCHA complexity"
---

silentCAPTCHA Complexity option is a part of the [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) AntiBot system.

It's accessible from within the main sidebar menu > Configure > Attacks > silentCAPTCHA > **silentCAPTCHA Complexity**.

[![The silentCAPTCHA Complexity slider is set to Adaptive under Attacks.](/downloads/de7a723ef6b1fea39743.jpg)](/downloads/de7a723ef6b1fea39743.jpg)

Access to silentCAPTCHA Complexity option

Shield's improved NotBot system employs ALTCHA that challenges bots to perform complex work.

This complex work is compute intensive and inflicts a processing cost on bots. Bots typically won't do the work, and this option help to discriminate between bots and humans.

More complexity in the challenge is a bigger cost to bots, but may present a burden for legitimate visitors that use slower devices.

<a id="What-Complexity-to-choose-Am1n7"></a>

## What Complexity to choose

Our CAPTCHA system uses the “proof of work” model. This means we present a complex, compute-intensive task to the visitor and ask them to solve it.

The challenge's complexity determines how difficult and time-consuming it will be to solve. Ideally, you want the challenge to be as tough as possible. However, legitimate visitors with slower or older devices may take longer to solve it. If you expect most of your visitors to be using mobile or older devices, choose a lower challenge complexity.

Adaptive complexity will try to present the most suitable challenge depending on the type of visitor.

If you select “adaptive,” Shield will adjust the challenge complexity based on how the visitor is presenting (typically using the `user agent`     ).

To learn more about the silentCAPTCHA, [read the blog article here.](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/)
