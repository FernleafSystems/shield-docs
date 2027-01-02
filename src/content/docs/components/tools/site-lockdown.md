---
title: "Site Lockdown"
---

Site Lockdown blocks all access to your WordPress site, except from your hosting server and IP addresses on the [bypass/whitelist](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD). Use it for a short time, such as during an emergency or site maintenance, or to restrict access to a development site.

> **Note**: Turning on Site Lockdown requires ShieldPRO. [Compare ShieldPRO features](/start-here/shieldpro/compare-shieldpro-features/).

<a id="Understanding-Site-Lockdown-Thvet"></a>

## Understanding Site Lockdown

Only these can reach WordPress during a lockdown:

-   Visitors from whitelisted IP addresses or ranges
-   Requests that Shield recognises as coming from your own hosting server, such as scheduled tasks

Everyone else is blocked, including signed-in administrators, search engines such as Google, and outside services such as uptime monitors. To keep an outside service connected, whitelist its addresses first.

**Cautionary Notes**

-   **You can lock yourself out.** This happens if the IP address you whitelist isn't yours, or if yours changes during the lockdown. Before you start, check that you or your host can reach the site's files, and read [how to get back in](#if-youre-locked-out).
-   **Whitelisting does more than let people in.** It also [turns off most of Shield's restrictions](/components/ip-blocking/scope-of-ip-exceptions/), including two-factor authentication, for everyone using that address. Avoid public or shared connections.
-   **Other admins may be able to use this tool.** To make them enter a PIN first, turn on [Security Admin](/components/security-admin/turn-security-admin-on-or-off/). Shield doesn't ask for the PIN at a whitelisted address, so only whitelist addresses used by people you trust with this tool.

<a id="How-to-use-Site-Lockdown-feature-BHG4l"></a>

## How to use Site Lockdown feature

1.  Go to **Shield → Configure → Site Lockdown**.
2.  Under **Who still gets in**, select **Review list** to open your IP rules. Check the whitelisted addresses, remove any that shouldn't have access and add any that need it. Then return to **Site Lockdown**.
3.  Under **Who still gets in**, compare your IP address in the first row with [your public IP address](https://getshieldsecurity.com/my-ip/). If they differ, [check the IP source](/components/general-settings/visitor-ip-detection/) first. If yours isn't on the whitelist yet, tick **Add my IP**.

<a id="The-Form-Confirmation-DoBMn"></a>
<a id="the-form-confirmation"></a>

4.  Under **Before you lock down**, read and tick all four confirmations.
5.  Select **Lock down the site**.
6.  If you use a page cache or CDN, clear it. Pause it until the lockdown ends if you can. Shield can't block cached pages that are served before WordPress loads.
7.  Open the site from a connection that isn't whitelisted, such as a phone using mobile data. You should see **Site Is Under Lockdown**. If the site still opens, clear your caches again and check that the connection's IP address isn't whitelisted.

<a id="During-Lockdown-Zl8O0"></a>

## During Lockdown

Blocked visitors see a **Site Is Under Lockdown** page, which tells them to check back shortly or contact the site administrator.

Administrators who still have access see a lockdown warning in the WordPress admin area, with a link to the Site Lockdown page. That page shows when lockdown started and who turned it on.

## Turn off lockdown

Lockdown stays on until you turn it off.

1.  Go to **Shield → Configure → Site Lockdown** and select **Turn off lockdown**.
2.  Clear your page cache and any CDN cache, or visitors may keep seeing the block page. Turn caching back on if you paused it.
3.  Open the site from a connection that isn't whitelisted and check that it loads normally.
4.  Review your whitelist. Turning off lockdown removes your address only if **Add my IP** added it for this lockdown. Addresses that were already whitelisted, or that you added yourself in IP Rules, stay until you remove them.

## If you're locked out

Try a connection that's already whitelisted first. If you don't have one:

1.  [Temporarily suspend Shield](/guides/regain-access/check-who-can-restore-access/#temporarily-suspend-shield-restrictions). You or your host do this by adding a file named `forceoff` to the Shield plugin folder. It turns off Shield's protection for everyone, so do the next steps quickly.
2.  Sign in. To keep the site locked, [whitelist your current address](/components/ip-blocking/investigate-ip-rules/#How-to-add-IP-to-the-bypasswhitelist-WS8Xt). To reopen the site, [turn off lockdown](#turn-off-lockdown).
3.  Delete the `forceoff` file to restore Shield's protection, even if you couldn't sign in. Then check that you can still open the site. If you can't, or you couldn't sign in, find out [who can help you get back in](/guides/regain-access/check-who-can-restore-access/).

Use `forceoff` even though **Configure → Site Lockdown** suggests asking your host to rename the Shield plugin folder. Renaming lets you in, but it doesn't end the lockdown, and you can't turn lockdown off while Shield isn't running.

If the folder has already been renamed, add the `forceoff` file to it, restore its name and reactivate Shield if necessary. Then follow steps 2 and 3.
