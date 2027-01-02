---
title: "Check unrecognised files after an upgrade"
---

After you update WordPress, Shield may report some files as "unrecognised". They could be left over from an earlier WordPress version, but check each one before you remove it.

<a id="Example-after-WordPress-49-version-upgrade-9_m5D"></a>

### Example (after WordPress 4.9 version upgrade)

Shield might report files such as:

~~~
/wp-admin/js/press-this.js
/wp-admin/js/press-this.min.js
/wp-admin/css/press-this.css
/wp-admin/includes/class-wp-press-this.php
/wp-includes/js/swfupload/plugins/swfupload.speed.js
~~~

<a id="What-has-happened-with-these-files-Why-are-they-unrecognised-rbYGE"></a>

## What has happened with these files? Why are they "unrecognised"?

In this example, earlier WordPress versions used these files, and they stayed on the site after the update to 4.9. Shield compares your files with the WordPress version installed on your site, not the latest release. It reports files in `wp-admin` and `wp-includes` that aren't part of that version.

Shield **never** deletes unrecognised files automatically. You decide whether to delete or ignore them.

<a id="How-to-test-if-the-reported-files-are-part-of-the-WordPress-core-insta--G1Ru"></a>

<a id="how-to-test-if-the-reported-files-are-part-of-the-wordpress-core-installation-files"></a>

## How to test if the reported files are left over from an earlier version

To find out whether a file is a leftover, compare it with the WordPress version you used before the update.

Alongside **Unrecognised**, the **Status** column in the scan results may show **Obsolete WP core file**. This means the file's path is on WordPress's own list of retired files. The status says nothing about what's inside the file, so still compare it.

1.  Download the [WordPress version you used before the update](https://wordpress.org/download/releases/). If you don't know which version that was, ask your web host.
2.  Unzip the file on your computer and open the **wordpress** folder.
3.  Find each reported file by following its path. For example, `/wp-admin/js/press-this.js` is in the `js` folder inside `wp-admin`.
4.  In **Shield → Actions Queue → Fix now → WordPress Files**, select **View File Details** for the file, then **Download file** to get the copy from your site.
5.  Compare the whole contents of both copies with a file comparison tool, or ask your developer to do it. If they're the same, the file is an original WordPress file left over from that version. You can then [decide whether to remove it](#should-i-remove-or-exclude-these-files-from-the-future-scans).

If a file is different or isn't there, don't assume that it's a leftover. It could come from an even older version, or from somewhere other than WordPress. Leave the finding open and [assess the file](/guides/scan-results/assess-suspected-malware/).

<a id="Should-I-remove-or-exclude-these-files-from-the-future-scans-YTTw_"></a>

## Should I remove or exclude these files from the future scans?

Your current WordPress version doesn't use a leftover file, and the file no longer gets security fixes, so it's usually best to remove it. Ask your web host or developer first, in case something else on your site uses it. Leave the finding open while you're unsure.

If they confirm that your site doesn't need the file:

1.  [Back up your files and database](https://developer.wordpress.org/advanced-administration/security/backup/). Keep the copy of the file you downloaded too, because Shield doesn't keep one.
2.  In **WordPress Files**, select **Delete** for that file and confirm.
3.  Check that your site still works. If it doesn't, put your copy back in its original folder and ask your developer or host for help.
4.  [Run a new scan](/components/scans/run-a-manual-scan/).

If there are a lot of files, ask your host to remove them for you.

If your host or developer tells you that a file is needed, select **Ignore** for it in the [scan results](/components/scans/guide-to-all-scans/). This keeps the file and hides the finding, which can stay hidden even if the file changes later. You can [show ignored results](/guides/scan-results/show-ignored-or-repaired-results/) and select **Unignore** to undo this.

[Scan Exclusions](/components/scans/exclude-files-and-folders/) is a broader option that requires ShieldPRO. Shield stops checking every file that matches the exclusion, including for malware, so **Ignore** is the safer choice here.

<a id="Why-did-this-happen-in-the-first-place-i2tCp"></a>

## Why did this happen in the first place?

WordPress has its own list of retired files, which it deletes when it updates. A file can still be left behind if:

1.  WordPress couldn't delete it during the update.
2.  WordPress was updated by copying the new files over the old ones.
