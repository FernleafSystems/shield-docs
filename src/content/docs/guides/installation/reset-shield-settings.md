---
title: "Reset Shield settings"
---

**A reset can erase local Shield data for the whole site.** This includes settings, activity and request logs, IP rules, scan results, sync records and every user's Shield two-factor authentication (2FA) details. Reactivating Shield won't restore them.

If you're locked out, [recover access first](/guides/regain-access/check-who-can-restore-access/). If you only need to change one setting, edit it in **Configure**. Before you reset, make a restorable backup of the site files and database, save any evidence you need privately and arrange for users to set up 2FA again.

## What happens when you deactivate or uninstall?

- **Delete Plugin Settings** is off by default. With it off, deactivation stops protection and keeps your settings but clears scan results, File Locker data and Shield's scheduled jobs.
- With **Delete Plugin Settings** on, deactivating Shield triggers the reset immediately.
- **Deactivate** leaves the plugin files in place. **Delete** removes them but may leave data in the database. You don't need to delete Shield to reset it.

<a id="How-and-when-to-use-the-automatic-reset-method-with-the--Vgy0f"></a>
<a id="how-and-when-to-use-the-automatic-reset-method-with-the"></a>
<a id="Delete-Plugin-Settings-option-ad1la"></a>

## Delete Plugin Settings option

1. As an authorised administrator, open **Configure → Shield → Advanced options**. Enter your Security Admin PIN if prompted. If WordPress shows **Disable MU To Deactivate**, turn off **Run In MU Mode** in these Shield settings and save.
2. Turn on **Delete Plugin Settings** and save. If you change your mind, turn it off and save **before** deactivating.
3. In **Plugins → Installed Plugins**, deactivate Shield, then activate it again.

<a id="How-and-when-to-use-the-manual-reset-method-aXkFE"></a>

## How and when to use the manual reset method

Use this method only if you want a full reset and can't access Shield's settings.

**Any request that loads Shield can trigger the reset as soon as you create the file, even with Delete Plugin Settings off.**

1. Use FTP or your host's file manager to open the active Shield plugin's `flags` directory. Create an empty file named `reset` with no extension. The usual path is `wp-content/plugins/wp-simple-firewall/flags/reset`.
2. Load WordPress once, then check that the `reset` file is gone. If it remains, remove it before continuing to prevent another reset.

<a id="ShieldPRO-Websites-fdIRi"></a>
<a id="shieldpro-websites"></a>

## After either reset

Check that Shield is active and **Delete Plugin Settings** is off. Confirm that previously changed settings are back to their defaults and **Investigate → WP Activity Log** has no entries from before the reset. On ShieldPRO sites, [check your licence](/start-here/shieldpro/activate-a-license/) before relying on paid features. Restore your protection settings, IP rules and any previous MU mode. Test sign-in and 2FA in a separate browser session before closing your administrator session. Confirm that users re-enrol in 2FA.
