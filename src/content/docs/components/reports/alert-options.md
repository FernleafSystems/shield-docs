---
title: "Alert options"
---

Shield can email you about security events and new scan findings. To choose which alerts you receive, go to **Reports → Reporting & Alerts Configuration → Email notifications** and find **Security Alerts**.

Select the **Essential**, **Recommended** or **Comprehensive** profile, or select **Customise alerts** to turn alerts on or off one by one. A profile replaces any individual choices you've made, and Shield shows what will change. Select **Save changes** to apply your choice.

[![Email notifications show the Recommended security alert profile and the changes it will make.](/downloads/d4bfa2e723512114c07e.jpg)](/downloads/d4bfa2e723512114c07e.jpg)

Alerts go to your **Report Email**, or to your WordPress administration email address if you leave it blank.

Scan alerts are sent after a scan, and most others as soon as Shield detects the event. **Admin Accounts** and File Locker alerts follow shortly after detection, or later if your site gets few visitors. On a new installation, Shield [holds scan, File Locker and hidden plugin alerts](/components/reports/reports-overview/#How-to-use-Report-Email-option-s9v6n) until you choose an address or 24 hours have passed, then sends them.

## Which alerts does each profile include?

**Recommended** is the default. It includes everything in **Essential**, and **Comprehensive** includes everything in **Recommended**.

| Alert | Emails you when | First included in | Requires ShieldPRO |
| --- | --- | --- | --- |
| **Potential malware** | A scan finds a file that may contain malware | Essential | Yes |
| **Vulnerable plugins or themes** | A scan finds a plugin or theme with a known vulnerability | Essential | Yes |
| <a id="How-the-FileLocker-Changes-option-works-JYvOJ"></a><a id="how-the-filelocker-changes-option-works"></a>**Changes to files protected by File Locker** | A file you protect with [File Locker](/components/scans/file-locker/) changes | Essential | Yes |
| **Hidden plugins** | A plugin is installed but hidden from the WordPress plugins list | Recommended | No |
| <a id="How-the-Shield-Deactivated-option-works-J3bpY"></a><a id="how-the-shield-deactivated-option-works"></a>**Shield Security Deactivated** | Someone deactivates Shield | Recommended | No |
| **Admin Accounts** | An administrator account changes | Recommended | Yes |
| **WordPress core and site root files** | A scan finds changed or missing WordPress core files, or files that aren't part of WordPress in its core folders or the site root | Recommended | Core files: No. Site root files: Yes |
| **Modified plugin files** | A scan finds changed plugin files | Recommended | Yes |
| **Modified theme files** | A scan finds changed theme files | Recommended | Yes |
| **Abandoned plugins** | A scan finds a WordPress.org plugin that hasn't been updated for more than 2 years | Comprehensive | No |
| **Admin Login** | An administrator logs in | Comprehensive | No |
| **Firewall Blocks** | The firewall blocks a request | None (turn on separately) | No |

Alerts about scan findings also need the matching scan turned on under **Configure → Scans**.

All three **Essential** alerts require [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/), so choosing that profile on the free version gives you no alerts.

## How the Firewall Blocks option works

Shield sends an email each time the firewall blocks a request.

**Important**: During a bot attack, this alert can fill your inbox, and your host could block your site from sending email.

No profile includes this alert, and applying a profile turns it off. To use it, select **Customise alerts** and turn on **Firewall Blocks**.

<a id="How-the-Admin-Accounts-option-works-lWYaA"></a>

## How the Admin Accounts option works

Shield alerts you to these changes:

-   Admin account added
-   Admin account deleted
-   Admin account demoted (e.g. demoted to Author role)
-   Non-Admin account promoted to Admin
-   Admin password changed
-   Admin email address changed

**Important**: An attacker with access to your WordPress database could add an administrator without triggering this alert. It can also miss roles changed with **Change role to…** on the WordPress Users screen, or by another plugin or script. If you think your site has been compromised, check its administrators under **Users** yourself.

[![Administrator changes email reporting a new grant of admin access and linking to the account review.](/downloads/35d6bf9766333a9561b9.jpg)](/downloads/35d6bf9766333a9561b9.jpg)

<a id="How-the-Cloaked-Plugins-option-works-SoQ8Q"></a>
<a id="how-the-cloaked-plugins-option-works"></a>

## How the Hidden plugins option works

As well as emailing you, Shield lists hidden plugins in the [Actions Queue](/start-here/basics/find-your-way-around-the-dashboard/#Actions-Queue-vo__2) and records them under **Investigate → WP Activity Log**. A hidden plugin isn't always malicious, so [review it before you act](/components/scans/detect-cloaked-plugins/).

<a id="how-the-potential-malware-detected-option-works"></a>
<a id="how-the-modified-plugin-files-option-works"></a>
<a id="how-the-modified-theme-files-option-works"></a>

## How scan alerts work

After a scan, Shield sends one email covering all the new findings you've chosen to be alerted to. It also shows how many earlier findings are still open. Review both new and earlier findings in the **Actions Queue**.

[![Scan alert email identifying a plugin file that may contain malware.](/downloads/16f8fc8eff9ccc2a84ce.jpg)](/downloads/16f8fc8eff9ccc2a84ce.jpg)

[![Scan alert email summarising changed plugin and theme files and an abandoned plugin.](/downloads/0acb6c1053fa1b0f5593.jpg)](/downloads/0acb6c1053fa1b0f5593.jpg)

<a id="How-the-Vulnerabilities-option-works-YnJb1"></a>
<a id="how-the-vulnerabilities-option-works"></a>

### Vulnerable plugins or themes

Back up your site, then update the affected plugin or theme, or remove it. For the steps, see [What to do when a vulnerability is found](/components/scans/vulnerability-scanner/#what-to-do-when-a-vulnerability-is-found). If you've turned on [Automatic Updates](/components/scans/vulnerability-scanner/#how-to-access-the-vulnerability-scanner-options) for vulnerable plugins, a plugin may already have been updated by the time you read the email.

## Further reading

To view saved reports or create your own, see [Manage security reports](/components/reports/manage-security-reports/).
