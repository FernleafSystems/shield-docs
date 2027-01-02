---
title: "Everest Forms"
---

Use the [silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) from Shield Security as spam protection for Everest Forms. It checks each submission for bots without showing your visitors a CAPTCHA.

This works with the _**free**_ versions of Shield Security and Everest Forms. You need [**Everest Forms 3.5.0 or later**](https://wordpress.org/plugins/everest-forms/).

<a id="Step-1---Install-Shield-Security-plugin-WrMUj"></a>

### Step #1 - Install Shield Security plugin

If Shield isn't installed yet, go to **Plugins > Add Plugin** and search for “Shield Security”. Find **Shield – Multi-Layer Site Security & Expert Guidance in One**, then install and activate it.

[![Shield Security in the WordPress Add Plugins search results, with the Install Now button](/downloads/ea2e8fb7cefbd9ae0656.png)](/downloads/ea2e8fb7cefbd9ae0656.png)

This screenshot shows the plugin's earlier name.

### Step #2 - Configure silentCAPTCHA in Shield

silentCAPTCHA runs by default, so you can leave its settings as they are and go to Step #3.

To check or adjust them, go to **Shield > Configure > Attacks > silentCAPTCHA**. The setting that decides which submissions are blocked is [**silentCAPTCHA Bot Minimum Score**](/components/bot-detection/minimum-bot-score/). The default is 45. Visitors who score below it are treated as bots. Don't set it to 0, as that turns the check off. If you change anything, click **Save changes**.

The other silentCAPTCHA options are [covered in the bot detection guides](/components/bot-detection/).

[![silentCAPTCHA settings under Configure > Attacks, with Bot Minimum Score at 45 and Complexity at Medium.](/downloads/315e9d12a7e7dd3a7e7e.png)](/downloads/315e9d12a7e7dd3a7e7e.png)

<a id="Step-4---Turn-on-silentCAPTCHA-on-for-your-Easy-Form-Builder-contact--BRA5x"></a>

### Step #3 - Enable silentCAPTCHA on your form

You need to turn on silentCAPTCHA in two places: once for Everest Forms as a whole, then on each form you want to protect. A form is only checked when both are on.

First, go to **Everest Forms > Settings > Security**. With Everest Forms Pro, select the **Integration** section on the Security screen, not **Integration** in the main settings menu. Open **Shield silentCAPTCHA**, turn on **Enable Shield silentCAPTCHA** and click **Save Changes**.

[![Everest Forms security settings with Shield silentCAPTCHA enabled.](/downloads/22b76cca2330f9cc09a9.jpg)](/downloads/22b76cca2330f9cc09a9.jpg)

Then go to **Everest Forms > All Forms**. Hover over the form you want to protect and click **Settings**. For a new form, create it first, then open its **Settings** tab.

[![Everest Forms list with Settings highlighted for a contact form](/downloads/957b71e9b9c1e6bb20ee.jpg)](/downloads/957b71e9b9c1e6bb20ee.jpg)

Select **Anti-Spam and Security**. Under **Shield silentCAPTCHA**, turn on **Enable Shield silentCAPTCHA bot protection**, then click **Save**.

[![Everest Forms shows Shield silentCAPTCHA enabled under Anti-Spam and Security.](/downloads/f36c37c87a70b53665d8.jpg)](/downloads/f36c37c87a70b53665d8.jpg)

To test a form, submit an entry, then [look for **silentCAPTCHA Pass** in Shield](#How-the-silentCAPTCHA-option-behaves-on-forms-M_WJu).

Everest Forms also has its own [guide to integrating Shield silentCAPTCHA](https://docs.everestforms.net/docs/how-to-integrate-shield-silentcaptcha-with-everest-forms/).

<a id="How-the-silentCAPTCHA-option-behaves-on-forms-M_WJu"></a>

## How silentCAPTCHA works on forms

Your form looks the same to visitors, with nothing extra to click. Shield scores each visitor in the background. When a form is submitted, Everest Forms asks Shield whether the visitor looks like a bot.

If they don't, the submission continues as normal. If they do, Everest Forms doesn't save the entry or send its emails. The visitor sees "Form has not been submitted, please see the errors below.", but the message doesn't mention Shield or give a reason.

To see the results, go to **Shield > Investigate > [WP Activity Log](/components/logs/review-site-activity/)** and look for **silentCAPTCHA Pass** or **silentCAPTCHA Fail** at the time the form was submitted. Each entry shows the visitor's score and the minimum. If a genuine visitor is blocked, [check why they failed](/guides/troubleshooting/resolve-a-failed-bot-check/). That guide covers login forms, but the same silentCAPTCHA score is used here.

Keep Shield active. If you deactivate it, your forms still work, but silentCAPTCHA no longer checks them.

For a broader overview, see [silentCAPTCHA integrations](/components/integrations/silentcaptcha-integrations/).
