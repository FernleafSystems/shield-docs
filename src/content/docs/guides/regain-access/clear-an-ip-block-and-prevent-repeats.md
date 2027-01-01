---
title: "Clear an IP block and prevent repeats"
---

On **Access Restricted**, note the time, **Your IP Address**, what you were doing and the reason under **Restriction Details**. If you see a different message, [match it to the recovery steps](/guides/regain-access/regain-access-to-your-site/).

If **Restriction Details** says you've exceeded the site's [traffic rate limits](/components/firewall/traffic-rate-limiting/), stop retrying and ask the administrator when to try again. This warning can appear without an IP block.

## Get back in

- If you see **Unblock My IP**, select it and follow the prompt.
- If you see **Unblock via Email** instead, select it, then **Send Auto-Unblock Link To My Email** in the **Unblock Your IP** prompt. Open the emailed link in the same browser. [Self-unblocking](/components/ip-blocking/visitor-self-unblocking/) by email requires you to be signed in.
- If neither option works, be aware that the page calls every IP block temporary and shows a **Restrictions Lifted** time, but manual blocks don't expire and must be removed. If you know yours is temporary, wait until it expires before visiting again. Repeat visits can extend an automatic block.
- If you're still blocked or unsure whether the block is temporary, give the site administrator the details you recorded and ask for help.

If you own the site and no administrator can sign in, you can [use the unblock file](/guides/regain-access/use-the-unblock-file/) while Shield stays active. **It can unblock an entire range**, so first confirm that your IP isn't in a range that must stay blocked.

If you can't confirm that or the file doesn't work, follow the [site owner's emergency steps](/guides/regain-access/check-who-can-restore-access/). These use a `forceoff` file, which suspends Shield for everyone and pauses normal logging. Sign in, correct the block and **remove the file immediately, even if recovery fails**. Then test access with protection back on.

## Find the cause as an administrator

1. Ask the visitor for **Your IP Address** from the block page. If it isn't their connection's public IP, check [visitor IP detection](/components/general-settings/visitor-ip-detection/) with your host before changing any rules.
2. In **Investigate → Lookup**, select **IP addresses** and enter that IP. Don't select **Unblock** here. It can remove every matching block, including whole ranges. Follow the result:
   - **Not blocked** — The block may have expired or been removed, or the IP may have been whitelisted since. If **Whitelist** is shown, leave that rule in place. With it, Shield skips its usual checks for this IP, so a successful visit won't prove that the cause is fixed. In **Investigate → [WP Activity Log](/components/logs/review-site-activity/)**, look for events for that IP just before the block. Use the [glossary](/components/logs/activity-log-glossary/) to identify the trigger. Once you've confirmed the visitor is legitimate, correct any cause you find. Then go to step 5, even if no entry explains the block.
   - **Blocked** — Note the rule type and any range, then continue to step 3.
3. In **Investigate → [IP Rules](/components/ip-blocking/investigate-ip-rules/)**, find that exact address or range. For a range, search for the part before the slash, such as `192.168.1.0` for `192.168.1.0/24`. Check that **Rule Type** matches and **IP Block Status** shows **Blocked**, then follow the steps for that type:
   - **Auto Block** — In **Investigate → [WP Activity Log](/components/logs/review-site-activity/)**, look for events for that IP just before the block. Use the [glossary](/components/logs/activity-log-glossary/) to identify the trigger. For example, if a login failed a bot check, [check the login form](/guides/troubleshooting/resolve-a-failed-bot-check/). Once you've confirmed the visitor is legitimate and corrected the cause, delete the rule (step 4) or wait for it to expire. If no entry explains the block, leave the rule to expire and check for new events if the block returns.
   - **Manual Block** — Ask the other administrators who added it and why. To find it in the log, filter by **Event** → **IP Block List Add (Manual)**, not by the visitor's IP. If the block is intentional or you can't confirm why it was added, leave it in place and stop here. It won't expire. If it was a mistake or is no longer needed, delete it (step 4).
   - **[CrowdSec](/components/bot-detection/crowdsec-integration/)** — The IP is on CrowdSec's list, so there may be no cause to find on your site. Ask the visitor to use **Unblock My IP** if offered. Otherwise, they should wait for the block to expire, which CrowdSec can extend. If you delete the rule, Shield can import it again.
4. Before deleting a rule, confirm it's safe to lift the block for every address it covers. In **IP Rules**, select **Delete IP** (the bin icon) beside that rule and confirm. Check **Lookup** again. If another rule still blocks the IP, repeat step 3.
5. Once **Lookup** shows **Not blocked**, ask the visitor to open the usual WordPress login page with Shield on. They must use the same IP. If the old block page persists, clear the cached page. Once the cause is fixed, they can try the original action once, unless it was a payment or other transaction. If the block returns, they should stop while you check the new events. Don't whitelist the IP to test access.
