---
title: "Bot checks on login"
---

Shield uses [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) to check login attempts for bots. It works in the background, so visitors don't see a CAPTCHA or checkbox.

Each visitor gets a score. The higher the score, the more likely they're human. If the score is below your [minimum bot score](/components/bot-detection/minimum-bot-score/), Shield treats the visitor as a bot and refuses the login.

## Choose which forms are checked

Shield can check the WordPress login, registration and lost password forms in the same way. By default, it checks only the login form.

1. Go to **Configure > Login > Bot protection on forms**.
2. Under **Protected Forms**, select the forms to check: **Login**, **Register** or **Lost Password**.
3. Under **User Forms Bot Detection**, keep **WordPress** selected. Without it, none of the WordPress forms are checked.
4. If another plugin, such as WooCommerce, provides your forms and is listed there, select it too. This needs a ShieldPRO plan that includes third-party forms. Your **Protected Forms** choices generally apply to its forms too, but some integrations [cover only certain forms](/components/login-protection/custom-login-forms/).
5. If you changed anything, click **Save changes**.

## Adjust how strict the checks are

Go to **Configure > Attacks > silentCAPTCHA**. The default **silentCAPTCHA Bot Minimum Score** is 45. A higher minimum stops more bots but may also refuse some real people. Click **Save changes** if you change it.

Setting the minimum to 0 turns off silentCAPTCHA checks, including those on comments and contact forms.

[![silentCAPTCHA settings showing the minimum bot score, adaptive complexity and cookie-free mode.](/downloads/32b212a87ca37a910c1d.jpg)](/downloads/32b212a87ca37a910c1d.jpg)

silentCAPTCHA settings in Shield 22.4.3. The values shown are examples, not the defaults.

For the other settings on this screen, see [Bot detection](/components/bot-detection/).
