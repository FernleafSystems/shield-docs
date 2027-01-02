---
title: "Protect a contact form"
---

This guide is for form plugins on the [list of supported plugins](/components/integrations/contact-form-support/), which also shows any version limits. Checking their submissions for spam requires a [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) plan that includes third-party forms. [Easy Form Builder](/components/integrations/easy-form-builder/) and [Everest Forms](/components/integrations/everest-forms/) don't need ShieldPRO and have their own guides.

<a id="1-configure-silentcaptcha"></a>

## #1 - Configure silentCAPTCHA

silentCAPTCHA is Shield’s antibot system. It scores how likely each visitor is to be human, and treats anyone below your minimum score as a bot.

1.  Go to **Shield → Configure → Attacks → silentCAPTCHA**.
2.  Check these two options. The defaults are a good place to start:
    -   [**silentCAPTCHA Bot Minimum Score**](/components/bot-detection/minimum-bot-score/): 45. Don't set it to 0, because that turns off the check for your forms too.
    -   [**silentCAPTCHA Complexity**](/components/bot-detection/silentcaptcha-complexity/): Medium. This is how hard the visitor's browser must work in the background.
3.  If you change anything, click **Save changes**.

[![The silentCAPTCHA settings under Attacks, with Bot Minimum Score at 45 and Complexity at Medium](/downloads/315e9d12a7e7dd3a7e7e.png)](/downloads/315e9d12a7e7dd3a7e7e.png)

<a id="2-enable-contact-form-spam-checking"></a>

## #2 - Select contact form for spam checking

Shield uses silentCAPTCHA to check submissions from all of the selected plugin's forms. You can select the plugin yourself, or let Auto-Integrations do it.

1.  Go to **Shield → Configure → Spam → Contact forms**.
2.  Under **Contact Form SPAM**, select the contact form plugin you use.
3.  Click **Save changes**.

[![The Spam settings in Shield's Configure area, with Contact forms listed below Comment spam](/downloads/0c2e83bfe14bcf512801.png)](/downloads/0c2e83bfe14bcf512801.png)

Contact forms is below Comment spam in the list

Alternatively, [turn on Auto-Integrations](/components/integrations/automatic-integrations/) under **Shield → Configure → Integrations** and click **Save changes**. Shield then selects every supported contact form plugin that is active on your site, now and when you add one later. It also selects supported plugins that have their own login or registration forms, such as WooCommerce, and can check those forms for bots too.

[![The Integrations screen in Shield's Configure area, with the Auto-Integrations switch below MainWP Integration](/downloads/2178993f6924fd40e371.png)](/downloads/2178993f6924fd40e371.png)

Auto-Integrations can take a moment to select your plugin. Check that your form plugin is selected under **Shield → Configure → Spam → Contact forms**.

If your form plugin isn't on the list, [contact us](/start-here/getting-help/contact-shieldpro-support/) to ask about adding an integration for it.

<a id="What-this-means-for-your-users-6yWSC"></a>

### **What this means for your users**

Real visitors use the form as usual and do not see any extra fields or CAPTCHAs. You don't have to change the form itself.

If a visitor's silentCAPTCHA score is too low when they submit a form, Shield tells your form plugin that the submission is spam. What happens next depends on the plugin. For example, Contact Form 7 shows the visitor a spam message, while Gravity Forms marks the entry as spam.

<a id="3---Monitor-your-WP-Activity-Logs-IzpQs"></a>

<a id="3---monitor-yourwp-activity-logs"></a>

## #3 - Monitor your WP Activity Logs

Go to **Shield → Investigate → [WP Activity Log](/components/logs/review-site-activity/)** and search for **SPAM** or **silentCAPTCHA** to find these events:

| Event | What it means |
| --- | --- |
| **SPAM Check Fail** | Shield treated a form submission as spam. The message names the form plugin, for example: "'Contact Form 7' submission failed SPAM check." |
| **silentCAPTCHA Fail** | The visitor scored below your minimum. The message shows their score. |
| **silentCAPTCHA Pass** | The visitor met your minimum, so they are probably human. |

Shield also records the two silentCAPTCHA events for other checks, such as logins and comments, so compare the time with the form submission.

### Test your form

Send a test message through your form, then look for **silentCAPTCHA Pass** at that time. If there's no **silentCAPTCHA Pass** or **silentCAPTCHA Fail**, check that:

-   **silentCAPTCHA Bot Minimum Score** is above 0
-   your form plugin is selected under **Shield → Configure → Spam → Contact forms**
-   your [IP address isn't whitelisted](/components/ip-blocking/scope-of-ip-exceptions/). Shield skips these checks for whitelisted addresses.
-   Shield supports your form plugin's version. Most need to be up to date, but for Support Candy and wpForo, Shield only checks [older versions](/components/integrations/contact-form-support/#version-limits).
-   another spam filter didn't catch the message first. If one did, Shield may skip its own check.

If you see **silentCAPTCHA Fail** instead, the check is running but it treated you as a bot. See [how to resolve a failed bot check](/guides/troubleshooting/resolve-a-failed-bot-check/). That guide covers login forms, but the same silentCAPTCHA score is used here.

### Investigate a failed check

A **SPAM Check Fail** usually means the submission was from a bot. Click the IP address in the log entry to open the [Investigate IP](/components/ip-blocking/investigate-ip-rules/) panel and look at the **Overview** tab. **Signal Score** is the visitor's score before Shield limits it to between 0 and 100, so it can be negative. For example, a **Signal Score** of **-105** with a **Bot Risk** of **100%** is a strong sign of a bot.

A failed form check doesn't block the IP address by itself. If a genuine visitor keeps failing, you can [reset their visitor score](/components/bot-detection/minimum-bot-score/#how-to-reset-ip-reputation-score).

You may also want to read

-   [5 Effective Methods to Block Contact Form Spam in WordPress](https://getshieldsecurity.com/blog/wordpress-contact-form-spam/)
