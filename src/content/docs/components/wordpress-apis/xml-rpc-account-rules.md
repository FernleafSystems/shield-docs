---
title: "XML-RPC account rules"
---

Apps and services, such as the WordPress mobile apps, can use XML-RPC to log in to WordPress without the login page. Not all of Shield's login protections apply to these logins:

- **Two-factor authentication (2FA)** doesn't apply, so Shield doesn't ask for a second step.
- **Account suspension** (ShieldPRO) applies. Accounts suspended [manually](/components/users-and-sessions/suspend-a-user-manually/) or [automatically](/components/users-and-sessions/suspend-users-automatically/) can't log in.
- **[Bot checks](/components/login-protection/bot-checks-on-login/) and [login cooldown](/components/login-protection/login-cooldown/)** apply if they're on for the WordPress login form. Bot checks refuse logins from likely bots. Login cooldown limits how often login attempts are allowed across the whole site. Neither stops logins that use an [application password](/guides/compatibility/use-application-passwords/).

If you don't need XML-RPC, you can block all these logins with **Disable XML-RPC**, which is off by default. [Check what it affects](/components/wordpress-apis/effects-of-disabling-xml-rpc/) first, then turn it on in the [XML-RPC and REST API settings](/components/wordpress-apis/xml-rpc-and-rest-api-settings/).

Suspension, bot checks, login cooldown and **Disable XML-RPC** don't apply to requests from IP addresses on the [bypass list](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD). They also don't apply to any XML-RPC requests if the [Request Path Whitelist](/components/ip-blocking/allow-request-paths/) covers `xmlrpc.php`, the path those requests use.
