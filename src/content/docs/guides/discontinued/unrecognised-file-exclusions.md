---
title: "Unrecognised file exclusions"
---

> **Historical reference**

**NOTE: This option has been removed as of version 13.0. It has been replaced** **with the newer “**[**Scan Exclusions**](/components/scans/exclude-files-and-folders/)**” option that is more versatile.** 

This article is here for reference purposes only.

If the file isn't part of WordPress core, it will be picked up in the scan.  
  
But, there are a couple of files you might have there which don't ship with WordPress.

Listed by default:

_error\_log_  
_php\_error\_log_  
_.htaccess_  
_.htpasswd_  
_.user.ini_  
_php.ini_  
_web.config_  
_php\_mail.log_  
_mail.log_  
_wp-content/uploads/bb-plugin/cache/_  
<em>wp-content/uploads/cache/wpml/twig/</em>

You can list each file you want to exclude from the scan on a separate line.

**IMPORTANT**: You can add the file name or the file path. If you are adding the file path, please use "relative" paths, e.g. _wp-content/uploads/test.php_, rather than _/var/www/example-site/wp-content/uploads/test.php_.

## **Exclude Multiple Files with Regular Expressions**

You can also provide regular expressions to match multiple files. If you’re unsure of what this means, you can ignore it and use the file exclusions as normal – simply put in file names of files to ignore.

How to use regular expressions for file names:

-   Any regular expressions must be surrounded by hashes, i.e. `#`
-   You’ll need to escape/quote any special characters.
-   An example is: `#\.log#`
-   This example will match `error.log`, `test.log.txt` and so they’ll be excluded
