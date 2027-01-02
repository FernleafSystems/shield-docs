---
title: "Manage site licenses"
---

Log in to your ShieldPRO account and open [Sites Manager](https://getshieldsecurity.com/account/sites/). With [keyless activation](https://getshieldsecurity.com/blog/keyless-activations/), you add a site's URL instead of entering a license key.

[![Sites Manager with controls to select, activate and deactivate sites](/downloads/6b185f1dd07d999c8bf1.png)](/downloads/6b185f1dd07d999c8bf1.png)

## **How to add site license**

You need an unused license for each site you add. To see how many you have, click **+ Activate Sites**. If you don't have one, [upgrade your subscription](/start-here/shieldpro/upgrade-a-subscription/).

1.  On the site you want to add, open the Shield Dashboard and look at Shield's own sidebar to find the URL to enter:
    -   If you see **Upgrade to Shield Pro**, select it and copy the **URL To Activate**.
    -   If you see **Shield Pro License**, Pro is already on, for example because the site was copied. The license page doesn't show the URL while Pro is on, so copy the **Site Address (URL)** from **Settings → General** in WordPress. If that URL is already in Sites Manager, skip to step 4.
2.  In Sites Manager, click **+ Activate Sites** and enter that full URL, including `https://`.
3.  Tick the box to confirm, then click **Activate Sites**.
4.  [Check the license on your site](/start-here/shieldpro/activate-a-license/#check-the-license-on-your-site) to make sure Pro is active.

## **How to remove site license**

Removing a license turns Pro off on that site the next time it checks its license. Pro-only options then use their defaults. Your saved Pro settings return when Pro is active again.

1.  If the site's **Backups** column shows a **Manage** button, ShieldBACKUPS is enabled and you must disable it first. **Disabling ShieldBACKUPS permanently deletes all of that site's ShieldBACKUPS backups.**
    -   [Download any backups you need](/guides/backups-and-restores/restore-a-site/#download-and-check-the-backup).
    -   Click **Manage**, then open the **Remove** tab.
    -   Type `DELETE` to confirm, then click **Deactivate and Delete ShieldBACKUPS**.
2.  Select the site in the table.
3.  Click **- Deactivate Selected Sites**.
4.  Tick the box to confirm, then click **Deactivate Sites**.

## **Move a license to another site**

Use these steps if your site's domain has changed or you want to use the license on a different site.

**If you want Pro on a staging site**, read [Use a staging or test site](/start-here/shieldpro/use-a-staging-or-test-site/) first. If you have an unused license, [add the staging URL](#how-to-add-site-license), leave the live URL in place and skip the steps below. If you move the live site's license instead, **the live site loses Pro protection until you move it back**.

1.  [Remove the license](#how-to-remove-site-license) from the old URL. If its **Backups** column shows a **Manage** button, download any backups you need first, as you'll have to disable ShieldBACKUPS, which **permanently deletes all of that site's ShieldBACKUPS backups**.
2.  [Add the new URL](#how-to-add-site-license), then [check the license](/start-here/shieldpro/activate-a-license/#check-the-license-on-your-site) on that site.
