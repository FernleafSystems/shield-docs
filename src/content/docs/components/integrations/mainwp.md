---
title: "MainWP"
---

Shield's extension for MainWP gives you an overview of the security status of all your ShieldPRO sites. It's built into ShieldPRO, so you don't need to install a separate plugin.

MainWP is a tool for managing multiple WordPress sites and an alternative to our [iControlWP](https://www.icontrolwp.com/) service. You run the MainWP Dashboard plugin on one site (the MainWP server) and the MainWP Child plugin on each site you manage (the child sites).

<a id="How-to-getactivate-Shields-extension-for-MainWP-jed68"></a>

## How to get/activate Shield’s extension for MainWP

You'll need:

-   A [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) plan that includes the MainWP integration, with a license active on the MainWP server and on every child site you want to monitor.
-   MainWP Dashboard 4.1 or later on the server, and MainWP Child 4.1 or later on the child sites.

The integration is off by default. To turn it on:

1.  On the MainWP server, go to **Shield > Configure > Integrations**.
2.  Turn on **MainWP Integration** and click **Save changes**.
3.  Do the same on each child site. If ShieldPRO is already active there, you can turn on the integration from MainWP instead (step 5).
4.  In MainWP, go to **Sites > Manage Sites** and click **Sync**. Shield's data only appears, and only updates, when MainWP syncs a site.
5.  For any child site you skipped in step 3, go to **Sites > Security > Shield Security PRO** in MainWP ([another way to open the extension page](#How-Shields-MainWP-Extension-Will-Appear-wjBt3)). In the **…** menu on the site's row, choose **Switch-On MainWP Integration**. Shield then syncs that site again for you.

[![The Integrations screen in Shield's Configure area, with the MainWP Integration switch at the top](/downloads/2178993f6924fd40e371.png)](/downloads/2178993f6924fd40e371.png)

You don't normally need to whitelist your MainWP server's IP address on each child site, although the option's help text says to. Shield does this itself when the child site syncs. If Shield on a child site blocks the server before that, [whitelist the address yourself](/components/ip-blocking/investigate-ip-rules/#How-to-add-IP-to-the-bypasswhitelist-WS8Xt) on that child site.

<a id="How-Shields-MainWP-Extension-Will-Appear-wjBt3"></a>

## How Shield's MainWP Extension Will Appear

1.  A new column entitled **Shield Security PRO** will appear in the table at **Sites > Manage Sites**. It shows the number of issues Shield has found on each site. An exclamation mark means the site needs attention first, for example because it needs to sync. Hover over it to see why.
2.  A dedicated extension page lists all your connected sites. In current MainWP versions, go to **Sites > Security > Shield Security PRO**. You can also open it from **Add-ons > Manage Add-ons**, where it's called **Shield Security**.

From the extension page, you can:

-   **View site status.** See each site's status, number of issues, Shield version and last sync. If a site isn't ready, you'll see the reason instead.
-   **See what needs attention.** Click the number under **Issues** to log in to that site and go directly to Shield's **Actions Queue**, which includes scan results.

Use the **…** menu at the end of a site's row to sync the site, recheck its ShieldPRO license (which can turn Pro on or off there), switch on the integration, or install, activate, update or deactivate Shield. You only see the actions that apply to that site. Before you use these, note that:

-   **Install Shield Security PRO** also activates the plugin, but the child site still needs a [ShieldPRO license](/start-here/shieldpro/activate-a-license/) and the integration turned on.
-   **Deactivate Shield Security PRO** switches off the whole Shield plugin on the child site, not just the MainWP integration. It happens as soon as you click, without asking you to confirm.
-   **Switch-On MainWP Integration** can't be undone from MainWP. To turn the integration off again, use Shield's settings on the child site.

## If something is missing

-   **There's no Shield column or extension page.** On the MainWP server, check that ShieldPRO is active and **MainWP Integration** is on.
-   **The extension page lists your sites, but there's no Shield column.** The column may be hidden. On **Manage Sites**, click the **Page Settings** (cog) button and look under **Show columns**.
-   **A site says it "needs to sync".** Sync it. If the message stays, check that the site runs MainWP Child 4.1 or later and that Shield is up to date.
-   **A site says Shield "isn't activated on this site".** The plugin is active, but ShieldPRO isn't. [Activate the license](/start-here/shieldpro/activate-a-license/), then sync the site from **Sites > Manage Sites**.

For more background on our MainWP integration, [read the release blog article](https://getshieldsecurity.com/blog/new-shield-security-extension-mainwp/).
