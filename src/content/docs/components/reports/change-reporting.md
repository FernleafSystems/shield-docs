---
title: "Change reporting"
---

Change reporting picks out the entries in your [WP Activity Log](/components/logs/activity-logging-overview/) that record changes to your site, such as plugin updates, new users and edited posts. You can see what changed without searching the whole log.

Change reporting appears as the **Changes** section of Shield's security reports. It lists the changes recorded between the report's start and end dates, grouped by area, such as **Plugins**, **Users** and **Posts**. Areas with no recorded changes are left out. If there are no changes at all, the section says that none were detected.

The section is included automatically in the full report linked from each [security summary](/components/reports/security-summary/) email. On an eligible plan, you can also [create a custom report](/components/reports/manage-security-reports/#Custom-Security-Report-itx-L) for the dates and areas you choose.

To see the changes in a saved report:

1. Go to **Reports → Security Reports**.

   [![Security Reports list showing report types, generation dates and open and delete actions.](/downloads/256ec0477fda75210c62.jpg)](/downloads/256ec0477fda75210c62.jpg)

2. Open an **Info** report (the full report linked from a security summary email), or a **Custom** report created with areas selected under **Change-Tracking**. **Alert** reports don't have a **Changes** section.
3. Find the **Changes** section. Select **Summary** for a list of the changes, or **Detailed** to add the date of each change and, where known, the username and IP address behind it.

The **Changes** section includes only changes still in your WP Activity Log when the report is created. [How long entries are kept](/components/logs/#how-long-shield-keeps-logs) depends on the type of event, so a report on older dates may be incomplete.

The **Users** area leaves out:

-   Any changes to people who are administrators when the report is created, including newly added administrators
-   Role and email address changes for any user

Check the [WP Activity Log](/components/logs/review-site-activity/) for these. It records new and deleted accounts, password changes and email address changes, including for administrators. If one action, such as an import, adds or changes several accounts, the log may record only the last one. Deletions aren't affected.

The log records role changes only when someone gains or loses the Administrator role, and can miss those made with **Change role to…** or by another plugin or script. It can also miss any change made directly in the database. To confirm who has administrator access, check the WordPress **Users** screen.

For background, see the [Shield blog article on change reporting](https://getshieldsecurity.com/blog/enhanced-activity-logging/).
