---
title: "Use the unblock file"
---

If Shield has blocked your IP, look for **Unblock My IP** or **Unblock via Email** on the **Access Restricted** page and follow the prompt. The email option requires you to be signed in to WordPress. For details, see [self-unblocking](/components/ip-blocking/visitor-self-unblocking/).

If neither option works, be aware that the page calls every IP block temporary and shows a **Restrictions Lifted** time, but manual blocks don't expire and must be removed. If you know yours is temporary, wait until it expires before visiting again. Repeat visits can extend an automatic block. If you're still blocked or unsure whether the block is temporary, ask the site administrator.

If no administrator can sign in, the site owner or host can use an unblock file while Shield stays active. This is a plain text file listing the blocked IP addresses. Shield reads it and tries to delete every rule that blocks them.

**If an address in the file is in a blocked range, Shield can unblock the whole range.** Ask your host if you're unsure. Shield can also delete its [CrowdSec](/components/bot-detection/crowdsec-integration/) rule for the IP, but it can block the IP again if CrowdSec still lists it.

Don't use the file if the range must stay blocked, or if you can't confirm that it's safe and that you meet the requirements below. Follow the [site owner's emergency steps](/guides/regain-access/check-who-can-restore-access/) instead.

## Remove a confirmed IP block

You need access to the site's files, and Shield must be active with automatic IP blocking enabled. If you created a `forceoff` file to [suspend Shield](/guides/regain-access/check-who-can-restore-access/#temporarily-suspend-shield-restrictions), delete it first. Shield can't process the unblock file while it's there. This procedure won't resolve a 2FA challenge or Site Lockdown.

1. Using the blocked connection, open [What Is My IP Address?](https://getshieldsecurity.com/my-ip/) and compare the address with **Your IP Address** on the block page. If they differ, ask your host to check IP detection first, unless only one contains colons. That means one is IPv4 and the other IPv6, so continue with the address on the block page.
2. Using your hosting file manager or SFTP, open the Shield plugin's `flags` folder, usually `wp-content/plugins/wp-simple-firewall/flags/`.
3. Create a plain text file named `unblock` or `unblock.txt` containing just the blocked IP address. Finish the file before uploading it to `flags`, as Shield may process it immediately.
4. Open the usual WordPress login page once so that Shield processes the file. Don't resubmit the form or action that was blocked.
5. Return to the `flags` folder and delete the file if it's still there. Shield can remove the file even if it couldn't remove every block.
6. Sign in and enter the IP you unblocked in **Investigate → Lookup**. **Not blocked** confirms that no rule blocks it, including any range that covers it. If it's still blocked, [find the remaining rule](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/#find-the-cause-as-an-administrator). Signing in from a different IP doesn't confirm that the original is unblocked.
7. In the [WP Activity Log](/components/logs/review-site-activity/), find and correct the cause of the block. Look for **IP Unblocked** to see which address or range was unblocked. If Shield removed several rules at once, the log may show only the last one. If you still need to block other addresses in a removed range, don't add the same range again, as it includes the IP you unblocked. [Choose a range](/components/ip-blocking/define-ip-ranges/#Manually-block-IP-address-ranges-_lsrV) that leaves that IP out.

If you're still blocked, [match the current message to the problem](/guides/regain-access/regain-access-to-your-site/).

<a id="How-to-unblock-IPs-in-bulk-65Ned"></a>

## How to unblock IPs in bulk

Follow the same steps using a single file. Enter one valid IPv4 or IPv6 address per line. Leave out ranges, subnet prefixes and comments, as Shield skips those lines. Shield processes the whole file in one visit, then tries to delete it.

Check each IP separately in **Investigate → Lookup**. You don't need to sign in from each connection.
