---
title: "Use the unblock file"
---

If Shield has blocked your IP, try **Unblock My IP** or **Unblock via Email** if offered. For a temporary block, wait until it expires before visiting again. Repeat visits can extend an automatic block. Manual blocks don't expire, even if the page shows a time.

If no administrator can sign in, the site owner or host can try an unblock file while Shield stays active.

**A single address can remove a block for an entire range.** Shield attempts to delete every matching block rule, including manual, automatic and local CrowdSec rules. If you need to keep a range blocked, ask your host for help first.

## Remove a confirmed IP block

Shield must be active with automatic IP blocking enabled. Remove any `forceoff` file you created in the plugin folder first. It prevents Shield from processing the unblock file. This procedure won't resolve a 2FA challenge or Site Lockdown.

1. Check **Your IP Address** on the block page. If it doesn't match your connection, ask your host to check IP detection first.
2. Using your hosting file manager or SFTP, open the Shield plugin's `flags` folder, usually `wp-content/plugins/wp-simple-firewall/flags/`.
3. Create a plain text file named `unblock` or `unblock.txt` containing just the blocked IP address. Finish the file before uploading it to `flags`, as Shield may process it immediately.
4. Reload the site from the affected connection. Delete the file if it remains. Shield can remove the file even if it couldn't remove every block.
5. Check that you can sign in normally. Under **Investigate → IP Rules**, review the address and any affected ranges. Restore any protection removed unintentionally and check the [WP Activity Log](/components/logs/review-site-activity/) for the cause.

If you're still blocked, [match the current message to the problem](/guides/regain-access/regain-access-to-your-site/).

<a id="How-to-unblock-IPs-in-bulk-65Ned"></a>

## How to unblock IPs in bulk

Follow the same steps using a single file. Enter one valid IPv4 or IPv6 address per line. Leave out ranges, subnet prefixes and comments. Verify each result separately.
