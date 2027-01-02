---
title: "Check unfamiliar WordPress files"
---

The [Unrecognised File Scanner](/components/scans/unrecognised-file-scanner/) reports files in the `wp-admin` and `wp-includes` folders that aren't part of your WordPress version. It can't tell you whether a file is legitimate or harmful, so find out what it is before you decide whether to keep it:

1. In Shield, go to **Actions Queue > Fix now > WordPress Files**. Find the file and select **View File Details**, then open **File Contents** to inspect it. [Assess suspected malware](/guides/scan-results/assess-suspected-malware/) explains how to judge the contents. Don't open the file's address in your browser, because that could run it. If you can't read code, leave this to your developer or host and go on to step 2.
2. Find out where it came from. Updating WordPress can leave old files behind, so if you updated recently, [check whether it's left over from an earlier version](/guides/scan-results/check-unrecognised-files-after-an-upgrade/). If it is, that guide explains how to remove it. If it isn't, or you haven't updated recently, ask your developer or web host whether they added it and what it does.
3. If nobody can explain the file, or its contents look suspicious, [assess it as suspected malware](/guides/scan-results/assess-suspected-malware/) before you change anything, then come back to step 4.
4. Decide what to do with it:
    - **You've confirmed it's safe and needed** — Select **Ignore** to keep the file and hide the finding. It can stay hidden at that path even if the file changes later. To undo this, [show ignored results](/guides/scan-results/show-ignored-or-repaired-results/) and select **Unignore**.
    - **You've confirmed it's harmless and not needed** — Back up your files and database first, because Shield doesn't keep a copy. Then select **Delete**. Check that your site still works. If it doesn't, restore the file from your backup and ask your developer or host about it. Otherwise, [run a new scan](/components/scans/run-a-manual-scan/).
    - **You've confirmed it's malicious** — Don't just delete it, because there may be other changes to your site. Contact your web host or a security specialist first.
    - **You're still not sure** — Leave the finding open and ask your web host or a security specialist to investigate.

<a id="What-is-the-PHP-error-log-file-rFW3P"></a>

## What is the PHP error log file?

If you browse these folders yourself, you may find a file named `error_log` or `php_error_log`. This is usually where PHP records errors, from minor notices to fatal errors. Shield doesn't check files with these names, or files with names ending in `.log`, so their absence from your scan results doesn't mean they're safe.

<a id="How-to-handle-PHP-errors-9PH22"></a>
<a id="how-to-handle-php-errors"></a>

On a live site, ask your web host to help you check that:

- **Displaying errors is off.** Errors shown on your pages can reveal private details to visitors.
- **Logging errors is on.** You can then [check the error logs](/start-here/getting-help/find-the-error-logs/) when something goes wrong.
- **The log file is outside the public web folder**, so visitors can't open it.

You can also choose which types of error PHP reports. Find out [how to manage PHP errors and log files](https://www.icontrolwp.com/blog/consolidate-php-error-log-files/).
