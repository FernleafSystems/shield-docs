---
title: "Easy Form Builder"
---

Shield Security's [silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) can protect your [Easy Form Builder forms](https://wordpress.org/plugins/easy-form-builder/) from spam. It checks for bots in the background, so your forms look the same and visitors have no CAPTCHA to solve.

**Note**: You need Easy Form Builder **v4 or later**. The free versions of both plugins are enough.

<a id="Step-1---Install-Shield-Security-plugin-WrMUj"></a>

### Step #1 - Install Shield Security plugin

In your WordPress dashboard, go to **Plugins > Add Plugin** and search for “Shield Security”. Install and activate [**Shield – Multi-Layer Site Security & Expert Guidance in One**](https://wordpress.org/plugins/wp-simple-firewall/).

### Step #2 - Configure silentCAPTCHA in Shield

silentCAPTCHA runs by default, so you can leave these settings as they are and go to Step #3.

To review them, go to **Shield > Configure > Attacks > silentCAPTCHA**. Two settings matter most for your forms:

-   [**silentCAPTCHA Bot Minimum Score**](/components/bot-detection/minimum-bot-score/): the lowest score a visitor needs to pass the check. Bots tend to score low. The default is 45. Don't set it to 0, as this turns the check off and your forms won't be protected.
-   [**silentCAPTCHA Complexity**](/components/bot-detection/silentcaptcha-complexity/): how hard the visitor's browser must work in the background. The default is Medium.

If you change anything, click **Save changes**.

[![silentCAPTCHA settings under Attacks, with the minimum score at 45 and complexity at Medium.](/downloads/315e9d12a7e7dd3a7e7e.png)](/downloads/315e9d12a7e7dd3a7e7e.png)

<a id="Step-4---Turn-on-silentCAPTCHA-on-for-your-Easy-Form-Builder-contact--BRA5x"></a>

### Step #3 - Enable silentCAPTCHA on your form

Start with the main switch. In your WordPress dashboard, go to **Easy Form Builder > Panel**. In the top menu, go to **Settings > Captchas**, turn on **silentCAPTCHA Spam Protection** and click **Save**.

This turns on the check for every form, including new ones, except any form whose own switch has been changed and saved.

If you can't use the switch and see “Shield Security is not detected”, check that Shield is installed and activated, then reload the page.

[![The silentCAPTCHA Spam Protection switch under Settings > Captchas in Easy Form Builder](/downloads/72313e12908ba2501501.png)](/downloads/72313e12908ba2501501.png)

This screenshot was taken without Shield active, so it shows the “not detected” message.

Next, check the switch on each existing form you want to protect, in case it was changed before. You can also turn the check off for a single form here.

1.  Go to **Easy Form Builder > Panel** and click the **Edit** icon beside the form.
2.  Click **Form Settings** in the toolbar above the form.
3.  In the sidebar, make sure **silentCAPTCHA Spam Protection** is on, or turn it off if you don't want the check on this form. Click the tick to close the sidebar.
4.  If you changed anything, click **Save** in the toolbar.

[![Form Settings highlighted in the Easy Form Builder toolbar](/downloads/9907c03f77b8d248ddce.png)](/downloads/9907c03f77b8d248ddce.png)

[![silentCAPTCHA Spam Protection turned on in one form's settings](/downloads/4845a13a85c14d1fc716.png)](/downloads/4845a13a85c14d1fc716.png)

If you don't have a form yet, go to **Easy Form Builder > Create** and choose a template, such as the contact form. Click **Save** in the toolbar when it's ready.

[![The Create button on the Contact-us Form template in Easy Form Builder](/downloads/d03fab956613dcbb6dac.png)](/downloads/d03fab956613dcbb6dac.png)

To test a form, submit an entry, then [look for the result in Shield](#How-the-silentCAPTCHA-option-behaves-on-forms-M_WJu).

For the plugin author's own instructions, see [Easy Form Builder's silentCAPTCHA guide](https://whitestudio.team/advanced-addons/easy-form-builder-silentcaptcha-protection/).

<a id="How-the-silentCAPTCHA-option-behaves-on-forms-M_WJu"></a>

## How silentCAPTCHA works on forms

When someone submits the form, Easy Form Builder asks Shield whether the visitor looks like a bot. Shield compares the [visitor's score](/components/integrations/silentcaptcha-integrations/#What-silentCAPTCHA-Actually-Does-YARyw) with your Bot Minimum Score:

-   If the visitor passes, the form is submitted as normal.
-   If the visitor fails, Easy Form Builder refuses the submission. It isn't saved and no email is sent. The visitor sees: “Sorry, there seems to be an error. Please verify that you are human and try again.”

To see the results in Shield, go to **Investigate > [WP Activity Log](/components/logs/review-site-activity/)** and look for **silentCAPTCHA Pass** and **silentCAPTCHA Fail**. Shield uses these events for other bot checks too, so match the time with your form submission. If a genuine visitor is refused, the [failed bot check guide](/guides/troubleshooting/resolve-a-failed-bot-check/) can help you find out why. That guide covers login forms, but the same silentCAPTCHA score is used here.

If you deactivate Shield, your forms keep working but without this check.
