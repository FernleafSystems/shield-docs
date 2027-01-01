---
title: "Clear an IP block and prevent repeats"
---

On **Access Restricted**, note the time, **Your IP Address**, what you were doing and the reason under **Restriction Details**. If you see a different message, [match it to the recovery steps](/guides/regain-access/regain-access-to-your-site/).

## Get back in

- If offered, choose **Unblock My IP** and follow the prompt.
- [Self-unblocking](/components/ip-blocking/visitor-self-unblocking/) by email requires you to be signed in. If you see **Unblock via Email**, select it, then **Send Auto-Unblock Link To My Email** in the **Unblock Your IP** prompt. Open the emailed link in the same browser.
- If you can't unblock yourself and the block is temporary, wait until it expires before visiting again. Repeat visits can extend an automatic block. Manual blocks don't expire, even if the page shows a time.
- If you're still blocked, give the site administrator the details you recorded.

**An unblock file can unblock an entire range.** If you own the site and no administrator can sign in, check whether you can safely [use the unblock file](/guides/regain-access/use-the-unblock-file/) while Shield stays active.

If the unblock file would be unsafe or doesn't work, follow the [site owner's emergency steps](/guides/regain-access/check-who-can-restore-access/). The `forceoff` file suspends Shield protection for everyone and pauses normal logging. Sign in, correct the block and **remove the file immediately, even if recovery fails**. Test access with protection back on.

## Find the cause as an administrator

1. Open **Investigate → [IP Rules](/components/ip-blocking/investigate-ip-rules/)**. Check the affected address and any ranges that include it. Look for a manual, automatic or CrowdSec block. If the address looks wrong, check [visitor IP detection](/components/general-settings/visitor-ip-detection/) with your host first.
2. In **Investigate → [WP Activity Log](/components/logs/review-site-activity/)**, look for events for that address just before the block. Use the [WP Activity Log Glossary](/components/logs/activity-log-glossary/) to identify the trigger and correct the cause before deleting a rule. For example, if a login failed a bot check, [check the login form](/guides/troubleshooting/resolve-a-failed-bot-check/) before trying again.
3. For an automatic block, once you've confirmed the visitor is legitimate and corrected the cause, you can delete the rule immediately (step 4) or wait for it to expire. For a CrowdSec block, ask the visitor to use **Unblock My IP** if offered or wait for the CrowdSec decision to expire. CrowdSec can extend it.
4. Deleting a range affects every address in it. Only remove a rule if it's safe to lift the block for every address it covers. In **IP Rules**, select **Delete IP** (the bin icon) beside the rule and confirm. Avoid whitelisting the IP to test access, as this bypasses other Shield checks too.
5. If the old block page persists, clear the cached page. With Shield protection on, retry the original action from the affected connection without a bypass. If the block returns, stop retrying and check the new events.
