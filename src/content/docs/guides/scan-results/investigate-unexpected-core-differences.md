---
title: "Investigate unexpected core differences"
---

Shield reports a WordPress core file as **Modified**, but when you open it beside the original from WordPress.org, the two look identical. Don't assume that the file is safe or that the scanner is wrong. Text editors can hide some differences.

<a id="If-I-cant-see-any-difference-why-does-the-scanner-report-the-differe-_X5-J"></a>

## If I can't see any difference, why does the scanner report the difference?

Shield compares a checksum (a fingerprint of the file's contents) with the official one for your WordPress version. Even one extra space changes the checksum. The scanner can't tell you whether the change matters.

Differences that are easy to miss include:

-   Spaces or tabs added at the end of a line
-   Invisible characters, such as a byte order mark that some editors add to the start of a file
-   A small change in a long file, or code pushed far to the right by spaces

Windows and Linux mark the end of a line differently, but that's rarely the cause. Shield accepts a core file when converting its line endings makes it match the official checksum. This can fail if the original mixes both styles.

## Find the difference

1.  Go to **Shield → Actions Queue → Fix now → WordPress Files**, find the file and select **View File Details**. Note its path as shown in the results, such as `wp-includes/load.php`.
2.  Open **Changes (Diff)** and check every marked line, even if its text looks the same on both sides. If you can see what changed, go to [Decide what to do](#decide-what-to-do). Otherwise, including when no comparison appears or it says **Full diff omitted**, continue with the next step.
3.  In **Overview**, select **Download file** to save a copy. Don't run it, and don't save it again from an editor, because that can change its contents.
4.  Check your WordPress version in **Tools → Site Health → Info → WordPress**. Download the ZIP for that version from the [WordPress releases page](https://wordpress.org/download/releases/). If you installed a translated version, use the releases page on your language's WordPress.org site. Other versions and languages can contain unrelated differences.
5.  Extract the ZIP on your computer and find the file at the same path inside the `wordpress` folder.
6.  Compare the two copies in a file comparison tool that can show spaces and invisible characters, such as [WinMerge](https://winmerge.org/) for Windows. Turn off any setting that ignores spaces, invisible characters or line endings.

## Decide what to do

-   **You can't explain the difference, or it looks malicious** — [Assess the file as suspected malware](/guides/scan-results/assess-suspected-malware/), even if the change looks minor. Don't select **Ignore** or **Repair** yet. Ignoring hides the finding, and repairing replaces the file you need to investigate.
-   **You know what made the change, and it was legitimate** — Core files should still match the originals, but repairing the file removes the change. Follow the guide to [repairing core WordPress files](/guides/scan-results/repair-core-files/), which explains what to do first if you still need it.
-   **The tool finds no difference, or only different line endings** — [Run a new scan](/components/scans/run-a-manual-scan/), because the file may have changed since the last one. If Shield still reports it, give [Shield support](https://getshieldsecurity.com/support/) the file's path, your WordPress version and language, and the comparison result.
