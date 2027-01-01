---
title: "Edit the 2FA email"
---

Before you customise the [2FA login email](/components/2fa/set-up-email-verification/), [prepare a custom template](/guides/templates/prepare-a-custom-template/). This requires [ShieldPRO](https://getshieldsecurity.com/). If [SureSend](/components/integrations/suresend/) delivers an administrator's login code, that message doesn't use your theme template. In that case, test with a non-administrator account that uses email 2FA.

**Keep an administrator session open and retain file access.** A missing code can lock users out. Test on a staging site first with a second account that receives email codes from the site.

## Step 1: Create directory in your theme

In your file manager, open the active theme folder. If you use a child theme, put the template there so a parent theme update won't overwrite it. Create `shield_templates/email/` if it doesn't already exist.

## Step 2: Copy the file to the "email" directory

If `shield_templates/email/lp_2fa_email_code.twig` already exists in the theme, back it up first. Copy `wp-content/plugins/wp-simple-firewall/templates/twig/email/lp_2fa_email_code.twig` into the theme's `shield_templates/email/` folder. Leave the plugin file intact. Shield uses the theme copy instead.

## Step 3: Customise 2FA email content

Edit only the theme copy. Change the wording inside the `email_body` block, but keep the `extends` line, the block tags and `{{ body.vars.code }}`, which inserts the login code. This example keeps the optional auto-login link and login details from the original.

```twig
{% extends '/email/base_email.twig' %}

{% block email_body %}
    <p>Hi!</p>
    <p>This is your 2FA login verification code: <strong>{{ body.vars.code }}</strong></p>

    {% if body.flags.can_auto_login %}
        <p>{{ body.strings.auto_login }}:
            <br /><a href="{{ body.hrefs.auto_login|raw }}" target="_blank">{{ body.hrefs.auto_login|raw }}</a>
        </p>
    {% endif %}

    <p><strong>{{ body.strings.details_heading }}</strong></p>
    <ul>
        <li>{{ body.strings.details_url }}</li>
        <li>{{ body.strings.details_username }}</li>
        <li>{{ body.strings.details_ip }}</li>
    </ul>

    <p>Thank you for being our customer.</p>
    <p>Stay safe!</p>
{% endblock %}
```

Save the file. Use a connection whose IP address isn't whitelisted in Shield, as whitelisting can skip 2FA. In a private window, start signing in with the test account. Request an email code if prompted. Check that the message contains your wording, a code and the auto-login link if enabled. Complete sign-in with the code.

Once the staging test passes, keep an administrator session open on the live site. Back up any existing custom template, copy the tested file to the same location in the live theme and repeat the sign-in test.

If either test fails, remove only the new theme copy or restore your previous custom file. Test again before closing your administrator session.

To change the plugin name, use [White Label for Shield Security](/components/tools/set-up-white-labelling/).
