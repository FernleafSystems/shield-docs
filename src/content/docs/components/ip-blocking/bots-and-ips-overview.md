---
title: "Bots and IPs overview"
---

Shield's bot and IP controls help you detect bots, block unwanted IP addresses and whitelist ones you trust.

The settings are under **Shield → Configure → Attacks**. Click **Save changes** after changing any of them.

[![Automatic IP Blocking settings with an offence limit, expiry and self-unblock choices](/downloads/73a95fb724927c16e0ba.jpg)](/downloads/73a95fb724927c16e0ba.jpg)

Under **Attacks**, open:

-   [**Automatic IP blocking**](/components/ip-blocking/automatic-ip-blocking/) - temporarily blocks visitors who keep tripping Shield's defenses.
-   [**CrowdSec**](/components/bot-detection/crowdsec-integration/) - blocks IP addresses on CrowdSec's shared list of malicious addresses.
-   [**silentCAPTCHA**](/components/bot-detection/minimum-bot-score/) - sets the lowest score a visitor needs to pass Shield's bot check, for example when they log in.
-   [**Bot signals**](/components/bot-detection/common-bot-behaviours/) - sets what Shield does about bot-like behaviour, such as requests for pages that don't exist. Shield can log it, count it as an offense or block the IP address immediately. The failed login and invalid username signals are under **Shield → Configure → Login → Password guessing**.

To see, add or remove blocked and whitelisted IP addresses, go to **Shield → Investigate →** [**IP Rules**](/components/ip-blocking/investigate-ip-rules/). Whitelisting an address [turns off most of Shield's restrictions](/components/ip-blocking/scope-of-ip-exceptions/) for everyone who uses it.

**Important**: Review the automatic blocking settings carefully before you change them. Stricter settings, such as a low offense limit, can block genuine visitors, including you. If that happens, see [how to clear an IP block](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/).

<a id="The-Auto-Blocking-Rules-settings-KtYP-"></a>

## Automatic IP Blocking rules options

[Automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) counts offenses, such as a failed login with an existing username, against a visitor's IP address. Two settings control when Shield blocks that address, and for how long:

-   [Offense Limit](/components/ip-blocking/offence-limit/) - how many offenses lead to a block.
-   [Auto Block Expiration](/components/ip-blocking/block-expiry/) - how long a block lasts, counted from the blocked IP's last recorded attempt to visit your site.

There are 2 more options with ShieldPRO:

-   [User Auto Unblock](/components/ip-blocking/visitor-self-unblocking/) - lets visitors remove an automatic block on their own IP address.
-   [Request Path Whitelist](/components/ip-blocking/allow-request-paths/) - lets requests to the paths you list bypass IP blocking and other checks, including login verification. Use it only for requests that can safely skip those checks. It's under **Attacks → Advanced options**.

For the background to automatic blocking, read the [original 2015 announcement](https://getshieldsecurity.com/blog/wordpress-security-plugin-update-automatically-block-malicious-visitors/). Its menu directions are out of date.
