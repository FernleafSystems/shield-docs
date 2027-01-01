---
title: "Find a missing malware result"
---

If an [email alert report](/components/scans/guide-to-all-scans/) lists a file you can't find in the [malware scan results](/components/scans/malware-scanner/), the report and the current results may reflect different times. A missing row doesn't tell you whether anyone ignored or deleted the file, or whether it's safe.

1. Check the site, report date and time, and exact file path. Check whether the file still exists there. Look for updates, repairs or deletions since the report in the [activity log](/components/logs/review-site-activity/). An empty log doesn't rule out a change.
2. In **Shield → Actions Queue**, check **Fix now** for **PHP Malware**, even if the count is zero. Also check **Passing** if there are no active findings. If you can open the results table, clear any search and open **Display results**.
3. Use **Show Ignored Results**, **Show Repaired Results**, **Show Deleted Results** and **Show Predicted Clean Results** to include hidden rows, then search for the path. These filters change only what you see. **Predicted clean** is an assessment that can change, so still verify the file. A later scan can resolve a finding, and Shield can filter out a **Confirmed clean** match even with all filters enabled.

If you find an ignored result and haven't [verified](/guides/scan-results/assess-suspected-malware/) that the current file is safe, select **Unignore** to clear its ignore flag. **Ignore** hides the finding on your site without changing the file. It can stay hidden even if the file changes at that path. [ShieldNET](https://getshieldsecurity.com/blog/shieldnet-wordpress-network-threat-intelligence/) reporting and remote malware assessments are separate from this local setting.

If there's no table or the alert is still unexplained, check that **PHP malware** is enabled under **Configure → Scans → File scanning → File Scan Areas** and the path isn't [excluded](/components/scans/exclude-files-and-folders/). [Run a new scan](/components/scans/run-a-manual-scan/) and check for errors. [Verify any suspect file](/guides/scan-results/assess-suspected-malware/) without running it. If the file is gone or you can't verify it, give your host or security specialist the report and path to investigate.
