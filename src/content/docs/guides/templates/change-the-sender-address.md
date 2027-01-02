---
title: "Change the sender address"
---

By default, Shield uses your site's WordPress 'From' address. It adds the plugin's name to the end of the 'From' name, e.g. "WordPress - Shield Security".

To change where Shield sends reports and alerts, use the [**Report Email** option](/components/reports/reports-overview/#How-to-use-Report-Email-option-s9v6n) instead.

If you're not comfortable with PHP coding, change the sender with a plugin that manages your site's email settings. These usually change it for all your site's emails, not only Shield's.

To change the sender for Shield's emails only, use these WordPress filters:

-   `shield/email_from` sets the 'From' address. If you return something that's not a valid email address, Shield ignores it and keeps the existing one.
-   `shield/email_from_name` sets the 'From' name. Shield uses it exactly as you return it, without adding the plugin's name.

**Important**: Use an address that your site's email service allows you to send from. Otherwise Shield's emails, including 2FA login codes, may be rejected or marked as spam.

Add the filters to a small custom plugin or your child theme's _functions.php_ file. Replace the example address and name with your own, and leave out either filter if you don't need it:

```php
add_filter( 'shield/email_from', function ( $email ) {
	return 'security@example.com';
} );

add_filter( 'shield/email_from_name', function ( $name ) {
	return 'Example Site Security';
} );
```

The filters don't apply to administrators' login codes sent by [SureSend](/components/integrations/suresend/), Shield's own email delivery service.

Check the sender shown in the next email from Shield.

If you use email 2FA, a missing code can lock you out. Stay logged in while you [check that codes still arrive](/components/2fa/test-email-delivery/#check-that-codes-reach-your-users). If they don't, undo the sender change and test again.

If the sender doesn't change, check whether an email plugin or service on your site sets its own. It can override these filters, so change the sender there instead.
