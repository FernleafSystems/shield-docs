---
title: "Content Security Policy"
---

Content Security Policy HTTP header is a part of the Shield's [HTTP Headers zone](/components/http-headers/headers-overview/). It helps you to restrict the sources and types of content that may be loaded and processed by visitor browsers.

In essence it allows you to dictate which resources, files, etc. can be loaded/processed by the browser.

For example, can state that only Javascript files from the domain google.com may be executed. Or, only images loaded from your domain, are downloaded. You can be as granular or as accepting as you like.

Imagine your theme was hacked and a 3rd party JS script was embedded into your site. With the appropriate CSP in-place, you would block loading of the Javascript file on the visitor’s browser.

<a id="How-to-secure-your-WordPress-sites-with-CSP-header-nDHCk"></a>

## How to secure your WordPress sites with CSP header

To secure your site with CSP header in Shield, you'll need to manually add custom CSP rules to your site.

This setting can be found under the main Shield sidebar menu > Configure > HTTP Headers > Advanced Content Security Policy (CSP) Headers.

Just enable CSP headers option first and then use 'Manual CSP Rules' option to add your custom rules.

[![Advanced Content Security Policy settings with the enable switch and rules field](/downloads/8df63de8eeaaa374e021.jpg)](/downloads/8df63de8eeaaa374e021.jpg)

Access to Advanced Content Security Policy (CSP) Headers

Feel free to provide as many custom Content Security Policy rules as you need to. 

Also, if you use page cache, please disable it while you're configuring and testing your CSP rules and HTTP Security Headers in general. You'll need to test caching plugins and discover which ones honour HTTP headers set through WordPress. 

**Please note**

-   If you do not provide any CSP rules, CSP headers setting will be turned off - these headers will not be active. 
-   There is no validation that your rules are structured correctly, nor whether they’re appropriate for your particular site and circumstances. Great care should be taken when providing your custom rules and advice should be sought from your web developer on what is most appropriate.

To read more about HTTP Content Security Policy Headers, [read the blog article here](https://getshieldsecurity.com/blog/http-security-headers/).

To learn how to configure HTTP Security Headers on WordPress, [read this guide here](https://getshieldsecurity.com/blog/wordpress-content-security-policy/).

Apart from the option to manually add custom CSP rules explained above, there were other options in the older plugin releases too. But, due to the complexity of CSP and the superficial nature of our CSP implementation, we've decided to [remove those certain CSP options as of the 10.2+ releases](/guides/upgrades/v10-2/). We explore the issue in full detail in our blog post on this topic [here](https://getshieldsecurity.com/blog/why-removing-content-security-policy/).

> **Note**: ShieldPRO is required for this header. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
