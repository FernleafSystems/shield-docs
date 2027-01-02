---
title: "Basic security headers"
---

Basic security headers, shown in Shield as **Browser security headers**, are one of the two parts of Shield's [HTTP Headers feature](/components/http-headers/headers-overview/). The other is the [Content Security Policy](/components/http-headers/content-security-policy/), which limits the sources your pages can load content from.

They help protect your visitors from clickjacking and from files that browsers mistake for another type. They also let you control how much of your page addresses browsers share with other websites.

<a id="What-is-the-Advanced-Security-Headers-feature-and-how-does-it-work-_OGmU"></a>

## What is the Basic Security Headers feature and how does it work?

The Basic Security Headers feature adds [HTTP Security Response Headers](/components/http-headers/security-response-headers/) to your site's public pages. The login page and most dashboard pages don't normally get them. Shield sends the headers, and each visitor's browser acts on the ones it supports.

Go to **Shield → Configure → Hardening → Browser security headers**.

[![The Hardening tab in Configure, with Browser security headers open. It shows three Block iFrames choices, switches for XSS Protection and Prevent Mime-Sniff, and the Referrer Policy drop-down list.](/downloads/ed4df6d600b307f5a591.png)](/downloads/ed4df6d600b307f5a591.png)

Select **Save changes** after you change a setting.

Turning a setting off only stops Shield sending that header. Your web server or another plugin may still send it.

<a id="Security-Header-Block-iFrames-NFQz6"></a>

### Security Header: Block iFrames

An iFrame displays one web page inside another.

In a clickjacking attack, a malicious website loads your page in an iFrame and disguises it. Visitors think they're clicking on the malicious site, but they're really clicking on yours. That click could change a setting or approve an action in their account on your site.

The Block iFrames setting helps prevent this by sending the `X-Frame-Options` header, which tells browsers whether they may display your pages inside a frame. It doesn't affect iFrames that your own pages use to show content from other websites.

-   **Off: iFrames Not Blocked** - Shield doesn't send this header. Choose this only if other websites need to display your pages in a frame.
-   **On: Allow iFrames On The Same Domain** (default) - Shield sends `X-Frame-Options: SAMEORIGIN`. Only pages on the same origin can display your page in a frame.
-   **On: Block All iFrames** - Shield sends `X-Frame-Options: DENY`. No page can display your page in a frame, including pages on your own site. This can stop features that show your pages in a frame, such as some page builder previews.

An origin is the protocol, domain and any port number together, such as `https://example.com`. This is narrower than a domain: `http://example.com` and `https://shop.example.com` are both different origins from `https://example.com`.

Whichever option you choose, WordPress itself sends `X-Frame-Options: SAMEORIGIN` on the login page and most dashboard pages.

<a id="Security-Header-XSS-Protection--naIf"></a>

### Security Header: XSS Protection

This setting is for older browsers that have a built-in filter for XSS (Cross-site scripting) attacks. Current versions of Chrome, Edge, Firefox and Safari don't have this filter, so turning this setting on or off makes no difference in them.

In an XSS attack, a hacker's code runs in your visitor's browser as if it came from your site. It can then read or change what that page can access, including some cookies.

When this setting is on (default), Shield sends `X-XSS-Protection: 1; mode=block`. This tells compatible browsers not to display a page when they detect a reflected XSS attack, where the harmful code arrives in the page request. To limit which scripts current browsers can run, use a [Content Security Policy](/components/http-headers/content-security-policy/).

<a id="Security-Header-Prevent-Mime-Sniff-ZXnTU"></a>

### Security Header: Prevent Mime-Sniff

This Security Header helps stop browsers running malicious content that's labelled as something harmless. When it's on (default), Shield sends `X-Content-Type-Options: nosniff`.

Responses from your site are normally labelled with a MIME type, such as JavaScript or plain text. This header tells browsers to trust that label instead of guessing the type from the contents (MIME sniffing). For example, browsers won't run a response labelled as plain text as a script, even if it contains JavaScript.

Web servers usually send uploaded files directly, without loading WordPress, so Shield can't add this header to them. To protect those files too, ask your host to add the same header on the web server.

<a id="Security-Header-Referrer-Policy-LwQCa"></a>

### Security Header: Referrer Policy

When a visitor follows a link, their browser can tell the destination website which page they came from. That page's address is called the referrer. Websites use it to see where their visitors come from.

This setting controls how much of the address browsers share when visitors follow links on your site, and when your pages load files such as images and scripts.

**Privacy**: Shield's default asks browsers to share the full URL of your page with every website it links to or loads files from, even over unencrypted HTTP. That URL can include private details, such as a search term or a token in the address. If you don't need to share full URLs with other websites, choose **Strict Origin When Cross-Origin**.

Each option except the last two sends a `Referrer-Policy` header with the value shown. The text after each value says how much of the address it asks browsers to share. In this list, "full URL" means the page address without any `#` part, and "origin" means only the first part, such as `https://example.com/`. Some browsers shorten full URLs to the origin for other websites, whichever policy you choose.

-   **Default: Full Referrer URL (aka 'Unsafe URL')**, `unsafe-url` - The full URL with every request, including from HTTPS to HTTP.
-   **No Referrer**, `no-referrer` - Nothing, even for links to pages on your own site.
-   **No Referrer When Downgrade**, `no-referrer-when-downgrade` - The full URL, but nothing when going from HTTPS to HTTP.
-   **Same Origin**, `same-origin` - The full URL to the same origin, and nothing to any other origin.
-   **Origin**, `origin` - Only the origin with every request, including from HTTPS to HTTP.
-   **Strict Origin**, `strict-origin` - Only the origin, but nothing when going from HTTPS to HTTP.
-   **Origin When Cross-Origin**, `origin-when-cross-origin` - The full URL to the same origin, and only the origin to any other origin, including from HTTPS to HTTP.
-   **Strict Origin When Cross-Origin**, `strict-origin-when-cross-origin` - The full URL to the same origin, and only the origin to any other origin. Nothing when going from HTTPS to HTTP.
-   **Empty Header** - Works the same as **Disabled** below.
-   **Disabled - Don't Send This Header** - Shield doesn't send this header. The browser follows any policy set elsewhere, such as by your web server or in the page itself. Otherwise it uses its own default, which is `strict-origin-when-cross-origin` in current versions of Chrome, Edge, Firefox and Safari.

For more about these policies, see [Scott Helme's summary of each one](https://scotthelme.co.uk/a-new-security-header-referrer-policy/).

To read more about the headers for Block iFrames, XSS Protection and Prevent Mime-Sniff, see [Scott Helme's guide](https://scotthelme.co.uk/hardening-your-http-response-headers/#x-frame-options). It was written in 2015, before browsers removed their XSS filters.
