---
title: "Content Security Policy"
---

The Content Security Policy (CSP) HTTP header is one of Shield's [HTTP security headers](/components/http-headers/headers-overview/). It lets you control which scripts, images and other content browsers may load on your pages, and from where.

> **Note**: ShieldPRO is required for this header. [Compare ShieldPRO features](/start-here/shieldpro/compare-shieldpro-features/).

Imagine your theme was hacked and a third-party script was embedded into your site. If your CSP doesn't allow the script's source, the visitor's browser will refuse to load it. CSP won't stop malicious code that your policy allows, such as a script file on your own domain or inline code (code written directly in the page).

<a id="How-to-secure-your-WordPress-sites-with-CSP-header-nDHCk"></a>

## How to secure your WordPress sites with CSP header

### Prepare your rules

Shield doesn't suggest rules or check that they're structured correctly or right for your site. A wrong rule can break your site for visitors, so ask your web developer which rules you need.

Put each rule (directive) on its own line, without semicolons. When you save, Shield removes any semicolons you typed and adds one to the end of each line, so a whole policy pasted on one line becomes a single broken rule. Use single spaces between words. Shield deletes any run of two or more spaces, which joins the words on either side.

This example shows the format only. It allows content from your own site, plus images from one other address. `'self'`, including its quote marks, means your own site:

```text
default-src 'self'
img-src 'self' https://images.example.com
```

Don't use it as it stands. It also blocks inline scripts and styles, which many themes and plugins need.

### Add your rules in Shield

1.  If you use a page cache, turn it off while you configure and test your rules. Otherwise, you may see saved pages without your changes.
2.  Go to **Shield → Configure → Hardening → Content Security Policy**.
3.  Turn on **Enable CSP**.
4.  Enter your rules in **CSP Rules**, one per line. If you leave this field empty, **Enable CSP** will be turned off when you save and the header won't be sent.
5.  Select **Save changes**. The policy applies to your visitors straight away, so be ready to test it. If something breaks, see [If the policy breaks your site](#if-the-policy-breaks-your-site).

[![Content Security Policy settings on the Hardening tab, with the Enable CSP switch off and the CSP Rules field empty](/downloads/b952de465b5eee1c842d.png)](/downloads/b952de465b5eee1c842d.png)

## Test your policy

Use a private browser window where you're signed out, on a connection whose IP address isn't [whitelisted in Shield](/components/ip-blocking/scope-of-ip-exceptions/). Shield doesn't send its headers to whitelisted addresses.

1.  Open your main pages, including any with forms, payments, videos or maps, and check that they look and work as they should. Most WordPress dashboard pages aren't normally affected, but the Posts and Pages lists are. Check those in your normal window, on the same connection.
2.  Open your browser's developer tools and reload the page. In the **Network** tab, select the page's own request, usually the first, and look for `Content-Security-Policy` in its response headers. If it's missing, check that **Enable CSP** is still on and that your IP address isn't whitelisted.
3.  On each page you test, check the **Console** tab, which lists anything the policy blocked. If you need something it blocked, ask your web developer how to change the matching rule, then save and test again.
4.  If you turned off your page cache, turn it back on, clear it, and load the same pages twice, so the second load can come from the cache. Check the header and the pages again. Some caching plugins don't keep HTTP headers set through WordPress, so the header may disappear from cached pages. If it does, ask the caching plugin's developer how to keep it.

## If the policy breaks your site

Turn off **Enable CSP**, select **Save changes**, then clear your page cache. Your rules stay in **CSP Rules** so you can correct them. Reload the affected pages to confirm they work again.

With WP Super Cache, the policy can also affect other dashboard pages. If it stops you using Shield's settings, [suspend Shield temporarily](/guides/regain-access/check-who-can-restore-access/#before-you-suspend-shield) while you turn off **Enable CSP**, then restore protection straight away. That guide is written for sign-in problems, but its steps work here too. Suspending Shield stops its protection but keeps its settings available.

## Further reading

-   [Introduction to HTTP security headers](https://getshieldsecurity.com/blog/http-security-headers/)
-   [How to configure HTTP security headers on WordPress](https://getshieldsecurity.com/blog/wordpress-content-security-policy/)
-   [Why we removed Shield's other CSP options](https://getshieldsecurity.com/blog/why-removing-content-security-policy/) in [version 10.2](/guides/upgrades/v10-2/)
