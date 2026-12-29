---
title: "WordPress obscurity options"
---

The WordPress Obscurity options obscure certain WordPress settings from public view.

**Note**: Obscurity is not true security and so the following settings are down to your personal tastes.

<a id="The-WordPress-Obscurity-options-explanations-yUMt-"></a>

## The WordPress Obscurity options explanations

<a id="Option-Disable-File-Editing-q1E1V"></a>

### Option: Disable File Editing

This option removes the option to directly edit any files from within the WordPress admin area.

Equivalent to setting "DISALLOW\_FILE\_EDIT" to TRUE.

[Read more about this here.](/components/wordpress-apis/disable-file-editing/)

<a id="Option-Block-Username-Fishing-pwvGg"></a>

### Option: Block Username Fishing

This option is located under the main navigation menu > Configure > Login > Password guessing. It bocks the ability to discover WordPress usernames based on author IDs.

**Important**: Enabling this option may interfere with expected operations of your site.

If you want any URL requests containing "author=" to be killed, enable this option.

For further reading on the Block Username Fishing using author IDs scans, [read the blog article here](https://getshieldsecurity.com/blog/block-username-fishing-using-author-ids-scans/).

<a id="Option-Clean-WP-Files-VIUlJ"></a>

### Option: Clean WP Files

This option is located under the main navigation menu > Configure > Hardening > Admin file editing. You can use it to automatically delete WordPress files that aren't necessary.

The cleanup process runs once each day.

Files Deleted:   `wp-config-sample.php`   `readme.html`   `license.txt`
