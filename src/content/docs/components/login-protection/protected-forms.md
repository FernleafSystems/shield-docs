---
title: "Protected forms"
---

The **Protected Forms** setting chooses which types of form Shield checks for bots. If Shield identifies a visitor as a bot, it refuses the attempt. The [login cooldown](/components/login-protection/login-cooldown/), which limits how quickly attempts can be made, also applies to the forms you choose.

Only **Login** is selected by default. We recommend also selecting **Register** and **Lost Password**, because bots target those forms too.

Choose your forms under **Configure > Login > Bot protection on forms > Protected Forms**, then click **Save changes**.

[![Protected Forms with Login, Register and Lost Password all selected.](/downloads/d36482ac6f758fbe6b08.jpg)](/downloads/d36482ac6f758fbe6b08.jpg)

## Choose whose forms are checked

**User Forms Bot Detection**, on the same screen, sets whose forms are checked: WordPress's own, those added by a plugin such as WooCommerce, or both. **WordPress** is selected by default. Keep it selected, or Shield won't check WordPress's own forms, whatever you select under **Protected Forms**.

If WooCommerce or another listed plugin provides your forms, select it there too, then click **Save changes**. This needs a [ShieldPRO](https://getshieldsecurity.com/) plan that includes third-party forms. See the [full list of supported plugins](/guides/compatibility/check-membership-plugin-compatibility/).

A plugin's login, registration and lost password forms are checked only if you also select their types under **Protected Forms**. Shield doesn't cover all three for every plugin. See [Bot checks for custom forms](/components/integrations/bot-checks-for-custom-forms/).

If you use WooCommerce:

-   **Checkout:** selecting **WooCommerce** under **User Forms Bot Detection** is enough, whatever you select under **Protected Forms**. Only customers who aren't signed in are checked. The login cooldown applies there too, except in WooCommerce's block-based checkout, where only the bot check applies.
-   **Account forms:** WooCommerce's login form is checked only if **Login** is also selected, and its registration form only if **Register** is. Its lost password form uses WordPress's own process, so it's checked while **WordPress** and **Lost Password** are selected.

For how the checks work and how strict they are, see [Bot checks on login](/components/login-protection/bot-checks-on-login/). Contact forms have a separate spam setting, which needs ShieldPRO. See [Protect a contact form](/components/integrations/protect-a-contact-form/).
