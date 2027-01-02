---
title: "Customise email templates"
---

With [ShieldPRO](https://getshieldsecurity.com/), you can replace the email that sends users their 2FA login code with your own version. Read [Prepare a custom template](/guides/templates/prepare-a-custom-template/) first, then follow [Edit the 2FA email](/guides/templates/edit-the-2fa-email/).

Template name: `/email/lp_2fa_email_code.twig`

Keep this variable in your version. Without it, the email won't contain the code users need to log in:

~~~
{{ body.vars.code }}
~~~
