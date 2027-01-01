---
title: "Run a manual scan"
---

1. Sign in as a WordPress administrator and open **Shield → Actions Queue → Run scans**. If you see recent results, select **Scan again** to choose a new scan.
2. Under **Choose scans**, keep at least one scan selected. An unavailable scan may be turned off or require ShieldPRO.
3. For **WordPress Filesystem Scan**, only the highlighted areas are enabled. Select **Configure which file areas are scanned** to change them. Saving reloads the page and reselects all available scans. Deselect any you don't need.
4. Leave **Clear Ignore Flags** off unless you want to bring back previously ignored findings for the selected scans. Select **Run Scans Now**. Follow progress under **Scanning**.
5. Under **Results**, check each scan and read any warnings, even if there are no findings. Each warning names a file that matched a malware pattern.
6. Open the **Actions Queue** to [review findings](/guides/scan-results/). If a warning says the file path was too long, that file isn't listed there, so use the path in the warning to find it. [Assess each file named in a warning](/guides/scan-results/assess-suspected-malware/) before you change it.

If you return later, check **Last ran** for each scan under **Choose scans**. It shows the last completed run, which may be older than your latest attempt.

## If the scan won't start or finish

- **This site can't connect to itself** — Select **Open Site Health** and [check the loopback error](/guides/scan-results/fix-failed-loopback-requests/).
- **Scan progress couldn't be updated** — Select **Refresh**. The scan may still be running.
- **Scan failed** — Note the error and select **Try again**. If it fails again, give your host or [Shield support](https://getshieldsecurity.com/support/) the error, scan name and time.
