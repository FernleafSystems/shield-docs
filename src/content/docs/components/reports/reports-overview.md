---
title: "Reports overview"
---

Open **Reports → Reporting & Alerts Configuration → Email notifications** to choose which reports and alerts you receive and where Shield sends them.

1. [**Security summary**](/components/reports/security-summary/) covers site activity and outstanding issues. Both Free and ShieldPRO offer **Weekly** (default) and **Disabled**. **Daily** requires ShieldPRO.
2. Under [**Security Alerts**](/components/reports/alert-options/), choose which events and scan findings trigger an email. A scan alert requires at least one new finding. It can group several findings and show how many earlier ones remain open.

Changing the summary schedule doesn't change your alerts. To view saved reports or create a custom report on an eligible plan, see [Manage security reports](/components/reports/manage-security-reports/).

<a id="How-to-use-Report-Email-option-s9v6n"></a>

## How to use Report Email option

Under **Email notifications**, enter an address you monitor in **Report Email** and select **Save changes**. This sets the recipient for reports and admin notifications. Expand the field description to check the site's default administration email address.

[![The Report Email field is expanded under Reporting &#38; Alerts Configuration to explain the default address.](/downloads/fab8370176bec2a4dba8.jpg)](/downloads/fab8370176bec2a4dba8.jpg)

Leaving **Report Email** blank doesn't turn off email. Shield uses the site administration address by default.

Shield holds scheduled summaries and alerts about scan findings, File Locker changes and hidden plugins until you choose an address or **24 hours have passed since installation**. Other admin notifications can go out immediately.

After the hold ends, Shield checks hourly and emails any summary that's due and any scan findings you haven't been alerted to. Held File Locker and hidden plugin alerts are sent separately. These emails all rely on WordPress scheduled tasks, so they may not arrive straight away. If **Report Email** is still blank, they go to the site administration address.
