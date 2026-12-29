---
title: "Everest Forms"
---

This guide shows you how to use the [silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) from Shield Security as spam protection for Everest Forms. It works as a standard CAPTCHA alternative that effectively stops bots, but with no hassle for your visitors.

**Note**: This silentCAPTCHA integration is included with Shield Security _**free**_. No PRO required.

To get started, make sure you use [**Everest Forms v.3.5.0 or later**](https://wordpress.org/plugins/everest-forms/), then follow the steps below.

<a id="Step-1---Install-Shield-Security-plugin-WrMUj"></a>

### Step #1 - Install Shield Security plugin

Go to Plugins > Add New, search for “Shield Security”, then install and activate the plugin from wordpress.org.

[![Access to silentCAPTCHA options](/downloads/ea2e8fb7cefbd9ae0656.png)](/downloads/ea2e8fb7cefbd9ae0656.png)

Search and install Shield Security from the WordPress Plugins page

### Step #2 - Configure silentCAPTCHA in Shield

Go to Shield Dashboard > Configure > Bots and IPs and click to configure the "silentCAPTCHA" component.

Here you'll need to configure the silentCAPTCHA Complexity, Bot Minimum Score, and High Reputation Bypass options [detailed here](/components/bot-detection/).

[![Bots and IPs settings show silentCAPTCHA complexity, minimum score and reputation bypass.](/downloads/bd8072c466a0b51c4cac.jpg)](/downloads/bd8072c466a0b51c4cac.jpg)

silentCAPTCHA options location in Shield

silentCAPTCHA system runs by default, and you can leave all settings at their default values until you want to adjust the protection level.

<a id="Step-4---Turn-on-silentCAPTCHA-on-for-your-Easy-Form-Builder-contact--BRA5x"></a>

### Step #3 - Enable silentCAPTCHA on your form

Open the Everest Forms in your WordPress dashboard. From the top menu go to Settings > Security and enable silentCAPTCHA Spam Protection and save.

When you enable this option, Everest Forms will be ready for Shield, so you can then turn on silentCAPTCHA for each form.

[![Everest Forms security settings with Shield silentCAPTCHA enabled.](/downloads/22b76cca2330f9cc09a9.jpg)](/downloads/22b76cca2330f9cc09a9.jpg)

Enable silentCAPTCHA Bot SPAM Protection in Everest Forms contact form

Then go to Everest Forms > All Forms > Contact Form. Here you can edit an existing form or create a new one you want to protect.

Use form Settings and under the "Anti-Spam and Security" enable silentCAPTCHA Spam Protection for that form. Save and update the form.

(see the screenshots below)

[![Everest Forms list with Settings highlighted for a contact form](/downloads/957b71e9b9c1e6bb20ee.jpg)](/downloads/957b71e9b9c1e6bb20ee.jpg)

  Access to form Settings

[![Everest Forms shows Shield silentCAPTCHA enabled under Anti-Spam and Security.](/downloads/f36c37c87a70b53665d8.jpg)](/downloads/f36c37c87a70b53665d8.jpg)

Enable silentCAPTCHA Spam Protection for your form

Repeat these steps for any other forms you want to protect.

For more detailed, Everest Forms–specific instructions, you can also follow their guide here.

<a id="How-the-silentCAPTCHA-option-behaves-on-forms-M_WJu"></a>

## How silentCAPTCHA works on forms

When you enable silentCAPTCHA on your form, the form stays visually the same and visitors do not see any CAPTCHA or have to click anything. Everything runs silently in the background, so genuine visitors can submit the form as normal while Shield can block clear bot‑like submissions before they reach you.

For a broader overview, see [Shield silentCAPTCHA integration](/components/integrations/silentcaptcha-integrations/) and [How silentCAPTCHA Protects WordPress Contact Forms Against SPAM](/components/integrations/protect-a-contact-form/).
