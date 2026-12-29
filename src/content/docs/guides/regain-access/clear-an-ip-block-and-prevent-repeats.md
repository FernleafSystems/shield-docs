---
title: "Clear an IP block and prevent repeats"
---

If you're blocked (blacklisted) by the Shield, and you want to know why that happened and prevent this, or maybe you want to whitelist your IP with Shield, please follow these steps:

1.  Go to your FTP manager for that site and create a "forceoff" file by following the steps [outlined in this guide here](/guides/regain-access/check-who-can-restore-access/).
2.  This will temporarily disable processing of any Shield security rules. Plugin will be active allowing you to get back into your site and change settings.
3.  If you're running caching, page cache or web hosting/server cache, please disable it and proceed with next steps.
4.  Log into your site
5.  Go to Investigate > IP Rules section and [remove your IP from the block list](/components/ip-blocking/investigate-ip-rules/).
6.  Use the same section to [whitelist your IP](/components/ip-blocking/investigate-ip-rules/) (if you need to).
7.  Go to Investigate > [WP Activity Log](/components/logs/review-site-activity/)
    
    It'll tell you what exactly have happened, why you're getting blocked so you can resolve the block and prevent it from happening again.
    
8.  Use the [WP Activity Log Glossary](/components/logs/activity-log-glossary/) to interpret the block entries, find the related settings and take the recommended action.
9.  Remove a "forceoff" file

**So, whenever you get blocked/blacklisted as the result of Shield:**

use a forceoff method to get back in > remove your IP from the block list > review your activity logs to find the problem cause - why you're getting blocked > use the WP Activity Log Glossary to find the related Shield settings and take the recommended action to prevent future blocks > remove a "forceoff" file. 

We also recommend you to read:

-   [How to use "forceoff" file to debug the problems](/guides/regain-access/regain-access-to-your-site/)
-   [How to remove an IP address from blacklist using the 'unblock' file flag](/guides/regain-access/use-the-unblock-file/)
-   [How to allow visitors/logged-in users to automatically unblock themselves from Shield](/components/ip-blocking/visitor-self-unblocking/)
