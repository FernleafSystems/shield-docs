---
title: "Why empty PHP files aren't in scan results"
---

To save you from investigating alerts about empty files, Shield automatically skips a PHP file during file scans when:

-   it’s completely empty
-   it has no PHP code to run, only whitespace, comments or HTML.

**Exception**: A file with a closing `?>` tag is still scanned, even if it has no code to run.

This also applies to WordPress core, plugin and theme files. If one of their PHP files has been emptied, Shield won’t report it as modified.

## Include these files in scan results

There’s no setting for this filtering in Shield. To turn it off, use the `shield/scan_auto_filter_results` WordPress filter:

1.  In `wp-content/mu-plugins`, create a file named `shield-scan-filter.php`. Create the `mu-plugins` folder if it doesn’t exist. WordPress [loads PHP files in this folder automatically](https://developer.wordpress.org/advanced-administration/plugins/mu-plugins/).
2.  Add this code to the file:

    ~~~
    <?php
    add_filter( 'shield/scan_auto_filter_results', '__return_false' );
    ~~~

3.  [Run a manual scan](/components/scans/run-a-manual-scan/). Shield now checks these files like any others, so you may see more results.

To turn the filtering back on, delete `shield-scan-filter.php`, then run another scan.
