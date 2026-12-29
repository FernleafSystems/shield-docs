---
title: "Core file scanner"
---

The WordPress Core File Scanner is a part of the [Automatic WordPress File Scanner](/components/scans/automatic-file-scanner/). 

<a id="What-is-the-WordPress-Core-File-Scanner-RhD59"></a>

## What is the WordPress Core File Scanner?

The WordPress Core File Scanner detects, and automatically eliminates any files on your WordPress site that don’t belong.

It also ensures that your core files are legitimate, and that none of your core files contain code that shouldn’t be there.

<a id="What-are-the-WordPress-Core-files-sBjKn"></a>

## What are the WordPress Core files?

WordPress Core files are actually the original files shipped with WordPress installation.

When you install WordPress, you are actually installing a group of files (the “WordPress core”) that become the admin interface of your website.

<a id="How-does-the-WordPress-Core-File-Scanner-work-SfQqK"></a>

## How does the WordPress Core File Scanner work?

It regularly scans your WordPress core files for changes compared to official WordPress files.

This is an absolutely critical tool in the mitigation of WordPress security threats as WordPress Core files should never be altered for any reason.

The options available are as follows:

-   **Core File Scanner** - Daily Cron, scans WordPress Core files for alternations by comparing all WordPress core files on your site against the official WordPress files.
-   **Auto Repair** \- Attempts to automatically repair WordPress Core files with the official WordPress file data, for files that have been altered or are missing.

**Note**: You can run this scanner from within Shield main navigation menu > Actions Queue section.

We also highly recommend you to read [A Complete Guide To The Shield Security Scans here](/components/scans/guide-to-all-scans/).

<a id="What-does-the-Core-File-Scanner-not-do-wUpjB"></a>

## What does the Core File Scanner not do?

The Core File Scanner feature does **not** do the following:

-   It will not scan your plugins or themes for change
-   It will not scan your Hello Dolly and Akismet plugins for changes (even though they ship with WordPress)
-   It will not scan your Twenty-something WordPress themes for changes

**Note**: There is a separate scanner that [scans your plugins or themes](/components/scans/plugin-and-theme-scanner/). 

<a id="I-need-further-help-and-information-kipRY"></a>

### I need further help and information!

For further information about the WordPress Core File scanner, [read this article here](https://getshieldsecurity.com/blog/wordpress-core-file-scanner-automatic-repair/).

We also recommend you to read:

-   [How can I repair files that are discovered by the Core File Scanner?](/guides/scan-results/repair-core-files/)
-   [The files aren't different even though the scanner says they are](/guides/scan-results/investigate-unexpected-core-differences/)
