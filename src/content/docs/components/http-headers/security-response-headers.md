---
title: "Security response headers"
---

HTTP Security Response Headers are instructions your site sends with its pages, telling the visitor's browser to turn certain security features on or off. They help protect your visitors from threats such as clickjacking, where another website hides your page in a frame to trick people into clicking on it.

<a id="What-are-HTTP-Security-Response-Headers-UlFDv"></a>

## What are HTTP Security Response Headers?

<a id="What-is-HTTP-GSRYI"></a>
<a id="what-is-http"></a>

HTTP ("Hypertext Transfer Protocol") is the system browsers and websites use to exchange messages. To load a page, a visitor's browser sends your site a request, and your site sends back a response.

<a id="What-is-HTTP-Header-dvSNt"></a>
<a id="what-is-http-header"></a>

Both messages include headers, which are name/value pairs. There are two kinds:

<a id="What-is-HTTP-Request-Header-3VswO"></a>
<a id="what-is-http-request-header"></a>
<a id="What-is-HTTP-Response-Header-dzDD2"></a>
<a id="what-is-http-response-header"></a>
<a id="What-is-HTTP-Security-Header-BOoqs"></a>
<a id="what-is-http-security-header"></a>

-   **Request headers** give your site details such as what the browser will accept back.
-   **Response headers** tell the browser about the page that's about to load and how to handle it. They cover things such as the date and time, caching, the server, cookies and security.

To learn more, read [Scott Helme's guide to security headers](https://scotthelme.co.uk/hardening-your-http-response-headers/) or this [technical introduction to HTTP headers](https://code.tutsplus.com/tutorials/http-headers-for-dummies--net-8039).

<a id="How-to-use-Shield-to-secure-your-site-with-HTTP-Security-Response-Head-iQmzm"></a>

## How to use Shield to secure your site with HTTP Security Response Headers

Go to **Shield → Configure → Hardening**. These headers can stop parts of a site working, so before you change anything, read the [headers overview](/components/http-headers/headers-overview/) for our recommendation and how to test your site. You can set:

-   [**Browser security headers**](/components/http-headers/basic-security-headers/) - whether other sites can display your pages in a frame, whether browsers guess file types, how much of a page's address is shared with other sites, and XSS protection in older browsers.
-   [**Content Security Policy**](/components/http-headers/content-security-policy/) (ShieldPRO) - which sources your pages may load content from.
