---
title: "File Locker"
---

File Locker keeps a saved copy of important WordPress files you choose and alerts you when one changes. Shield calls this locking a file. You can then compare the two versions and keep the change or restore the saved copy. File Locker doesn't stop a file from being changed.

File Locker requires ShieldPRO, and no files are selected by default. See [what ShieldPRO includes](/start-here/shieldpro/compare-shieldpro-features/).

You can select these files. "Root" means your main WordPress folder.

-   **WP Config** - `wp-config.php` in your WordPress folder, or in the folder above it if your server allows Shield to look there
-   **Theme functions.php** - from your active theme, or the child theme if you use one
-   **Root .htaccess**
-   **Root index.php**
-   **Root Web.Config** - Windows servers only

You can't select a file that isn't on your site. It's marked **not found**, or **IIS only** for Web.Config if your server doesn't run Windows.

<a id="How-does-the-File-Locker-system-work-q5N0o"></a>

## How does the File Locker system work?

Shield gets an encryption key from ShieldNET, Shield's online service, and uses it to encrypt the saved copies on your site. The encrypted copies are stored in your WordPress database. That key can't decrypt them, so your site can't read them. When you open a changed file to review it, Shield sends the encrypted copy to ShieldNET, which decrypts it and sends the contents back. Your site and ShieldNET must be able to connect to each other, both to save copies and to decrypt them.

When WordPress handles a visit or other request, Shield checks whether the files have been changed or deleted, at most once a minute. On a quiet site, a change may not be noticed until the next request.

File Locker doesn't replace a backup. If a missing or broken file, such as `wp-config.php`, stops WordPress from loading, you can't use Shield to restore it. Deselecting a file deletes its saved copy, and deactivating Shield deletes them all.

## Lock a file

This example uses your theme's `functions.php`.

Shield copies the file as it is now, so first make sure it contains only code you trust.

Go to **Shield → Configure → Scans → Critical File Locker**, select **Theme functions.php**, then select **Save changes**. The screenshot is from an earlier version, where this section was called **FileLocker**.

[![File Locker settings with the theme functions file selected for protection.](/downloads/4fb82390c2e021df155d.jpg)](/downloads/4fb82390c2e021df155d.jpg)

The saved copy is usually ready about a minute later, but can take longer on a quiet site. To check, reload the page and select the down arrow beside **File Locker**. The file appears under **Locked Files** when it's ready.

## Review a changed file

Opening a changed file sends the full contents of the saved and current versions to Shield's online comparison service, which is separate from ShieldNET. This includes any passwords or keys in them, such as the database password in `wp-config.php`.

Go to **Shield → Actions Queue → Fix now → Critical File Locker** and select **View 1 file**. If more files need review, the number changes and each file has its own tab.

[![The Actions Queue lists a critical File Locker change under Fix now with a link to view the file.](/downloads/f913fe6d8cc0fedca97b.jpg)](/downloads/f913fe6d8cc0fedca97b.jpg)

Compare **Original File Content** (the saved copy) with **Current File Content** line by line. If you don't recognise a change, [assess it as suspected malware](/guides/scan-results/assess-suspected-malware/) before you restore or accept anything.

Before you choose, use **Download Original File** or **Download Modified File** to keep any version you may need, because each choice replaces or deletes one of them:

-   **Restore File** overwrites the current file with the saved copy. Any changes made since the copy was saved are lost. If the file was deleted, this puts it back.
-   **Accept Changes** keeps the current file and replaces the saved copy with it. Only accept changes you recognise.
-   **Accept Removal** replaces **Accept Changes** if the file was deleted. Shield stops locking the file and deletes the saved copy.

Tick the confirmation box above the button you want, then select the button.

<a id="File-Locker-changes-email-alert-DzES8"></a>

### File Locker changes email alert

Shield emails you about File Locker changes by default. To check, go to **Reports → Reporting & Alerts Configuration → Email notifications** and find **Changes to files protected by File Locker** under **Security Alerts**. See [Alert options](/components/reports/alert-options/).

The email isn't instant. Shield sends it through WordPress scheduled tasks after it detects the change, so it can take longer on a quiet site. On a new installation, Shield holds these emails until you choose a **Report Email** address or 24 hours have passed.

## Further reading

-   [Scans overview](/components/scans/scans-overview/)
-   [A Complete Guide To The Shield Security Scans](/components/scans/guide-to-all-scans/)
-   [File Locker release article](https://getshieldsecurity.com/blog/shieldpro-feature-file-locker/)
