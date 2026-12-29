---
title: "White label options"
---

White Label for the Shield Security plugin gives you the ability to rename and re-brand the Shield plugin for your client site installations. With White Label, you can **own your own brand**.

**Important**: Before you start using White Label, please ensure that [White Label system is enabled](/components/tools/set-up-white-labelling/).

<a id="White-Label-Options-Explained-brVmY"></a>

## White Label Options Explained

White Label is accessible from within the main sidebar menu > Configure > White Label.

To activate it, you'll need to enable "Enable: White Label" option.

There are several White Label options and we're going to explain each one of them, along with examples.

<a id="Custom-Plugin-Badge-Ijb6h"></a>

### Custom Plugin Badge Logo

You can replace the [plugin badge](/components/general-settings/plugin-badge/) with your White Label settings by setting your own plugin logo, name and site URL, so when your site visitor/user clicks the home link for this plugin, they’ll be directed to your specified URL.

Example, if you want to replace the following on the plugin badge

-   plugin name
-   home URL
-   plugin badge (logo) - option "Plugin Badge Logo", should measure 128px x 128px.

... ensure that you have set your custom plugin name, site home URL, and plugin badge logo

[![Protected by Shield Security PRO badge in the lower-left corner of a photo gallery.](/downloads/14a951c7a9840a7d118b.jpg)](/downloads/14a951c7a9840a7d118b.jpg)

Example: Dark style Plugin Badge frontend

**Further Plugin Badge Customisation** (using filter)

You may use a WordPress filter to make fine adjustments to settings and styles of the plugin badge:

[https://gist.github.com/paulgoodchild/a5e39497a14cbfe90b76ff1860ec5a16](https://gist.github.com/paulgoodchild/a5e39497a14cbfe90b76ff1860ec5a16)

You can customise

-   plugin name and text
-   badge background 

**Example**: Filter (customise plugin name, text & background)

[![A theme code example changes the wording and background color of the Shield badge.](/downloads/d30cd99a8cf890836847.png)](/downloads/d30cd99a8cf890836847.png)

**Example**: Plugin name, text & yellow background

[![Yellow site protection badge with a custom icon and message](/downloads/aa3a3bb59002f1c2b2be.png)](/downloads/aa3a3bb59002f1c2b2be.png)

<a id="Option-Plugin-Name-S3OSz"></a>

### Option: Plugin Name

The Shield plugin name displayed on the plugin pages will be renamed.

[![A custom plugin name appears in the WordPress toolbar and the dashboard search box.](/downloads/fce87d1d9b960a56521d.jpg)](/downloads/fce87d1d9b960a56521d.jpg)

Examples: Plugin name

[![Installed Plugins showing the custom plugin name, description and company.](/downloads/073fd59a4ec7bf14b83d.png)](/downloads/073fd59a4ec7bf14b83d.png)

Also, any emails sent out to users will display your custom plugin name in place of “Shield” (i.e. 2FA login verification, user/admin login notification, site reports...).

**Hint**: You can further customise 2FA login verification email content sent to your users by using [custom templates detailed here](/guides/templates/edit-the-2fa-email/).

You can check the branding in these emails.

- 2FA verification email

- Admin login notification email

<a id="Option-Menu-Title-tOuXV"></a>

### Option: Menu Title

This is the main menu title of the Plugin.

For example, if you set your own menu title of the plugin to "My Menu Title", "Shield" name will be replaced with "My Menu Title".

  

[![The WordPress admin sidebar displays a custom menu title for Shield.](/downloads/fc1d8d3eca62e361eadb.jpg)](/downloads/fc1d8d3eca62e361eadb.jpg)

Example: Custom Menu Title

**Important**: If Menu Title field is left empty, the plugin name you have set in the "Plugin Name" field will be used. For example, your plugin name is set to "My Plugin Name", and your main menu title to "My Plugin". If you remove "My Plugin" and leave the field empty, your menu title will display "My Plugin Name".

If you want to get back the original plugin name (Shield Security) in the main menu, remove both plugin name and plugin main titles. 

<a id="Option-Company-Name--jHLYz"></a>

### Option: Company Name

You can set your own company name (i.e. "My Company Name").

It will replace our company name with yours, (on the Plugins page).

**Example:** Custom Company Name

[![The WordPress plugins list displays a custom plugin name and company credit.](/downloads/c094fb427f9bb1139b89.png)](/downloads/c094fb427f9bb1139b89.png)

<a id="Option-Description-pbtkZ"></a>

### Option: Description

You can have your own description of the plugin displayed on the Plugins page.

**Example:** Custom Plugin Description

[![The installed plugins list highlights the custom description of a white-labeled plugin.](/downloads/e945cd1a31c67a45a35a.png)](/downloads/e945cd1a31c67a45a35a.png)

<a id="Option-Home-URL-g24WN"></a>

### Option: Home URL

You can set plugin home page URL. When a user clicks the home link for this plugin, this is where they'll be directed.

**Example**: Your company home URL on the Plugins page

[![The WordPress plugins list displays a custom plugin name and company credit.](/downloads/c094fb427f9bb1139b89.png)](/downloads/c094fb427f9bb1139b89.png)

**Example**: On the plugin badge

[![Site protection badge using a custom icon and plugin name](/downloads/7b2133554007f1ad8b9f.png)](/downloads/7b2133554007f1ad8b9f.png)

<a id="Option-Menu-Icon-PFSni"></a>

### Option: Menu Icon

You can choose what icon will be displayed in the main menu.

**Important**: Please provide the full logo URL and ensure that the URLs for your company logos are valid and publicly accessible.

The icon should measure 16px x 16px.

[![Custom icon beside the renamed plugin in the WordPress admin menu](/downloads/803a3ebfd4a0f9388ce1.png)](/downloads/803a3ebfd4a0f9388ce1.png)

Example: Custom Plugin Menu Icon

<a id="Option-Dashboard-and-2FA-Login-Logo-URL--zLLvp"></a>

### Option: Dashboard and 2FA Login Logo URL

You can choose what logo to display on the Dashboard and the Two-Factor Authentication login page ([OTP](/components/login-protection/authentication-portal/)). This logo will apply to the Shield blocking pages too.

**Important**: Please provide the full logo URL and ensure that the URLs for your company logos are valid and publicly accessible.

The icon should measure 772px x 250px.

**Example**: Shield Security Dashboard logo and URL

[![A custom logo appears above the search box in the plugin sidebar.](/downloads/fe2505f5da12e5adfbdb.jpg)](/downloads/fe2505f5da12e5adfbdb.jpg)

**Example**: 2FA Login Logo

[![Custom banner on the login verification page with email, passkey and backup code choices](/downloads/98876210605602bf376c.jpg)](/downloads/98876210605602bf376c.jpg)

For more information on White Label for Shield Security, please read this [release article here](https://getshieldsecurity.com/blog/wp-shield-security-release-6-8/).
