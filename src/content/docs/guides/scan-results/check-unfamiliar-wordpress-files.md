---
title: "Check unfamiliar WordPress files"
---

The [Unrecognised File Scanner](/components/scans/unrecognised-file-scanner/) is a part of the Automatic WordPress File Scanner. It's designed to do 1 thing:

> **Find and report on any files in your core WordPress directories that do not belong to the original core files as distributed from WordPress.org.**

If it reports on a file that you believe to be legitimate for **any reason whatsoever**, that doesn't mean the system is broken. It means that you're storing, whether you realised it or not, non-WordPress core files in the core WordPress directories.

We, the people at iControlWP/Shield, don't know whether these files on your site are valid, if they should be there, if they're hacked files, or whatever they could be.

As the site administrator, it's your role to now investigate and determine what they are and if you need to do anything about them. We cannot answer that question for you.

Before you received these emails you were **unaware** that non-standard WordPress files were present in your WordPress core directories. Perhaps they're fine.  If you think they're fine, you can turn off the scan as outlined above.

Another type of file that is found in the core directories is the **PHP error log**.

<a id="What-is-the-PHP-error-log-file-rFW3P"></a>

## What is the PHP error log file?

There are different types of errors, and depending on the nature of your site, you'll want easy access to them. These errors can be simply notices or warnings, or they could be more serious and even "fatal".

PHP will output these errors to a file, or even to the screen (your web page), or do both, depending on how it's configured.

How errors are handled is up to you. You can change what gets logged, and where they're output to.

<a id="How-to-handle-PHP-errors-9PH22"></a>

### How to handle PHP errors?

There are many ways to handle PHP errors. Here are the simplest ones:

-   tell PHP whether or not to _display_ errors e.g. output them to your web pages
-   tell PHP which error levels to output 
-   tell PHP which file to output the errors to
-   tell PHP not to log any errors!

Find out here on [how to make PHP errors behave just how you want them to](https://www.icontrolwp.com/blog/consolidate-php-error-log-files/).
