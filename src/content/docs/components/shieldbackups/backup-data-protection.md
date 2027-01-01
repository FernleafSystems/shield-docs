---
title: "Backup data protection"
---

ShieldBACKUPS stores encrypted backups off-site. The credentials used to access that storage aren’t kept on your WordPress site.

<a id="Backup-Security--UTOsM"></a>

## Backup Security

A WordPress backup can contain personal data, customer orders and database credentials. Protect access to both your ShieldPRO account and any copies you download.

If your site is compromised, a backup may already contain affected files or data. Check the backup date and [test the copy in isolation](/guides/backups-and-restores/test-a-backup/) before restoring it.

Learn more about [ShieldBACKUPS access and activation here](/guides/backups-and-restores/get-started-with-shieldbackups/).

<a id="Encryption-and-Secure-Data-Transfer-n2Q71"></a>

## Encryption and Secure Data Transfer

Your site needs a valid TLS (SSL) certificate so ShieldBACKUPS can connect over HTTPS. Check all [ShieldBACKUPS requirements here](/guides/backups-and-restores/get-started-with-shieldbackups/).

For current encryption details, contact [ShieldPRO support](/start-here/getting-help/contact-shieldpro-support/). The [2025 launch article](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/) describes the original design.

Use an encrypted connection when moving a backup. Store downloaded archives and database exports in encrypted storage outside any publicly accessible web directory. Remove temporary copies after use.

<a id="Access-Control-and-Notifications--SK3I"></a>

## Access Control and Notifications

Manage backups through your [Shield Security PRO account](https://getshieldsecurity.com/account/). Enable [Two-Factor Authentication (2FA)](https://getshieldsecurity.com/account/security/) and protect the email account you use for downloads. Keep backup links private.

After requesting an [on-demand (manual) backup](/components/shieldbackups/scheduled-and-manual-backups/), check that the new backup completed successfully and is available to download, even if you receive a notification.

<a id="Compliance-with-Data-Protection-Regulations-JTRfT"></a>

## Compliance with Data Protection Regulations

Read [Fernleaf Systems’ GDPR statement](https://www.fernleafsystems.com/common/gdpr-statement-common/). If you have specific requirements under GDPR, HIPAA or other rules, confirm where your backups are processed and stored, how they’re encrypted, who can access them and which agreements apply before you enable backups.

If you need any further clarification or support with backups, don’t hesitate to [reach out to us](/start-here/getting-help/contact-shieldpro-support/).
