---
title: "Multisite support"
---

ShieldBACKUPS supports WordPress Multisite. A network backup is designed to cover the main site and subsites together, subject to [backup exclusions](/components/shieldbackups/backup-coverage/).

Check that your ShieldPRO licence includes backups and that the site has a valid TLS certificate. Follow the [ShieldBACKUPS Start Guide](/guides/backups-and-restores/get-started-with-shieldbackups/) to activate backups. In [Sites Manager](https://getshieldsecurity.com/account/sites/), check the date and time of the latest successful backup.

<a id="Whats-Included-in-a-Multisite-Backup-3O48S"></a>
<a id="whats-included-in-a-multisite-backup"></a>

## Test a Multisite Backup

Before relying on a backup, check that you can recover the following from it.

-   Content and settings for the main site and each subsite
-   Shared themes and plugins
-   Media files and uploads
-   Network and subsite database tables, including shared user accounts

Test a [manual restore](/guides/backups-and-restores/restore-a-site/) on an isolated copy of the network with a separate database. If network or subsite URLs change, even temporarily for testing, ask a Multisite specialist to update them on the copy before you open any subsite or sign in.

Open each subsite at its test address and check its content, media and user access.

<a id="Can-I-Back-Up-or-Restore-Individual-Subsites-XnPce"></a>

## Can I Back Up or Restore Individual Subsites?

ShieldBACKUPS doesn’t create separate backups for individual subsites. Plan to recover the network as a whole. Restoring a network backup over the live network to fix one subsite could undo changes on every other site. Ask your network administrator to recover the affected content from an isolated copy instead.

<a id="Is-ShieldBACKUPS-Right-for-My-Multisite-Setup-wawXF"></a>

## Is ShieldBACKUPS Right for My Multisite Setup?

Plan a separate way to recover individual sites if you need any of the following.

-   Subsite-only backups
-   Subsite-specific restore options
-   Independent scheduling for subsites

<a id="Need-Help-MvcE0"></a>

### Need Help?

If you’re unsure whether ShieldBACKUPS is right for your WordPress Multisite setup or have more specific requirements, please feel free to reach out to [our support team](/start-here/getting-help/contact-shieldpro-support/). We’re here to help you find the best solution for your site.
