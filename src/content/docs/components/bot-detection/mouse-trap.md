---
title: "Mouse Trap"
---

Shield's Mouse Trap catches bad bots with a bit of “cheese”: a fake, invisible link in the footer of your site's pages. The setting that turns it on is called **Link Cheese**.

Shield also adds a rule to the _robots.txt_ that WordPress generates for your site, telling bots not to visit the fake link. Well-behaved bots obey it, so a bot that follows the link is probably a bad one.

<a id="How-to-capture-bad-bots-LWzyd"></a>

## How to capture bad bots with Mouse Trap?

Before you start, check your WordPress folder for a _robots.txt_ file. If WordPress is in a subdirectory that isn't part of your site's address, check the folder above too. For example, do this if WordPress is in a folder called _wp_, but your site's address is _example.com_, not _example.com/wp_.

Shield doesn't edit a real _robots.txt_ file, and the whole Mouse Trap stays off while one exists. To use the Mouse Trap, remove the file. If your site needs the rules in that file, leave Link Cheese **Disabled**.

Go to **Shield → Configure → Attacks → Bot signals**. Move the **Link Cheese** slider to **Activity Log Only**, which we recommend starting with, or another of the [responses explained below](#Options-for-handling-bots-that-nibble-on-the-link-cheese--dATU). Then click **Save changes**.

[![Bot signals settings with the Link Cheese slider showing Increment Offense Counter.](/downloads/f8a161bb2dd97e4df04e.jpg)](/downloads/f8a161bb2dd97e4df04e.jpg)

The image shows **Increment Offense Counter**, but the default is **Disabled**.

To check that it's on, add _/?robots=1_ to your site's address and open it in a browser. If you see the line `# SHIELD::START`, the Mouse Trap is on. If you don't see it, check that you saved the setting and that there's no _robots.txt_ file.

<a id="Options-for-handling-bots-that-nibble-on-the-link-cheese--dATU"></a>

### Options for handling bots that nibble on the link cheese

Each of these options records the visit in the [WP Activity Log](/components/logs/review-site-activity/) as “Link cheese access detected”.

1.  **Activity Log Only** - only records the visit
2.  **Increment Offense Counter** - adds 1 offense for that IP. Shield blocks the IP when its offenses reach your [Offense Limit](/components/ip-blocking/offence-limit/)
3.  **Double-Increment Offense Counter** - adds 2 offenses for that IP
4.  **Immediate IP Block** - blocks the IP address the first time, without waiting for it to reach the limit

Link Cheese only adds offenses or blocks IP addresses while [automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) is on, which it is by default.

If you start with option 1, check the Activity Log to make sure genuine visitors aren't being caught, then move to option 2 or 3. Once you're sure the Mouse Trap works well for your site, you can choose option 4.

Link Cheese is one of several [bot signals you can configure](/components/bot-detection/common-bot-behaviours/).
