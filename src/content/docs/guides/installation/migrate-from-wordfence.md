---
title: "Migrate from Wordfence"
---

Switching from Wordfence to Shield Security is straightforward and ensures your site remains protected.

This guide will walk you through a smooth migration from your existing Wordfence setup to ShieldPRO, highlighting the matching features and steps to ensure Shield is configured the same way, with links to helpdesk articles for easy implementation.

<a id="Wordfence-Feature-Firewall-QsX0I"></a>

## Wordfence Feature: Firewall

> 1.  **Wordfence**
> 
> Advanced Firewall Options > **Allowlisted IP addresses that bypass all rules**

> 1.  **ShieldPRO**
> 
> Bots & IP Rules > use the [**Create New IP Rule form**](/components/ip-blocking/investigate-ip-rules/) to add IP(s) to the bypass list

* * *

> 2.  **Wordfence**
> 
> Advanced Firewall Options > **Allowlisted services (manual setting)**

> 2.  **ShieldPRO**
> 
> **Shield automatically whitelists services** like Sucuri, Facebook, ManageWP, etc.
> 
> If you need to whitelist a specific service, you can always [reach out to us directly here](/start-here/getting-help/contact-shieldpro-support/).

* * *

> 3.  **Wordfence**
> 
> Advanced Firewall Options > **Firewall Rules**

> 3.  **ShieldPRO**
> 
> Firewall Zone > enable [**Request Firewall Options**](/components/firewall/request-filtering-options/)

* * *

> 4.  **Wordfence**
> 
> Firewall Options > **Real-Time IP Blocklist**

> 4.  **ShieldPRO**
> 
> Security Zones > configure [**Bots & IPs Zone options**](/components/ip-blocking/bots-and-ips-overview/)
> 
> Also [**use Bots & IP Rules tool**](/components/ip-blocking/investigate-ip-rules/) to review blocked IPs in the real-time.

* * *

> 5.  **Wordfence**
> 
> Brute Force Protection > **Enable brute force protection**

> 5.  **ShieldPRO**
> 
> Security Zones > configure [**Bots & IPs Zone options**](/components/ip-blocking/bots-and-ips-overview/)

* * *

> 6.  **Wordfence**
> 
> Brute Force Protection > all **Password protection options**

> 6.  **ShieldPRO**
> 
> Users Zone > configure [**Password Policies options**](/components/users-and-sessions/)

* * *

> 7.  **Wordfence**
> 
> Additional Options > **Prevent discovery of usernames through '/?author=N' scans, the oEmbed API, the WordPress REST API, and WordPress XML Sitemaps**

> 7.  **ShieldPRO**
> 
> Firewall Zone > configure [**WordPress Obscurity** **& API & XML-RPC options**](/components/firewall/firewall-overview/)

* * *

> 8.  **Wordfence**
> 
> Additional Options > **Participate in the** **Real-Time Wordfence Security Network** (manual setting)

> 8.  **ShieldPRO**
> 
> Shield automatically gathers and shares data through its [**ShieldNET: WordPress Network Threat Intelligence**](https://getshieldsecurity.com/blog/shieldnet-wordpress-network-threat-intelligence/).

* * *

> 9.  **Wordfence**
> 
> Rate Limiting > **Rate Limiting options**

> 9.  **ShieldPRO**
> 
> Firewall Zone > configure [**Rate Limiting options**](/components/firewall/traffic-rate-limiting/)

* * *

> 10.  **Wordfence**
> 
> Rate Limiting > **Allowlisted 404 URLs**

> 10.  **ShieldPRO**
> 
> Bots & IPs > Auto Blocking Rules > add URL(s) to the [**Request Path Whitelist field**](/components/ip-blocking/allow-request-paths/)

* * *

> 11.  **Wordfence**
> 
> Allowlisted URLs > **Add Allowlisted URL/Param**

> 11.  **ShieldPRO**
> 
> Firewall Zone > add parameter(s) to the [**Whitelist Parameters field**](/components/firewall/)

<a id="Wordfence-Feature-Scan-RdEpg"></a>

## Wordfence Feature: Scan

> 1.  **Wordfence**
> 
> **All Scans options & Results table**

> 1.  **ShieldPRO**
> 
> Scans Zone > [**configure all Scans options**](/components/scans/scans-overview/)
> 
> Also [**use Scans section**](/components/scans/guide-to-all-scans/) to review scan results.

<a id="Wordfence-Section-Tools-xq8Cq"></a>

## Wordfence Section: Tools

> 1.  **Wordfence**
> 
> Tools > **Live Traffic options & Table**

> 1.  **ShieldPRO**
> 
> Activity Logs > configure [**Request Logging options**](/components/logs/request-logging-overview/)
> 
> Also use [**Live HTTP Log Viewer**](/components/logs/live-traffic/) to view your site live traffic logs.

* * *

> 2.  **Wordfence**
> 
> Audit Log > **Audit Log options & Logs Table**

> 2.  **ShieldPRO**
> 
> Configure [**WP Activity Log options**](/guides/discontinued/activity-log-options/)
> 
> Also use [**WP Activity Log Viewer**](/components/logs/review-site-activity/) to view your site activity logs.

* * *

> 3.  **Wordfence**
> 
> **Whois Lookup (manual tool)**

> 3.  **ShieldPRO**
> 
> Use manual [**IP Info / Bot Or Not tool**](https://getshieldsecurity.com/tools/bot-or-not/)
> 
> This is also automatically integrated into IP Analysis dialog > [**ShieldNET IP Reputation Score**](/components/general-settings/shieldnet/).

* * *

> 4.  **Wordfence**
> 
> **Import/Export Options**

> 4.  **ShieldPRO**
> 
> Tools > configure [**Import/Export feature**](/guides/import-export/)

* * *

> 5.  **Wordfence**
> 
> **Diagnostics**

> 5.  **ShieldPRO**
> 
> Tools > review [**Debug Info**](/components/tools/open-debug-info/)

<a id="Wordfence-Feature-Login-Security-rs6kM"></a>

## Wordfence Feature: Login Security

> 1.  **Wordfence**
> 
> Two-Factor Authentication > **2FA apps**

> 1.  **ShieldPRO**
> 
> Login Security Zone > configure [**2FA: OTP & Passkeys options**](/components/login-protection/login-security-overview/)

* * *

> 2.  **Wordfence**
> 
> Settings > **Allow remembering device for 30 days**

> 2.  **ShieldPRO**
> 
> Login Security Zone > configure [**2FA Remember Me option**](/components/2fa/remember-me/)

* * *

> 3.  **Wordfence**
> 
> Settings > **Disable XML-RPC authentication**

> 3.  **ShieldPRO**
> 
> Firewall Zone > use [**Disable XML-RPC option**](/components/wordpress-apis/xml-rpc-and-rest-api-settings/)
> 
> Also [review XML-RPC Access setting](/components/bot-detection/probing-bots/) under the Bots & IPs Zone > Bot Actions.

* * *

> 4.  **Wordfence**
> 
> Settings > **WooCommerce integration**

> 4.  **ShieldPRO**
> 
> Tools > Integrations > 3rd Party User Forms Bot Checking > select [**WooCommerce**](/components/integrations/bot-checks-for-custom-forms/) from the list

* * *

> 5.  **Wordfence**
> 
> **2FA management shortcode**

> 5.  **ShieldPRO**
> 
> Use the Shield's [**Custom 2FA Management Shortcode**](/components/2fa/embed-2fa-controls/)

* * *

> 6.  **Wordfence**
> 
> **reCAPTCHA**

> 6.  **ShieldPRO**
> 
> Bots & IPs Zone > configure [**silentCAPTCHA AntiBot Technology options**](/components/bot-detection/)

* * *

> 7.  **Wordfence**
> 
> General > **Allowlisted IP addresses that bypass 2FA and reCAPTCHA**

> 7.  **ShieldPRO**
> 
> Bots & IP Rules > use [**Create New IP Rule form**](/components/ip-blocking/investigate-ip-rules/) to add IP(s) to the bypass list

* * *

> 8.  **Wordfence**
> 
> Settings > **Delete Login Security tables and data on deactivation**

> 8.  **ShieldPRO**
> 
> Dashboard > Plugin Defaults > use [**Delete Plugin Settings option**](/guides/installation/reset-shield-settings/)

<a id="Wordfence-Global-Options-H1ckv"></a>

## Wordfence: Global Options

> 1.  **Wordfence**
> 
> **Wordfence License information section**

> 1.  **ShieldPRO**
> 
> **ShieldPRO License Management section**
> 

> 
> Please also read how to [activate your ShieldPRO license](/start-here/shieldpro/activate-a-license/).

* * *

> 2.  **Wordfence**
> 
> General Wordfence Options > **Update Wordfence automatically when a new version is released?**

> 2.  **ShieldPRO**
> 
> Dashboard > Plugin Defaults > configure [**Self AutoUpdate option**](/components/general-settings/shield-automatic-updates/)

* * *

> 3.  **Wordfence**
> 
> General Wordfence Options > **Where to email alerts option**

> 3.  **ShieldPRO**
> 
> Reports > use [**Report Email option**](/components/reports/reports-overview/)

* * *

> 4.  **Wordfence**
> 
> General Wordfence Options > **How does Wordfence get IPs?**

> 4.  **ShieldPRO**
> 
> Dashboard > Plugin Defaults > select your IP source from the [**IP Source drop-down list**](/components/general-settings/visitor-ip-detection/)

* * *

> 5.  **Wordfence**
> 
> **Dashboard Notification Options**

> 5.  **ShieldPRO**
> 
> Dashboard > Plugin Defaults > enable/disable [**In-Plugin Notices option**](/components/general-settings/shield-settings/)

* * *

> 6.  **Wordfence**
> 
> **Email Alert Preferences (all options)**

> 6.  **ShieldPRO**
> 
> Reports > configure [**Alert, info & Instant Alerts options**](/components/reports/reports-overview/)

* * *

> 7.  **Wordfence**
> 
> Email Alert > **Alert me when someone with administrator access signs in**

> 7.  **ShieldPRO**
> 
> Users Zone > User Session Management > configure [**Admin Login Notification Email option**](/components/users-and-sessions/login-notifications/)

While we've highlighted equivalent features between Wordfence and Shield Security, it’s worth noting that Shield offers many additional features not available in Wordfence (r[eview the comparison list here](https://getshieldsecurity.com/compare/shield-vs-wordfence-premium/)). For a complete overview of Shield’s capabilities,

1.  explore the full feature set within the plugin or [visit our knowledge base here](/) ; or
2.  [reach out to us directly](/start-here/getting-help/contact-shieldpro-support/) ; we are available 24/7 for you.

  

**Note**: All attempts have been made to ensure the information provided is as accurate as possible. There may be unintentional errors in this and if this is the case, at any time we receive notice of a correction, the information will be updated as soon as possible.

This information was last updated: 12th December 2024.
