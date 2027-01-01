---
title: "Backup coverage"
---

Before you rely on ShieldBACKUPS, check which files and database records you’ll need to [restore your site](/guides/backups-and-restores/restore-a-site/). Keep a separate copy of anything essential that the backup leaves out.

<a id="What-Does-ShieldBACKUPS-Include-TX7pL"></a>

## What Does ShieldBACKUPS Include?

ShieldBACKUPS backs up WordPress files and database content, subject to the exclusions below.

<a id="WordPress-Core-Files-2g3jj"></a>
<a id="wordpress-core-files"></a>

-   **WordPress Core Files** — the files that make WordPress itself run.
-   **Site Database** — posts, pages, comments, settings, users and plugin data in WordPress tables.
-   **Themes** — installed themes, both active and inactive.
-   **Plugins** — plugin files and settings stored in the database.
-   **Uploads Folder** — media such as images, videos, PDFs and documents in `wp-content/uploads/`.

Shield checks tables whose names start with your WordPress table prefix, such as `wp_`. On Multisite it uses the network’s base prefix. Database views (saved queries) are skipped because they have no storage engine.

Even tables with the right prefix can be excluded. [Test a backup](/guides/backups-and-restores/test-a-backup/) to check your custom tables. Keep separate copies of missing data and externally stored media.

<a id="What-Does-ShieldBACKUPS-Exclude--And-Why-AlICQ"></a>

## What Does ShieldBACKUPS Exclude — And Why?

The [ShieldBACKUPS release article](https://getshieldsecurity.com/blog/introducing-shieldbackups-secure-wordpress-backups/) lists common exclusions. The list isn’t exhaustive.

-   **Archive Files** — Common archive formats such as _.zip, .gz, .gzip, .tar_ are excluded to avoid backing up old backups or compressed files that can be stored elsewhere.

-   **Backup Archives from Other Plugins** — Backups created by other plugins are ignored to prevent redundancy and storage bloat.

-   **Version Control Directories** — Folders like .git or .svn are excluded as they are not needed for site recovery.

-   **SQL Export Dumps** — Database export files such as .sql are skipped to avoid unnecessary duplication.

-   **Logs** — Examples include error logs and large database logs such as [Shield’s Activity Logs](/components/logs/review-site-activity/).

-   **Cache and Temporary Files** — Cache directories and temporary plugin files are excluded since these can be regenerated.

-   **Transient Options** — Transient data stored in the WordPress options table is excluded as it can be regenerated.

-   **Large Files** — When listing files for backup, Shield skips individual files of 200 MiB (209,715,200 bytes) or more by default. This can include media in your uploads folder.

<a id="Why-These-Exclusions-Matter-iexqV"></a>

### Why These Exclusions Matter

-   **Backup Speed and Efficiency** — Avoiding unnecessary files reduces the time and resources needed to create and store backups.

-   **Storage Space Management** — Excluding large, redundant, or temporary files helps keep backups within storage limits.

For example, if you sell downloadable ZIP files, keep the originals separately. [Test a backup](/guides/backups-and-restores/test-a-backup/) to check that you can restore the product pages and supply the downloads.

For storage implications of included and excluded files, see [ShieldBACKUPS Storage: Retention & Limits](/components/shieldbackups/storage-and-retention/). For detailed setup instructions and activation steps, see our [Quick Start Guide](/guides/backups-and-restores/get-started-with-shieldbackups/).

<a id="What-About-WordPress-Multisite-vW4qN"></a>

## What About WordPress Multisite?

ShieldBACKUPS is designed for network backups. Check the [Multisite guidance](/components/shieldbackups/multisite-support/) before relying on it to recover a particular subsite.

If you're unsure whether something on your site is included in the backup, feel free to [reach out to us](/start-here/getting-help/contact-shieldpro-support/).
