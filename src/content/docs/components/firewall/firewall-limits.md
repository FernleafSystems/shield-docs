---
title: "Firewall limits"
---

It's important to understand what the [Shield Security's Firewall](/components/firewall/firewall-overview/) does not do.

Since this is an application level firewall, it can only deal with the data that is sent to the application - that is to say: WordPress.

<a id="First-a-look-at-what-it-CANT-do-U-5b6"></a>

## First, a look at what it CAN'T do

It can't:

-   protect against DOS/DDOS attacks.  Why?  Your web server is responsible for that.
-   protect against lax security practices. Why?  You're responsible for that.
-   protect against attacks against old out-dated software. Why? You're responsible for maintaining basic security by keeping your site up-to-date.
-   protect against poor web hosting security. Why?  Your host is responsible for that (or you, if you host your own server)
-   protect against intrusion through any other mechanism other than WordPress itself. Why?  Because this plugin, like any other security plugin only runs when WordPress itself is loaded.

<a id="Now-a-look-at-what-it-doesnt-do-9-asS"></a>

## Now, a look at what it doesn't do

It doesn't:

-   modify any core WordPress system files.
-   modify or write to your .htaccess files.

To learn how the Shield's Firewall works, [read the blog article here](https://getshieldsecurity.com/blog/shield-security-plugin-part-3-firewall/).
