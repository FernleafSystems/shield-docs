---
title: "CAPTCHA styles"
---

> **Historical reference**

Note: This option is no longer applicable to the latest version of the Shield Security plugin and is here for reference purposes only. It's completely removed and replaced with the silentCAPTCHA AntiBot system.

CAPTCHA is both powerful if a little inelegant – it should be on all WordPress sites where alternatives aren't available.

**Note**: ShieldPRO comes with its [own powerful AntiBot Detection Engine](/components/login-protection/bot-checks-on-login/) (ADE), designed to replace the need for CAPTCHAs. We recommend replacing your use of CAPTCHAs with the ADE. If you enable ADE, it'll disable Captcha and Bot Protection options. 

With Shield plugin, you have access to Google reCAPTCHA and [hCaptcha](https://getshieldsecurity.com/blog/hcaptcha-wordpress-spam/) for WordPress login. It’ll prevent brute-force bot login attempts.

Additionally, with [ShieldPRO](https://getshieldsecurity.com/), you have the ability to choose CAPTCHA theme/style (including the Invisible CAPTCHA). 

**Important**: In order to use CAPTCHA for login, you'll need to [disable ADE first](/components/login-protection/bot-checks-on-login/).

**Note**: Before you can make full use of this option, you will have to register for CAPTCHA keys and enable CAPTCHA for use across Shield. For example, if you want to use Google reCaptcha, [follow the steps outlined in this article](/guides/discontinued/google-recaptcha-and-hcaptcha-setup/). 

## What CAPTCHA styles are available?

With CAPTCHA style option, you can decide how CAPTCHA will be displayed. There are 3 styles available: "light theme", "dark theme" and "invisible captcha".

**Google Recaptcha Styles**

[![A light reCAPTCHA checkbox appears above Remember Me and Log In.](/downloads/c9a90e030613c03463d9.png)](/downloads/c9a90e030613c03463d9.png)

[![Dark reCAPTCHA checkbox above Remember Me and Log In.](/downloads/2166b9facb3ddea8aa31.png)](/downloads/2166b9facb3ddea8aa31.png)

[![Protected by reCAPTCHA badge with privacy and terms links](/downloads/7c22b7752f61ef0c99ff.png)](/downloads/7c22b7752f61ef0c99ff.png)

**hCaptcha Styles**

[![Unchecked hCaptcha box labelled I am human](/downloads/72b04b9f22495097a582.png)](/downloads/72b04b9f22495097a582.png)

[![Dark hCaptcha widget with an unchecked I am human box.](/downloads/b5b417e4a707355f2ff0.png)](/downloads/b5b417e4a707355f2ff0.png)

And Invisible hCaptcha style. 

**Important**: Some forms are more dynamic than others so if you experience problems, please use non-Invisible CAPTCHA.

### How to use "Default" style

If you set "default" style for CAPTCHA login, it will fallback to the "General" settings.

For example, if you set "default" style for brute force login protection...

[![Default CAPTCHA style selected in the deprecated Login Guard settings](/downloads/69c241377c9a2a1df3f3.jpg)](/downloads/69c241377c9a2a1df3f3.jpg)

... it will fallback to the "General" settings:

[![CAPTCHA configuration with Google reCAPTCHA v2 and Dark Theme selected.](/downloads/3c9cfeb9f7c53742a6e3.jpg)](/downloads/3c9cfeb9f7c53742a6e3.jpg)

So, if you want to use i.e. "dark theme" for login, choose "Dark Theme" within "General" and leave "Default" for the all other CAPTCHA features.

## CAPTCHA Style option availability

This option is available within:

-   [General Settings](/components/general-settings/shield-settings/) (go to CAPTCHA > CAPCTHA style)
-   [Login Protection](/components/login-protection/login-security-overview/) (go to Depreciated settings > CAPCTHA style)

**Note**: ShieldPRO is required for CAPTCHA Style feature. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
