---
title: "Automatic integrations"
---

Shield can automatically detect supported 3rd party plugins and turn on its bot and spam checks for them. This covers [contact form plugins](/components/integrations/contact-form-support/) and [plugins with their own user forms](/guides/compatibility/check-membership-plugin-compatibility/), such as WooCommerce.

This feature requires a [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) plan that includes these integrations. It's off by default.

<a id="How-to-access-the-Automatic-Integrations-feature-__8dI"></a>

## How to access the Automatic Integrations feature

1.  Go to **Shield → Configure → Integrations**.
2.  Turn on **Auto-Integrations**.
3.  Click **Save changes**.

[![The Integrations screen in Shield's Configure area, with the Auto-Integrations switch below MainWP Integration](/downloads/2178993f6924fd40e371.png)](/downloads/2178993f6924fd40e371.png)

For plugins with their own user forms, you also need to choose which types of form to check. Go to **Shield → Configure → Login → Bot protection on forms**, select them under **Protected Forms** and click **Save changes**. Only **Login** is selected by default.

<a id="How-it-works-example-6DH6m"></a>

## How it works (example)

If Contact Form 7 is active, Auto-Integrations will select it in Shield's contact form settings. Shield then [checks submissions from all of its forms](/components/integrations/protect-a-contact-form/) for spam bots.

Shield looks for plugins to select when you turn the feature on, and again whenever your list of active plugins changes. If a plugin you've just activated isn't selected yet, wait a minute, then reload any WordPress admin page.

To see or change what's selected, go to:

-   **Shield → Configure → Spam → Contact forms** for contact form plugins, under **Contact Form SPAM**.
-   **Shield → Configure → Login → Bot protection on forms** for plugins with their own user forms, under **User Forms Bot Detection**.

To stop checking a plugin's forms, deselect it there and click **Save changes**. Also turn off Auto-Integrations, or Shield will select the plugin again the next time your list of active plugins changes. Turning off Auto-Integrations alone doesn't deselect anything.
