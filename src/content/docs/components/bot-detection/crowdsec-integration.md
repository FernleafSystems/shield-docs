---
title: "CrowdSec integration"
---

[CrowdSec](https://www.crowdsec.net/) is a global, open-sourced initiative created to combat the threat of malicious machines and bots. It gives us a head-start against malicious bots and lets us block IPs before our Shield plugin needs to perform any assessments.

There are 2 options available:

-   Under Configure > Attacks > CrowdSec > **CrowdSec IP Blocking** - how to handle requests from IPs found on CrowdSec blocklist
-   Under Configure > Attacks > Advanced options > [**CrowdSec Enroll ID**](/components/bot-detection/crowdsec-enrolment-id/) - CrowdSec instance enroll ID 

[![CrowdSec settings under Attacks show the blocking option that allows automatic unblocking.](/downloads/c915afd77772f504fbf1.jpg)](/downloads/c915afd77772f504fbf1.jpg)

Access to CrowdSec integration options

<a id="CrowdSec-IP-Blocking-option-U7ZJ7"></a>

### CrowdSec IP Blocking option

Under **CrowdSec IP Blocking,** you can configure how Shield should block requests from IP addresses found on CrowdSec's list of malicious IP addresses.

You may choose to

1.  Block request with the ability for visitors to auto-unblock
    
    **Note**: The auto-unblock here is CrowdSec's option and only applies if that IP is blocked because it's on the CrowdSec list.
    
2.  Block request with no ability to auto-unblock
3.  Disable CrowdSec entirely

To provide the greatest flexibility for your visitors in the case of false positives, select the option to block but with the ability for visitors to automatically unblock themselves.

**Important**: If you select #1 or 2, Shield will download a list of IPs from CrowdSec and store it on the site. If you select to disable CrowdSec, no downloads will be possible. 

There is also a [CrowdSec Instance Enroll ID option](/components/bot-detection/crowdsec-enrolment-id/).

The activities related to CrowdSec will be logged in your [WP Activity Log](/components/logs/review-site-activity/).

<a id="How-does-CrowdSec-integration-work-21bAA"></a>

## How does CrowdSec integration work?

With the CrowdSec integration enabled, Shield continues to track malicious visitors and then shares this information with CrowdSec, which ultimately then shares the data with other WordPress sites.

This is similar to our [ShieldNET’s IP Intelligence system](https://getshieldsecurity.com/blog/shieldnet-wordpress-network-threat-intelligence/).

To explain how it works in practice, we'll use an example. Let's say we configured it to block request with the ability for visitors to auto-unblock.

Shield will download a list of IPs from the CrowdSec's community IP reputation database and store it on the site. 

CrowdSec downloads the latest IPs once per day for premium, and once per week for free.

Shield doesn't add it to its own block list, it stores a separate list called "CrowdSec".

You can review them under Investigate > **IP Rules table**.

These IPs are blocked immediately, without having ever seen them before.

So, CrowdSec doesn't do any checking of Shield's IPs. It gives us a list of IPs it thinks Shield should also block. 

If the IP from the "CrowdSec" list is detected visiting that site, it's blocked.

IP listed in the "CrowdSec" list expires at 7 days, or if CrowdSec data says specifically when to expire them.

This auto expiration timeout is from CrowdSec itself. 

You can analyse an IP by using [IP Management and Analysis tool](/components/ip-blocking/investigate-ip-rules/) directly from within Investigate IP dialog. Just click an IP you want and it'll open up for you.

**Recommendation**: Best is not taking any action, just leave these potentially malicious IPs till they expire from the block list. In this way they'll not have a chance to even reach out your site.

For more information about CrowdSec integration in ShieldPRO, [read this blog article here](https://getshieldsecurity.com/blog/crowdsec-partnership/). 

> **Note**: ShieldPRO is required for CrowdSec integration. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
