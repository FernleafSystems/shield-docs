---
title: "Define IP ranges"
---

Shield supports IPv4 and IPv6 ranges in CIDR notation. The number after the slash tells you how many leading bits all addresses in the range share. A smaller number covers more addresses.

For example, the private IPv4 range `192.168.1.0/30` covers four addresses, from `192.168.1.0` to `192.168.1.3` inclusive. The first 30 of the 32 bits are fixed. In IPv6, a `/126` fixes 126 of 128 bits and also covers four addresses.

<a id="Manually-block-IP-address-ranges-_lsrV"></a>

## Manually block IP address ranges

If you’re unfamiliar with IP CIDR notation, we encourage you to do some research to understand it fully, before attempting to use it. We don’t offer support in building CIDR ranges – we’ll leave this to you. If you’re unsure, it’s best to leave Shield to [manage your blacklist for you](/components/ip-blocking/automatic-ip-blocking/), completely automatically.

For more background, search the [DigitalOcean tutorials](https://www.digitalocean.com/community/tutorials/) for CIDR.

**Check the first and last addresses before you save.** Enter the range in a CIDR calculator and compare both addresses with the range you intend to block. A broad range could block thousands of visitors, including administrators using other connections. Shield checks the format and can reject a duplicate block. When Shield later checks an individual IP covered by the range, it can delete the separate manual block for that IP.

In **Investigate → WP Activity Log**, look for an entry marked **Your IP** to identify your current address. Shield rejects a manual block that includes your current IP unless it’s whitelisted. Check any other connections you use too.

1. Open **Investigate → IP Rules**. Check for overlapping rules and record any entries you might need to restore.
2. Select **Create New IP Rule**. Enter the range in **IP Address or IP Range** and give it a descriptive label.
3. Choose **Add To Block List**. **Add To Whitelist** would instead let the whole range [bypass Shield checks](/components/ip-blocking/scope-of-ip-exceptions/).
4. Review the range and action, tick the confirmation box and select **Create New IP Rule**.
5. Check the saved range and rule type in **IP Rules**. If they're wrong, use **Delete IP** on that row and confirm. Removing a range won't restore deleted single-IP blocks. Recreate any you still need.
