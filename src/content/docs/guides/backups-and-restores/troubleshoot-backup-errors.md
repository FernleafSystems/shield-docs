---
title: "Troubleshoot backup errors"
---

While ShieldBACKUPS is designed for smooth operation, occasional issues can arise during the backup or restoration process. Below are some common problems and general steps for troubleshooting them.

<a id="Backup-Failed-Solutions-lCd7s"></a>

## "Backup Failed" Solutions

<a id="1-Server-Timeouts-Wi5tI"></a>

### 1) Server Timeouts

One of the most common issues with backups is server timeouts. If your backup fails due to a timeout, it might be because your server cannot handle the process within the default time limit. Here's how you can address this:

1.  **Check Server Settings**
    
    Review your server's settings, particularly the max\_execution\_time in your PHP configuration. You may need to increase it to give the backup more time to complete.
    
2.  **Backup During Off-Peak Hours**
    
    Consider scheduling your backups during off-peak times when server demand is lower, as this can help reduce timeouts caused by heavy traffic.
    

<a id="2-Permission-Issues-mQrFN"></a>

### 2) Permission Issues

Sometimes, the backup process may fail due to insufficient file or directory permissions. To resolve this:

1.  **Check Permissions**
    
    Ensure that ShieldBACKUPS has the appropriate permissions to access your site’s files and database. This typically involves setting your directories to 755 and files to 644.
    
2.  **File Ownership**
    
    Verify that the correct user owns the files and directories for proper access.
    

**Note**: If you encounter backup failures, it might be related to storage limits or scheduling issues.

We go into further details on this [here](/components/shieldbackups/storage-and-retention/).

<a id="Restoration-Errors-giE-M"></a>

## Restoration Errors

[Restoring a backup](/guides/backups-and-restores/restore-a-site/) can sometimes cause conflicts with the existing setup on your site. If you experience problems during a restoration, consider the following:

<a id="1-Plugin-or-Theme-Conflicts--4aWTl"></a>

### 1) Plugin or Theme Conflicts

Some plugins or themes might interfere with the restoration process. If possible, disable them temporarily while restoring your site.

<a id="2-Version-Compatibility--PMY8Q"></a>

### 2) Version Compatibility

Make sure that the backup you're restoring is compatible with the current version of WordPress you're using. Restoring an outdated backup onto a newer version of WordPress can cause compatibility issues.

<a id="3-Clear-Cache-jxt-m"></a>

### 3) Clear Cache

After restoring, clearing your site's cache is important. Cached data might conflict with the newly restored version of your site, causing display or functionality problems.

We also recommend you to check our [FAQs for ShieldBACKUPS](/components/shieldbackups/).

<a id="Need-Help-How-to-Contact-Our-Support-with-Debug-Data-BUjka"></a>

## Need Help? How to Contact Our Support with Debug Data

If the issue persists despite troubleshooting, [our support team](/start-here/getting-help/contact-shieldpro-support/) is available to assist you. To help us resolve the issue efficiently, please follow these steps:

<a id="1-Gather-Logs-and-Screenshots-iU8xd"></a>

### 1) Gather Logs and Screenshots

When contacting us, please provide any server error logs or screenshots of the issue. This will help us understand exactly what’s going wrong.

<a id="2-Provide-a-Clear-Description-q7eAR"></a>

### 2) Provide a Clear Description

Give us a detailed description of the problem, including what you were doing when it occurred and any error messages that appeared. This will help us assist you more effectively.

By following these steps, you’ll be able to get your backups up and running again quickly with our help.
