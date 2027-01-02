---
title: "Test a backup"
---

Test a ShieldBACKUPS backup before you need it. First check that the files and database are in the archive, then restore them to a separate test site. Only the restore shows that you can rebuild a working site from the backup.

You need a successful backup to test. ShieldBACKUPS requires the ShieldPRO [Plus plan](https://getshieldsecurity.com/pricing/). If backups aren’t on yet, [get started with ShieldBACKUPS](/guides/backups-and-restores/get-started-with-shieldbackups/).

<a id="Why-Should-You-Test-Backups-ptlce"></a>

## Why Should You Test Backups?

A **Success** result on Shield’s **ShieldBACKUPS** card only means that the backup finished. A test lets you find missing files, import errors and gaps in your restore steps without changing your live site.

<a id="Step-1-Check-the-Contents-of-Your-Backup-AKJvu"></a>

## Step 1: Check the Contents of Your Backup

The ZIP can contain personal data and database credentials. Keep the ZIP, its contents and any download link private.

1.  If emailed codes or passkeys are your only 2FA methods, they won’t work on the isolated test site. Before downloading, [set up an authenticator app](/components/2fa/enable-google-authenticator/) or [save a backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in) on the live site, then [request a new backup](/components/shieldbackups/scheduled-and-manual-backups/#how-to-initiate-manual-backups) and wait for it to succeed, as older backups won’t include the change.
2.  Follow **Download a copy** in [How to initiate manual backups](/components/shieldbackups/scheduled-and-manual-backups/#how-to-initiate-manual-backups) to get the ZIP for your most recent successful backup. Note the backup’s date and time, so you know which recent content should be in the copy.
3.  Extract it in a private folder on your computer. Don’t extract it inside your live site’s folders. If it won’t open, download it again.
4.  Check that you can find:
    -   The database export (`.sql`), which shouldn’t be empty. It may be in a folder called `worpdrive` (that’s the correct spelling).
    -   `wp-config.php` and the `wp-admin`, `wp-includes` and `wp-content` folders.
    -   Your plugins and themes in `wp-content/plugins` and `wp-content/themes`.
    -   Recent images and documents in `wp-content/uploads`.
5.  If something is missing, check [what’s excluded and why](/components/shieldbackups/backup-coverage/). Keep a separate copy of any excluded files you need. If the missing item should be there, [contact support](/start-here/getting-help/contact-shieldpro-support/).

<a id="Step-2-Optional-Test-a-Restore-on-a-Staging-Site-xF-5t"></a>
<a id="step-2-optional-test-a-restore-on-a-staging-site"></a>

## Step 2: Test a Restore on a Staging Site

Use a staging site or a local development environment. Either one needs its own empty directory and its own empty database. Ask your host or developer for help if you haven’t restored a site before. For a Multisite network, read [Test a Multisite backup](/components/shieldbackups/multisite-support/#test-a-multisite-backup) first. Its URLs need specialist changes before you open the copy.

**Isolate the copy before you open it.** Otherwise, even a local copy can email your customers, run scheduled jobs, take real payments or change your live database.

1.  Follow [Restore to an isolated site](/guides/backups-and-restores/restore-a-site/#restore-to-an-isolated-site), starting with its safeguards. Where it offers a choice of files, follow **Full site**. Stop before the guide’s next section, **Return to service**, which replaces your live site.
2.  Check the restored copy at its test address:
    -   You can sign in, and the dashboard loads without errors. If asked for 2FA, use your authenticator app or backup code.
    -   Key pages, menus, images and downloads work.
    -   Your plugins and theme are active and their settings are right. Shield stays active, but its Pro features may turn off because the test address has no license. Your saved Pro settings are kept, so this doesn’t mean the backup is faulty.
    -   The latest posts, pages, users and form entries from before the backup are there. Changes made after the backup won’t be.
    -   For a store, recent products, customers and orders are there. See [what to check for WooCommerce](/components/shieldbackups/woocommerce-support/).
    -   For a Multisite network, each subsite’s content, media and user access are right.
3.  Note how long the restore took, any problems and any files you had to add separately. You’ll need this if you ever restore the live site.

If the import reports errors or a check fails, don’t rely on this backup yet. Keep any other backups you have, note the exact error and ask your host or [our support team](/start-here/getting-help/contact-shieldpro-support/) for help.

A working copy isn’t proof that the backup is free of malware. If you suspect a hack, follow [the malware recovery advice](/guides/backups-and-restores/plan-disaster-recovery/#2---Malware-Infection-zkz87).

## Step 3: Remove the Test Copies

If you want to keep the ZIP, move it to [encrypted storage outside any public web folder](/components/shieldbackups/backup-data-protection/#encryption-and-secure-data-transfer) first. Then delete:

-   The test site’s files, its database and its database user. Check each name first so you don’t delete anything from the live site.
-   Any other copies of the ZIP, the extracted files and the SQL export, on your computer and on any server you copied them to.

<a id="Need-Help-Downloading-or-Testing-a-Backup-HMWnC"></a>

## Need Help Downloading or Testing a Backup?

[Contact our support team](/start-here/getting-help/contact-shieldpro-support/).
