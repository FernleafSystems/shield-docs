---
title: "Exclude files and folders"
---

**Scan Exclusions** requires [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/). Use it to skip a known source of repeated false alarms, such as a folder of generated logs. Choose the narrowest path you can. Shield skips matching files, including future files that match the same rule. If you're investigating a warning, [check the file first](/guides/scan-results/assess-suspected-malware/). A warning can disappear after the next scan because Shield skipped the excluded file. That doesn't mean the file is clean.

Open **Shield → Configure → Scans → Advanced options → Scan Exclusions**. The default list already includes paths such as `wp-content/wflogs/`.

[![Advanced scan settings show the Scan Exclusions list for file and folder paths.](/downloads/f654078d221a954c4a05.jpg)](/downloads/f654078d221a954c4a05.jpg)

Exclusions apply to the [WordPress File Scanner](/components/scans/automatic-file-scanner/), including [plugin and theme](/components/scans/plugin-and-theme-scanner/), [WordPress core](/components/scans/core-file-scanner/), [unrecognised file](/components/scans/unrecognised-file-scanner/) and [malware](/components/scans/malware-scanner/) checks. They don't hide findings from the [vulnerability](/components/scans/vulnerability-scanner/) or [abandoned plugin](/components/scans/abandoned-plugins/) scanners.

<a id="How-To-Whitelist-File-Or-Folder-Paths-QW_Vd"></a>

## How To Whitelist File Or Folder Paths

1. Enter one path per line, relative to your WordPress installation directory. Use forward slashes. For example, `wp-content/my-whitelistedfolder-path/` excludes all files in that folder and its subfolders.
2. Select **Save changes**, then check the saved list. Shield removes rules that match a protected directory itself, such as `wp-admin/`. On a standard installation, the protected directories are the WordPress root, `wp-admin`, `wp-includes`, `wp-content`, `wp-content/plugins` and `wp-content/themes`. A narrower rule can still exclude files inside them.
3. To undo an exclusion, remove its line, save and [run a new scan](/components/scans/run-a-manual-scan/) with the relevant area enabled. Shield also applies built-in exclusions. Removing `wp-content/cache/` or `*/error_log` from the editable list leaves those paths excluded.

<a id="All-Path-Entries-Are-Exact-Comparisons-mMMqO"></a>
<a id="all-path-entries-are-exact-comparisons"></a>

### How paths match

Shield compares the whole path. A file path without a wildcard matches only that file.

| Rule | Matches | Doesn't match |
| --- | --- | --- |
| `wp-content/logs/report.php` | `wp-content/logs/report.php` | `wp-content/other/logs/report.php` |
| `wp-content/logs/` | `wp-content/logs/old/report.php` | `wp-content/logs-old/report.php` |
| `wp-content/logs/*.php` | `wp-content/logs/old/report.php` | `wp-content/logs/old/report.js` |

<a id="You-May-Use-The-Wildcard-Character--To-Match-Multiple-Characters-U6YBS"></a>

### You May Use The Wildcard Character (\*) To Match Multiple Characters

An asterisk (`*`) matches zero or more characters, including directory separators. In `wp-content/logs/*.php`, the path must still start with `wp-content/logs/` and end with `.php`.

The screenshot's `*/error_log` matches files named `error_log` in subfolders at any depth. The slash is required, so this rule alone doesn't match `error_log` at the WordPress root.

<a id="All-Path-Entries-Are-Treated-As-Case-Insensitive-QpJE1"></a>

### All Path Entries Are Treated As Case-Insensitive

The rule `wp-content/logs/report.php` also matches `wp-content/LOGS/Report.php`.

<a id="There-Is-No-Automatic-Adjustment-for-Trailing-Slash-P0T6V"></a>
<a id="there-is-no-automatic-adjustment-for-trailing-slash-"></a>

### Use a trailing slash for folders

`wp-content/logs/` has the same effect as `wp-content/logs/*`. The entry `wp-content/logs` alone doesn't cover files inside the folder.

<a id="All-Whitelist-Entries-Are-Matched-Only-Against-The-Path-NOT-The-Query-fZczz"></a>
<a id="all-whitelist-entries-are-matched-only-against-the-path-not-the-query-string"></a>

### Use file paths instead of URLs

Enter the path on disk. A web address or query string doesn't identify the file to exclude.
