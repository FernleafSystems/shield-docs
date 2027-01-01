---
title: "Review false positives"
---

<a id="Why-do-you-get-false-positives-7jLun"></a>

## Why do you get false positives?

A malware pattern can also occur in legitimate code. When the scanner flags harmless code as potential malware, that's a false positive. A repeated warning alone doesn't tell you whether the file is safe.

<a id="How-does-Shield-handle-false-positives-U2zmZ"></a>

## How does Shield handle false positives?

Shield can skip malware matching when a file matches a trusted original, for example from [WordPress.org](https://wordpress.org/). Where your plan includes MALai assessments, Shield can filter out a malware finding classified as **Confirmed clean**. Check any separate warning about a changed file.

Shield hides **Predicted clean** findings by default. The prediction can change. To review these findings in the **PHP Malware** table, select **Display results → Show Predicted Clean Results**.

<a id="What-other-ways-do-we-have-of-removing-False-Positives-I067j"></a>
<a id="what-other-ways-do-we-have-of-removing-false-positives"></a>

## How do I check a finding?

1. In **Shield → Actions Queue → Fix now**, open the **PHP Malware** results and select **View details** for the file. Note its path, the detected pattern if shown and the installed version of the software it belongs to.
2. [Compare the entire file](/guides/scan-results/assess-suspected-malware/) with the same file in a trusted copy of that version. Don't run the suspect file. Even if the files match, check that the file belongs on your site and the flagged code has a legitimate purpose. If all these checks pass, it's a false positive and you can [hide the finding](#how-do-i-hide-a-verified-false-positive).
3. If the file differs or is missing from the package, ask the developer to explain why. Leave any unverified finding open. If you confirm malware, contact your host or a security specialist for help containing it.

<a id="What-can-we-do-about-premium-plugins-and-themes-FhfaO"></a>

## What can we do about premium plugins and themes?

[WP Hashes](https://wphashes.com/) supports some premium plugins and themes. Whether Shield can verify your file depends on your plan, the product and its installed version. Get the matching package from the publisher or ask them to verify the file. For custom code, use your developer's trusted copy.

<a id="What-if-youre-really-sick-of-the-false-positive-results-RFpOY"></a>
<a id="what-if-youre-really-sick-of-the-false-positive-results"></a>

## How do I hide a verified false positive?

If you ignore a finding, it can stay hidden even if the file changes later.

Use **Ignore** on that file alone and keep scanning enabled. This hides the finding on your site. It doesn't classify the file as clean. [Reporting samples to MALai](/components/scans/malware-scanner/) is separate.

To review the finding again, for example after the file changes, select **Display results → Show Ignored Results**, then **Unignore** for that file. [Run a new scan](/components/scans/run-a-manual-scan/) and check the current contents.
