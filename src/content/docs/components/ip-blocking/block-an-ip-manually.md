---
title: "Block an IP manually"
---

When you block (blacklist) an IP, anyone using it sees a block page instead of your site.

**Be careful not to block yourself.** The "Create New IP Rule" form won't block the IP address you're using now, or a range that includes it. It can't recognise your other connections, such as home or mobile, so check that you aren't blocking one of those. If you do get locked out, [follow the steps to clear an IP block](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/).

1.  Go to Investigate > IP Rules and click "Create New IP Rule" to open the sidebar form.
2.  Enter the IP address you want to block. You can enter a range here instead, but [check which addresses it covers](/components/ip-blocking/define-ip-ranges/) first, because everyone in it is blocked.
3.  Add a label if you like. Labels can use only letters, numbers, spaces, hyphens and underscores.
4.  Select **Add To Block List**.
5.  Tick "I fully understand the significance of this action" and click "Create New IP Rule" to save.

The IP rule is added immediately. In the IP Rules table, its status shows **Manual Block** and **Blocked (permanently)**. The IP stays blocked until you remove the rule.

If a message says the IP is on the whitelist, [remove it from the whitelist](/components/ip-blocking/investigate-ip-rules/#How-to-remove-IP-from-the-bypasswhitelist-vxlIG), then add the block again.

You can also block an IP while you're investigating it. Click the IP in the IP Rules table to open the [Investigate IP panel](/components/ip-blocking/investigate-ip-rules/#ip-investigate-dialog), or look it up in Investigate > **Lookup** and click the result. Then click **Block IP**. This button doesn't stop you blocking your own address, so check first.

To remove the block, click the **Delete IP** icon (the bin) beside the IP in the table and confirm. Another rule, such as a range, can still block the same IP, so [check that it's unblocked](/components/ip-blocking/investigate-ip-rules/#How-to-remove-your-IP-from-the-blocklistblacklist-lrJOd).

Further reading:

-   [Bots and IPs overview](/components/ip-blocking/bots-and-ips-overview/)
-   [IP addresses and brute force protection](/components/ip-blocking/ip-addresses-and-brute-force-protection/)
