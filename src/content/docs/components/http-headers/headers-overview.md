---
title: "Headers overview"
---

Shield's HTTP Headers feature protects visitors to your site from a wide range of attacks (including ClickJacking, Cross-Site Scripting, Cross-Site Injection) by implementing increased HTTP Security Response Headers. 

It's accessible from within the main Shield sidebar menu > Configure > > **HTTP Headers**.

[![The Configure dashboard highlights the HTTP Headers settings card.](/downloads/b547e102a219e8c4b72d.jpg)](/downloads/b547e102a219e8c4b72d.jpg)

Access to HTTP Headers feature

With HTTP Headers feature you have the ability to set certain [HTTP Security Response Headers](/components/http-headers/security-response-headers/).

HTTP Headers feature is composed of the following parts:

1.  [Advanced Security Headers](/components/http-headers/basic-security-headers/)
2.  [Content Security Policy Header](/components/http-headers/content-security-policy/)

**Recommendation**: Leave the settings at default for the most compatible configuration. You should rigorously test your site once this is activated as one size definitely does not fit all. You can test your site and see your Security Headers here:

[https://securityheaders.com](https://securityheaders.com/)

Scan your site both before and after you activate the HTTP Headers feature to see the difference. Here is an example of the site tested: 

**BEFORE**

[![A security headers report gives an F grade and lists the missing headers.](/downloads/c36b4d281be17ae26d0d.png)](/downloads/c36b4d281be17ae26d0d.png)

**AFTER**

[![Security header report with an A grade and five passing header checks.](/downloads/2b03701b5a86bf40f98e.png)](/downloads/2b03701b5a86bf40f98e.png)

For further reading on the HTTP Headers feature, [read the blog article here](https://getshieldsecurity.com/blog/http-security-headers/).
