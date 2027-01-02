---
title: "High reputation bypass"
---

Every IP address accessing your site gets its own **Signal Score**. The higher the score, the more likely the visitor is human.

Genuine visitors can sometimes trigger enough [offenses](/components/ip-blocking/offence-limit/), such as failed logins, to be blocked automatically. High Reputation Bypass stops that block from applying while their Signal Score is higher than the value you set.

The bypass only affects Shield's automatic block for offenses. [Manual blocks](/components/ip-blocking/block-an-ip-manually/) and blocks from [CrowdSec's list of malicious IP addresses](/components/bot-detection/crowdsec-integration/) still apply.

To see an IP address's Signal Score, open the [Investigate IP dialog](/components/ip-blocking/investigate-ip-rules/) for that address and look at the **Overview** tab. This score can go above 100, unlike the 0-100 visitor score used by [Bot Minimum Score](/components/bot-detection/minimum-bot-score/).

To configure this option, go to **Shield → Configure → Attacks → Advanced options**. Move the **High Reputation Bypass** slider, then click **Save changes**.

[![High Reputation Bypass slider set to 100 in the advanced settings for Attacks.](/downloads/5ea2bb5a81d08a9dea53.jpg)](/downloads/5ea2bb5a81d08a9dea53.jpg)

The default is 250. If a genuine visitor is still being blocked automatically, choose a value below their Signal Score. A lower value can let more bots in too. Choose a higher value to let fewer blocked visitors in.

You can't turn the bypass off. Setting it to 0 (labelled **Off**) lets in any automatically blocked visitor with a score above 0. To make the bypass as rare as possible, choose 1000.

<a id="How-does-the-High-Reputation-Bypass-work-HXsLc"></a>

<a id="how-does-thehigh-reputation-bypass-work"></a>

## How does the High Reputation Bypass work?

A high reputation doesn't "whitelist" an IP address. The address still accumulates offenses and is still subject to Shield's other rules. When it reaches the offense limit, Shield adds it to the block list as usual, then checks the visitor's score each time they make a request.

While the address is on the list, the visitor will be blocked if their score is no longer higher than your setting. This can happen because their Signal Score falls, such as after new bot-like activity, or because you raise the setting. Signal Score changes for the [same reasons as the 0-100 visitor score](/components/bot-detection/minimum-bot-score/#silentcaptcha-bot-detection-scoring-improvements).

For example, suppose High Reputation Bypass is 100 and the [Offense Limit](/components/ip-blocking/offence-limit/) is 5. A visitor reaches 5 offenses by repeatedly failing to log in. Shield lets them in only if their Signal Score is higher than 100. A score of exactly 100 isn't enough.

If the bypass is letting them in, the IP Rules table (under Investigate) shows their status as "Blocked/High Reputation". The address is on the block list, but the visitor isn't actually blocked.

If this happens to your own IP address as an admin, you'll also see a notice in Shield. It says that your IP is on the auto-block list, but isn't blocked because it has a high reputation. You don't need to do anything while your score stays higher than the setting.

To remove the block so that a lower score doesn't shut the visitor out, open the [Investigate IP dialog](/components/ip-blocking/investigate-ip-rules/) for that IP address and click **Reset** beside **Offenses**. This clears its offenses and its automatic block. New offenses can still lead to another block.
