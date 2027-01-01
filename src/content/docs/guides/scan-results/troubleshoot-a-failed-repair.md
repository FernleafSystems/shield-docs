---
title: "Troubleshoot a failed repair"
---

In **Shield → Actions Queue**, open the file finding and record the path, installed version, warning and any repair error. Before retrying, back up the files and database and preserve a private copy of any suspect file outside the web root. Don't run it. If you [suspect malware](/guides/scan-results/assess-suspected-malware/), involve your host or a security specialist before making further changes.

## If Repair is missing

**Repair** restores a missing core file or replaces a modified file with the original for the installed version. It can overwrite customisations. A malware match or an unrecognised file alone doesn't qualify.

- **WordPress core** — Shield must recognise the file as part of WordPress. Repair is unavailable for development builds.
- **Plugins** — Shield must recognise a WordPress.org plugin that uses SVN tags to identify releases.
- **Themes** — Shield must be able to find the installed theme version on WordPress.org. Child themes aren't eligible.

For both plugins and themes, Shield also needs a checksum for that file in its list of release files. If **Repair** is unavailable, don't substitute **Repair or delete**. That action can delete a file that can't be repaired. If you've confirmed the file needs restoring, [test a manual replacement on staging](/guides/scan-results/clean-up-wordpress-manually/).

## If repair fails or the warning returns

1. Get the installed version from WordPress.org or the publisher. If the path is absent from the package, leave the finding open and ask the publisher or your developer to identify the file. If both copies exist, compare the entire file. If the publisher changed a file without updating the version number, earlier and later downloads can differ. Ask the publisher to verify any unexplained difference before acting.
2. If the files match, or the publisher confirms your exact file is genuine for that version and path, don't replace it. If you've [verified a false positive](/guides/scan-results/review-false-positives/), you can select **Ignore** for that file. This can hide later changes at the same path.
3. If the file needs replacing and repair failed, ask your host to check whether the site can retrieve the original and write it to the correct location. If repair succeeded but the file has changed again, ask your host or developer to find and fix the cause. Once the problem is fixed, preserve any legitimate customisations and use **Repair** again.
4. After replacement, verify the file against the trusted copy, test the site and [run a new scan](/components/scans/run-a-manual-scan/) with the affected area enabled.

If the warning persists or the publisher confirms a false positive, give [Shield support](https://getshieldsecurity.com/support/) the version, relative path, error and comparison result.
