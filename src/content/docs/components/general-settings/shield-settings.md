---
title: "Shield settings"
---

These settings control how Shield itself runs on your site. To find them, go to **Configure → Shield** in the Shield sidebar. They're in two groups, **General** and **Advanced options**. After changing a setting, select **Save changes**.

Where an option name below includes "Shield Security PRO", the free version says "Shield Security".

<a id="Shield-Dashboard-configuration-options-explanations-BWPop"></a>

## General Plugin Configuration options

-   <a id="IP-Source-eYM5I"></a>
    
    ### [IP Source](/components/general-settings/visitor-ip-detection/)
    

Tells Shield where to find each visitor's IP address. By default, Shield detects the source automatically. If it reads the wrong address, it can block the wrong visitors.

Once Shield detects a source, it selects it here in place of **Automatically Detect Visitor IP**. Leave the selected source as it is unless it shows the wrong address for you.

Besides **Automatically Detect Visitor IP**, the list shows only sources that hold a valid IP address on your current visit, with the address in brackets. The possible sources are:

-   `REMOTE_ADDR`
-   `HTTP_CF_CONNECTING_IP`
-   `HTTP_X_FORWARDED_FOR`
-   `HTTP_X_FORWARDED`
-   `HTTP_X_REAL_IP`
-   `HTTP_X_SUCURI_CLIENTIP`
-   `HTTP_INCAP_CLIENT_IP`
-   `HTTP_X_SP_FORWARDED_IP`
-   `HTTP_FORWARDED`
-   `HTTP_CLIENT_IP`

To check or change the source, follow [Visitor IP detection](/components/general-settings/visitor-ip-detection/).

-   <a id="Show-Plugin-Badge-tlaoI"></a>
    
    ### [Plugin Badge](/components/general-settings/plugin-badge/)
    

Shows a Shield badge on your site's public pages and login page, in a **Light** or **Dark** style. The default is **Disabled**.

-   <a id="In-Plugin-Notices-yRdRq"></a>
    
    ### [Shield Security PRO In Your Dashboard](/components/general-settings/dashboard-placement/)
    

Chooses where Shield appears in your WordPress dashboard. All four items are selected by default:

-   **Non-essential notices**
-   **Admin bar menu**
-   **Dashboard widget**
-   **Top-level admin menu**

Security warnings and errors are always shown. If you hide the top-level menu, Shield is listed under **Tools** instead.

-   <a id="Anonymous-Usage-Statistics-lMSzt"></a>
    
    ### [Anonymous Usage Statistics](https://getshieldsecurity.com/blog/telemetry/)
    

Sends us information about your site's setup, Shield's settings and event totals. It's off by default in the free version. With ShieldPRO, these statistics are always sent, whatever you choose here. See [what leaves your site](/components/general-settings/gdpr-and-privacy/#what-leaves-your-site).

## Advanced options

-   <a id="Run-In-MU-Mode-a2Glb"></a>
    
    ### [Run In MU Mode](/guides/installation/run-shield-as-a-must-use-plugin/)
    

**ShieldPRO only.** Runs Shield as a must-use (MU) plugin to prevent accidental deactivation. While it's on, you can't deactivate Shield from the WordPress dashboard. It's off by default.

-   <a id="Self-AutoUpdate-PReqF"></a>
    
    ### [Self AutoUpdate](/components/general-settings/shield-automatic-updates/)
    

Controls when WordPress can update Shield automatically. The default, **Let The Plugin Decide**, waits five days after an update is detected, or longer if you've set a longer [Update Delay](/components/scans/update-delay/). You can also choose **Disabled** or **As Soon As Possible**.

-   <a id="Delete-Plugin-Settings--eo81"></a>
    
    ### Delete Plugin Settings
    

**Warning:** If this is on, deactivating Shield immediately erases its data for the whole site. This includes your settings, logs, IP rules and every user's Shield two-factor authentication (2FA) details. Reactivating Shield won't restore them.

It's off by default, so this data is kept when you deactivate Shield. Only turn it on if you want to erase everything and start again, or remove Shield for good. Read [Reset Shield settings](/guides/installation/reset-shield-settings/) first.

-   <a id="Temp-Dir-Yp_5s"></a>
    
    ### [Temp Dir](/components/general-settings/temporary-directory/)
    

Sets the directory Shield uses for temporary files. It's empty by default, and Shield finds a location by itself. Only enter a directory if Shield warns that it can't find or create one. While this field has a value, Shield doesn't try anywhere else.

-   <a id="Plugin-Language-Override-9ctg4"></a>
    
    ### [Plugin Language Override](/components/general-settings/language-and-locale/)
    

Makes Shield use one language for everyone, regardless of site or user profile settings. Enter a two-letter code, such as `es` for Spanish. It's empty by default, so Shield follows those settings.

-   <a id="Beta-Access-COvFg"></a>
    
    ### [Beta Access](/components/general-settings/beta-access/)
    

**ShieldPRO only.** Lets WordPress offer you beta versions of Shield as updates. It's off by default. Betas may contain bugs, so only turn it on if our support team advises it.

-   <a id="Enable-Shield-Security-PRO-Protection-WTtV9"></a>
    
    ### Enable Shield Security PRO Protection
    

Turns all of Shield's protection on or off while the plugin stays active. It's on by default.

**Warning:** While this is off, Shield doesn't protect your site. IP blocking, scans, 2FA and activity logging all stop for everyone. Your settings are kept. If you turn it off to test something, turn it back on as soon as you finish.

You often don't need to turn everything off:

-   If Shield blocks a genuine request, [allow that request](/components/firewall/allow-legitimate-requests/) instead.
-   If someone is locked out, follow [the recovery steps for their problem](/guides/regain-access/regain-access-to-your-site/).
