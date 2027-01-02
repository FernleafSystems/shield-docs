---
title: "Automatic IP blocking"
---

Automatic IP blocking temporarily blocks the IP address of a visitor who keeps tripping Shield's defenses. Some actions, such as a failed login with an existing username, add an offense to their IP address. See [which actions count as offenses](/components/ip-blocking/offence-limit/#What-are-all-the-actions-that-count-as-offenses-mDRN4). When the offenses reach your limit, Shield blocks that address from your site.

It's on by default, with a limit of 10 offenses and blocks that last at least 1 hour. If the blocked visitor keeps trying to load your site, the block lasts longer.

To check or change it, go to **Shield → Configure → Attacks → Automatic IP blocking**:

-   [Offense Limit](/components/ip-blocking/offence-limit/) - how many offenses lead to a block.
-   [Auto Block Expiration](/components/ip-blocking/block-expiry/) - how long a block lasts.

Click **Save changes** after changing either one.

**Note**: You can't turn automatic blocking off with the **Offense Limit** slider, although its help text says to set 0. To make blocking less strict, choose a higher limit. If the slider shows **Off**, a limit of 0 was saved earlier and automatic blocking is off. To turn it back on, choose a limit and save.

The [IP Rules tool](/components/ip-blocking/investigate-ip-rules/) lets you analyse, block, unblock and whitelist IP addresses.

For the background to this feature, read the [original 2015 announcement](https://getshieldsecurity.com/blog/wordpress-security-plugin-update-automatically-block-malicious-visitors/). Its menu directions are out of date.
