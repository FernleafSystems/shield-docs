---
title: "Migrate from Wordfence"
---

Use the comparisons below to decide which protections and exceptions you need in ShieldPRO. Shield can't import Wordfence settings, and similar options can have different effects. [Running Wordfence and Shield together](/guides/compatibility/wordfence/) can cause unpredictable results.

Test the whole switch on a staging site, which is a private copy of your site, before you change the live one.

## Switch the staging site first

1. Check that your licence lets you [use ShieldPRO on the staging site](/start-here/shieldpro/use-a-staging-or-test-site/). Back up the site's files and database, and save any Wordfence logs you need. Note the Wordfence settings and exceptions you want to recreate in Shield, because you won't see them in WordPress once Wordfence is deactivated. Confirm that another administrator or your host can help you [regain access](/guides/regain-access/regain-access-to-your-site/) if sign-in fails.
2. Sign in as an administrator and keep that session open until every check in step 10 passes. If a new sign-in fails, you can use the open session to fix the problem.
3. In Wordfence, open **Tools → Diagnostics**, expand the **Wordfence Firewall** section and find **WAF subdirectory installation**. If it says **Yes**, stop here and ask your host how to proceed. The site is using the firewall of another WordPress site in a parent folder, and deactivating Wordfence on this site won't turn that firewall off.
4. In Wordfence, check that both of these settings are off. Wordfence then keeps its data, so you can go back to it if needed.
   - [Delete Wordfence tables and data on deactivation](https://www.wordfence.com/help/advanced/remove-or-reset/) covers its main settings and data.
   - [Delete Login Security tables and data on deactivation](https://www.wordfence.com/help/login-security/) covers its login settings and two-factor authentication (2FA) records.
5. If you might delete Wordfence or its data later, check whether it uses [Extended Protection](https://www.wordfence.com/help/firewall/optimizing-the-firewall/), which runs its firewall before WordPress loads. If it does, open Wordfence's **Firewall Options** and select **Remove Extended Protection** while Wordfence is still active. This helps avoid PHP errors when you delete it.
6. If anyone signs in with a Wordfence passkey, make sure they know their WordPress password first. Wordfence passkeys stop working when you deactivate Wordfence, and [Shield passkeys](/components/2fa/passkeys-and-webauthn/) don't replace the password.
7. Deactivate Wordfence, but don't delete it yet. If prompted, choose **Keep all Wordfence tables and data**. Deactivating it turns off its firewall on this site, even if Extended Protection is still in place.
8. [Install and activate Shield](/start-here/basics/meet-shield-security/#Shield-Installation-Instructions-ZJBT_), then [activate your ShieldPRO license](/start-here/shieldpro/activate-a-license/). Check that **Shield Dashboard → Shield Pro License** shows **Licence Active**, then configure ShieldPRO using the [Setup Guide](/start-here/basics/open-the-guided-setup-wizard/) and the comparisons below.
9. If you use 2FA, set up [Shield 2FA](/components/login-protection/login-security-overview/) for your administrator account.
10. In a different browser, check that you can sign in as an administrator, including with 2FA if you use it. Also test a way to regain access if your usual sign-in fails, such as another administrator account or, if available, a [2FA backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/). Test critical services such as contact forms and payment integrations. On staging, use your payment provider's test mode so you don't make a real charge.

If a check fails, correct the problem on staging and repeat step 10. Keep Wordfence on the live site until every check passes.

## Switch the live site

1. Make a new backup of the live site's files and database, and save any Wordfence logs you need.
2. Repeat staging steps 2–10 on the live site, with these differences:
   - **Shield settings:** Use the settings that worked on staging. If your ShieldPRO plan includes file import and export, you can [copy them from staging to live](/guides/import-export/staging-to-live/). Importing overwrites the live site's Shield settings and can't be undone.
   - **Payments:** Don't turn on payment test mode. Ask your payment provider how to check live payments without making a real charge.
   - **2FA:** If you use it, set it up again because your staging setup doesn't carry over. Ask other users who need 2FA to [set up Shield 2FA too](#Wordfence-Feature-Login-Security-rs6kM).
   - **Regaining access:** You don't need to repeat this test if the same method is available on the live site. If you plan to rely on a backup code, [create a new one on the live site](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in).
3. Once every live check passes, you can leave Wordfence deactivated. Keep its data and your backup for as long as you might need to go back. Before you delete Wordfence, make sure you removed any Extended Protection from the live site when you repeated staging step 5. If you didn't, or you're not sure, don't delete Wordfence yet. Ask your host or Wordfence support to remove Extended Protection first.

## If a live check fails

If you can't fix the problem quickly, go back to Wordfence. Use your open administrator session and ask your host for help if you need it.

1. In Shield, open **Configure → Shield → Advanced options** and check that **Delete Plugin Settings** is off. If it's on, turn it off and save. Otherwise, deactivating Shield can erase its settings and data.
2. Deactivate Shield, then reactivate Wordfence. Your Wordfence settings and 2FA records should still be there because you kept both sets of data.
3. Check that the Wordfence firewall is on. If you removed Extended Protection, [set it up again](https://www.wordfence.com/help/firewall/optimizing-the-firewall/).
4. In a different browser, check that you can sign in as an administrator, then check your critical services again without making real charges.

Don't restore the backup just to go back to Wordfence. It can overwrite orders, posts and other changes made since the backup. If reactivating Wordfence doesn't work, ask your host to help before restoring anything.

<a id="Wordfence-Feature-Firewall-QsX0I"></a>

## Wordfence Feature: Firewall

> 1.  **Wordfence**
> 
> Advanced Firewall Options > **Allowlisted IP addresses that bypass all rules**

> 1.  **ShieldPRO**
> 
> After verifying the address and confirming it needs a bypass, open **Investigate → IP Rules → [Create New IP Rule](/components/ip-blocking/investigate-ip-rules/)** and select **Add To Whitelist**. Most of Shield's checks, including 2FA, [don't apply to whitelisted addresses](/components/ip-blocking/scope-of-ip-exceptions/).

* * *

> 2.  **Wordfence**
> 
> Advanced Firewall Options > **Allowlisted services**

> 2.  **ShieldPRO**
> 
> Shield can recognise requests from trusted services automatically. Test each service. If Shield blocks one, find the event in **Investigate → [WP Activity Log](/components/logs/review-site-activity/)**. For a **Firewall Block**, [exclude only the affected field](/components/firewall/page-and-parameter-exceptions/#add-an-exception). For any other block, [contact Shield support](/start-here/getting-help/contact-shieldpro-support/).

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
> **Configure → Login → Password guessing** controls how Shield handles failed logins. Set the **Offense Limit** under **Configure → Attacks → [Automatic IP blocking](/components/ip-blocking/bots-and-ips-overview/)**. Shield can count an offence when an IP address trips any of its defences, not just for failed logins. It blocks the address when the count reaches this limit.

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
> Additional Options > **Participate in the Real-Time Wordfence Security Network**

> 8.  **ShieldPRO**
> 
> [ShieldNET](/components/general-settings/shieldnet/) provides rules for scoring how likely a visitor is to be a bot, and risk information about IP addresses you check. Shield doesn't use that risk information to block visitors. ShieldPRO always sends ShieldNET usage statistics, such as event totals and most of Shield's settings, even if **Anonymous Usage Statistics** is off.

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
> Shield has no setting for allowlisting 404 URLs. Don't copy these URLs into the [Request Path Whitelist](/components/ip-blocking/allow-request-paths/). Requests to paths on that list can skip IP blocking and other checks, including login verification. An entry can also cover child paths.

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
> Use **Investigate → [Web Request Log](/components/logs/review-http-requests/)** for recorded requests. It [usually leaves out ordinary page views](/components/logs/request-logging-overview/#which-requests-are-recorded).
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
> **Whois Lookup**

> 3.  **ShieldPRO**
> 
> In **Investigate IP → Overview**, select **Query IP Whois** under **IP Identity**.

* * *

> 4.  **Wordfence**
> 
> **Import/Export Options**

> 4.  **ShieldPRO**
> 
> **Configure → [Import / Export](/guides/import-export/)** transfers Shield settings.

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
> Anyone who needs 2FA, including administrators, must enrol separately in [Shield 2FA](/components/login-protection/login-security-overview/) on the live site, unless you [enforce email 2FA](/components/2fa/enforce-email-2fa/) for their role. Keeping Wordfence's 2FA records doesn't enrol them in Shield. Check administrator sign-in before you close your open administrator session.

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
> Under **Configure → Attacks → XML-RPC and REST API**, [**Disable XML-RPC**](/components/wordpress-apis/xml-rpc-and-rest-api-settings/) blocks more than the Wordfence option. Wordfence blocks only XML-RPC requests that need a sign-in. Shield also blocks those that don't, such as pingbacks. [Check which apps and services use XML-RPC](/components/wordpress-apis/effects-of-disabling-xml-rpc/) before you turn it on and test them afterwards.
> 
> **Configure → Attacks → Bot signals → [XML-RPC Access](/components/bot-detection/probing-bots/)** is a separate setting. It controls how Shield responds to XML-RPC requests, from only logging them to blocking the IP address.

* * *

> 4.  **Wordfence**
> 
> Settings > **WooCommerce integration**

> 4.  **ShieldPRO**
> 
> Under **Configure → Login → Bot protection on forms**, select [**WooCommerce**](/components/integrations/bot-checks-for-custom-forms/) in **User Forms Bot Detection**. This only checks forms for bots. Shield 2FA is set up separately, under **Configure → Users → Two-factor authentication**, and also applies when customers sign in through WooCommerce's login form. You can [add 2FA controls to a customer page](/components/2fa/embed-2fa-controls/). See [2FA for WooCommerce customers](/components/integrations/woocommerce-protection/#Further-WooCommerce-Login-Protection-JTWgz).

* * *

> 5.  **Wordfence**
> 
> **Passkey/2FA management shortcode**

> 5.  **ShieldPRO**
> 
> Use Shield's [**Custom 2FA Management Shortcode**](/components/2fa/embed-2fa-controls/).

* * *

> 6.  **Wordfence**
> 
> **reCAPTCHA**

> 6.  **ShieldPRO**
> 
> Under **Configure → Login → Bot protection on forms**, select **Login** and **Register** in [**Protected Forms**](/components/login-protection/protected-forms/) to use silentCAPTCHA on the same forms as Wordfence's reCAPTCHA.
>
> Set how strictly Shield checks visitors under **Configure → Attacks → [silentCAPTCHA](/components/bot-detection/)**.

* * *

> 7.  **Wordfence**
> 
> General > **Allowlisted IP addresses that bypass 2FA, passkey requirements, and reCAPTCHA**

> 7.  **ShieldPRO**
> 
> Shield has no setting that exempts an IP address from login checks alone. Don't whitelist an address just to copy this exception, because [whitelisted addresses skip most of Shield's other checks too](/components/ip-blocking/scope-of-ip-exceptions/).

* * *

> 8.  **Wordfence**
> 
> Settings > **Delete Login Security tables and data on deactivation**

> 8.  **ShieldPRO**
> 
> Shield has no equivalent for deleting login data alone. Leave **Delete Plugin Settings** off under **Configure → Shield → Advanced options**. Deactivating Shield with it enabled can [erase local Shield data](/guides/installation/reset-shield-settings/), including logs, IP rules, sync records and every user's Shield 2FA details.

<a id="Wordfence-Global-Options-H1ckv"></a>

## Wordfence: Global Options

> 1.  **Wordfence**
> 
> **Wordfence License information section**

> 1.  **ShieldPRO**
> 
> **Shield Dashboard → Shield Pro License**. This is called **Upgrade to Shield Pro** until you [activate your ShieldPRO license](/start-here/shieldpro/activate-a-license/).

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

See the [Shield and Wordfence Premium feature comparison](https://getshieldsecurity.com/compare/shield-vs-wordfence-premium/) or [contact Shield support](/start-here/getting-help/contact-shieldpro-support/).
