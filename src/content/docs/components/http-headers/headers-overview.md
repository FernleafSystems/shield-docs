---
title: "Headers overview"
---

Shield's HTTP Headers feature helps protect visitors to your site from attacks such as clickjacking and cross-site scripting (XSS) by adding [HTTP Security Response Headers](/components/http-headers/security-response-headers/) that tell browsers how to handle your pages.

Go to **Shield → Configure → Hardening**. The settings are in two sections:

1.  [**Browser security headers**](/components/http-headers/basic-security-headers/): iFrame blocking (X-Frame-Options), XSS protection (X-XSS-Protection), Mime-Sniff prevention (X-Content-Type-Options) and the referrer policy (Referrer-Policy). Shield sends these headers by default.
2.  [**Content Security Policy**](/components/http-headers/content-security-policy/) (ShieldPRO): your own rules for which sources your pages may load. It's off by default.

[![The Hardening tab in Configure, with Browser security headers open and Content Security Policy listed below it.](/downloads/ed4df6d600b307f5a591.png)](/downloads/ed4df6d600b307f5a591.png)

**Recommendation**: Start with the default settings. The one to consider changing is **Referrer Policy**, because its default asks browsers to share your full page addresses with other websites. See the [privacy note](/components/http-headers/basic-security-headers/#security-header-referrer-policy).

Test your site rigorously after any change. These headers can stop parts of a site working, such as pages shown in frames or, with a Content Security Policy, scripts and images. If something breaks, restore the previous setting.

To see the headers your site sends, scan it at [securityheaders.com](https://securityheaders.com/) before and after you change a setting. Tick **Hide results** before each scan to keep your result off the service's public lists. If Shield is active, your first scan should already show the headers it's set to send. If you use page caching, clear the cache before the second scan, or you may see the old headers.

If a scan shows a different value from your Shield setting, check whether another plugin, your web server or your CDN also sets or changes that header.

Here are two sample reports, from before and after Shield's security headers were turned on. Your results will depend on your settings and server.

**BEFORE**

[![A security headers report gives an F grade and lists the missing headers.](/downloads/c36b4d281be17ae26d0d.png)](/downloads/c36b4d281be17ae26d0d.png)

The sample site sends none of the six headers checked. Shield can send four of them: Content-Security-Policy, X-Frame-Options, X-Content-Type-Options and Referrer-Policy. It doesn't set [Strict-Transport-Security](/components/http-headers/hsts-support/) or [Permissions-Policy](/components/http-headers/feature-policy/).

**AFTER**

[![Security header report with an A grade and five passing header checks.](/downloads/2b03701b5a86bf40f98e.png)](/downloads/2b03701b5a86bf40f98e.png)

Shield can send all five headers shown, including X-XSS-Protection, which the first report doesn't list. Content-Security-Policy needs ShieldPRO and your own rules.

For further reading, see our [introduction to HTTP security headers](https://getshieldsecurity.com/blog/http-security-headers/).
