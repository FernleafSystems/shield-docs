---
title: "White label options"
---

White Label lets you rename and re-brand the Shield Security plugin on your clients' sites.

White Label requires ShieldPRO. For the full steps to turn it on and check the result, see [Set up white labelling](/components/tools/set-up-white-labelling/).

<a id="White-Label-Options-Explained-brVmY"></a>

## White Label Options Explained

In **Configure → White Label**, fill in the options below first, so that placeholder details don't appear on your site. Then turn on **Enable: White Label** and select **Save Settings**.

Some fields start with Shield's own details or a placeholder such as "Example Company Name". Replace any you don't want people to see. If you leave the Company Name, Description or an image field empty, Shield's own is used.

The page previews the WordPress menu, the plugins list and the two-factor login page as you type. The live login page shows your logo only if you use the [Custom Shield MFA Page](#Option-Dashboard-and-2FA-Login-Logo-URL--zLLvp).

The preview doesn't show emails, the [plugin badge](/components/general-settings/plugin-badge/) (an optional badge on your public pages) or block pages (shown to visitors Shield blocks). Check those separately.

For each image, enter its full URL, starting with `https://`, and make sure it's publicly accessible. Shield may not warn you about a wrong address, so check that the image appears after you save.

White Label applies to everyone who uses the site, including [Security Admins](/components/security-admin/security-admin-overview/). Some text inside the plugin's own pages still says "Shield", and feature names such as silentCAPTCHA don't change.

<a id="Custom-Plugin-Badge-Ijb6h"></a>

### Custom Plugin Badge Logo

If you show the [plugin badge](/components/general-settings/plugin-badge/) on your site, it uses these White Label options:

-   **Plugin Name** - the name on the badge.
-   **Home URL** - where visitors go when they click the badge.
-   **Plugin Badge Logo** - the logo on the badge. It should measure 128px x 128px.

The floating badge shows only the logo until a visitor hovers over it.

[![Protected by Shield Security PRO badge in the lower-left corner of a photo gallery.](/downloads/14a951c7a9840a7d118b.jpg)](/downloads/14a951c7a9840a7d118b.jpg)

Example: Dark style badge with Shield's original branding

**Further Plugin Badge Customisation**

You can adjust the badge's text and styles with custom PHP code. See [Adjust the plugin badge](/guides/developer-guides/adjust-the-plugin-badge/) for the available filters and a full code example. There's also an [older example on GitHub](https://gist.github.com/paulgoodchild/a5e39497a14cbfe90b76ff1860ec5a16), which uses a deprecated filter name.

**Example**: Code to change the badge text and background. The screenshot shows the deprecated filter name, so use the one in the guide above.

[![A theme code example changes the wording and background color of the Shield badge.](/downloads/d30cd99a8cf890836847.png)](/downloads/d30cd99a8cf890836847.png)

**Example**: Custom text & yellow background, on an older badge design. This background colour works with the Light badge style, but not with Dark.

[![Yellow site protection badge with a custom icon and message](/downloads/aa3a3bb59002f1c2b2be.png)](/downloads/aa3a3bb59002f1c2b2be.png)

<a id="Option-Plugin-Name-S3OSz"></a>

### Option: Plugin Name

This name replaces "Shield Security" in places such as the WordPress Plugins page, the admin toolbar and the plugin's own search box.

[![A custom plugin name appears in the WordPress toolbar and the dashboard search box.](/downloads/fce87d1d9b960a56521d.jpg)](/downloads/fce87d1d9b960a56521d.jpg)

[![Installed Plugins showing the custom plugin name, description and company.](/downloads/073fd59a4ec7bf14b83d.png)](/downloads/073fd59a4ec7bf14b83d.png)

Emails from the plugin, such as 2FA login verification, login notifications and site reports, also use this name. A few administrator emails, such as vulnerability alerts, still mention "Shield" in their text.

To check the branding, look at the sender name and logo in a 2FA verification email or an admin login notification email. The logo comes from the [Dashboard and 2FA Login Logo URL](#Option-Dashboard-and-2FA-Login-Logo-URL--zLLvp) option.

You can also [customise the content of the 2FA verification email](/guides/templates/edit-the-2fa-email/).

<a id="Option-Menu-Title-tOuXV"></a>

### Option: Menu Title

The plugin's name in the WordPress menu. If you leave this empty, your Plugin Name is used.

[![The WordPress admin sidebar displays a custom menu title for Shield.](/downloads/fc1d8d3eca62e361eadb.jpg)](/downloads/fc1d8d3eca62e361eadb.jpg)

To show "Shield Security" in the menu again, clear both the Plugin Name and the Menu Title. This also leaves the plugin badge without a name. To restore all of Shield's original branding, turn off **Enable: White Label** instead.

<a id="Option-Company-Name--jHLYz"></a>

### Option: Company Name

Replaces our company name on the Plugins page.

[![The WordPress plugins list displays a custom plugin name and company credit.](/downloads/c094fb427f9bb1139b89.png)](/downloads/c094fb427f9bb1139b89.png)

<a id="Option-Description-pbtkZ"></a>

### Option: Description

Replaces Shield's description on the Plugins page.

[![The installed plugins list highlights the custom description of a white-labeled plugin.](/downloads/e945cd1a31c67a45a35a.png)](/downloads/e945cd1a31c67a45a35a.png)

<a id="Option-Home-URL-g24WN"></a>

### Option: Home URL

The page that opens from:

-   your company name on the Plugins page
-   the plugin badge
-   the logo in the plugin's own sidebar
-   the "Forgotten PIN?" link on the Security Admin PIN form
-   the "Helpdesk and Knowledge Base" result in the plugin's search

Choose a page that helps people contact you, as someone who has forgotten the PIN or needs support will be sent there.

Enter a full address, starting with `https://`. If the address isn't valid, Shield puts back its default address when you save. Don't leave the field empty: the badge link would have no destination, and the other links would go to Shield's usual pages.

**Example**: Your company home URL on the Plugins page

[![The company name in the plugin's row on the WordPress Plugins page is a link.](/downloads/c094fb427f9bb1139b89.png)](/downloads/c094fb427f9bb1139b89.png)

**Example**: Clicking the plugin badge opens your Home URL (older badge design)

[![Site protection badge using a custom icon and plugin name](/downloads/7b2133554007f1ad8b9f.png)](/downloads/7b2133554007f1ad8b9f.png)

<a id="Option-Menu-Icon-PFSni"></a>

### Option: Menu Icon

The icon beside the plugin's name in the WordPress menu.

Enter the full icon URL, starting with `https://`. The icon should measure 16px x 16px.

[![Custom icon beside the renamed plugin in the WordPress admin menu](/downloads/803a3ebfd4a0f9388ce1.png)](/downloads/803a3ebfd4a0f9388ce1.png)

The menu items below the icon are from an older version of Shield.

<a id="Option-Dashboard-and-2FA-Login-Logo-URL--zLLvp"></a>

### Option: Dashboard and 2FA Login Logo URL

The logo at the top of the plugin's own sidebar, on the [Two-Factor Authentication login page](/components/login-protection/authentication-portal/), on block pages and in emails.

The logo appears on the login page only if your [2FA Verification Page](/components/2fa/advanced-verification-settings/) setting is "Custom Shield MFA Page". The default "WP Login Page" doesn't show it, even though the preview does.

Enter the full logo URL, starting with `https://`. The logo should measure 772px x 250px.

[![A custom logo appears above the search box in the plugin sidebar.](/downloads/fe2505f5da12e5adfbdb.jpg)](/downloads/fe2505f5da12e5adfbdb.jpg)

[![Custom banner on the login verification page with email, passkey and backup code choices](/downloads/98876210605602bf376c.jpg)](/downloads/98876210605602bf376c.jpg)

For more information on White Label, read the [Shield 6.8 release article](https://getshieldsecurity.com/blog/wp-shield-security-release-6-8/).
