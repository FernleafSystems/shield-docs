---
title: "Find your way around the dashboard"
---

Open Shield's **Dashboard** for an overview of your site's security: issues that need your attention, activity from the last 7 days and recent security events. While it's open, the sidebar also has **Live Monitor**, for watching activity and traffic while you work, and a link to manage your [ShieldPRO](/start-here/shieldpro/) license.

<a id="Search-Section-vS_Xl"></a>

## Search options

Use the search box at the top of the main sidebar menu to find settings, Shield's pages and tools, and IP addresses.

The **Search** tab under Configure finds only settings and the tools listed under Configure.

[![The Configure page with Shield's search box at the top of the sidebar, and the Search tab listing settings that match "email".](/downloads/41a412e82b476e5db88a.png)](/downloads/41a412e82b476e5db88a.png)

<a id="The-Main-Sidebar-Menu-TOjG6"></a>

## The Main Sidebar Menu

Use the sidebar to switch between the areas below. When you open **Actions Queue**, **Investigate** or **Configure**, its tools appear further down the sidebar.

<a id="Actions-Queue-vo__2"></a>

## Actions Queue

Start here when Shield alerts you to an issue. You can review and act on scan results, including vulnerabilities and malware. Scanning for vulnerabilities and malware needs [ShieldPRO](/start-here/shieldpro/).

-   **Fix now** - critical items.
-   **Review next** - items to check when you have time.
-   **Passing** - checks that found no problem.
-   **Not covered** - checks that are switched off or aren't included in your plan.

[![Actions Queue tabs: Fix now, Review next, Passing and Not covered, each with a count, and Run scans on the right.](/downloads/04ab79da2590ae3f6373.png)](/downloads/04ab79da2590ae3f6373.png)

<a id="Investigate-nAmHb"></a>

## Investigate

Use the tabs at the top of the page to look into a problem or see what's been happening on your site:

-   **Lookup** - find everything about one user, IP address, plugin or theme, or about WordPress core.
-   [**WP Activity Log**](/components/logs/review-site-activity/) - see what users, visitors and bots have done on your site.
-   [**Web Request Log**](/components/logs/review-http-requests/) - see details of the HTTP requests Shield has recorded.
-   [**IP Rules**](/components/ip-blocking/investigate-ip-rules/) (**Bots & IP Rules** in the sidebar) - see, add or remove blocked and whitelisted IP addresses.
-   [**User Sessions**](/components/users-and-sessions/manage-active-sessions/) - see who is logged in, and log users out.
-   [**Live Traffic**](/components/logs/live-traffic/) - watch requests as they arrive. Without ShieldPRO, you see only the requests Shield normally records.

<a id="Configure-_XpbH"></a>

## Configure

Tools marked (ShieldPRO) below need a paid plan, and some tabs include ShieldPRO options.

Use the tabs at the top of the page for these settings:

-   [**Shield**](/components/general-settings/shield-settings/) - control how Shield itself runs, including how it detects visitor IP addresses.
-   [**Security Admins**](/components/security-admin/security-admin-overview/) - use a separate PIN to protect Shield and key WordPress settings from other administrators.
-   [**Attacks** > Firewall rules](/components/firewall/firewall-overview/) - automatically block malicious requests sent to your site.
-   [**Attacks** > Automatic IP blocking, bot signals, silentCAPTCHA and CrowdSec](/components/ip-blocking/bots-and-ips-overview/) - detect malicious bots and visitors, and block them from the site.
-   [**Scans**](/components/scans/scans-overview/) - find changed WordPress core files and abandoned plugins. ShieldPRO can also check for malware, known vulnerabilities and changed plugin and theme files. You can [repair changed core files](/guides/scan-results/repair-core-files/) from the Actions Queue.
-   [**Login**](/components/login-protection/login-security-overview/) - add protections to your WordPress login forms.
-   [**Users**](/components/users-and-sessions/user-protection-overview/) - protect user accounts with 2-Factor Authentication, and control passwords, session duration and timeouts.
-   [**Spam**](/components/comment-spam/spam-protection-overview/) - block comment and contact form spam. Most form plugins need ShieldPRO for this.
-   [**Hardening** > Browser security headers](/components/http-headers/headers-overview/) - send HTTP headers that tell browsers how to handle your pages safely. Content Security Policy needs ShieldPRO.
-   [**Protection level**](/start-here/basics/choose-a-security-profile-beta/) - choose Light, Medium or Strong to set many options at once.

When Configure is open, these tools are in the sidebar:

-   [**Custom Rules Manager** and **New Custom Rule**](/components/custom-rules/) (ShieldPRO) - create and manage your own security rules.
-   [**Site Lockdown**](/components/tools/site-lockdown/) (ShieldPRO) - block all access to the site except from whitelisted IP addresses.
-   [**Import / Export**](/guides/import-export/) (ShieldPRO) - back up Shield's settings or copy them between sites.
-   [**White Label**](/components/tools/set-up-white-labelling/) (ShieldPRO) - replace Shield's name, links and logos with your own on client sites.
-   [**Hide Login**](/components/login-protection/hide-the-login-page/) - move the WordPress login page to an address you choose.
-   [**Integrations**](/components/integrations/) (ShieldPRO) - connect Shield to MainWP, or let Shield turn on its bot and spam checks automatically when it finds a supported third-party plugin on your site. Both are off by default.
-   [**Setup Guide**](/start-here/basics/open-the-guided-setup-wizard/) - choose a protection level and set up key features step by step.
-   [**Debug Info**](/components/tools/open-debug-info/) - check your setup, or find the details support asks for.

## Reports

View saved reports and see security trends over time. To [choose which reports and alerts Shield emails you](/components/reports/reports-overview/), open **Reports → Reporting & Alerts Configuration → Email notifications**.
