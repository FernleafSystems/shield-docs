---
title: "Repair core files"
---

When you receive a notice about the existence of a WordPress core file that is discovered to be different from the original, or missing, you have a choice.

You can:

1.  Immediately repair the file (i.e. replace its content with the original WordPress.org source)
2.  Investigate and repair the file manually so it is aligned with WordPress.org
3.  Set the scanner to automatically repair files when the scan next runs
4.  Completely ignore the notice and continue to receive the same email each day when the scan runs again

Clearly we don't want option #4. So to resolve this issue, you must do #1, #2 or #3.

The plugin provides the built-in option to _automatically_ repair any files that are discovered to be different/missing. 

<a id="How-to-access-the-Automatic-File-Repair-options-8LJxz"></a>

## How to access the Automatic File Repair options

Automatic File Repair options are located under the Shield main navigation menu > Configure > Scans > **WordPress File Scanner**.

[![Automatic File Repair disabled for WordPress core, plugins and themes](/downloads/8c01302e7d0b8daecaba.jpg)](/downloads/8c01302e7d0b8daecaba.jpg)

Access to the Automatic File Repair options

This is by-far the easiest method and approach to the issue and you should only be scared about doing this if you have the practice of modifying core WordPress files - which is frankly not very wise.

If you don't like this automatic approach and you prefer manual labour, you can dig in and find what the differences are.

Our opinion is this: Your files should ALL be identical to the WordPress core files. If they're not, they should be immediately replaced to be so.  Your role as a WordPress administrator is to resolve this discrepancy. You can do it manually, or you can trust the website has been constructed in line with WordPress best practices and have the plugin automatically fix this for you.

The choice is entirely up to you, which is why we don't enable the automatic file repair by default.

<a id="How-to-identify-a-specific-file-reported-as-a-threat--2lWf"></a>

## How to identify a specific file reported as a threat

If you get information about the i.e. index.php file modification in the scan results and you want to identify the specific index,php file being reported on, please look for it at the top of the WordPress directory.

The paths start at the top of the WordPress directory. So if that file hasn't got any subfolders, it's at the top of the WordPress installation.

We also recommend you to read:

-   [A Complete Guide To The Shield Security Scans](/components/scans/guide-to-all-scans/)
-   [The Core File Scanner reports files are different, but they aren't!!](/guides/scan-results/investigate-unexpected-core-differences/)
-   [What is the WordPress Core File Scanner and how does it work?](/components/scans/core-file-scanner/)
