---
title: "Investigate IP rules"
---

Use the IP Rules table to see which IP addresses Shield is blocking or has whitelisted, and to add or remove rules.

Find the table in the main navigation menu > Investigate > **IP Rules**.

<a id="How-to-use-IP-Management-and-Analysis-tool--a2W7J"></a>

## How to use IP Management and Investigation tool

The IP Rules table lists only addresses and ranges that have a rule. If an IP address isn't there, enter it in full in Investigate > **Lookup**. A range may still be blocking or whitelisting it.

<a id="IP-Analysis-dialog-qJY7w"></a>

<a id="ip-investigate-dialog"></a>

### Investigate IP panel

Click an IP address in the table to open the panel. If it isn't listed, enter it in Investigate > **Lookup** and click the result to see the same details. Clicking a range in the table opens an external WHOIS lookup instead.

The panel has 4 tabs:

1.  Overview - whether the visitor is a likely bot or human and the signals behind that result, whether the IP is blocked or whitelisted, its offenses, and identifying info such as country and IP Whois. **Local Reputation** is a percentage: the higher it is, the more likely the visitor is a bot. You can also block, unblock or whitelist the IP here.
2.  [User Sessions](/components/users-and-sessions/manage-active-sessions/) - sessions related to this IP
3.  [Activity Log](/components/logs/review-site-activity/) - activities related to this IP
4.  [Recent Traffic](/components/logs/review-http-requests/) - visitor requests (time, response code, request details)

<a id="How-to-reviewmanage-blocked-blacklisted-IPs-XPuxs"></a>

## How to review/manage blocked (blacklisted) IPs

When [automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) is on, Shield blocks an IP address from accessing your site when its offenses reach your [Offense Limit](/components/ip-blocking/offence-limit/). An offense is recorded when a visitor trips one of Shield's defenses. Shield adds an Auto Block rule at the first offense, so an IP can be listed before it's blocked.

In the table:

-   **Status** shows the rule type, whether it's blocked and when a temporary block expires. Auto Block rules also show the offenses so far and, until the IP is blocked, how many remain.
-   **Last Seen** is the last visit recorded for the rule. If an Auto Block rule isn't blocking yet, this is the last offense.

To show one kind of rule, use the **Type** filter. There are 3 types of block:

1.  [Auto Block](/components/ip-blocking/automatic-ip-blocking/)
    
    The block is temporary. It expires according to your [Auto Block Expiration](/components/ip-blocking/block-expiry/) setting, or you can remove it yourself.
    
2.  [CrowdSec](/components/bot-detection/crowdsec-integration/)
    
    These IPs are on CrowdSec's list of malicious IP addresses.
    
    Shield updates the list about once a week on the free version, and about every 2 hours with ShieldPRO.
    
    The block is temporary. CrowdSec's data sets when each one expires. If you delete the rule sooner, a later update can add it again.
    
3.  [Manual Block](/components/ip-blocking/block-an-ip-manually/)
    
    These are IPs or ranges that an administrator blocked.
    
    The block is permanent until you remove it.
    

<a id="How-to-reset-IP-Reputation-Score-ZqUSS"></a>

## How to reset IP Local Reputation score

You might do this if a genuine visitor keeps failing Shield's [bot check](/components/bot-detection/minimum-bot-score/).

1.  Find the IP in Investigate > **IP Rules**, or in **Lookup** if it isn't listed, and click it to open the Investigate IP panel.
2.  On the **Overview** tab, click **Reset** beside **Local Reputation**.

This clears the IP's bot signals, its offenses and any automatic block. Manual and CrowdSec blocks stay in place. To clear only the offenses and any automatic block, click **Reset** beside **Offenses** instead.

The score won't necessarily return to zero. See [what a reset does to the score](/components/bot-detection/minimum-bot-score/#How-to-reset-Bot-Minimum-Score-0-8ku).

<a id="How-to-remove-your-IP-from-the-blocklistblacklist-lrJOd"></a>

## How to remove your IP from the blocklist/blacklist

If you're locked out of your site, [follow the steps to clear an IP block](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/) instead.

If you can reach Shield, there are 2 ways to remove a block from any IP address:

-   **Remove one rule** - in Investigate > **IP Rules**, click the **Delete IP** icon (the bin) beside the IP or range and confirm. Another rule, such as a range, can still block the same IP.
-   **Remove every block on an IP** - open the IP in the [Investigate IP panel](#ip-investigate-dialog) and click **Unblock IP**. **If a range is blocking the IP, this unblocks every address in that range.** Shield names the range and asks you to confirm.

Removing an Auto Block rule either way also clears the IP's offenses, so the count starts again from zero.

To check that the IP is unblocked, enter it in Investigate > **Lookup**. It should show **Not blocked**. If it still shows **Blocked**, the result names the type of rule responsible, and the range if there is one. A later CrowdSec update can also block the IP again.

<a id="How-to-add-IP-to-the-blocklistblacklist--CF64Z"></a>

## How to add IP to the blocklist/blacklist

First check that the address or [range](/components/ip-blocking/define-ip-ranges/) doesn't include your own IP, or you could lock yourself out. Then [follow the steps to block it](/components/ip-blocking/block-an-ip-manually/).

<a id="How-to-reviewmanage-whitelisted-IPs-4tusD"></a>

## How to review/manage whitelisted IPs

Shield's usual restrictions, including IP blocks, don't apply to whitelisted IPs.

To see them, go to Investigate > **IP Rules** and set the **Type** filter to **Whitelist**. If nothing is whitelisted, that option won't appear. Any label you gave an IP is in the **Status** column.

<a id="How-to-add-IP-to-the-bypasswhitelist-WS8Xt"></a>

## How to add IP to the bypass/whitelist

**Whitelisting lifts Shield's usual restrictions for everyone using that IP address**, so only whitelist addresses you trust. See [what whitelisting turns off](/components/ip-blocking/scope-of-ip-exceptions/).

1.  Go to Investigate > IP Rules and click "Create New IP Rule" to open the sidebar form.
2.  Enter the IP address or [range](/components/ip-blocking/define-ip-ranges/) you want to whitelist.
3.  Add a label you'll recognise, if you like. Labels can use only letters, numbers, spaces, hyphens and underscores.
4.  Select **Add To Whitelist**.
5.  Tick the confirmation box and click "Create New IP Rule" to save.

The IP rule is added immediately.

Alternatively, open the IP in the [Investigate IP panel](#ip-investigate-dialog) and click **Add to Whitelist**.

<a id="How-to-remove-IP-from-the-bypasswhitelist-vxlIG"></a>

## How to remove IP from the bypass/whitelist

There are 2 ways:

-   **Remove one rule** - in Investigate > **IP Rules**, set the **Type** filter to **Whitelist**, or find the IP with the **Search IP** box. Click the **Delete IP** icon (the bin) beside the IP or range and confirm. Another whitelist rule, such as a range, can still cover the same IP.
-   **Remove every whitelist rule that covers an IP** - open the IP in the [Investigate IP panel](#ip-investigate-dialog) and click **Remove from Whitelist**. **If a range covers the IP, this removes the whole range from the whitelist.** Shield asks you to confirm, but doesn't name the range.

If your own IP is whitelisted, a notice at the top of Shield's pages says so. To take it off the whitelist, click your IP in that notice, then click **Remove from Whitelist**.

## Other ways to manage IP rules

You can also:

-   [whitelist/blacklist an IP range](/components/ip-blocking/define-ip-ranges/)
-   [automatically import a large list of IPs](/components/ip-blocking/import-an-ip-list/) to the whitelist or blacklist
-   [export (download) IP Lists](/components/logs/download-traffic-logs-and-ip-lists/) in .csv format

Further reading:

-   [Automatically Block Malicious WordPress Visitors By IP Address](https://getshieldsecurity.com/blog/wordpress-security-plugin-update-automatically-block-malicious-visitors/). Its menu directions are out of date.
