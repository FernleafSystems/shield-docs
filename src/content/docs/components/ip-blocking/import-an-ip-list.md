---
title: "Import an IP list"
---

If you have a large collection of IP addresses to block (blacklist) or whitelist, you can import them into Shield from a text file instead of adding them one at a time.

**Requirements**

-   [ShieldPRO](https://getshieldsecurity.com/)
-   A [working WordPress cron](/guides/installation/check-scheduled-update-jobs/#1---check-that-scheduled-jobs-are-running)
-   [Automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) turned on, or Shield won't import either list. It's on by default.

**Check your list first:**

-   **Blocking:** imported blocks are permanent until you remove them. The import doesn't stop you blocking yourself, so make sure that no address or [range](/components/ip-blocking/define-ip-ranges/) in the list includes [your own IP address](https://getshieldsecurity.com/my-ip/). Shield skips any IP that's already whitelisted, and won't block it even if an imported range includes it.
-   **Whitelisting:** this [lifts Shield's usual restrictions](/components/ip-blocking/scope-of-ip-exceptions/) for everyone using those addresses, so only include ones you trust. Whitelisting a single IP also removes its own manual or automatic block.

To import a list:

1.  Create a plain text file with only 1 IP address, or 1 IP range in CIDR notation, on each line.
2.  Name the file for the list you want to add to:
    -   **ip\_import\_black.txt** - blacklist
    -   **ip\_import\_white.txt** - whitelist
3.  Keep a copy of the file, because Shield deletes the one you upload.
4.  Using your hosting file manager or SFTP, upload the file to the Shield plugin's `flags` folder, usually `wp-content/plugins/wp-simple-firewall/flags/`.
5.  Allow at least an hour, then [check that the IPs were imported](#how-it-works).

<a id="How-It-Works-Bzo4Z"></a>

## How It Works

Shield checks for the file once an hour, using the WordPress cron. If the file is still there after a few hours, [check that the cron is working](/guides/installation/check-scheduled-update-jobs/#1---check-that-scheduled-jobs-are-running) and that automatic IP blocking is turned on.

Shield deletes the file before it adds the IPs, so **a missing file doesn't mean that the import worked**. To check, go to Investigate > [IP Rules](/components/ip-blocking/investigate-ip-rules/) and set the **Type** filter to **Manual Block** or **Whitelist**. Your IP addresses and ranges should be listed. If the filter doesn't offer that type, there are no rules of that type yet.

Shield skips any line that isn't a valid IP address or range. A blacklist import makes an existing automatic block permanent, and skips IPs that already have a manual block.

If a valid IP or range is missing and wasn't skipped because of an existing rule, upload your copy again.
