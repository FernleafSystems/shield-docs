---
title: "Backup IP addresses"
---

<a id="What-is-the-purpose-of-this-page-wjqj-"></a>

## What is the purpose of this page?

A fixed list of [ShieldBACKUPS](/components/shieldbackups/shieldbackups-overview/) IP addresses here could go out of date. Ask [ShieldPRO support](/start-here/getting-help/contact-shieldpro-support/) for the current IPv4 and IPv6 addresses for your site. If a backup fails, check for evidence of a block before changing any access rules.

1.  Note the backup time and time zone. Ask your host to check its firewall logs for a matching request, source IP address and rule.
2.  Check [Investigate → WP Activity Log](/components/logs/review-site-activity/) at the same time. A host firewall can block requests before they reach WordPress. Requests that reach Shield still need to pass its backup key and IP checks.
3.  If you see **Backup Request Refused: Unknown IP**, the key matched but Shield didn’t recognise the address. This alone doesn’t prove the key was exposed. Don’t add an exception for that IP. Report unexpected requests to ShieldPRO support promptly. Never send the key.
4.  If there’s no matching event and your host finds no block, report the backup time and error to ShieldPRO support before changing access rules. Omit keys and other private data.

<a id="Understanding-IP-Jurisdications-d33g3"></a>
<a id="understanding-ip-jurisdications"></a>

## Where are my backups processed?

A request’s IP address doesn’t tell you where your backups are stored. If your data must stay in a particular region, confirm processing and storage locations with ShieldPRO support before enabling backups.

<a id="IP-Addresses-To-Whitelist-LEJnU"></a>
<a id="ip-addresses-to-whitelist"></a>
<a id="ShieldBACKUPS-IPv4-NCCyE"></a>
<a id="shieldbackups-ipv4"></a>
<a id="ShieldBACKUPS-IPv6-XXBju"></a>
<a id="shieldbackups-ipv6"></a>

## Which IP addresses should my host allow?

If your host confirms a block, give [ShieldPRO support](/start-here/getting-help/contact-shieldpro-support/) the time, time zone, blocked address and rule name. Ask them to verify the address before your host makes an exception.

Ask your host to limit any exception to the verified backup traffic and the rule that blocked it. Keep the firewall enabled. [Request a manual backup](/components/shieldbackups/scheduled-and-manual-backups/) and confirm it finishes successfully. If it still fails, review the new log entries with support before changing any more rules.
