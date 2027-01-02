---
title: "First steps after upgrading to Pro"
---

## Activate Pro on your site

Open the Shield Dashboard on your site. If Shield's sidebar shows **Shield Pro License**, Pro is on. If you've copied the site or changed its URL, first [check the license for the current URL](/start-here/shieldpro/activate-a-license/#check-the-license-on-your-site), because Shield can still show Pro as on from the old URL. Then [choose your Pro features](#choose-your-pro-features).

If the sidebar shows **Upgrade to Shield Pro** instead, [activate your Pro license](/start-here/shieldpro/activate-a-license/#How-to-activate-your-Pro-license-jpqmd).

## Choose your Pro features

Review the main [Pro features](/start-here/shieldpro/compare-shieldpro-features/) below and turn on the ones you want. Some depend on which ShieldPRO plan you have. In **Shield → Configure**, anything marked **Pro only** or **Upgrade Required** isn't included in your plan.

If you're not sure where to start, select more [File Scan Areas](/components/scans/scan-areas/). By default, Shield's file scanner only checks WordPress core files.

Routes in the table start in Shield's main menu.

| WHERE TO FIND IT | PRO FEATURE | WHAT IT DOES |
| --- | --- | --- |
| [**Configure > Integrations**](/components/integrations/) | [**Shield Security extension for MainWP**](https://getshieldsecurity.com/blog/new-shield-security-extension-mainwp/) | Manage Shield on your sites from within MainWP. You don't need to install a separate extension for MainWP. The MainWP server and every child site need an active ShieldPRO license.<br>[MainWP guide](/components/integrations/mainwp/) |
| [**Configure > Spam > Contact forms**](/components/integrations/) | [**SPAM detection for contact forms**](/components/integrations/protect-a-contact-form/) | Check contact forms for bot SPAM. Select the form providers you use. [Easy Form Builder](/components/integrations/easy-form-builder/) and [Everest Forms](/components/integrations/everest-forms/) don't need ShieldPRO. |
| [**Configure > Login > Bot protection on forms**](/components/integrations/) | [**AntiBot - Custom User Forms**](/components/integrations/bot-checks-for-custom-forms/) | Detect bots on login, registration, lost password or checkout forms added by other plugins, such as WooCommerce. Select the plugins you use. Forms that use [WordPress's standard process](/components/login-protection/custom-login-forms/) don't need ShieldPRO. |
| **No setting needed** | [**WP-CLI**](https://getshieldsecurity.com/blog/wp-cli-support-shield-security/) | Perform many common Shield actions from the command line, if your plan includes WP-CLI.<br>[WP-CLI commands](/guides/developer-guides/use-wp-cli-commands/) |
| **Configure > Import / Export** | [**Import/Export**](/guides/import-export/network-sync/) | Use Network Sync to share Shield settings from 1 site with your other sites automatically. Every site needs a plan that includes it. You can exclude settings you don't want imported. |
| [**Configure > Shield > Advanced options**](/components/general-settings/) | [**Beta Access**](/components/general-settings/beta-access/) | Get beta versions of Shield as updates. Only use this on non-critical sites, and if you're comfortable with bugs. |
| [**Configure > Security Admins > Security Admin**](/components/security-admin/security-admin-overview/) | [**Persistent Security Admins**](/components/security-admin/persistent-security-admins/) | Enter the usernames of administrators who don't need the Security Admin PIN to open Shield or change what it protects. |
| [**Configure > Shield > Advanced options**](/components/general-settings/) | [**Run In MU Mode**](/guides/installation/run-shield-as-a-must-use-plugin/) | Run Shield as a must-use (MU) plugin to prevent accidental deactivation. |
| [**Configure > White Label**](/components/tools/set-up-white-labelling/) | [**White Label**](/components/tools/set-up-white-labelling/) | Replace Shield's name and branding with your own on client sites. |
| [**Configure > Attacks > Automatic IP blocking**](/components/ip-blocking/bots-and-ips-overview/) | [**User Auto Unblock**](/components/ip-blocking/visitor-self-unblocking/) | Let visitors unblock themselves after an automatic block, with a checkbox on the block page or, if they're logged in, an emailed link. |
| [**Configure > Attacks > Advanced options**](/components/ip-blocking/bots-and-ips-overview/) | [**Request Path Whitelist**](/components/ip-blocking/allow-request-paths/) | List request paths that never trigger an [offense](/components/ip-blocking/offence-limit/), which can lead to a block. Requests to them also bypass most of Shield's other checks, including IP blocking and login verification. |
| [**Configure > Attacks > CrowdSec**](/components/ip-blocking/bots-and-ips-overview/) | [**CrowdSec Integration**](https://getshieldsecurity.com/blog/crowdsec-partnership/) | Choose how Shield blocks IP addresses on CrowdSec's list of malicious IPs.<br>Available on every plan. ShieldPRO updates the list about every 2 hours instead of about once a week.<br>[CrowdSec guide](/components/bot-detection/crowdsec-integration/) |
| [**Configure > Scans > File scanning**](/components/scans/scans-overview/) | [**File Scan Areas**](/components/scans/scan-areas/) | Choose which areas of your site to scan.<br>WordPress core files can be scanned on every plan. ShieldPRO adds plugins, themes, the wp-content directory and the WP root directory, plus a scan of PHP files for malware. |
| [**Configure > Scans > File scanning**](/components/scans/scans-overview/) | [**Automatic File Repair**](/guides/scan-results/repair-core-files/#How-to-access-the-Automatic-File-Repair-options-8LJxz) | After scheduled scans, Shield tries to replace changed files, and missing WordPress core files, with the WordPress.org originals. You can turn it on for WordPress core, and for plugins and themes installed from WordPress.org. It doesn't delete extra files, even if they're malware. |
| [**Configure > Scans > Critical File Locker**](/components/scans/scans-overview/) | [**File Locker**](https://getshieldsecurity.com/blog/shieldpro-feature-file-locker/) | Get alerts when important WordPress files you choose, such as `wp-config.php`, are changed. You can then compare versions and restore the saved copy if needed. No files are selected by default.<br>[File Locker guide](/components/scans/file-locker/) |
| [**Configure > Scans > Advanced options**](/components/scans/scans-overview/) | [**Scan Exclusions**](/components/scans/exclude-files-and-folders/) | List files and folders that the file scanner should skip. |
| [**Configure > Scans > Vulnerable and abandoned plugins**](/components/scans/scans-overview/) | [**Vulnerability Scanner**](/components/scans/vulnerability-scanner/) | Check your plugins and active theme for known vulnerabilities. You can also have vulnerable plugins updated automatically. |
| [**Configure > Scans > File scanning**](/components/scans/scans-overview/) | [**Daily Scan Frequency**](/components/scans/daily-frequency/) | Run automatic scans up to 24 times a day. |
| [**Configure > Users > Advanced options**](/components/users-and-sessions/user-protection-overview/) | [**Multi-Factor By-Pass (Remember Me)**](/components/2fa/remember-me/) | Let users skip 2FA for a set number of days after a successful 2FA login, on the same browser and IP address. |
| [**Configure > Users > Two-factor authentication**](/components/users-and-sessions/user-protection-overview/) | [**Enable Auto-Login Links**](/components/2fa/email-auto-login-links/) | Add a link to 2FA emails that logs users in without entering the code. |
| [**Configure > Users > Two-factor authentication**](/components/users-and-sessions/user-protection-overview/) | [**Allow Any User**](/components/2fa/let-users-manage-email-2fa/) | Let any user turn on 2FA by email for their own account. |
| [**Configure > Users > Two-factor authentication**](/components/users-and-sessions/user-protection-overview/) | [**Allow Passkeys**](https://getshieldsecurity.com/blog/passkeys-wordpress-login/) | Let users register passkeys and FIDO2-compatible devices as a second check when they log in.<br>[Passkeys guide](/components/2fa/passkeys-and-webauthn/) |
| [**Configure > Users > Passwords**](/components/users-and-sessions/user-protection-overview/) | [**Password Policies**](/components/users-and-sessions/) | Set rules for users' passwords, including those of Security Admins.<br>Blocking pwned passwords (ones exposed in data breaches) is available on every plan. ShieldPRO adds minimum strength, password expiration and applying policies to existing users.<br>[Apply policies at login](/components/users-and-sessions/apply-policies-at-login/) |
| [**Configure > Login > Sign-up checks**](/components/login-protection/login-security-overview/) | [**User Registration**](https://getshieldsecurity.com/blog/block-wordpress-spam-user-registrations/) | Test the email address of each new registration, and choose what happens if it's invalid.<br>[Registration spam guide](/components/users-and-sessions/registration-spam/) |
| [**Configure > Users > Suspended accounts**](/components/users-and-sessions/user-protection-overview/) | [**User Suspension**](https://getshieldsecurity.com/blog/block-inactive-wordpress-users/) | Stop users from logging in by suspending their accounts manually, or automatically when an account is idle or its password has expired.<br>[Account suspension guides](/components/users-and-sessions/) |
| [**Investigate > Live Traffic**](/components/logs/request-logging-overview/) | [**Live Traffic**](/components/logs/live-traffic/) | Temporarily log every request that reaches WordPress, to watch site activity or debug issues. Pages served from a cache or CDN may not appear. |
| [**Configure > Attacks > Rate limiting**](/components/firewall/firewall-overview/) | [**Traffic Rate Limiting**](https://getshieldsecurity.com/blog/shield-rate-limiting-protection-wordpress/) | Set how many requests an IP address can make within a certain time. If the visitor isn't logged in, each request over the limit adds an offense, which can lead to a block.<br>[Rate limiting guide](/components/firewall/traffic-rate-limiting/) |
| [**Configure > Spam > Advanced options**](/components/comment-spam/spam-protection-overview/) | [**Trusted User Roles**](/components/comment-spam/registered-user-comments/) | Choose user roles whose comments aren't checked for SPAM. |
| [**Configure > Scans > Vulnerable and abandoned plugins**](/components/scans/scans-overview/) | [**Update Delay**](/components/scans/update-delay/) | Wait a set number of days before automatic core, plugin and theme updates install, in case a new release causes problems. Plugins flagged as vulnerable don't wait if **Automatic Updates** is on under **Vulnerability Scanner**. |
| [**Configure > Hardening > Content Security Policy**](/components/http-headers/headers-overview/) | [**Manual CSP Rules**](/components/http-headers/content-security-policy/) | Add Content Security Policy (CSP) rules, which control what content browsers can load on your site. |
| [**Configure > Users > Two-factor authentication**](/components/users-and-sessions/user-protection-overview/) | [**SureSend Email**](/components/integrations/suresend/) | Send administrators' 2FA codes through Shield's own email service, to help them arrive more reliably. It isn't used for any other emails. |
| [**Configure > Users > Two-factor authentication**](/components/users-and-sessions/user-protection-overview/) | [**Yubikey multiple keys**](/components/2fa/register-a-yubikey/) | Add as many YubiKeys to your account as you'd like. The free version allows one per user. |
| [**Configure > Custom Rules Manager**](https://getshieldsecurity.com/blog/wordpress-security-diy-with-shields-custom-rules-builder/) | [**Security Rules Builder**](/components/custom-rules/) | Create, view or edit your own security rules. |
| [**Reports > Reporting & Alerts Configuration > Email notifications**](/components/reports/alert-options/) | [**Security Alerts**](/components/reports/alert-options/) | Get emails about security events and new scan findings.<br>Some alerts are available on every plan. ShieldPRO adds alerts for admin account changes, malware, vulnerabilities, File Locker changes, and changed plugin, theme and site root files. |
| **Shortcode** | [**Shield’s 2FA/MFA UI**](/components/2fa/embed-2fa-controls/) | Let logged-in users manage their own 2FA on your site's frontend. |
| **Custom templates** | [**Customise 2FA Email and Shield Pages**](/guides/templates/) | Change the 2FA code email and Shield pages, such as the pages visitors see when they're blocked. |

These don't need Pro: [bot behavior detection](/components/bot-detection/common-bot-behaviours/) (such as fake web crawlers and 404s), [2FA backup codes](/guides/regain-access/sign-in-with-a-2fa-backup-code/) (for when a user's usual 2FA method isn't available) and [IP rule and traffic log downloads](/components/logs/download-traffic-logs-and-ip-lists/).

<a id="ShieldBACKUPS-Add-On-ueM6C"></a>
<a id="shieldbackups-add-on"></a>

## ShieldBACKUPS

ShieldBACKUPS backs up your WordPress site so you can recover it after a disaster. It needs the [ShieldPRO Plus plan](https://getshieldsecurity.com/backups/). To find out more, read the [ShieldBACKUPS release article](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/).

<a id="Need-Help-zDDgk"></a>

## **Need Help?**

Search our [Help Center](/). If you're still stuck, see [how to contact support](/start-here/getting-help/contact-shieldpro-support/) or go straight to the [support page](https://getshieldsecurity.com/support/).

<a id="Interested-in-Affiliate-Rewards-For-Shield-Security-PRO-kfQ5y"></a>

## **Interested in Affiliate Rewards For Shield Security PRO?**

[Register for affiliate rewards](https://getshieldsecurity.com/blog/introducing-affiliate-rewards/), then turn on the [plugin badge](https://getshieldsecurity.com/blog/feature-plugin-badge/) on the sites you'd like to promote Shield from. Their badges will then use your referral link automatically.

You earn from your referrals for life, as long as you have at least 1 active license.
