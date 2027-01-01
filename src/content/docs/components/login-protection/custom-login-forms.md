---
title: "Custom login forms"
---

If your theme or a plugin provides its own login, registration or lost password form, Shield's bot checks can block automated submissions only if the form does one of the following:

-   Uses WordPress's standard login, registration or lost password process. If you're not sure, ask the form's developer whether it runs WordPress's `authenticate`, `registration_errors` or `lostpassword_post` hook.
-   Comes from a plugin that Shield integrates with, such as WooCommerce. This requires ShieldPRO.

The checks run in the background, so there's no checkbox for users to tick.

## Turn on bot checks for the form

1.  Go to **Configure → Login → Bot protection on forms**.
2.  Under **Protected Forms**, select the types of form to check. Only **Login** is selected by default.
3.  Under **User Forms Bot Detection**, keep **WordPress** selected, which is the default. If the plugin that provides your form is listed, select it too.
4.  Select **Save changes**.

Some integrations cover only certain forms. For example, the BuddyPress integration checks registration only, while WooCommerce covers login, registration and checkout. Read more about [user forms bot detection](/components/integrations/bot-checks-for-custom-forms/).

Contact forms have a separate setting under **Configure → Spam → Contact forms**. Read more about [contact forms SPAM detection](/components/integrations/protect-a-contact-form/).

## If your form isn't covered

To have Shield's bot checks, use the standard WordPress form or a covered form from a supported plugin. ShieldPRO customers can also [ask support](/start-here/getting-help/contact-shieldpro-support/) about adding an integration.

Shield has no bot check integration for social logins, such as signing in with Google.

## If a genuine user can't log in or register

-   If the form says **Bot Check Failed**, [resolve the failed bot check](/guides/troubleshooting/resolve-a-failed-bot-check/).
-   If it says **Cooldown in effect**, attempts were too close together. [Follow the login cooldown steps](/guides/regain-access/remove-a-login-cooldown/).
-   If it shows neither message, open **Investigate → WP Activity Log** and look for **User Bot Check Fail** or **Cooldown Fail** at the time of the attempt. If you find one, follow the matching guide above. If not, ask the user to try the standard WordPress login or registration page. If that works, contact the custom form's developer. If it doesn't, [check the other causes of a lockout](/guides/regain-access/regain-access-to-your-site/).
