---
title: "Contact form support"
---

Shield can check submissions from the form plugins below for spam bots, using [silentCAPTCHA](/components/integrations/silentcaptcha-integrations/). If a submission looks like it came from a bot, it's refused or marked as spam, depending on the form plugin. These checks need a [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) plan that includes third-party forms. [Easy Form Builder and Everest Forms](#form-plugins-that-dont-need-shieldpro) work without ShieldPRO.

-   ARForms (lite)
-   Caldera Forms (beta)
-   Contact Form 7
-   Elementor Pro
-   Fluent Forms
-   Formidable Forms
-   Forminator
-   Gravity Forms
-   Groundhogg
-   HappyForms
-   Kali Forms
-   Ninja Forms
-   Super Forms
-   Support Candy (version 2 only, from 2.2.3)
-   WeForms
-   WP Forms
-   wpForo (version 1 only)

Shield doesn't check a plugin until you select it under **Configure > Spam > Contact forms**. You select the whole plugin, not individual forms. For the steps, see [Protect a contact form](/components/integrations/protect-a-contact-form/).

## Version limits

-   **Support Candy**: Shield can check new tickets in version 2.2.3 or a later version 2 release. It doesn't check version 3 or later, even if you select Support Candy.
-   **wpForo**: Shield can check forum topics and replies in version 1, but only while wpForo's own spam filter is on. It doesn't check version 2 or later, even if you select wpForo.

For the other plugins, use an up-to-date version. Shield doesn't check some older versions.

## Form plugins that don't need ShieldPRO

Easy Form Builder and Everest Forms have their own silentCAPTCHA option, which also works with the free version of Shield. They aren't in Shield's list because you turn the option on in the form plugin's settings. See the guides for [Easy Form Builder](/components/integrations/easy-form-builder/) and [Everest Forms](/components/integrations/everest-forms/).

## If your form plugin isn't listed

[Contact our support team](/start-here/getting-help/contact-shieldpro-support/) to ask whether we can add an integration. Developers can also [add silentCAPTCHA checks to a form](/guides/developer-guides/integrate-silentcaptcha-into-forms/) themselves.
