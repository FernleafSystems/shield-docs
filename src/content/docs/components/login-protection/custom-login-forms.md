---
title: "Custom login forms"
---

If you use custom login form, (e.g. ListingPro theme), and you:

-   Can't login/sign up;
-   "I'm a human" checkbox doesn't work; etc.

... then problem will most likely be that because you're using a custom login form, the necessary calls that WordPress login forms normally make are not being processed.

Unfortunately custom login forms need dedicated, custom code to work with systems like Shield that hook into them.

Also, if the form uses Social login... this is also not support by Shield as any necessary login protection provided by social logins are not compatible with WordPress logins.

If you intend to use custom login forms for your users, then you will most likely not be able to use Shield's login protection system.

WooCommerce provides custom login forms, and we support this, but this is because they provide the mechanisms to do this... unfortunately this isn't very common with custom-built forms.

We do have most popular 3rd party login/registration/lost password/contact forms integrated. You can find these settings under the Integrations section:

1.  [Contact forms SPAM detection](/components/integrations/protect-a-contact-form/)
2.  [User forms (login, register, lost password, checkout) forms bot detection](/components/integrations/bot-checks-for-custom-forms/)
