---
title: Open Debug Info
description: Find your PHP, MySQL, WordPress and Shield details, and use the Debug Info actions.
---

Go to **Shield → Configure → Debug Info**. Use this page to check your setup or find details that support asks for. [Check for private details](#before-you-share-this-page) before sharing anything.

## Find your versions

Look under **System Info → PHP & MySQL** for the PHP and MySQL versions. **WordPress Info** lists your WordPress version, plugins and active themes. Compare the versions with [Shield's system requirements](/start-here/basics/check-system-requirements/) before updating Shield.

## Find Shield's details and checks

Look under **Shield Security Info** (**Shield Security PRO Info** on ShieldPRO):

- **Summary** shows your Shield version, **Current Cache Directory Path** and **Visitor IP Source**, which shows [where Shield gets each visitor's IP address](/components/general-settings/visitor-ip-detection/) and the address it found for you.
- **Capabilities** shows whether Shield's connection and file checks passed. If one of these says **No**, follow its guide:
    - **Can Loopback Request**: whether your site can send a request to itself, which scans need. See [Fix failed loopback requests](/guides/scan-results/fix-failed-loopback-requests/).
    - **NotBot Frontend JS Loading**: whether the script that helps tell people from bots is loading. See [Investigate a silentCAPTCHA warning](/guides/troubleshooting/investigate-a-silentcaptcha-warning/).
    - **Write TMP/Cache DIR**: whether Shield has a directory for its temporary files. See [Temporary directory](/components/general-settings/temporary-directory/).

## Review recent activity

If something changed unexpectedly, check **Recent Events Log** at the top of the page. It shows when Shield last recorded each type of event listed. For the details of an event, [review the activity log](/components/logs/review-site-activity/).

## Use the page's actions

Select the **Actions and Info** icon in the top right, then choose an action:

- **Force Check of Visitor IP Source** looks for the source that holds your current IP address and, if it finds one, saves that source for the whole site. Shield then uses it to find every visitor's address. Use it if Shield shows the wrong address for you, but first read [how to ask Shield to check again](/components/general-settings/visitor-ip-detection/#ask-shield-to-check-again).
- **Purge Provider IPs** clears Shield's saved list of IP addresses used by known services, such as search engines and Cloudflare. Shield normally refreshes this list every six hours. After a purge, it gets a new one the next time it needs it. You only need this action if Shield doesn't recognise a service whose addresses have just changed, or if support asks you to use it.
- **Reset CrowdSec Enrollment** makes Shield try again to link your site to your CrowdSec Console, where you can view security data from your sites. Shield sends your saved Enroll ID again in its next hourly task, but not while **CrowdSec IP Blocking** is **Disabled**. Use it if your site [doesn't appear in the Console](/components/bot-detection/crowdsec-enrolment-id/) and your saved Enroll ID is correct. It doesn't remove your site from the Console.
- **Print** opens a copy of the page to print.

## Before you share this page

Debug Info, including a printed copy, contains private details. Send support only the rows they need. Never post the whole page publicly.

If the **WP Hashes Token** row in Shield's **Summary** contains a token, delete it from the copy you're sharing, because it gives access to an online service Shield uses. Also hide these details unless support asks for them: your IP address, the server's name and IP addresses, folder paths, and the database host, name, user and prefix.
