---
title: "GDPR and privacy"
---

Shield stores some personal data about your visitors and users, such as IP addresses and usernames. This page lists the main records, what leaves your site and how to handle a request from someone who wants to see or erase their data.

It isn't legal advice. Using Shield doesn't by itself make your site compliant with the EU General Data Protection Regulation (GDPR) or any other law.

## What Shield stores on your site

Shield keeps these records in your site's own database. The times are defaults.

| Record | Personal data it can contain | How long it's kept |
| --- | --- | --- |
| [Web Request Log](/components/logs/request-logging-overview/) | IP address, time, page address including anything after the `?`, browser details (user agent) and the user's ID if logged in | 2 days for ordinary requests. 7 days if the request involved an [offense](/components/ip-blocking/offence-limit/) or is linked to a WP Activity Log entry, and longer if the linked entry is kept longer. |
| [WP Activity Log](/components/logs/activity-logging-overview/) | Usernames, email addresses (for example, when an account is created or deleted) and part of any request the firewall blocked. Each entry is linked to its request, including the IP address. | 24 hours to 730 days, depending on the event |
| [User sessions](/components/users-and-sessions/manage-active-sessions/) | IP address, browser, login time and last activity | Until the user logs out or WordPress clears the expired session |
| User records | Last login time, most recent IP address and any two-factor authentication (2FA) details | Kept while the account exists. After it's deleted, Shield removes the last login time and most recent IP address in its next daily clean-up, but not the 2FA details. |
| Bot signals | IP address and the types of activity seen from it | 2 weeks after the last activity |
| [IP rules](/components/ip-blocking/investigate-ip-rules/) | IP address, offenses and any label you add | Offenses [expire](/components/ip-blocking/block-expiry/) 1 hour after the last one, and automatic blocks 1 hour after the last recorded visit. Rules you add stay until you remove them. |

Logs are cleared automatically. See [how long Shield keeps each type of log entry](/components/logs/#how-long-shield-keeps-logs).

## What leaves your site

-   **CrowdSec**, an outside service that shares lists of malicious IP addresses: on by default, in both the free version and ShieldPRO. Shield reports suspicious activity, including the visitor's IP address, browser user agent and the path they requested. See [what your site shares with CrowdSec and how to turn it off](/components/bot-detection/crowdsec-integration/#what-your-site-shares).
-   **ShieldNET**, our own online service: when you open an IP address in the Investigate IP panel, Shield sends that address to [ShieldNET](/components/general-settings/shieldnet/) to look up its hostname. If you turn on [SureSend](/components/integrations/suresend/), which emails login codes to administrators, ShieldNET also receives the email address, IP address and code of each administrator who logs in that way.
-   **Usage statistics**: sent to ShieldNET if you turn on **Anonymous Usage Statistics**. With ShieldPRO they're always sent, even if that setting is off. They cover your site's setup, Shield's settings and event totals, not log entries or visitors' IP addresses.
-   **WPHashes**, our online checking service: if you turn on [registration email validation](/components/users-and-sessions/registration-spam/), Shield sends it the user's email address to check for invalid or disposable addresses. This happens when an account is created or updated, not only when someone registers.
-   **ShieldBACKUPS**, if you use it: [backups are stored off-site](/components/shieldbackups/backup-data-protection/) and can contain personal data.

Other features contact other services. See [the services Shield connects to](/components/general-settings/outbound-connections/).

## Add Shield to your privacy policy

Shield suggests wording for your policy, covering cookies, user sessions and the activity log. In WordPress, go to **Settings → Privacy → Policy Guide** and find Shield's section.

Check it against your own setup before you use it. It doesn't mention the Web Request Log or the services under [What leaves your site](#what-leaves-your-site), so add any that your site uses.

## Handle a request to see or erase data

**Important**: Don't rely on WordPress's **Export Personal Data** and **Erase Personal Data** tools for Shield's data. Shield registers with both, but in Shield 22.6 it adds nothing to the export and erases nothing. WordPress may still report that the data was erased.

Shield also has no option to delete one person's log entries. They're removed when their retention period ends, and a developer can [shorten those periods](/components/logs/#how-long-shield-keeps-logs).

Confirm who the person is before you share or erase anything, then check Shield yourself:

1.  If the person has an account on your site, don't delete it until the last step. Shield doesn't delete their 2FA details with the account, and you can't remove them afterwards. Also, the username and email filters below only find existing accounts.
2.  Search both **Investigate → WP Activity Log** and **Investigate → Web Request Log**:
    -   If they have an account, search with `user_name:alice` or `user_email:alice@example.com`. Note the IP addresses in their entries.
    -   If they don't, use any IP address they can give you.

    Then search both logs for each address with `ip:192.0.2.10`. This also finds longer addresses that contain it, such as `192.0.2.101`, and several people can share one address, so check each entry.
3.  In the WP Activity Log, search for the username and then the email address on their own, without a filter. This finds entries that mention the person, such as failed logins. Check any new IP addresses as in step 2.
4.  Look at the other records:
    -   **User sessions**: **Investigate → User Sessions**.
    -   **User records**: the **User Status** column in WordPress's **Users → All Users** shows the last login and last known IP address. The person's profile shows which 2FA methods they use.
    -   **Bot signals and IP rules**: enter each IP address in **Investigate → Lookup**. Clicking the result opens its records, but also sends the address to ShieldNET to look up its hostname.
5.  For a copy of the data, copy what relates to that person. [Download Request Logs](/components/logs/download-traffic-logs-and-ip-lists/) exports every visitor's requests, so don't send that file.
6.  To erase data, do any of these that apply. Changes to an IP address affect everyone who shares it.
    -   **2FA methods**:
        1.  If you've turned off any 2FA method for the site, other than email, turn it back on. Until you turn it off again, anyone who set it up may be asked for it at login.
        2.  [Remove all the person's 2FA methods](/components/2fa/remove-google-authenticator/#help-a-locked-out-user). This includes their backup code only if they also have another active method. Afterwards, they log in without 2FA unless your site requires it.
        3.  Turn off any method you turned back on.
    -   [End their sessions](/components/users-and-sessions/manage-active-sessions/). This also deletes the session records.
    -   [Remove a block](/components/ip-blocking/investigate-ip-rules/#How-to-remove-your-IP-from-the-blocklistblacklist-lrJOd) on their IP address. This deletes the rule and its label, and the address can then reach your site again.
    -   [Remove it from the whitelist](/components/ip-blocking/investigate-ip-rules/#How-to-remove-IP-from-the-bypasswhitelist-vxlIG). This deletes the rule and its label, and Shield's usual restrictions then apply to the address again.
    -   [Reset its Local Reputation](/components/ip-blocking/investigate-ip-rules/#How-to-reset-IP-Reputation-Score-ZqUSS). This clears its bot signals, offenses and any automatic block, but not blocks you added or CrowdSec's.
7.  Finish with the account, if they have one:
    -   **If you're deleting it**, do it now. Shield removes the last login time and most recent IP address in its next daily clean-up. The deletion adds a WP Activity Log entry with the username and email address, kept for 180 days by default.
    -   **If you're keeping it**, Shield has no option to erase the last login time and most recent IP address.

These steps don't reach data already sent to the services under [What leaves your site](#what-leaves-your-site). You can [stop new reports to CrowdSec](/components/bot-detection/crowdsec-integration/#what-your-site-shares), check [when backups are removed](/components/shieldbackups/storage-and-retention/) and read [our company policies](#our-company-policies) for ShieldNET and WPHashes.

A [full reset](/guides/installation/reset-shield-settings/) removes Shield's records for everyone, along with your settings.

## Our company policies

Shield is made by Fernleaf Systems Limited. Our [GDPR statement](https://www.fernleafsystems.com/common/gdpr-statement-common/), last updated in August 2019, says:

> Security of information and privacy are Fernleaf Systems Limited’s most important assets. It is in our greatest interest that you have confidence in how we handle your personal data.
>
> We place a high importance on information security and we already comply with a number of standards that focus on it.
>
> We will always comply with the GDPR as a processor and controller of data.

You can read the policies and terms that apply to all our products and services, including the Privacy Policy and Data Policy, in the [common documents for all company products and services](https://www.fernleafsystems.com/common/).
