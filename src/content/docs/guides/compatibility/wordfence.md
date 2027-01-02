---
title: "Wordfence"
---

Wordfence is another WordPress security plugin with a firewall, malware scans and login protection.

**Be warned**: Using multiple WordPress security plugins may have unpredictable results. One plugin doesn't automatically know what another is doing, so related features may not work well together. If you want to use only Shield, follow the guide to [migrating from Wordfence](/guides/installation/migrate-from-wordfence/).

<a id="Known-Compatibility-Issues-XOW5M"></a>

## Known Compatibility Issues

> **1) When I rename the WordPress login page, Wordfence still sends me alerts about blocking IP addresses for login attempts with invalid usernames. How are they "finding" my login page when I've hidden it?**

The alert doesn't prove that anyone found your hidden login page, or that they signed in. It means that someone tried to sign in with a username that doesn't exist, and Wordfence's **Immediately lock out invalid usernames** option locked their IP address out of signing in.

WordPress accepts login attempts in other places too, such as XML-RPC (`xmlrpc.php`, used by some apps and services) or a login form added by another plugin. Shield's [Hide Login](/components/login-protection/hide-the-login-page/) doesn't block these, but Wordfence's option still applies to them.

You don't need to do anything about a single alert. To find out where the attempt came from:

1. Note the time and IP address in the Wordfence alert.
2. In Shield, open **Investigate → [Web Request Log](/components/logs/review-http-requests/)** and find requests from that IP address at about that time.
3. Login attempts are sent as `POST` requests, so check the path of each of those:
   - **`xmlrpc.php`** - The attempt probably came through XML-RPC. If you don't need XML-RPC, you can [block it in Shield](/components/wordpress-apis/xml-rpc-and-rest-api-settings/#Option-Disable-XML-RPC-YtEDS).
   - **Your hidden login address** - Someone used your new login page. It may be a genuine user who mistyped their username. If it keeps happening and you don't recognise the IP address, you can [block it](/components/ip-blocking/block-an-ip-manually/).
   - **`wp-login.php`** - Open **Configure → Hide Login** and check what it says:
     - **Not in use** - Your login page isn't hidden, so this request probably caused the alert. [See why the new address isn't in use](/components/login-protection/hide-the-login-page/#if-the-new-address-isnt-in-use).
     - **Your login page is hidden** - If the IP address is [whitelisted in Shield](/components/ip-blocking/scope-of-ip-exceptions/), it can still use `wp-login.php`, so this request probably caused the alert. Otherwise, Shield normally stops these requests before WordPress checks the username, so look for another request.
   - **Another address** - The attempt may have come through another plugin's login form. Shield can [check some plugins' forms for bots](/components/login-protection/third-party-login-support/).

If you can't find a matching request, Shield may have removed the entry because of its age. Or the request may have been stopped before Shield loaded, so Shield couldn't record it. If the alerts continue, ask your host to check the server's access log for requests from that IP address at the time of the alert.
