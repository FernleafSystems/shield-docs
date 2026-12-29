---
title: "Blocked site content"
---

> **Historical reference**

**Important**: CSP options (settings) in this article are no longer available from v10.2.2 and onward. Please see ShieldPRO [10.2 Upgrade Guide here](/guides/upgrades/v10-2/).

Due to the complexity of CSP and the superficial nature of our CSP implementation, we've decided to remove those options. We explore the issue in full detail in our [blog post on this topic here](https://getshieldsecurity.com/blog/why-removing-content-security-policy/).

**You can add custom CSP rules to your site only.**

Note: This option/feature is no longer applicable to the latest version of the Shield Security plugin and is here for reference purposes only.

## Your site content loading is blocked - what should you do?

Content Security Policy (CSP) HTTP Header is a response security header. This header is a part of the Shield's [HTTP Headers feature](/components/http-headers/headers-overview/). Based on its settings, it can happen that you are unable to edit your site content, or some content being missing - CSP is blocking the content loading. There's nothing to worry about as this is CSP's normal behavior - it tries to protect your site content loading from the malicious sources. 

So, when it happens that something is blocking your site content loading, the first thing to do is to determine exactly what's being blocked - use your Console on your web browser for that.

### **Example**

We set the following security headers directives:

[![Example HTTP response headers including a Content Security Policy restricting default sources.](/downloads/2ef421270abbe55680b6.png)](/downloads/2ef421270abbe55680b6.png)

We set **' self '** directive for the CSP security header, which means _"only permit content loaded from the site host"_ - block all other sources. 

Here is an example of the content blocked due to the ' self ' security directive (Web Console blocking errors screenshot)

[![Browser developer tools show font requests blocked by the Content Security Policy.](/downloads/d76fc9f3cad03a46b306.png)](/downloads/d76fc9f3cad03a46b306.png)

As we can see, the font source "`http://fonts.gstatic.com`" is blocked because it violates the CSP **' self '** directive we set with CSP security header.

### How to unblock this source

To unblock this source, we just need to whitelist it by using the option " [Permitted Hosts and Domains](/guides/discontinued/approved-content-sources/)".

Here is an additional example (the same CSP security headers directives set)

Web Console displays the following blocking error:

<em>"Content Security Policy: The page’s settings blocked the loading of a resource at `http://0.gravatar.com/avatar/fd24ef1test?s=26&b=mm&r=g` (“default-src `https://testsite.com` data: 'unsafe-inline' 'unsafe-eval'”)."</em>

**Blocking error explanation**:

  

We've whitelisted our domain as a trustful images loading source "`https://testsite.com`".

[![Permitted Hosts field highlighting an example site allowed to load content.](/downloads/43c783e11f7a049a3ef1.png)](/downloads/43c783e11f7a049a3ef1.png)

Images loading from all other sources will be blocked, including the source `http://0.gravatar.com`.

[![Browser console warning that Content Security Policy blocked a Gravatar image](/downloads/6e38b038634e579c3ac9.png)](/downloads/6e38b038634e579c3ac9.png)

To solve this blocking error, review the `http://0.gravatar.com` source, and if it's trustful, whitelist it by adding _0.gravatar.com_ into the "Permitted Hosts and Domains" field:

[![Permitted Hosts list with a Gravatar host and an example HTTPS site on separate lines.](/downloads/4a0786268a4c21c2615c.png)](/downloads/4a0786268a4c21c2615c.png)

After whitelisting, the source will be included in the CSP security response headers directives - content loading from "0.gravatar.com" domain will be allowed:

_"Content-Security-Policy: default-src 'self' data: 'unsafe-inline' 'unsafe-eval'_ <em>**0.gravatar.com**</em><em>;"</em>

**Important**: Always whitelist the trustful sources only.

**Note**: If you're unfamiliar with all of the above, you may have to [disable the CSP](/components/http-headers/content-security-policy/).
