---
title: "Plan disaster recovery"
---

ShieldBACKUPS stores backups off-site. Recovery is manual, so plan how you’ll download and restore a working copy if a plugin fails, your site is hacked or your server goes offline.

-   Check that you can access your ShieldPRO account, email, hosting and DNS settings if WordPress is offline. If you can’t reach the WordPress dashboard, use your hosting control panel or ask your host for help accessing the files and database.
-   Confirm that you can download a recent, successful [scheduled or manual backup](/components/shieldbackups/scheduled-and-manual-backups/). Decide how much new data you could afford to lose and how you’ll recover changes since that backup.
-   Set up a separate test site with its own database. Ask your host to block public access to that site before you [test a restore](/guides/backups-and-restores/restore-a-site/). Time the download, restore and checks. If that takes longer than you can afford to be offline, agree a faster recovery plan with your host.

Here are four examples of how to respond.

<a id="1---Plugin-Update-Causes-Site-Crash-VPQlP"></a>

## #1 - Plugin Update Causes Site Crash

**What happened**

An eCommerce site updated a payment gateway plugin and encountered a fatal error, making the site inaccessible.

**How to recover**

Ask your host or developer whether it’s safe to roll back just the affected plugin to its previous version. If a site restore is needed, choose a successful backup from before the failed update. Don’t assume the update triggered a backup. If you restore the database, [reconcile newer orders and payments](/components/shieldbackups/woocommerce-support/) before reopening checkout.

<a id="2---Malware-Infection-zkz87"></a>

## #2 - Malware Infection

**What happened**

Malicious code injected by a vulnerable plugin altered site files and redirected visitors to malicious sites.

**How to recover**

Ask your host to block public access to the affected site. Preserve a private copy for investigation. Choose a backup from before the suspected compromise. Have a security specialist check it in isolation, fix the cause of the infection and replace exposed credentials before bringing the site back online. If you can’t establish when the infection began, don’t assume an older backup is clean.

<a id="3---Hosting-Server-Crash-f_Am8"></a>

## #3 - Hosting Server Crash

**What happened**

The hosting provider’s server failed, resulting in data loss and site downtime.

**How to recover**

If the original host is unavailable, download a known working backup and [restore it on a new server](/guides/backups-and-restores/restore-a-site/). Recover any missing changes from separate records and test the site before pointing the domain to the new server.

<a id="4---Manual-Code-Edit-Error-niw6g"></a>

## #4 - Manual Code Edit Error

**What happened**

Editing the _functions.php_ file caused the site to show a white screen error.

**How to recover**

Keep a copy of the edited file. If that was the only change, use your host’s file manager to replace just that theme’s `functions.php` with a known working copy from the same theme version. Test the site and dashboard. A [full restore](/guides/backups-and-restores/restore-a-site/) could overwrite unrelated changes.

For detailed ShieldBACKUPS setup instructions and activation steps, see our [Quick Start Guide here](/guides/backups-and-restores/get-started-with-shieldbackups/).
