---
title: "Alert options"
---

Security Alerts options are used for receiving instant alert email reports to critical security events that occur on your WordPress site.

They can be accessed from within the Reports section > Reporting & Alerts Configuration > Email Notifications > **Security Alerts**.

You can choose an alert profile (Essential, Recommended or Comprehensive) or choose alerts one by one, and Shield shows you what will change before you save.

[![Email notifications show the Recommended security alert profile and the changes it will make.](/downloads/d4bfa2e723512114c07e.jpg)](/downloads/d4bfa2e723512114c07e.jpg)

Reporting and Alerts Configuration, with the Recommended alert profile selected and a preview of the alerts that will change

Like any other emails, these alerts will be sent to the site admin email address or the one you configured in the [Report Email setting](/components/reports/reports-overview/).

Below are a few examples of Shield Security alert emails and how they work...

<a id="How-the-Shield-Deactivated-option-works-J3bpY"></a>

## How the Firewall Blocks option works

You’ll receive an alert as soon as the Shield Firewall is triggered.

## How the Shield Deactivated option works

You’ll receive an alert as soon as the Shield plugin is deactivated.

<a id="How-the-Admin-Accounts-option-works-lWYaA"></a>

## How the Admin Accounts option works

This alert is critical to your site integrity. If anything important changes about any administrator account on the site, you’ll be instantly alerted to it. Changes that are monitored are:

-   Admin account added
-   Admin account deleted
-   Admin account demoted (e.g. demoted to Author role)
-   Non-Admin account promoted to Admin
-   Admin password changed
-   Admin email address changed

If your site has been compromised, or is subject to an SQL vulnerability (for example), hackers may be able to directly modify the WordPress database and bypass the dashboard. In this way they could silently create new WordPress admins on your site without you ever realising.

[![Administrator changes email reporting a new grant of admin access and linking to the account review.](/downloads/35d6bf9766333a9561b9.jpg)](/downloads/35d6bf9766333a9561b9.jpg)

Example: Alert email, Admin changes detected

<a id="How-the-Vulnerabilities-option-works-YnJb1"></a>

## How the Vulnerabilities option works

Let's say the Shield's [Vulnerability Scanner](https://getshieldsecurity.com/blog/wordpress-plugin-vulnerability-scanner/) detected two vulnerable plugins on your site.

At the moment they were detected, you'll receive email alerting you about the name of the vulnerable plugins, and the vulnerable version.

You can take an action to either upgrade the plugins or remove them from your site.

**Important**: If you've set Shield to [automatically upgrade vulnerable plugins](/components/scans/vulnerability-scanner/), it may have been upgraded by the time you view the email.

<a id="How-the-Cloaked-Plugins-option-works-SoQ8Q"></a>

## How the Cloaked Plugins option works

When a plugin is present but hidden from the plugins interface, Shield will surface it in the Investigate and Actions Queue workspaces and fire an instant alert.

<a id="How-the-FileLocker-Changes-option-works-JYvOJ"></a>

## How the FileLocker Changes option works

Much like the vulnerabilities option above, you’d normally be [alerted to FileLocker changes](https://getshieldsecurity.com/blog/shieldpro-feature-file-locker/) through the standard Shield reporting. But, you can receive dedicated email alerts of any changes as soon as they’ve been detected. For this alert, you’ll need to be running the [FileLocker feature](/components/scans/file-locker/).

## How the Potential Malware detected option works

You’ll receive an alert when the Shield scans detect malware files.

[![Scan alert email identifying a plugin file that may contain malware.](/downloads/16f8fc8eff9ccc2a84ce.jpg)](/downloads/16f8fc8eff9ccc2a84ce.jpg)

Alert email: Potential malware in a file

## How the Modified Plugin Files option works

You’ll receive an alert when the Shield scans detect modified plugin files.

[![Scan alert email summarising changed plugin and theme files and an abandoned plugin.](/downloads/0acb6c1053fa1b0f5593.jpg)](/downloads/0acb6c1053fa1b0f5593.jpg)

Alert email: Modified plugn files

**Note:** Depending on the time between scans, the alert may also include a summary of theme and abandoned plugin scan results.

## How the Modified Theme Files option works

You’ll receive an alert when the Shield scans detect modified theme files.

> **Note**: ShieldPRO is required for the Admin Accounts, Vulnerabilities and FileLocker Changes options. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).

For more details on reports or how to create your own custom security reports, [read this article here](/components/reports/manage-security-reports/).
