---
title: "Set up white labelling"
---

White Label lets you replace the Shield Security plugin's name, links and logos with your own, so you can deliver your services to clients under your own brand.

> **Note**: White Label requires ShieldPRO. [Compare ShieldPRO features](/start-here/shieldpro/compare-shieldpro-features/).

<a id="What-is-White-Labeling-hnyAM"></a>
<a id="what-is-white-labeling"></a>
<a id="what-is-white-labelling"></a>

## What White Label changes

Your clients see your plugin name, company and logo in the main places where Shield's would appear, such as the WordPress menu, the Plugins page and emails from the plugin.

It changes the branding for everyone who uses the site, including [Security Admins](/components/security-admin/security-admin-overview/). It doesn't hide the plugin, and some text inside the plugin's own pages and in a few administrator emails still says "Shield".

<a id="How-White-Label-for-the-Shield-Security-plugin-works-Dk2jg"></a>
<a id="how-white-label-for-the-shield-security-plugin-works"></a>

## Prepare your branding

Have these details ready:

-   **Plugin Name** - the name that replaces "Shield Security", including on the plugin badge and as part of the sender name on emails.
-   **Menu Title** - the plugin's name in the WordPress menu. If left empty, the Plugin Name is used.
-   **Company Name** - shown on the Plugins page.
-   **Description** - shown on the Plugins page.
-   **Home URL** - the page that opens from your company name, the plugin badge and some links inside the plugin. Choose one where clients can contact you, and use its full address, starting with `https://`.
-   **Menu Icon** - the icon in the WordPress menu (16px x 16px).
-   **Plugin Badge Logo** - the logo on the [plugin badge](/components/general-settings/plugin-badge/), an optional badge on your public pages (128px x 128px).
-   **Dashboard and 2FA Login Logo URL** - the wide logo at the top of the plugin's own sidebar, on its emails, and on the pages shown to visitors it blocks (772px x 250px). It also appears on the two-factor login page if your **2FA Verification Page** setting is [Custom Shield MFA Page](/components/2fa/advanced-verification-settings/).

Upload your images somewhere public, such as your own website, and copy the full address of each one, starting with `https://`.

For examples of each option, see [White label options](/components/tools/white-label-options/).

<a id="How-to-get-access-and-activate-White-Label-fxA_I"></a>
<a id="how-to-get-access-and-activate-white-label"></a>

## Turn on White Label

1.  In the plugin's sidebar, go to **Configure → White Label**.
2.  Fill in every field except **Menu Title**, which uses your Plugin Name if it's empty. It starts as "Shield Security", so clear or replace it. Any default you don't change, such as "Example Company Name", appears on your site. If you leave other fields empty, Shield's own details may appear or the badge may be incomplete.
3.  Check the preview beside the form. The login page it shows applies only if your site uses the Custom Shield MFA Page. The preview doesn't show the plugin badge, emails or block pages.
4.  Turn on **Enable: White Label**.
5.  Select **Save Settings**.

## Check your branding

1.  Reload the White Label page. If an address is blank, is missing `https://` or has gone back to Shield's default, correct it and save again. Shield doesn't check that images load, so look for missing ones in the next steps.
2.  Look at the menu title and icon in the WordPress menu, and the logo at the top of the plugin's sidebar.
3.  Open the WordPress **Plugins** page. Check the plugin name, description and company name, and select the company name to test your Home URL.
4.  If you use the plugin badge, open your site in a private browser window. Check the badge's logo, name and link.
5.  If you use the Custom Shield MFA Page, sign in with an account that uses two-factor authentication, and check the logo on the verification page.
6.  If your site emails login codes, check the sender name and logo in one of those emails.
7.  If your clients have their own administrator accounts, sign in with a similar account and look for any remaining Shield text they can see.

## Turn off White Label

Turn off **Enable: White Label** and select **Save Settings**. Shield's branding also returns if the site no longer has an active ShieldPRO licence.
