---
title: "Reset Shield settings"
---

If for whatever reason you want to return the plugin to default settings, you can do this in 2 ways:

1.  Manually - using "reset" method with FTP; or
2.  automatically with the 'Delete Plugin Settings' option.

Both of these 2 methods will do the same thing when they’re executed – they’ll return plugin settings to defaults, as if you had just installed it for the first time.

<a id="How-and-when-to-use-the-manual-reset-method-aXkFE"></a>

## **How and when to use the manual "reset" method**

A UI will be created for this later, but the purpose of this is to handle scenarios where you enable a setting that locks you out and you have no access into your site.

You’ll also need to have full administrator rights to this site, and this includes FTP access.

So, you can use this method when you’re locked out of your site and have FTP access.

To reset plugin setting by default by using this method, please follow these steps:

1.  Connect to your site's web hosting space using FTP or any file manager
2.  Browse to the plugin's folder: ..../wp-content/plugins/wp-simple-firewall/
3.  Under the 'wp-simple-firewall' folder there will be folder called '**flags**'
4.  Create a new file in this directory called: **reset**
5.  This file should have no extension, not other letters or characters. It isn't reset.php, reset.html, or anything like that - just '**reset**'

6.  Reload your site and settings will have returned to defaults.

> <a id="How-and-when-to-use-the-automatic-reset-method-with-the--Vgy0f"></a>
> 
> ## **How and when to use the automatic reset method with the**
> 
> <a id="Delete-Plugin-Settings-option-ad1la"></a>
> 
> ## **'Delete Plugin Settings' option**

This option is used when you have access to your site and you simply want to delete all previously saved Shield settings to start over and reconfigure the plugin.

It’s important to note that this option will work upon plugin deactivation _only_.

To use this method, you’ll need to be logged into your site, and then

1.  Navigate to the Configure section in the main navigation menu
2.  Click General > and enable the 'Delete Plugin Settings' option under the General Plugin Configuration.

3.  Go to your Plugins page > Installed Plugins, and click to Deactivate, and then Activate Shield.
    
    All settings will revert to default automatically.
    

<a id="ShieldPRO-Websites-fdIRi"></a>

## **ShieldPRO Websites**

If you're running [ShieldPRO](https://getshieldsecurity.com/) on this site, the Pro license will reactivate automatically after a few minutes following the reset. However, you can also do this manually by going to Shield > Dashboard > your ShieldPRO license page and clicking the 'Check License' button/link.

The Pro license will be activated instantly and the Pro features available to you.
