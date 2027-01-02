---
title: "Diagnose recurring scan findings"
---

If Shield keeps reporting the same file, either the original finding was never resolved, something has changed the file again, or the file doesn't match the release Shield checks it against. Work through these checks in order to find out which.

**Until you know the cause:**

- Don't keep repairing the file. Repair replaces the whole file, including any changes you need.
- If **Automatic File Repair** is on in **Shield → Configure → Scans → File scanning**, turn it off for now, because it can repair the file again after a scheduled scan.
- Don't select **Ignore**. Ignoring can hide later changes to the file.
- Save a private copy of the file outside the web root to use in check 4, and don't run it.

If the file's status is **Potential Malware**, or you suspect a break-in, [assess it as suspected malware](/guides/scan-results/assess-suspected-malware/) before you start these checks.

## 1. Check that it's the same finding

In **Shield → Actions Queue**, open the results that list the file, usually under **Fix now**. Note its full path, its status and the time under **Detected**. Different folders can contain files with the same name, so a different path is a separate finding.

If **Detected** is earlier than your last repair, the original finding is still open. If it's later, Shield has reported the file again. Either way, continue to check 2.

## 2. Check whether the repair worked

Open **Investigate → WP Activity Log** and look for the file's path in these events, which include automatic repairs:

- **Scan Item Repair Failure** — Shield didn't replace the file. See [Troubleshoot a failed repair](/guides/scan-results/troubleshoot-a-failed-repair/), which also explains why **Repair** may be unavailable.
- **Scan Item Repair Success** — Shield replaced the file. Note the time and go to check 3.

If there's no repair event, it may be too old: by default, Shield keeps these events for 30 days. If you know the file was repaired or replaced, whether by Shield or another way such as over SFTP, go to check 3. Otherwise, skip to [check 4](#4-check-whether-the-publisher-changed-the-release).

## 3. Check whether the file changed again

In the scan results, compare the file's **Last modified** time with the time of the successful repair, or of your own replacement if you restored the file yourself. Shield rounds these times. If they look the same, hover over the time in the activity log to see it exactly, and check the file's exact modified time in your host's file manager or over SFTP. Allow for any time zone difference.

If the file was modified later, something rewrote it. Ask whoever maintains the site whether they, a deployment or sync tool, or the host changed it at that time.

- **Someone customised it** — Repairs and updates can overwrite the change, and Shield will keep reporting it. Ask your developer to move it out of the original file, for example into a child theme or a separate plugin. Then repair the original file and [confirm that it's fixed](#confirm-that-its-fixed).
- **A tool or the host restored an old copy** — Correct the copy it uses, repair the file, then [confirm that it's fixed](#confirm-that-its-fixed).
- **Nobody can explain it** — Treat it as a possible break-in. Malware can rewrite files after you clean them, so another repair won't remove the cause. Keep your copy of the file and contact your host or a security specialist.

If the time isn't later, continue to the next check. This doesn't prove the file is unchanged, because modification times can be altered.

<a id="What-does-this-mean-Yx1un"></a>
<a id="what-does-this-mean"></a>

## 4. Check whether the publisher changed the release

Download the installed version of the plugin, theme or WordPress again from WordPress.org or the publisher. Extract it away from the live site and compare the whole file with your copy. If they match, your file is the publisher's current copy, so go to [Confirm that it's fixed](#confirm-that-its-fixed). If Shield still reports it, it may be checking against an earlier copy of the same version, as explained below. In that case, follow the advice under **They confirm your exact file is genuine**.

If the download doesn't contain the file, ask the publisher or your developer what creates it. If nobody can explain it, [assess it as suspected malware](/guides/scan-results/assess-suspected-malware/).

If the two copies differ, the publisher may have changed the release without giving it a new version number. Developers should [increase the version number for every release](https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/), but some don't. There are then two different copies of the same version, such as 1.2.3, and a genuine file from one can be reported as **Modified** when compared with the other.

A repair uses the publisher's current copy. If Shield is still checking against the earlier copy, the finding can return after a successful repair.

Don't assume this is the cause, because a customised or tampered file will differ too. First ask whoever maintains the site whether [someone customised it](#3-check-whether-the-file-changed-again). If not, ask the publisher whether they changed that file in that version:

- **They confirm your exact file is genuine** — Leave it in place. Install the next version when it's released, then scan again. Until then, you can select **Ignore** for that file alone, but this can hide later changes to it. If you don't ignore it, keep **Automatic File Repair** off until the next version is installed, because it could replace the file.
- **They can't confirm it** — Leave the finding open and [assess the file](/guides/scan-results/assess-suspected-malware/).

## Confirm that it's fixed

Check that the [scan area](/components/scans/scan-areas/) containing the file is selected in your settings, then [run a new scan](/components/scans/run-a-manual-scan/). Check again after the next scheduled scan. If you turned off **Automatic File Repair**, turn it back on once the finding is resolved, or once you've ignored a file confirmed as genuine.

If the file is still reported and you can't find the cause, give [Shield support](https://getshieldsecurity.com/support/) its path, the installed version, the repair and modification times, and the result of your comparison.
