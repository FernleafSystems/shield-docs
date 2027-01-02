---
title: "Manage security reports"
---

Open **Reports → Security Reports** to view, create and delete saved reports. The **Type** column shows where each one came from:

- **Info**: a scheduled [security summary](/components/reports/security-summary/), including the [changes made to your site](/components/reports/change-reporting/).
- **Custom**: a report you created yourself. Shield deletes these within days, so [save a copy](#save-custom-report) of any you need.
- **Alert**: a scan alert saved by an earlier version of Shield. Shield now sends [scan alerts](/components/reports/alert-options/) by email without saving them here.

Select a report's title or its **View Report** icon to open it in a new tab. To remove a report, select its **Delete** icon and confirm. To remove several, click an empty part of each report's row, then select **Delete selected** at the bottom of the screen and confirm. **Info** and **Alert** reports stay until you delete them.

[![Security Reports list showing report types, generation dates and open and delete actions.](/downloads/256ec0477fda75210c62.jpg)](/downloads/256ec0477fda75210c62.jpg)

<a id="Custom-Security-Report-itx-L"></a>

## Custom Security Report

Create a report for the content and dates you choose. If you don't see **Create Custom Report** in step 1, your Shield plan doesn't include custom reports.

1. On the **Reports** page, open the **Actions and Info** menu in the top-right corner and select **Create Custom Report**.

   [![Create Custom Report in the Security Reports menu](/downloads/60a6386b1bc160bc9f01.jpg)](/downloads/60a6386b1bc160bc9f01.jpg)

2. The **Create New Report** form opens with everything selected. Clear anything you don't need, but keep at least one item.

   [![The security report builder includes change tracking, statistics, scans, a date range and a title.](/downloads/e840e290f08dfe87a6b2.jpg)](/downloads/e840e290f08dfe87a6b2.jpg)

3. Choose a start and end date. You can only pick dates your activity log covers. Even within those dates, older changes may be missing, because [Shield deletes some types of log entry sooner than others](/components/logs/#how-long-shield-keeps-logs). **Latest Scan Results** always shows the findings at the time you create the report, whatever dates you choose.
4. Enter a **Report Title** and select **Create Report**.

The new report appears under **Security Reports** with the type **Custom**. Shield doesn't email it.

<a id="save-custom-report"></a>

Shield deletes custom reports one to three days after you create them. To keep a copy, open the report and use your browser's print option to save it as a PDF.

## Charts & Trends

To see how often events such as IP blocks and login blocks happen over time, open **Reports → Charts & Trends**. Choose a period and the events to compare.

[![Reports showing a seven-day chart of selected security events with daily counts on hover.](/downloads/0f1fb2b8ffe8c1ca46ea.jpg)](/downloads/0f1fb2b8ffe8c1ca46ea.jpg)
