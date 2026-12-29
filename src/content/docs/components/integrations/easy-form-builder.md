---
title: "Easy Form Builder"
---

This guide shows you how to use the [silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) from Shield Security as spam protection for [Easy Form Builder forms](https://wordpress.org/plugins/easy-form-builder/). It works as a standard CAPTCHA alternative that effectively stops bots, but with no hassle for your visitors.

**Note**: This silentCAPTCHA integration is included with Shield Security free. No PRO required.

To get started, make sure you use Easy Form Builder **v4 or later**, then follow the steps below.

<a id="Step-1---Install-Shield-Security-plugin-WrMUj"></a>

### Step #1 - Install Shield Security plugin

Go to Plugins > Add New, search for “Shield Security”, then install and activate the plugin from wordpress.org.

[![Access to silentCAPTCHA options](/downloads/ea2e8fb7cefbd9ae0656.png)](/downloads/ea2e8fb7cefbd9ae0656.png)

Search and install Shield Security from the WordPress Plugins page

### Step #2 - Configure silentCAPTCHA in Shield

Go to main Shield sidebar menu > Configure > Bots and IPs and click Configure next to the silentCAPTCHA component.

Here you'll need to configure the silentCAPTCHA Complexity, Bot Minimum Score, and High Reputation Bypass options [detailed here](/components/bot-detection/).

[![Bots and IPs settings show silentCAPTCHA complexity, minimum score and reputation bypass.](/downloads/bd8072c466a0b51c4cac.jpg)](/downloads/bd8072c466a0b51c4cac.jpg)

silentCAPTCHA options location in Shield

silentCAPTCHA system runs by default, and you can leave all settings at their default values until you want to adjust the protection level.

<a id="Step-4---Turn-on-silentCAPTCHA-on-for-your-Easy-Form-Builder-contact--BRA5x"></a>

### Step #3 - Enable silentCAPTCHA on your form

Open the Easy Form Builder Panel in your WordPress dashboard. From the top menu go to Settings > Captchas and enable silentCAPTCHA Spam Protection and save.

When you enable this option, Easy Form Builder will be ready for Shield, so you can then turn on silentCAPTCHA for each form.

[![Easy Form Builder: silentCAPTCHA activate](/downloads/72313e12908ba2501501.png)](/downloads/72313e12908ba2501501.png)

Easy Form Builder: silentCAPTCHA activate.

Then go to Easy Form Builder > Create > Contact-us Form. Here you can edit an existing form or create a new one you want to protect.

[![Create the form location](/downloads/d03fab956613dcbb6dac.png)](/downloads/d03fab956613dcbb6dac.png)

Create the form location.

Use Form Settings in the top menu, and in the form settings sidebar enable silentCAPTCHA Spam Protection for that form. Save and update the form.

(see the screenshots below)

[![Form Settings highlighted in the Easy Form Builder toolbar](/downloads/9907c03f77b8d248ddce.png)](/downloads/9907c03f77b8d248ddce.png)

Access to Form Settings.

[![Enable silentCAPTCHA Spam Protection for thatform](/downloads/4845a13a85c14d1fc716.png)](/downloads/4845a13a85c14d1fc716.png)

Enable silentCAPTCHA Spam Protection for that form.

Repeat these steps for any other forms you want to protect.

For more detailed, Easy Form Builder–specific instructions, you can also [follow their guide here](https://whitestudio.team/advanced-addons/easy-form-builder-silentcaptcha-protection/).

<a id="How-the-silentCAPTCHA-option-behaves-on-forms-M_WJu"></a>

## How silentCAPTCHA works on forms

When you enable silentCAPTCHA on your form, the form stays visually the same and visitors do not see any CAPTCHA or have to click anything. Everything runs silently in the background, so genuine visitors can submit the form as normal while Shield can block clear bot‑like submissions before they reach you.

For a broader overview, see [Shield silentCAPTCHA integration](/components/integrations/silentcaptcha-integrations/) and [How silentCAPTCHA Protects WordPress Contact Forms Against SPAM](/components/integrations/protect-a-contact-form/).
