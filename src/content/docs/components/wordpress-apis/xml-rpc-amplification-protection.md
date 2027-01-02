---
title: "XML-RPC amplification protection"
---

XML-RPC is enabled by default in WordPress because it helps connect your WordPress site with web and mobile apps.

However, attackers can also use it to guess passwords without using the login page. Shield's **Disable XML-RPC** setting blocks this.

<a id="What-does-amplified-brute-force-attack-mean-uciqq"></a>

## What does "amplified brute-force attack" mean?

In a normal brute-force attack, each request tries one username and password. In an amplified attack, hackers use XML-RPC's `system.multicall` method to put many login attempts in a single request. Before WordPress 4.4, this let them get past security tools that only count requests.

WordPress 4.4 and later, which includes every version Shield supports, limits these attacks. After one failed XML-RPC login, WordPress refuses the other logins in the same request without checking their passwords. Attackers can still guess passwords over XML-RPC by sending more requests, which tools that only watch the login page won't see.

**Recommendation**: If you don’t use XML-RPC at all, disable it.

<a id="How-to-block-brute-force-login-attacks-over-XML-RPC-2egvY"></a>

## How to block brute force login attacks over XML-RPC

1.  <a id="What-are-the-implications-of-disabling-the-WordPress-XML-RPC-system-M4U9a"></a><a id="what-are-the-implications-of-disabling-the-wordpress-xml-rpc-system"></a>Disabling XML-RPC can stop some Jetpack features, the WordPress mobile apps for Android and iOS, and other plugins or services that use XML-RPC from working with your site. If you use any of these, follow [Effects of disabling XML-RPC](/components/wordpress-apis/effects-of-disabling-xml-rpc/) instead of these steps. It shows you how to turn the setting on and test whether they still work.
2.  Go to **Shield → Configure → Attacks → XML-RPC and REST API**.
3.  Turn on **Disable XML-RPC** and select **Save changes**.

Shield then blocks XML-RPC methods, including those used to log in, whether attackers send one login attempt per request or many. This doesn't apply to requests that are [exempt from Shield's restrictions](/components/wordpress-apis/xml-rpc-and-rest-api-settings/#block-xml-rpc), such as those from whitelisted IP addresses. To protect the normal login page, see [Brute force protection](/components/login-protection/brute-force-protection/).

### Check that it's working

After saving, check that **Disable XML-RPC** is still on. You don't need to run a test. **Blocked: XML-RPC** events will appear in the [WP Activity Log](/components/logs/review-site-activity/) when Shield blocks XML-RPC requests from bots or other visitors. If there are no events, there may have been nothing to block.

**Note**: Opening `xmlrpc.php` in a browser doesn't show whether XML-RPC is disabled. You'll see WordPress's message "_XML-RPC server accepts POST requests only._" either way. These visits can count as [offenses](/components/ip-blocking/offence-limit/) and lead to Shield blocking your IP address.

To learn more, read our blog article on [why and how to block XML-RPC attacks](https://getshieldsecurity.com/blog/block-wordpress-xmlrpc/).
