---
title: "Security summary"
---

The security summary is an email about recent activity and outstanding issues on your site. It links to a full report, which also shows [what changed](/components/reports/change-reporting/) during the reporting period.

To choose how often you receive it, open **Reports → Reporting & Alerts Configuration → Email notifications**. Under **Security summary**, choose **Disabled**, **Daily** or **Weekly** (the default), then select **Save changes**.

**Daily** requires ShieldPRO. If you select it on the Free version, Shield still sends the summary weekly.

Shield sends the summary to your [Report Email address](/components/reports/reports-overview/). Changing how often you get the summary doesn't change your [security alerts](/components/reports/alert-options/).

<a id="How-does-the-Info-Frequency-work-UsWF3"></a>
<a id="how-does-the-security-summary-frequency-work"></a>

## When is the summary sent, and what does it cover?

A daily summary covers the previous day. A weekly summary covers the previous week, Monday to Sunday.

Shield normally sends summaries in the first hour after midnight in your site's timezone. Weekly summaries go out on Mondays, but the first one can arrive on any day. Sending relies on WordPress scheduled tasks, so an email can arrive later if your site gets few visitors.

If there are no scan findings, changes or activity to report, Shield doesn't create or send a summary.

## What does the email include?

The email shows:

-   How many items are under **Fix now** and **Review next** in your [Actions Queue](/start-here/basics/find-your-way-around-the-dashboard/#Actions-Queue-vo__2), and up to three of the most urgent types of issue, usually with a count for each. If there are none, it says that no issues need your attention.
-   Any firewall blocks, IP blocks and successful 2FA checks for the day or week covered, compared with the one before.
-   Any file repairs, file deletions, plugin updates and password changes.

If there are issues, **Review issues** opens your Actions Queue. Select **View full report** for the scan results, changes and statistics. Only administrators who are logged in to the site can open it.

[![Daily security summary showing urgent malware, plugin file and vulnerability counts above activity charts.](/downloads/5cb9d6d2b1a5c661f3d6.jpg)](/downloads/5cb9d6d2b1a5c661f3d6.jpg)

## Where can I find earlier summaries?

Open **Reports → Security Reports**. The full report behind each summary email is listed here with the type **Info**. You can open or delete each one.

If your plan includes custom reports, you can also create one for the dates and content you choose. See [Manage security reports](/components/reports/manage-security-reports/).

[![Security Reports list with the Create New Report form open, where users select changes, statistics, scan results and a date range.](/downloads/d355599bcf495f6a7ceb.jpg)](/downloads/d355599bcf495f6a7ceb.jpg)
