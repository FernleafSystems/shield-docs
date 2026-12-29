---
title: "Plan disaster recovery"
---

Even well-maintained WordPress sites can face unexpected problems — whether due to plugin errors, malware attacks, or hosting failures. ShieldBACKUPS ensures you always have a reliable backup ready to restore your site quickly. Here are some real-world examples of how ShieldBACKUPS can help:

<a id="1---Plugin-Update-Causes-Site-Crash-VPQlP"></a>

## #1 - Plugin Update Causes Site Crash

**What happened:**

An eCommerce site updated a payment gateway plugin and encountered a fatal error, making the site inaccessible.

**How ShieldBACKUPS helped:**

Because ShieldBACKUPS runs scheduled automatic backups, the site owner was able to restore the last working backup with a single click via the Shield Security PRO interface. This minimised downtime and prevented lost sales.

> **Note**: Backups are not triggered automatically by plugin updates; they rely on [regular scheduled backups or manual initiation](/components/shieldbackups/scheduled-and-manual-backups/).

<a id="2---Malware-Infection-zkz87"></a>

## #2 - Malware Infection

**What happened:**

Malicious code injected by a vulnerable plugin altered site files and redirected visitors to malicious sites.

**How ShieldBACKUPS helped:**

A clean backup taken before the infection was restored after malware cleanup. This saved hours of manual repair and got the site back to normal quickly.

> **Note**: ShieldBACKUPS does not automatically create backups before malware removal; you must have a recent backup available from the [scheduled backups or manual backups](/components/shieldbackups/scheduled-and-manual-backups/).

<a id="3---Hosting-Server-Crash-f_Am8"></a>

## #3 - Hosting Server Crash

**What happened:**

The hosting provider’s server failed, resulting in data loss and site downtime.

**How ShieldBACKUPS helped:**

Since backups are stored offsite on Shield Security’s secure data storage systems unaffected by the hosting environment, the site owner could download the backup archive and [restore the entire site](/guides/backups-and-restores/restore-a-site/) on a new server.

<a id="4---Manual-Code-Edit-Error-niw6g"></a>

## #4 - Manual Code Edit Error

**What happened:**

Editing the _functions.php_ file caused the site to show a white screen error.

**How ShieldBACKUPS helped:**

A recent backup was available to download from the Shield Security PRO interface. The site owner downloaded the backup and [restored the site manually](/guides/backups-and-restores/restore-a-site/) — no need for complex recovery processes or developer intervention.

For detailed ShieldBACKUPS setup instructions and activation steps, see our [Quick Start Guide here](/guides/backups-and-restores/get-started-with-shieldbackups/).
