---
title: "Meet Shield Security"
---

Shield Security is a WordPress security plugin that blocks common attacks and shows you problems that need your attention. This reduces the risk of being hacked, which can lock you out of your site, expose client data, deface your website or take it offline, or lead Google to penalise it.

The free version is available from [the WordPress plugin repository](https://wordpress.org/plugins/wp-simple-firewall/). [ShieldPRO](#What-is-the-ShieldPRO-enBKP) is a paid upgrade that adds more features.

<a id="Shield-Plugin-Compatibility-h2UJz"></a>

## **Shield Plugin Compatibility**

Using multiple WordPress security plugins may have unpredictable results. See [how Shield works with other plugins](/guides/compatibility/), including Wordfence, Sucuri and Jetpack.

<a id="Shield-Installation-Instructions-ZJBT_"></a>

## **Shield Installation Instructions**

1.  In WordPress, go to **Plugins > Add Plugin**.
2.  Search for **Shield Security**.
3.  Click **Install Now**, then **Activate**.

**Shield Security** appears in the WordPress menu, or **Shield Security PRO** if you're running ShieldPRO.

To install from a .zip file instead, [download it from WordPress.org](https://wordpress.org/plugins/wp-simple-firewall/). Go to **Plugins > Add Plugin > Upload Plugin**, choose the file and click **Install Now**, then activate the plugin.

<a id="What-is-the-Shield-Guided-Setup-Wizard-KsiDg"></a>
<a id="what-is-the-shield-guided-setup-wizard"></a>

## **Set up Shield**

Once you activate Shield, it starts protecting your site with its default settings. Every site has different needs, so some features stay off until you turn them on.

To choose a protection level and set up key features, use the [Setup Guide](/start-here/basics/open-the-guided-setup-wizard/). You can also read [Getting started with Shield](https://getshieldsecurity.com/getting-started-guide/) on our website.

<a id="ShieldPRO-License-Activation-Nk5gm"></a>

## **ShieldPRO License Activation**

[Install the free version](#Shield-Installation-Instructions-ZJBT_) first, then [activate your ShieldPRO license](/start-here/shieldpro/activate-a-license/).

<a id="Integrations-ibFmp"></a>

## **Integrations**

With ShieldPRO, Shield can integrate with 3rd party plugins, such as [MainWP](https://getshieldsecurity.com/blog/new-shield-security-extension-mainwp/). Integrations are off by default.

ShieldPRO can also use [silentCAPTCHA](#How-to-use-silentCAPTCHA-AntiBot-system-to-detect-Bots-GUIiG) to protect supported 3rd party contact, login and registration forms against bots. If you turn on [Auto-Integrations](/components/integrations/automatic-integrations/), Shield turns on these checks for the supported plugins it finds.

<a id="How-to-activate-and-temporarily-deactivate-Shield-plugin-Jk2Js"></a>
<a id="how-to-activate-and-temporarily-deactivate-shield-plugin"></a>

## **Turn off Shield's protection temporarily**

To turn off all protection while keeping the plugin activated, go to **Configure > Shield > Advanced options** in the Shield sidebar and turn off **Enable Shield Security Protection**. With ShieldPRO, it's called **Enable Shield Security PRO Protection**. Select **Save changes**. Turn it back on the same way.

<a id="Security-zones-sections--tools-and-their-purpose-fkiCl"></a>

## **Introduction to the Shield features and tools**

<a id="Sections-Wn3MQ"></a>

### Sections

-   [**Dashboard**](/start-here/basics/find-your-way-around-the-dashboard/) - see issues that need your attention and recent security events, and manage your [**ShieldPRO**](/start-here/shieldpro/) license.
-   **Actions Queue** - act on scan results, including vulnerabilities and malware.
-   [**Shield settings**](/components/general-settings/shield-settings/) (Configure > Shield) - general settings that apply across the whole plugin.

<a id="Security-Zones-FFDN-"></a>

### Security Zones

In the Shield sidebar, open **Configure**, then use the tabs at the top of the page to set up:

-   [Security Admins](/components/security-admin/security-admin-overview/) - set a PIN that administrators need to open Shield or change key WordPress settings.
-   [Attacks > Firewall rules](/components/firewall/firewall-overview/) - a web application firewall (WAF) that automatically blocks malicious requests and data sent to your site.
-   [Attacks > Bot signals and Automatic IP blocking](/components/ip-blocking/bots-and-ips-overview/) - detect malicious bots and visitors, and block them from accessing the site.
-   [Scans](/components/scans/scans-overview/) - find changed WordPress core files and abandoned plugins. ShieldPRO also finds malware, known vulnerabilities, and changed plugin and theme files. You can [repair changed core files](/guides/scan-results/repair-core-files/) from the Actions Queue.
-   [Login](/components/login-protection/login-security-overview/) - add protections to your WordPress login forms.
-   [Users](/components/users-and-sessions/user-protection-overview/) - protect user accounts with 2-Factor Authentication, and control passwords, session duration and timeouts.
-   [Spam](/components/comment-spam/spam-protection-overview/) - block comment and contact form spam. Most form plugins need ShieldPRO for this.
-   [Hardening > Browser security headers](/components/http-headers/headers-overview/) - send HTTP headers that tell browsers how to handle your pages safely. Content Security Policy requires ShieldPRO.

<a id="Tools-xB8kS"></a>

### Tools

In the Shield sidebar, open **Investigate** to use:

-   **Lookup** - find everything about one user, IP address, plugin or theme, or about WordPress core.
-   <a id="How-to-analyse-and-manage-whitelisted--blacklisted-IPs-0rwFV"></a><a id="how-to-analyse-and-manage-whitelisted--blacklisted-ips"></a>[**Bots & IP Rules**](/components/ip-blocking/investigate-ip-rules/) - view and manage blocked and whitelisted IP addresses.
-   <a id="How-to-monitor-your-site-activities--PDVFg"></a><a id="how-to-monitor-your-site-activities"></a>[**WP Activity Log**](/components/logs/review-site-activity/) - see what users, visitors and bots have done on your site, or look into why someone was blocked.
-   <a id="How-to-monitor-your-site-traffic-0IYGB"></a><a id="how-to-monitor-your-site-traffic"></a>[**Web Request Log**](/components/logs/review-http-requests/) - view details of HTTP requests Shield recorded on your site.
-   [**Live Traffic**](/components/logs/live-traffic/) - watch requests as they reach your site. ShieldPRO can record every request. Without it, you see only the requests Shield normally records.
-   [**User Sessions**](/components/users-and-sessions/manage-active-sessions/) - view and manage current user sessions on the site.

<a id="Other-configuration-sections--reports-G79rY"></a>

### Additional Shield features

When **Configure** is open, the Shield sidebar also lists:

-   [**Custom Rules Manager**](/components/custom-rules/) (ShieldPRO) - view, edit and remove custom security rules.
-   [**Site Lockdown**](/components/tools/site-lockdown/) (ShieldPRO) - block all access to the site except from IPs on the bypass/white list.
-   [**Import / Export**](/guides/import-export/) (ShieldPRO) - set up your site by importing settings from another site or a backup.
-   <a id="White-Label-ooBLO"></a><a id="white-label"></a>[**White Label**](/components/tools/set-up-white-labelling/) (ShieldPRO) - rename and re-brand Shield on your client sites.
-   [**Hide Login**](/components/login-protection/hide-the-login-page/) - move the login page to an address you choose, and hide the admin area from anyone who isn't signed in.
-   [**Integrations**](/components/integrations/) (ShieldPRO) - connect Shield to MainWP, or let Shield turn on its bot and spam checks automatically when it finds a supported 3rd party plugin on your site.
-   [**Setup Guide**](/start-here/basics/open-the-guided-setup-wizard/) - walks you through choosing a protection level and other options to get started.
-   [**Debug Info**](/components/tools/open-debug-info/) - check the plugin's state and your site's configuration.

<a id="Reports-1zCZ7"></a>

### Reports

In the Shield sidebar, open **Reports** to review security reports, manage delivery settings, and chart security trends. Read more about [security reports and alerts](/components/reports/).

<a id="ShieldBACKUPS-1Xvx8"></a>

## **ShieldBACKUPS**

[ShieldBACKUPS](https://getshieldsecurity.com/backups/) makes automatic, off-site backups of your WordPress files and database, so you can recover your site after a disaster. It needs ShieldPRO on the Plus plan. See the [ShieldBACKUPS guides](/components/shieldbackups/) to get started.

<a id="Security-Admin-PIN-TzR9J"></a>

## **Security Admin PIN**

Security Admin uses a separate PIN to protect Shield from other administrators. It's off until you [set a PIN](/components/security-admin/turn-security-admin-on-or-off/).

Once it's on, administrators need the PIN to open Shield or change key WordPress settings, unless they're listed as a [persistent Security Admin](/components/security-admin/persistent-security-admins/) (ShieldPRO) or connect from a whitelisted IP address.

**Important**: If you forget the PIN, you could lock yourself out of Shield. If that happens, [recover your Security Admin PIN](/guides/regain-access/recover-a-forgotten-security-admin-pin/).

To change the PIN, go to **Configure > Security Admins > Security Admin**, then enter and confirm a new one. Leaving the PIN fields empty keeps the current PIN. To switch Security Admin off, [use **Disable Security Admin**](/components/security-admin/disable-a-known-pin/).

For more background, read [our blog article about Security Admin](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-2-security-admin/).

<a id="How-to-use-silentCAPTCHA-AntiBot-system-to-detect-Bots-GUIiG"></a>
<a id="how-to-use-silentcaptcha-antibot-system-to-detect-bots"></a>

## **What is silentCAPTCHA?**

[silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) is Shield's own bot-detection technology. It tells bad bots apart from people and good bots, without interrupting visitors with a CAPTCHA or other challenge.

The free version can protect WordPress's own login, registration, lost password and comment forms. By default, it checks only the login form. ShieldPRO can also protect many 3rd party contact, login and registration forms.

<a id="What-is-the-Shield-Security-plugin-badge-kewoD"></a>

## **What is the Shield Security plugin badge?**

The badge is an optional way to promote Shield to your visitors. It's off by default. If you [turn on the plugin badge](/components/general-settings/plugin-badge/), a small badge with the Shield logo and a link to further information appears in the bottom-left corner of your website.

<a id="What-is-the-ShieldPRO-enBKP"></a>

## **What is the ShieldPRO?**

ShieldPRO adds features for businesses and professionals, and makes it easier to manage security across all your sites. [Compare the free version and ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) to see the extra features.

To read more or buy ShieldPRO, [visit the Shield Security website](https://getshieldsecurity.com/).

<a id="bottom-line"></a>

## **Get help and keep in touch**

-   [Help Center](/) - search all our guides.
-   [ShieldPRO support](/start-here/getting-help/contact-shieldpro-support/) - contact us for help if you're a ShieldPRO member.
-   [WordPress.org support forum](https://wordpress.org/support/plugin/wp-simple-firewall/) - ask for help with the free version.
-   [Shield Security Facebook group](https://www.facebook.com/groups/2057733247774642/) - join other Shield users.
-   [Shield blog](https://getshieldsecurity.com/blog/) - read news and articles.
-   [User reviews](https://wordpress.org/support/plugin/wp-simple-firewall/reviews/) - see what other users say about Shield.
