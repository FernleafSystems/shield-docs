---
title: "Diagnose a site that will not auto-update"
---

Automatic updates can be interrupted by a number of things.

We encourage you to read a little bit [of the background of WordPress automatic updates](/guides/installation/) to get a better understanding of it and help you troubleshoot it.

If Automatic Updates is turned on (which it is by-default for WordPress minor core upgrades), and it doesn't seem to be happening, these are just _some of the reasons why_:

1.  Your WordPress cron isn't working. Have a look on your [Shield's Debug Info Page](/components/tools/open-debug-info/), under "Recent Events Log" and look for the time of the last simple cron. If this hasn't run recently, your crons probably aren't working.
2.  Another plugin/theme is interfering with Automatic Updates. Check your plugins and themes to see whether they are modifying this behaviour. Disable them for a day or so to test, if you have to.
3.  You have some WordPress PHP "defines" set that are completely disabling automatic updates. These defines are usually set in your wp-config.php file, or your themes functions.php. You can learn more about which defines affect what, here:
    
    [https://codex.wordpress.org/Configuring\_Automatic\_Background\_Updates](https://codex.wordpress.org/Configuring_Automatic_Background_Updates)
    

These are the 3 major ones to look out for.

For more information about the WordPress automatic updates and why they don't always work, [read this article or watch video here](https://getshieldsecurity.com/blog/ask-paulie-anything-episode-9/).

We also recommend you to read:

-   [“Error Page” after updating plugins in WordPress: What’s happening and how do I get my site back up?](https://getshieldsecurity.com/blog/error-page-after-updating-plugins-wordpress/)
