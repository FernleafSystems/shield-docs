---
title: "Use the unblock file"
---

If you ever got locked out (blacklisted) of your own site as a result of Shield, for whatever reason, you can [forcefully turn off all restrictions](/guides/regain-access/check-who-can-restore-access/) made by it by using a forceoff method. This will temporarily turn off all Shield features allowing you to get back in and [remove your IP from blacklist](/components/ip-blocking/investigate-ip-rules/).

The another way to regain access to your site and remove your IP address from blacklist is using the 'unblock' file flag. This is how you can do that...

You are blocked by Shield:

[![Access Restricted page with the remaining block time and an Unblock My IP button.](/downloads/25d4f4c1c63aed4eba5f.jpg)](/downloads/25d4f4c1c63aed4eba5f.jpg)

To unblock your IP, you'll need to log into your FTP space for that site first - [we recommend FileZilla](https://filezilla-project.org/download.php?type=client). 

Then, browse to the plugin folder: ..../wp-content/plugins/ **wp-simple-firewall**/ and create a file called 'unblock' in the 'flags' folder. It can be 'unblock.txt'.

Once you've done that, click to edit file and put inside it the IP address you want to unblock and then save.

The Shield will automatically unblock the IP. All you need to do now is to reload the site.

<a id="How-to-unblock-IPs-in-bulk-65Ned"></a>

## How to unblock IPs in bulk

The process is the same as the above. Just add IPs into each line of a text file (unblock.txt) and save. The all IPs listed in a file will be automatically unblocked/removed from the block list.
