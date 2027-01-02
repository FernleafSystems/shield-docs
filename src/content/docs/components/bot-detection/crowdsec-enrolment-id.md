---
title: "CrowdSec enrolment ID"
---

The CrowdSec Enroll ID is the enrolment key from your CrowdSec account. Add it to Shield to link your WordPress site to your CrowdSec Console, where you can view security data from all your linked sites in one place.

Linking is optional. You don't need a CrowdSec account or Enroll ID to use Shield's built-in [CrowdSec integration](/components/bot-detection/crowdsec-integration/), which blocks IP addresses on CrowdSec's list.

If you have multiple WordPress sites, follow these steps on each one with the same CrowdSec account and key.

1.  Log in or sign up for your free [CrowdSec Console](https://app.crowdsec.net/).
2.  On the **Engines** page, find the enrolment command. Copy only your enrolment key, which is the last part of the command.
3.  In WordPress, go to **Shield → Configure → Attacks → CrowdSec**. Check that **CrowdSec IP Blocking** is set to one of the blocking options. Shield can't link your site without it.

    If it's **Disabled**, read [what your site shares with CrowdSec](/components/bot-detection/crowdsec-integration/#what-your-site-shares) before you turn it on. Then choose a [blocking option](/components/bot-detection/crowdsec-integration/#CrowdSec-IP-Blocking-option-U7ZJ7) and click **Save changes**.
4.  In **Shield → Configure → Attacks → Advanced options**, paste the key into the **CrowdSec Enroll ID** field, then click **Save changes**.
5.  Wait for Shield to send the request to CrowdSec, which it does in an hourly scheduled task. Your [WP Activity Log](/components/logs/review-site-activity/) then shows **CrowdSec: Enrolled Site With Console**, but you still need to accept the request.
6.  Return to the **Engines** page in the CrowdSec Console, select your new site and click **Accept enroll**. Your site is now linked.

Allow at least an hour for the scheduled task to run. If your site still doesn't appear on the **Engines** page, check the key you saved in Shield:

-   **If it's wrong**, correct it and click **Save changes**.
-   **If it's right**, go to **Shield → Configure → [Debug Info](/components/tools/open-debug-info/)**. Select the **Actions and Info** icon in the top right, then **Reset CrowdSec Enrollment**. This keeps your saved key.

In both cases, Shield sends the saved key in the next hourly task.

Resetting doesn't remove your site from the CrowdSec Console. To do that, use **Remove Security Engine** in the Console.
