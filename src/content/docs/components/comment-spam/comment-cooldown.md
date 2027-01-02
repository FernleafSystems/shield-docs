---
title: "Comment cooldown"
---

Shield's **Comments Cooldown** treats a comment as SPAM if it arrives too soon after the last one. It helps with SPAM posted by people, which can get past Shield's [defences against Bot SPAM](/components/comment-spam/automated-spam-filters/). It's [similar to our login cooldown](/components/login-protection/login-cooldown/).

<a id="The-Principle-Of-A-Cooldown-System-isA9E"></a>

## The Principle Of A Cooldown System

If you set the cooldown to 30 seconds (Shield's default is 10), Shield treats a new comment as human SPAM if it arrives less than 30 seconds after the last comment it checked. Your [**SPAM Action**](/components/comment-spam/human-spam-filters/#Option-SPAM-Action-W6j13) setting decides what happens to it, such as holding it for moderation.

Every comment checked restarts the timer, including one caught by the cooldown.

<a id="Rules-Of-The-Cooldown-System-vsSFY"></a>

## Rules Of The Cooldown System

<a id="Cooldown-Is-Site-Wide-vx8Xz"></a>

### Cooldown Is Site Wide

All commenters share one timer, so comments from different people can trigger it. Each time the cooldown is triggered, it counts as an [offense](/components/ip-blocking/offence-limit/) against the commenter's IP address, and repeated offenses can get the address blocked.

<a id="Cooldown-Is-For-Humans-Only-1HZNY"></a>
<a id="cooldown-is-for-humans-only"></a>

### Which Comments The Cooldown Applies To

When [**Block Bot SPAM**](/components/comment-spam/automated-spam-filters/#Option-Block-Bot-SPAM-wyPpa) is on, Shield checks for bots first. If a commenter is identified as a bot, the cooldown doesn't apply to them and their comment doesn't restart the timer, so legitimate visitors are less likely to be flagged as posting SPAM.

**Block Bot SPAM** is off by default. While it's off, comments from bots can also trigger the cooldown and restart the timer.

Comments from [trusted commenters](/components/comment-spam/registered-user-comments/) and [whitelisted IP addresses](/components/ip-blocking/scope-of-ip-exceptions/) aren't checked, so they never trigger the cooldown or restart the timer. By default, anyone with at least one approved comment is trusted. With ShieldPRO, logged-in users with a standard WordPress role are trusted too.

<a id="Human-SPAM-Detection-Must-Be-Enabled-FEwy7"></a>

### Human SPAM Detection Must Be Enabled

The cooldown only works when **Block Human SPAM** is on, and that option is off by default. Turning it on also [checks comments](/components/comment-spam/human-spam-filters/) for words from a SPAM list.

<a id="How-to-access-and-configure-Human-SPAM-Detection-and-Comments-Cooldown--UKvp"></a>

## How to access and configure Human SPAM Detection and Comments Cooldown options

Both options are under **Shield → Configure → Spam → Comment spam**.

1) Turn on **Block Human SPAM** and select a **SPAM Action**. The default is **Move To Pending Moderation**.

2) Move the **Comments Cooldown** slider to 5, 10, 30 or 60 seconds. Busier sites need a shorter interval, so that legitimate commenters are less likely to be caught. **Off** disables the cooldown.

3) Click **Save changes**.

[![Spam settings show a 30-second Comments Cooldown and the Block Human Comment SPAM panel.](/downloads/ef39c19f5a7a1f6e6bac.jpg)](/downloads/ef39c19f5a7a1f6e6bac.jpg)

This screenshot shows Shield 22.1.7, where the two options are in separate panels and you type the number of seconds. In Shield 22.6.0, both are under **Comment spam** and the cooldown is a slider. The 30 seconds shown is an example, not the default.

If **SPAM Action** is set to **Move To Pending Moderation**, a comment that triggers the cooldown is held for moderation. The commenter may see a note above their comment:

[![Comment awaiting moderation because the comment cooldown was triggered](/downloads/6a3bf8992fb349923f95.png)](/downloads/6a3bf8992fb349923f95.png)

You can review the comment under **Comments → Pending** in your WordPress dashboard. Shield adds the note to the comment's text, so edit it out before you approve the comment.

To see when the cooldown was triggered, look for **SPAM Blocked: Cooldown Triggered** in your [WP Activity Log](/components/logs/review-site-activity/).

To get more effective tips on stopping Comment SPAM on your WordPress site, [read this article here](https://getshieldsecurity.com/blog/effective-tips-on-stopping-comment-spam-on-your-wordpress-website/).
