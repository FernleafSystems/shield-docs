---
title: "WooCommerce support"
---

ShieldBACKUPS can back up your WooCommerce store’s WordPress files and database records, including products and orders. Data held only by your payment provider is outside the site backup.

Restoring a backup can undo orders and updates made since that backup. It won’t reverse payments or refunds already processed by your payment gateway.

<a id="What-ShieldBACKUPS-Covers-v3wWJ"></a>

## What ShieldBACKUPS Covers

After [activating ShieldBACKUPS](/guides/backups-and-restores/get-started-with-shieldbackups/), review the [backup exclusions](/components/shieldbackups/backup-coverage/).

[Test a backup](/guides/backups-and-restores/test-a-backup/) on an isolated test site. Before starting the test site, disable its outgoing email, live payments and scheduled renewals. Check that you can recover these store records.

-   Orders and customer information
-   Product inventory and pricing
-   Subscriptions and renewal orders, if applicable
-   Plugin and theme settings

Check the date and time of the latest successful backup. Keep a separate, up-to-date record of orders and changes since then.

<a id="WooCommerce-Data-Security--THPh0"></a>

## WooCommerce Data Security

Backups and order exports can contain customer names, addresses and purchase histories. [Protect these files](/components/shieldbackups/backup-data-protection/) and restrict access to the people handling recovery.

<a id="Restoring-Your-WooCommerce-Store-Q2lbU"></a>

## Restoring Your WooCommerce Store

1.  Ask your developer or host to help pause checkout, scheduled renewals and other changes before restoring. If your payment provider schedules renewals, confirm the pause with them. Keep a private copy of the current files and database if available. Preserve newer orders and make sure you can access the gateway’s transaction history.
2.  [Restore the backup](/guides/backups-and-restores/restore-a-site/) in isolation. Stop before **Return to service**. Compare orders and refunds with your saved records and gateway transactions since the backup. Recover missing orders and correct stock levels without charging customers again.
3.  Check pending renewals and next payment dates against payments already taken. A restored renewal could charge a customer twice. Follow [WooCommerce’s guidance on restoring subscriptions](https://woocommerce.com/document/subscriptions/restore-backup-subscriptions/) if you use WooCommerce Subscriptions.
4.  Resolve discrepancies with your developer or payment provider. Then follow [Return to service](/guides/backups-and-restores/restore-a-site/#return-to-service) before reopening checkout. Only the live store should process real payments and renewals.

<a id="Is-There-a-Backup-Limit-for-Store-Size-oWegW"></a>

## Is There a Backup Limit for Store Size?

By default, Shield skips individual files of 200 MiB or more when listing files for backup. Keep separate copies of excluded product downloads and media. For overall storage, check [ShieldBACKUPS storage and limits](/components/shieldbackups/storage-and-retention/).

<a id="Need-Help-xi_EO"></a>

### Need Help?

If you have questions about how ShieldBACKUPS works with your WooCommerce setup, or if you’re not seeing expected backup data, [our support team](/start-here/getting-help/contact-shieldpro-support/) is here to help.
