---
title: "Understand files ignored by ShieldNET"
---

The Shield's [Malware scanner](/components/scans/malware-scanner/) identifies “code patterns” that “look” like malware. This has a huge advantage over other approaches: Shield is more likely to detect bespoke, and never-before-seen malware. If any code exists on your site, and it’s using common malware tricks, Shield will find it.

When Shield reports a file as being malware, and it actually isn’t, this is called [a false positive](/guides/scan-results/assess-suspected-malware/). 

When the Malware scanner identifies a **false positive malware file**, and each time you mark it as ignored in scan results, it sends that as a "false positive" signal to [ShieldNET](https://getshieldsecurity.com/blog/shieldnet-wordpress-network-threat-intelligence/), so that in the future it probably won't be picked up on the scans.

[![The PHP Malware results highlight the Ignore action for a selected file.](/downloads/bd0a462b692e9f5a1b41.jpg)](/downloads/bd0a462b692e9f5a1b41.jpg)

  Example: Ignore action options in scan results

You might receive an [email alert report](/components/scans/guide-to-all-scans/) that there is a malware file detected but there is nothing about that file in your [activity log](/components/logs/review-site-activity/) (file was not deleted automatically) and it isn't showing up in scan results either.

That means that you've probably already ignored it and that sent the signal to ShieldNET that a file was a false positive. It won't be picked up by the scan any longer.
