---
title: "Understand a blocked request"
---

The [Firewall](/components/firewall/firewall-overview/) of the Shield Security plugin is an Application Level Firewall. This means it only acts, and can only act, at the WordPress level.

It's designed to analyse data sent to your WordPress site and block any requests that appear to be malicious.

We don’t write to the core _.htaccess_ files on principle, so we don’t affect how Apache handles web requests. Instead, we examine the data in these requests and then allow or block WordPress from loading depending on the rules you have chosen.

Shield analyses the information contained within the GET and POST data sent to your site. [This is explained in more detail here](/components/firewall/firewall-overview/).

When it detects something that it doesn’t like – it’ll kill that web request and prevent WordPress from loading any further. In this way, it prevents WordPress from receiving/using malicious data that’s been sent to it to for the purpose of causing trouble.

**Important**: The Aggressive Scan (Rule) option employs a set of aggressive rules to detect and block malicious data submitted to your site. _**It may cause an increase in false-positive firewall blocks.**_

If you notice any legitimate request blocks, best it to disable this option entirely. This action won't make your site less secure.

<a id="How-to-stop-Shield-Firewall-block-CfdW_"></a>

## How to stop Shield Firewall block

When the Shield firewall has been triggered, you'll get a block message.

It can happen that you, as a site owner or your site visitors get blocked by the firewall. To stop this block, follow the below steps.

<a id="Step-1-Go-to-your-WP-Activity-Log-rKBuC"></a>

### Step #1: Go to your WP Activity Log

Review your [WP Activity Log](/components/logs/review-site-activity/) and filter for firewall events to find the block entry. It'll tell you what exact firewall rule has been triggered, and the offending parameter. 

In this example

-   firewall rule (option) triggered is _Directory Traversals_
-   the offending request parameter is _test-firewall-block-rule_

<a id="Step-2-Whitelist-the-offending-parameter-or-turn-off-the-firewall-r-m0L7N"></a>

### Step #2: Whitelist the offending parameter, or turn off the firewall rule (option)

So, to stop this firewall block, you always have 2 options

1.  Whitelist the parameter; or
2.  disable the firewall rule (option).

To do this, you may go to Configure > Attacks > Advanced options > [Whitelist Parameters field](/components/firewall/page-and-parameter-exceptions/). (see the screenshot below)

The parameter to whitelist is 

<strong>\*,</strong> <strong>test-firewall-block-rule</strong>

(\* (asterisks) refers to all pages)

[![Advanced firewall settings showing a sample entry in Whitelist Parameters.](/downloads/414ccf24d2f763eb3654.jpg)](/downloads/414ccf24d2f763eb3654.jpg)

Example: Whitelist parameter

If this doesn't work, or you simply don't want to whitelist the parameter, you'll need to turn off the offending firewall rule (option) under Firewall rules. In this example, it's Directory Traversals.

[![Attacks settings showing the Directory Traversals firewall rule switched off.](/downloads/092eaa0b6e739cc6881e.jpg)](/downloads/092eaa0b6e739cc6881e.jpg)

Example: Disable Directory Traversals option/rule

**Note**: You may also want to read [How to interpret Firewall entries in the Activity Log and whitelist parameters (examples)](/components/firewall/review-firewall-log-entries/).

<a id="You-are-locked-out-as-the-result-of-firewall-What-should-you-do-y4eAX"></a>

## You are locked out as the result of firewall. What should you do?

In that case, follow these steps:

1.  Go to your FTP for this site and create a "forceoff" file by [following the steps outlined in this guide here](/guides/regain-access/check-who-can-restore-access/).
    
    This will keep Shield active, allowing you to get back in and change plugin settings.
    
2.  Log into your site
3.  Go to the Investigate section > IP Rules table and [remove your IP from the blacklist](/components/ip-blocking/investigate-ip-rules/).
4.  Go to your [WP Activity Log Viewer](/components/logs/review-site-activity/) to find the firewall block (explained above)
5.  Whitelist the parameter, or turn off the firewall offending rule (option) (explained above)
6.  Remove a "forceoff" file

To learn more about the Shield's Firewall, [read this article here](/components/firewall/firewall-overview/).
