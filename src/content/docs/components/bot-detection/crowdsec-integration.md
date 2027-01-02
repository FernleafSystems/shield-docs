---
title: "CrowdSec integration"
---

Shield blocks visitors whose IP addresses are on [CrowdSec](https://www.crowdsec.net/)'s community blocklist of known malicious IPs. It also [reports suspicious activity, including visitors' IP addresses, to CrowdSec](#what-your-site-shares).

The integration is on by default on both the free version and ShieldPRO, and you don't need a CrowdSec account. To view security data from your sites in one place, you can link them to a free CrowdSec Console account. Add your [**CrowdSec Enroll ID**](/components/bot-detection/crowdsec-enrolment-id/) under **Shield → Configure → Attacks → Advanced options**.

<a id="CrowdSec-IP-Blocking-option-U7ZJ7"></a>

### CrowdSec IP Blocking option

Go to **Shield → Configure → Attacks → CrowdSec**. Open **Advanced options** only if you're adding an Enroll ID.

[![CrowdSec settings under Attacks, with Block Request With Ability To Auto-Unblock selected for CrowdSec IP Blocking.](/downloads/c915afd77772f504fbf1.jpg)](/downloads/c915afd77772f504fbf1.jpg)

1.  **Block Request With Ability To Auto-Unblock** (the default)
    
    Visitors can unblock their own IP address from the block page. CrowdSec updates then leave that IP unblocked until the original block was due to expire, or until CrowdSec takes the IP off its list. If CrowdSec lists the IP after that, the next update can block it again.
    
    **Note**: This only applies to CrowdSec blocks. Shield's own automatic blocks have a [separate auto-unblock option](/components/ip-blocking/visitor-self-unblocking/).

2.  **Block Request** - visitors can't unblock themselves
3.  **Disabled** - turns CrowdSec off entirely

We recommend the default, so that genuine visitors blocked by mistake can unblock themselves.

**Important**: Shield reports activity to CrowdSec with either blocking option. Selecting **Disabled** stops both the blocking and the reporting, and deletes the CrowdSec rules already on your site. If you turn CrowdSec back on, its list returns with the next update, which can take about a week on the free version.

Your [WP Activity Log](/components/logs/review-site-activity/) records requests blocked by CrowdSec rules and visitors who unblock themselves.

<a id="How-does-CrowdSec-integration-work-21bAA"></a>

## How does CrowdSec integration work?

### What your site shares

When a visitor triggers one of Shield's defenses, such as with a failed login, a request the firewall blocks or a spam comment, Shield reports it to CrowdSec, usually within minutes. It also reports visits to pages that don't exist (404s), unless [**404 Detect**](/components/bot-detection/probing-bots/) is set to **Disabled**. The report includes the visitor's IP address, the type of activity, when it happened and details of the request, such as the path and browser user agent.

A staging site normally shares activity and blocks listed IPs too. To stop both, set **CrowdSec IP Blocking** to **Disabled** on that site.

### How Shield uses CrowdSec's list

Shield downloads a list of IPs from CrowdSec's community IP reputation database and stores it on the site. It updates the list about once a week on the free version, and about every 2 hours with ShieldPRO. Exact times vary because updates rely on WordPress's scheduled tasks.

You can review these IPs under **Shield → Investigate → IP Rules**. Set the **Type** filter to **CrowdSec**.

A listed IP is blocked even if it has never visited your site before. [Whitelisted IPs](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD) aren't blocked.

CrowdSec's data sets when each block expires, and the table shows this under **Status**. Shield also removes a block sooner if an update says the IP is no longer on the list.

To [investigate an IP](/components/ip-blocking/investigate-ip-rules/), click it in the table.

For background on why Shield uses CrowdSec, read our [2022 partnership announcement](https://getshieldsecurity.com/blog/crowdsec-partnership/).

**Recommendation**: Leave these IPs blocked until they expire.

### If a genuine visitor is blocked

[Unblock the IP](/components/ip-blocking/investigate-ip-rules/#How-to-remove-your-IP-from-the-blocklistblacklist-lrJOd). Unlike when visitors unblock themselves, the next update can block it again if CrowdSec still lists it. To prevent that, [whitelist it](/components/ip-blocking/investigate-ip-rules/#How-to-add-IP-to-the-bypasswhitelist-WS8Xt), but only if you trust it, because this also lifts Shield's other restrictions.
