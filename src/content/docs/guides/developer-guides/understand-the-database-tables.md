---
title: "Understand the database tables"
---

Shield table names start with your WordPress database prefix followed by `icwp_wpsf_`. For example, with the prefix `wp_`, the request log table is `wp_icwp_wpsf_req_logs`.

Shield 22.6.0 defines the following tables. The tables present on your site can vary by version and feature.

| Table suffix | Stores | References |
| --- | --- | --- |
| `ips` | IP addresses | — |
| `ip_meta` | IP address metadata | `ips` |
| `ip_rules` | IP rules | `ips` |
| `botsignal` | Bot signals | `ips` |
| `crowdsec_signals` | CrowdSec signals | — |
| `req_logs` | Web requests | `ips` |
| `at_logs` | Activity logs | `req_logs` |
| `at_meta` | Activity log metadata | `at_logs` |
| `snapshots` | Site snapshots | — |
| `scans` | Scans | — |
| `scanitems` | Batches of files, plugins and themes queued for scanning | `scans` |
| `scanresults` | Which items each scan flagged | `scans`, `resultitems` |
| `resultitems` | Files, plugins and themes flagged by scans | — |
| `resultitem_meta` | Why each item was flagged, and other details | `resultitems` |
| `malware` | Malware file records | — |
| `malware_chunks` | Malware sample chunks | `malware` |
| `file_locker` | File Locker data | — |
| `rules` | Security rules | — |
| `event` | Events and statistics | — |
| `user_meta` | User metadata | `ips` |
| `mfa` | Two-factor authentication records | — |
| `reports` | Security reports | — |
| `importexport_profiles` | Sync profiles | — |
| `importexport_sites` | Client sites | — |

<a id="Tables-Linked-By-Foreign-Keys-MDTsi"></a>

## Tables Linked By Foreign Keys

The **References** column lists the targets of each table's foreign keys. For example, an activity entry in `at_logs` points to a request in `req_logs`, which points to an address in `ips`. Deleting a request directly can also delete linked activity entries and their metadata.

<a id="How-To-Delete-all-the-traffic-logs-sTkFv"></a>
<a id="how-to-delete-all-the-traffic-logs"></a>

## Traffic log cleanup

Neither **Web Request Log** nor **WP Activity Log** has a button to clear all entries. Don't use `TRUNCATE` to clear either log. MySQL can reject it when another table references the log, and clearing a table can destroy investigation history.

Shield checks for expired logs hourly. It keeps a request while any activity entry still refers to it, even after the request's usual retention period ends. To change how long Shield keeps logs, see the [retention periods and developer filters](/components/logs/#how-long-shield-keeps-logs).

<a id="How-To-Delete-all-the-Activity-Logs-wymQp"></a>
<a id="how-to-delete-all-the-activity-logs"></a>

## Activity log cleanup

Shield removes expired activity entries according to the event type. It then checks which expired requests can be removed. If a cleanup run reaches its time limit, the next run continues the work.

<a id="Deleting-Tables-Me5tb"></a>

## Deleting Tables

MySQL can prevent you from dropping a table if another table references it through a foreign key. Don't drop Shield tables manually, even when Shield is inactive. Deactivating Shield clears scan results and File Locker's saved copies.

**Back up the database before maintenance.** If Shield offers **Run Database Repair**, the repair can delete tables containing logs, IP rules and scan results. Repair won't recover lost records.
