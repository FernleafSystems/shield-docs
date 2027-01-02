---
title: "Compare ShieldPRO features"
---

These features are available on every plan, including the free version:

- [ShieldNET](/components/general-settings/shieldnet/), the online service that supports Shield
- [Bot behavior detection](/components/bot-detection/common-bot-behaviours/), such as fake web crawlers and 404s
- [2FA backup codes](/guides/regain-access/sign-in-with-a-2fa-backup-code/), for when a user's usual two-factor authentication (2FA) method isn't available
- [IP rule and traffic log downloads](/components/logs/download-traffic-logs-and-ip-lists/)

The features below need [ShieldPRO](https://getshieldsecurity.com/). Some are partly available in the free version, as their descriptions note. Some also depend on which ShieldPRO plan you have. If ShieldPRO is active on your site, anything marked **Pro only** or **Upgrade Required** in **Shield → Configure** isn't included in your plan.

| PRO FEATURE | DESCRIPTION |
| --- | --- |
| [**Shield Security extension for MainWP**](https://getshieldsecurity.com/blog/new-shield-security-extension-mainwp/) | Manage Shield on your sites from within MainWP. You need an active ShieldPRO license on the MainWP server and every child site, but not a separate extension for MainWP.<br>[MainWP guide](/components/integrations/mainwp/) |
| [**SPAM detection for contact forms**](/components/integrations/protect-a-contact-form/) | Check submissions to supported contact form plugins for bot spam.<br>The checks for Easy Form Builder and Everest Forms also work with the free version. |
| [**AntiBot - Custom User Forms**](/components/integrations/bot-checks-for-custom-forms/) | Check login, registration, lost password or checkout forms from supported plugins, such as WooCommerce, for bots.<br>Forms that use WordPress's standard login, registration or lost password process can be checked on every plan. |
| [**WP-CLI**](https://getshieldsecurity.com/blog/wp-cli-support-shield-security/) | Perform many common Shield actions from the command line instead of the WordPress admin.<br>[WP-CLI commands](/guides/developer-guides/use-wp-cli-commands/) |
| [**Import/Export**](/guides/import-export/network-sync/) | Use Network Sync to share Shield settings from one site with your other sites automatically. Every site needs a plan that includes it. You can exclude settings you don't want to be imported. |
| [**Beta Access**](/components/general-settings/beta-access/) | Get beta versions of Shield as updates. Only use this on non-critical sites, and if you're comfortable with bugs arising. |
| [**Persistent Security Admins**](/components/security-admin/persistent-security-admins/) | Choose administrators who don't need the Security Admin PIN to change Shield's settings or anything else it protects. |
| [**Run In MU Mode**](/guides/installation/run-shield-as-a-must-use-plugin/) | Run Shield as a must-use (MU) plugin to prevent accidental deactivation. |
| [**White Label**](/components/tools/set-up-white-labelling/) | Replace Shield's name, links and logos with your own on client sites. |
| [**User Auto Unblock**](/components/ip-blocking/visitor-self-unblocking/) | Let visitors unblock themselves after an automatic block, with:<br>• A checkbox on the block page<br>• An email link, if they're logged in |
| [**Request Path Whitelist**](/components/ip-blocking/allow-request-paths/) | List request paths that never trigger an [offense](/components/ip-blocking/offence-limit/), which can lead to a block. Requests to them also bypass most of Shield's other checks, including IP blocking and login verification. |
| [**CrowdSec Integration**](https://getshieldsecurity.com/blog/crowdsec-partnership/) | Choose how Shield blocks IP addresses on CrowdSec's list of malicious IPs, including whether visitors can unblock themselves.<br>Available on every plan. ShieldPRO updates the list about every 2 hours instead of about once a week.<br>[CrowdSec guide](/components/bot-detection/crowdsec-integration/) |
| [**File Scan Areas**](/components/scans/scan-areas/) | Choose what Shield's file scans check.<br>WordPress core files can be scanned on every plan. ShieldPRO adds plugins, themes, the wp-content directory and the WP root directory, plus a scan of PHP files for malware. |
| [**Automatic File Repair**](/guides/scan-results/repair-core-files/#How-to-access-the-Automatic-File-Repair-options-8LJxz) | After scheduled scans, Shield tries to replace changed files, and missing WordPress core files, with the WordPress.org originals. You can turn it on for WordPress core, and for plugins and themes installed from WordPress.org. It doesn't delete extra files, even if they're malware. |
| [**File Locker**](https://getshieldsecurity.com/blog/shieldpro-feature-file-locker/) | Get alerts when important WordPress files you choose, such as `wp-config.php`, are changed. You can then compare versions and restore the saved copy if needed.<br>[File Locker guide](/components/scans/file-locker/) |
| [**Scan Exclusions**](/components/scans/exclude-files-and-folders/) | List files and folders that file scans should skip. |
| [**Vulnerability Scanner**](/components/scans/vulnerability-scanner/) | Check your plugins and active theme for known vulnerabilities.<br>You can also have vulnerable plugins updated automatically. |
| [**Daily Scan Frequency**](/components/scans/daily-frequency/) | Run scheduled scans up to 24 times a day instead of once. |
| [**Multi-Factor By-Pass (Remember Me)**](/components/2fa/remember-me/) | Let users skip 2FA for a set number of days after they complete it, on the same browser and IP address. |
| [**Enable Auto-Login Links**](/components/2fa/email-auto-login-links/) | Add a link to 2FA emails that logs users in without entering the code. |
| [**Allow Any User**](/components/2fa/let-users-manage-email-2fa/) | Let any user turn on 2FA by email for their own account. |
| [**Allow Passkeys**](https://getshieldsecurity.com/blog/passkeys-wordpress-login/) | Let users complete their login with a passkey or FIDO2-compatible device, after entering their password.<br>[Passkeys guide](/components/2fa/passkeys-and-webauthn/) |
| [**Password Policies**](/components/users-and-sessions/) | Set rules for users' passwords, including those of Security Admins.<br>Blocking pwned passwords (ones exposed in data breaches) is available on every plan. ShieldPRO adds minimum strength, password expiration and applying policies to existing users.<br>[Apply policies at login](/components/users-and-sessions/apply-policies-at-login/) |
| [**User Registration**](https://getshieldsecurity.com/blog/block-wordpress-spam-user-registrations/) | Check the email address of each new registration and choose what happens if it's invalid.<br>[Registration spam guide](/components/users-and-sessions/registration-spam/) |
| [**User Suspension**](https://getshieldsecurity.com/blog/block-inactive-wordpress-users/) | Stop users from logging in by suspending their accounts manually, or automatically when an account is idle or its password has expired.<br>[Account suspension guides](/components/users-and-sessions/) |
| [**Live Traffic**](/components/logs/live-traffic/) | Watch requests as they arrive, to monitor activity or debug issues. Shield temporarily logs every request that reaches WordPress. Pages served from a cache or CDN may not appear. |
| [**Traffic Rate Limiting**](https://getshieldsecurity.com/blog/shield-rate-limiting-protection-wordpress/) | Set how many requests an IP address can make within a period of time. If the visitor isn't logged in, each request over the limit counts as an offense, which can lead to a block.<br>[Rate limiting guide](/components/firewall/traffic-rate-limiting/) |
| [**Trusted User Roles**](/components/comment-spam/registered-user-comments/) | Choose user roles whose comments aren't checked for spam. |
| [**Update Delay**](/components/scans/update-delay/) | Wait a set number of days before automatic WordPress core, plugin and theme updates install, in case a new release has problems. Plugins flagged as vulnerable aren't delayed if you've turned on their automatic updates in the Vulnerability Scanner. |
| [**Manual CSP Rules**](/components/http-headers/content-security-policy/) | Add Content Security Policy (CSP) rules, which control what content browsers can load on your site. |
| [**SureSend Email**](/components/integrations/suresend/) | Send administrators' 2FA codes through Shield's own email service, to help them arrive more reliably. It isn't used for any other emails. |
| [**Yubikey multiple keys**](/components/2fa/register-a-yubikey/) | Add as many YubiKeys to your account as you'd like. The free version allows one per user. |
| [**Security Rules Builder**](/components/custom-rules/) | Create, view or edit your own custom security rules. |
| [**Shield’s 2FA/MFA UI**](/components/2fa/embed-2fa-controls/) | Use a shortcode to let logged-in users manage their 2FA on the frontend of your site, as they can in the WordPress admin area. |
| [**Customise 2FA Email and Shield Pages**](/guides/templates/) | Use custom templates to change the 2FA code email and Shield pages, such as the pages visitors see when they're blocked. |
| [**Security Alerts**](/components/reports/alert-options/) | Receive email alerts about security events and new scan findings.<br>Some alerts are available on every plan. ShieldPRO adds alerts for admin account changes, malware, vulnerabilities, File Locker changes, and changed plugin, theme and site root files. |
| **Exclusive Customer Support** | Get 1-to-1 technical support from our team. You can also [read reviews from Shield users](https://wordpress.org/support/plugin/wp-simple-firewall/reviews/). |
| [**Easy PRO Activation**](/start-here/shieldpro/activate-a-license/) | Activate ShieldPRO by adding your site's URL to your account. There's no license key to manage and no separate Pro plugin to install. |
| [**ShieldBACKUPS**](/components/shieldbackups/) | Automatic, [off-site backups](https://getshieldsecurity.com/backups/) of your WordPress files and database, so you can recover your site after a disaster. Requires the ShieldPRO Plus plan.<br>[ShieldBACKUPS release article](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/) |

<a id="How-to-upgrade-to-ShieldPRO-nHpaN"></a>

## **How to upgrade to ShieldPRO**

[Buy ShieldPRO](https://getshieldsecurity.com/pricing/) on our website, or [sign up for a free 14-day trial](https://getshieldsecurity.com/free-trial/) first. After you buy, [activate ShieldPRO on your site](/start-here/shieldpro/activate-a-license/).

<a id="Need-Help-QkakG"></a>

### **Need Help?**

If you have any questions, [visit our support page](https://getshieldsecurity.com/support/).

<a id="Interested-in-Affiliate-Rewards-For-Shield-Security-PRO-FnLzE"></a>

### **Interested in Affiliate Rewards For Shield Security PRO?**

[Register for affiliate rewards](https://getshieldsecurity.com/blog/introducing-affiliate-rewards/), then turn on the [plugin badge](https://getshieldsecurity.com/blog/feature-plugin-badge/) on the sites you'd like to promote Shield from. Shield adds your referral link to the badge automatically.

You earn from your referrals for life, as long as you have at least 1 active license.
