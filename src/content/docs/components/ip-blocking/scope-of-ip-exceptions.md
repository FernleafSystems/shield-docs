---
title: "Scope of IP exceptions"
---

Whitelisting an IP address turns off most of Shield's restrictions, including two-factor authentication (2FA), for **everyone who uses that address**, not just you. Only whitelist addresses you trust, and avoid public or shared connections. To see, add or remove whitelisted addresses, use the [IP Rules table](/components/ip-blocking/investigate-ip-rules/).

For requests from a whitelisted address, Shield skips:

-   IP blocks, including [CrowdSec](/components/bot-detection/crowdsec-integration/) blocks
-   [Site Lockdown](/components/tools/site-lockdown/). People at the address can still open your site.
-   Firewall rules and rate limiting
-   Spam checks on comments and contact forms, and [email validation](/components/users-and-sessions/registration-spam/) of new registrations
-   The Security Admin PIN. Any WordPress administrator can change Shield's settings without it.
-   [**Disable File Editing**](/components/wordpress-apis/disable-file-editing/). Shield doesn't stop administrators from editing plugin and theme files in WordPress.
-   User suspensions, password policies and session timeouts. A user you suspended in Shield can sign in.
-   [**Disable XML-RPC**](/components/wordpress-apis/xml-rpc-and-rest-api-settings/#option-disable-xml-rpc)
-   [HTTP security headers](/components/http-headers/headers-overview/). To test your headers, use a connection that isn't whitelisted.
-   User login notification emails, which go to the user who logs in
-   Custom rules, unless you cleared the rule's [whitelisting checkbox](/components/custom-rules/rules-builder-reference/#whitelisting-checkbox)
-   Login protection, as explained below

<a id="What-does-IP-white-listing-do-in-login-protection-i6rgI"></a>

## What does IP white listing do in login protection?

Anyone signing in from a whitelisted address still needs a valid WordPress username and password. Shield doesn't apply:

-   2FA
-   Bot checks and the [login cooldown](/components/login-protection/login-cooldown/) on login, registration and lost password forms
-   The [hidden login page](/components/login-protection/behaviour-of-hidden-login-pages/). `wp-login.php` opens as normal, and your custom login address doesn't work.

## What still applies

-   WordPress user roles and permissions
-   Shield's scans, activity log and request log
-   The [**Anonymous Rest API**](/components/wordpress-apis/xml-rpc-and-rest-api-settings/) restriction on signed-out requests, if you use it
-   The **Admin Login** alert email to your security report address, if you use it
