---
title: "Resolve a lockout on an allowed IP"
---

A whitelist rule overrides Shield's IP blocks on the same address, including blocks on a range. If you've whitelisted (allowed) your IP and still see **Access Restricted**, check whether Shield is seeing a different address.

If your custom login address isn't found, [open `wp-login.php` instead](/components/ip-blocking/scope-of-ip-exceptions/#What-does-IP-white-listing-do-in-login-protection-i6rgI). The custom address doesn't work from a whitelisted IP. For any other message, [match it to the recovery steps](/guides/regain-access/regain-access-to-your-site/).

## Check which address Shield sees

1. On the connection that's locked out, note **Your IP Address** from the block page and the address shown by [What Is My IP Address?](https://getshieldsecurity.com/my-ip/).

   If you've already suspended Shield with a [`forceoff` file](/guides/regain-access/check-who-can-restore-access/#temporarily-suspend-shield-restrictions), you won't see the block page. On the same connection, use the address beside **Visitor IP Source** in **Configure → Debug Info** as the block page address.
2. If you can't open Shield's pages in WordPress, ask another administrator to sign in, or sign in yourself from a different connection, such as mobile data. If no administrator can sign in, [follow the site owner's recovery steps](/guides/regain-access/check-who-can-restore-access/) first.
3. In **Investigate → Lookup**, select **IP addresses** and enter the address from the block page. If the result says **Whitelist**, go to [If the address is whitelisted](#if-the-address-is-whitelisted).
4. If it isn't whitelisted, compare the two addresses you noted:
   - **They're the same** — Shield sees the right address, but it isn't the one you whitelisted. Your provider may have changed it. If you don't trust everyone who uses this connection, or your address changes often, [clear the block and fix its cause](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/). Otherwise, [whitelist the current address](/components/ip-blocking/investigate-ip-rules/#How-to-add-IP-to-the-bypasswhitelist-WS8Xt), remove the old rule if that address is no longer yours, then [confirm you're back in](#confirm-youre-back-in).
   - **Only one contains colons** — That one is IPv6 and the other is IPv4. A connection can use both, and each needs its own whitelist rule. Check your device or router's network details for the address on the block page. If it's yours, follow the steps under **They're the same** above for that address. If it isn't, don't whitelist it. [Correct the IP source](#correct-the-ip-source) instead.
   - **They differ in any other way** — Shield may be reading the wrong address. Don't whitelist the one on the block page, as it could belong to a proxy that many visitors share. [Correct the IP source](#correct-the-ip-source) instead.

## Correct the IP source

The IP source tells Shield where to find each visitor's address, and it applies to the whole site. You can correct it from any connection. If your site is behind a proxy such as Cloudflare, don't bypass it to connect straight to the server, or Shield could save the wrong source.

1. Go to **Configure → Debug Info**. Select the **Actions and Info** icon in the top right, then **Force Check of Visitor IP Source**. If Shield finds the source that holds your current address, it saves that source and shows its name.
2. If no message appears, nothing has changed. Go to **Configure → Shield → General** and [choose the **IP Source** yourself](/components/general-settings/visitor-ip-detection/), then select **Save changes**.
3. Reload [**Debug Info**](/components/tools/open-debug-info/). Compare the address beside **Visitor IP Source** with the one [What Is My IP Address?](https://getshieldsecurity.com/my-ip/) shows on the connection you're using now:
   - **They match** — The source is correct.
   - **Only one contains colons** — The source is correct if the address Shield shows is in your device or router's network details. If it isn't, treat the addresses as not matching.
   - **They don't match** — Choose another source in step 2 and check again. If none works, ask your host which one carries visitor addresses.
4. In **Investigate → Lookup**, enter the address that What Is My IP Address? showed for the locked-out connection.

   If only one address contained colons in step 3, enter the locked-out connection's public address of the same type as Shield's instead: IPv6 (with colons) or IPv4 (without). You'll find it in that connection's device or router network details.
5. If the result says **Whitelist**, [confirm you're back in](#confirm-youre-back-in). If not, follow the steps under **They're the same** in [the previous section](#check-which-address-shield-sees).

## If the address is whitelisted

Shield's IP blocks don't apply to this address. If you suspended Shield with a `forceoff` file, delete the file now and keep your current session open. While Shield is suspended, a reload won't show whether the lockout is fixed.

Reload the page on the affected connection. If it loads, [confirm you're back in](#confirm-youre-back-in). If the same block page appears, clear the site's page cache and your browser cache. If you still can't get in, check these:

- **A custom rule is blocking you** — A rule can [ignore the whitelist](/components/custom-rules/rules-builder-reference/#whitelisting-checkbox) if it was saved that way. Review your [custom rules](/components/custom-rules/).
- **You're not sure what's blocking you** — In the [WP Activity Log](/components/logs/review-site-activity/), look for events from this address at the time of the lockout. If there are any, use them to see what Shield blocked and why, then fix that cause. If there are none, ask your host whether the server or a firewall service is blocking you.

## Confirm you're back in

Make sure Shield is active, and delete the `forceoff` file if you used one. Keep your current session open, then sign in from a private window on the connection that was locked out. Use `wp-login.php` if its address is whitelisted, or your usual login page if not.

If you whitelisted the address, check that it appears in the whitelist notice at the top of Shield's pages.

If you whitelisted the address and still can't get in, [check what else could be blocking you](#if-the-address-is-whitelisted).
