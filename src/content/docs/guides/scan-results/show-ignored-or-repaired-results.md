---
title: "Show ignored or repaired results"
---

File scan results show only the files that still need your attention. You can also show files that were ignored, repaired or deleted.

## Show hidden file results

1. Open **Shield → Actions Queue** and select **View files** (the button shows the number of files) for the results you want:
    - **Fix now** lists WordPress files, plugins, themes and PHP malware.
    - **Review next** lists unidentified files in wp-content.
2. Above the table, open **Display results** and select **Show Ignored Results**, **Show Repaired Results** or **Show Deleted Results**. The malware table also has **Show Predicted Clean Results**, for malware matches that Shield's analysis service [predicts are clean](/components/scans/malware-scanner/).

[![Display results menu showing options to reveal ignored, repaired and deleted scan findings.](/downloads/53411673c80b3d7667fe.jpg)](/downloads/53411673c80b3d7667fe.jpg)

These options change only what the table shows. They're off again when you reload the page. Findings that cleared because a later scan no longer detected them aren't shown.

### Can't find the results?

- **WordPress files, malware or unidentified files:** If the only current results are ignored or predicted clean, look under **Passing** in the **Actions Queue** for **WordPress Files**, **PHP Malware** or **Unidentified Files**. Select **Review**, then use **Display results** as above.
- **A plugin or theme:** Scanning their files requires ShieldPRO. A plugin or theme is listed only while at least one of its files still needs attention. If you've ignored all its results, you can't open them from **Passing**. [Clear the ignore flags](#clear-ignore-flags-with-a-new-scan) to list them again. This also stops ignoring other results.
- **Only repaired or deleted files left:** There may be no results table to open. Look for **Scan Item Repair Success** or **Scan Item Delete Success** in **Investigate → WP Activity Log** instead.

## Stop ignoring a file

1. Show the ignored results, as above.
2. Select the eye icon (**Unignore**) in the file's row. For several files, select their rows, then select **Unignore** beside the table.

[![An ignored Classic Editor file appears in scan results with the Unignore action highlighted.](/downloads/f836b4ee18e5900c9f98.jpg)](/downloads/f836b4ee18e5900c9f98.jpg)

## Stop ignoring an abandoned or cloaked plugin

[Abandoned](/components/scans/abandoned-plugins/) and [cloaked](/components/scans/detect-cloaked-plugins/) plugins don't have a results table. In the **Actions Queue**, select **1 ignored** (the number varies) beside **Abandoned Assets** or **Cloaked Plugins**, then select **Stop ignoring**.

## Clear ignore flags with a new scan

Use this to list ignored results again, or when a plugin or theme is missing because all its results are ignored.

**Important**: This stops ignoring every result from the scans you select, not just those for one plugin or theme. Shield doesn't keep a list of what you had ignored, so you'll need to re-ignore any you still want hidden. Ignored cloaked plugins aren't affected.

1. Open **Shield → Actions Queue → Run scans**. If you see recent results, select **Scan again**.
2. All available scans are selected at first. Deselect any whose ignored results you want to keep. **WordPress Filesystem Scan** covers all file results, including plugins, themes and malware.
3. Select **Clear Ignore Flags**, then **Run Scans Now**.
4. When the scan finishes, open the **Actions Queue**. Previously ignored results appear there if the scan still finds them.

[![Clear Ignore Flags is checked on the manual scan screen to reveal previously ignored results.](/downloads/f77b71a92b7238fc4858.jpg)](/downloads/f77b71a92b7238fc4858.jpg)
