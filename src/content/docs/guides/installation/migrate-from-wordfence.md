---
title: "Migrate from Wordfence"
---

Use this reference to compare Wordfence features with ShieldPRO. Settings and exceptions can have different effects. Back up the files and database, save your logs and test the switch on a staging site first. Keep a working administrator session and a recovery route while you check sign-in and critical services.

<a id="Wordfence-Feature-Firewall-QsX0I"></a>

## Wordfence Feature: Firewall

> 1.  **Wordfence**
> 
> Advanced Firewall Options > **Allowlisted IP addresses that bypass all rules**

> 1.  **ShieldPRO**
> 
> After verifying the address and confirming it needs a bypass, open **Investigate → IP Rules → [Create New IP Rule](/components/ip-blocking/investigate-ip-rules/)** and select **Add To Whitelist**.

* * *

> 2.  **Wordfence**
> 
> Advanced Firewall Options > **Allowlisted services (manual setting)**

> 2.  **ShieldPRO**
> 
> Shield can recognise requests from trusted services automatically. Test each service and check the logs for a block before adding an exception.
> 
> If you need to whitelist a specific service, you can always [reach out to us directly here](/start-here/getting-help/contact-shieldpro-support/).

* * *

> 3.  **Wordfence**
> 
> Advanced Firewall Options > **Firewall Rules**

> 3.  **ShieldPRO**
> 
> Review the [built-in checks](/components/firewall/request-filtering-options/) under **Configure → Attacks → [Firewall rules](/components/firewall/firewall-overview/)**.

* * *

> 4.  **Wordfence**
> 
> Firewall Options > **Real-Time IP Blocklist**

> 4.  **ShieldPRO**
> 
> **Configure → Attacks → [CrowdSec](/components/bot-detection/crowdsec-integration/)** controls how Shield handles IPs on the CrowdSec blocklist.
> 
> Review blocked IPs under **Investigate → [IP Rules](/components/ip-blocking/investigate-ip-rules/)**.

* * *

> 5.  **Wordfence**
> 
> Brute Force Protection > **Enable brute force protection**

> 5.  **ShieldPRO**
> 
> **Configure → Login → Password guessing** controls how Shield handles failed logins. Set the **Offense Limit** under **Configure → Attacks → [Automatic IP blocking](/components/ip-blocking/bots-and-ips-overview/)**.

* * *

> 6.  **Wordfence**
> 
> Brute Force Protection > all **Password protection options**

> 6.  **ShieldPRO**
> 
> **Configure → Users → [Passwords](/components/users-and-sessions/)**

* * *

> 7.  **Wordfence**
> 
> Additional Options > **Prevent discovery of usernames through '/?author=N' scans, the oEmbed API, the WordPress REST API, and WordPress XML Sitemaps**

> 7.  **ShieldPRO**
> 
> **Configure → Login → Password guessing → [Block Username Fishing](/components/wordpress-apis/wordpress-obscurity-options/)** covers only the `?author=N` scans in this list.

* * *

> 8.  **Wordfence**
> 
> Additional Options > **Participate in the** **Real-Time Wordfence Security Network** (manual setting)

> 8.  **ShieldPRO**
> 
> Shield uses [ShieldNET](/components/general-settings/shieldnet/) for [threat intelligence](https://getshieldsecurity.com/blog/shieldnet-wordpress-network-threat-intelligence/). There's no equivalent participation switch.

* * *

> 9.  **Wordfence**
> 
> Rate Limiting > **Rate Limiting options**

> 9.  **ShieldPRO**
> 
> **Configure → Attacks → [Rate limiting](/components/firewall/traffic-rate-limiting/)**

* * *

> 10.  **Wordfence**
> 
> Rate Limiting > **Allowlisted 404 URLs**

> 10.  **ShieldPRO**
> 
> Shield has no setting for allowlisting 404 URLs. Don't copy these URLs into the [Request Path Whitelist](/components/ip-blocking/allow-request-paths/). It can also affect other requests and child paths.

* * *

> 11.  **Wordfence**
> 
> Allowlisted URLs > **Add Allowlisted URL/Param**

> 11.  **ShieldPRO**
> 
> Under **Configure → Attacks → Advanced options**, [**Whitelist Parameters**](/components/firewall/page-and-parameter-exceptions/) lets you exclude a blocked field from firewall checks on the affected page. Test the exception.

<a id="Wordfence-Feature-Scan-RdEpg"></a>

## Wordfence Feature: Scan

> 1.  **Wordfence**
> 
> **All Scans options & Results table**

> 1.  **ShieldPRO**
> 
> **Configure → [Scans](/components/scans/scans-overview/)**
> 
> Review [scan findings](/components/scans/guide-to-all-scans/) in the **Actions Queue**.

<a id="Wordfence-Section-Tools-xq8Cq"></a>

## Wordfence Section: Tools

> 1.  **Wordfence**
> 
> Tools > **Live Traffic options & Table**

> 1.  **ShieldPRO**
> 
> Use **Investigate → [Web Request Log](/components/logs/review-http-requests/)** for recorded requests. Check your [request logging settings](/components/logs/request-logging-overview/).
> 
> See **Investigate → [Live Traffic](/components/logs/live-traffic/)** for new requests.

* * *

> 2.  **Wordfence**
> 
> Audit Log > **Audit Log options & Logs Table**

> 2.  **ShieldPRO**
> 
> Open **Investigate → [WP Activity Log](/components/logs/review-site-activity/)** for recorded events. Check [log retention](/components/logs/#how-long-shield-keeps-logs) before you need evidence.

* * *

> 3.  **Wordfence**
> 
> **Whois Lookup (manual tool)**

> 3.  **ShieldPRO**
> 
> In **Investigate IP → Overview**, select **Query IP Whois** under **IP Identity**.
> 
> [Bot Or Not](https://getshieldsecurity.com/tools/bot-or-not/) and **Local Reputation** are separate from Whois.

* * *

> 4.  **Wordfence**
> 
> **Import/Export Options**

> 4.  **ShieldPRO**
> 
> **Configure → [Import / Export](/guides/import-export/)** transfers Shield settings. It can't import Wordfence settings.

* * *

> 5.  **Wordfence**
> 
> **Diagnostics**

> 5.  **ShieldPRO**
> 
> **Configure → [Debug Info](/components/tools/open-debug-info/)**

<a id="Wordfence-Feature-Login-Security-rs6kM"></a>

## Wordfence Feature: Login Security

> 1.  **Wordfence**
> 
> Two-Factor Authentication > **2FA apps**

> 1.  **ShieldPRO**
> 
> Users must enrol separately in [Shield 2FA](/components/login-protection/login-security-overview/). Test administrator sign-in and recovery before disabling Wordfence 2FA.

* * *

> 2.  **Wordfence**
> 
> Settings > **Allow remembering device for 30 days**

> 2.  **ShieldPRO**
> 
> **Configure → Users → Advanced options → [2FA Remember Me](/components/2fa/remember-me/)**

* * *

> 3.  **Wordfence**
> 
> Settings > **Disable XML-RPC authentication**

> 3.  **ShieldPRO**
> 
> Under **Configure → Attacks → XML-RPC and REST API**, [**Disable XML-RPC**](/components/wordpress-apis/xml-rpc-and-rest-api-settings/) blocks XML-RPC methods beyond sign-in. Check which integrations use XML-RPC before enabling it and test them afterwards.
> 
> **Configure → Attacks → Bot signals → [XML-RPC Access](/components/bot-detection/probing-bots/)** sets the response to XML-RPC requests separately.

* * *

> 4.  **Wordfence**
> 
> Settings > **WooCommerce integration**

> 4.  **ShieldPRO**
> 
> Under **Configure → Login → Bot protection on forms**, select [**WooCommerce**](/components/integrations/bot-checks-for-custom-forms/) in **User Forms Bot Detection**. This checks forms for bots. Set up 2FA separately.

* * *

> 5.  **Wordfence**
> 
> **2FA management shortcode**

> 5.  **ShieldPRO**
> 
> Use Shield's [**Custom 2FA Management Shortcode**](/components/2fa/embed-2fa-controls/)

* * *

> 6.  **Wordfence**
> 
> **reCAPTCHA**

> 6.  **ShieldPRO**
> 
> **Configure → Attacks → [silentCAPTCHA](/components/bot-detection/)**

* * *

> 7.  **Wordfence**
> 
> General > **Allowlisted IP addresses that bypass 2FA and reCAPTCHA**

> 7.  **ShieldPRO**
> 
> Avoid copying a login exception to the [IP bypass list](/components/ip-blocking/investigate-ip-rules/). It can exempt the address from other security checks too.

* * *

> 8.  **Wordfence**
> 
> Settings > **Delete Login Security tables and data on deactivation**

> 8.  **ShieldPRO**
> 
> Shield has no equivalent for deleting login data alone. **Leave Delete Plugin Settings off** under **Configure → Shield → Advanced options**. Deactivating Shield with it enabled can [erase local Shield data](/guides/installation/reset-shield-settings/), including logs, IP rules, sync records and every user's Shield 2FA details.

<a id="Wordfence-Global-Options-H1ckv"></a>

## Wordfence: Global Options

> 1.  **Wordfence**
> 
> **Wordfence License information section**

> 1.  **ShieldPRO**
> 
> **ShieldPRO License Management section**
>
> Please also read how to [activate your ShieldPRO license](/start-here/shieldpro/activate-a-license/).

* * *

> 2.  **Wordfence**
> 
> General Wordfence Options > **Update Wordfence automatically when a new version is released?**

> 2.  **ShieldPRO**
> 
> **Configure → Shield → Advanced options → [Self AutoUpdate](/components/general-settings/shield-automatic-updates/)**

* * *

> 3.  **Wordfence**
> 
> General Wordfence Options > **Where to email alerts option**

> 3.  **ShieldPRO**
> 
> **Reports → Reporting & Alerts Configuration → Email notifications → [Report Email](/components/reports/reports-overview/)**

* * *

> 4.  **Wordfence**
> 
> General Wordfence Options > **How does Wordfence get IPs?**

> 4.  **ShieldPRO**
> 
> **Configure → Shield → General → [IP Source](/components/general-settings/visitor-ip-detection/)**

* * *

> 5.  **Wordfence**
> 
> **Dashboard Notification Options**

> 5.  **ShieldPRO**
> 
> **Configure → Shield → General → [In your dashboard](/components/general-settings/shield-settings/) → Non-essential notices**

* * *

> 6.  **Wordfence**
> 
> **Email Alert Preferences (all options)**

> 6.  **ShieldPRO**
> 
> Under **Reports → Reporting & Alerts Configuration → Email notifications**, set the [**Security summary** schedule](/components/reports/reports-overview/) and choose a [**Security alerts** profile](/components/reports/alert-options/).

* * *

> 7.  **Wordfence**
> 
> Email Alert > **Alert me when someone with administrator access signs in**

> 7.  **ShieldPRO**
> 
> Under **Reports → Reporting & Alerts Configuration → Email notifications**, select **Customise alerts** and turn on [**Admin Login**](/components/users-and-sessions/login-notifications/).

See the [feature comparison](https://getshieldsecurity.com/compare/shield-vs-wordfence-premium/), [browse the knowledge base](/) or [contact Shield support](/start-here/getting-help/contact-shieldpro-support/).
