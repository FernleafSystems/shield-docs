---
title: "File Locker"
---

The File Locker system is a part of the [Scans Zone](/components/scans/scans-overview/) of the Shield Security plugin.

It detects changes to the some of the most important WordPress files as they happen (in realtime). Then, lets you examine contents and revert as required.

The files covered with File Locker system are

-   **WP Config**
-   **Theme functions.php**
-   **Root .htaccess**
-   **Root index.php**
-   **Root Web.Config** 
    
    **Note:** Web.Config is Windows/IIS _only_. To enable this feature, you'll need to be on IIS web server. If not, this will show as "unavailable".
    

WordPress File Locker is best explained in the [release article here](https://getshieldsecurity.com/blog/shieldpro-feature-file-locker/).

<a id="How-does-the-File-Locker-system-work-q5N0o"></a>

## How does the File Locker system work?

The following is a brief outline to how Shield‘s WordPress File Locker system works:

1.  Shield scans your installation for your index.php, wp-config.php and .htaccess files in your top-level WordPress installation directory and also your theme functions.php file.
2.  For any files that are found, the Shield will request an OpenSSL Public Key from the ShieldNET API.
3.  If a public key is obtained from the API, Shield (on your site) makes a copy of the file contents and encrypts them using the public key, and stores it in your WordPress database.
4.  Shield will monitor these files and if they’re modified, or deleted, you’ll be alerted.
5.  You can then view the precise changes from within the Shield Scan section and compare them line-by-line.
6.  Once you’ve decided whether these changes are good, or bad, you can then accept the changes, or restore the file to its original state.

For example, let's say you want to lock your theme functions.php file.

The first thing to do is to go to the Shield main sidebar menu > Configure > Scans > FileLocker and select "Theme functions.php" file option, as shown in the screenshot below.

[![File Locker settings with the theme functions file selected for protection.](/downloads/4fb82390c2e021df155d.jpg)](/downloads/4fb82390c2e021df155d.jpg)

If this file is modified, you'll be alerted by email. 

**Important**: To receive this type of email alert, please ensure that you have this enabled in the [Reporting section](/components/scans/guide-to-all-scans/) of the plugin.

Then, you can go to the Actions Queue section > Fix Now > Critical File Locker, and you'll see that there's a warning about this file. (see the screenshot below)

[![The Actions Queue lists a critical File Locker change under Fix now with a link to view the file.](/downloads/f913fe6d8cc0fedca97b.jpg)](/downloads/f913fe6d8cc0fedca97b.jpg)

When you click to view file and select it to review, you'll be presented with the original and modified file content so you could compare them line-by-line and decide whether you want to accept the change, or restore the file to its original state.

<a id="File-Locker-changes-email-alert-DzES8"></a>

### File Locker changes email alert

Shield’s File Locker scanner will normally alert you to the changes via the standard [Report Alert feature](/components/scans/guide-to-all-scans/).

However, you can be instantly alerted as soon as a File Locker changes have been discovered by using [Instant Alerts feature](/components/reports/alert-options/).

We also highly recommend you to read [A Complete Guide To The Shield Security Scans here](/components/scans/guide-to-all-scans/).

> **Note**: ShieldPRO is required for this feature. To find out what the extra ShieldPRO features are and how to purchase, [please follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
