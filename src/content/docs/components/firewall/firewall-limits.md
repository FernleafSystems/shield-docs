---
title: "Firewall limits"
---

[Shield Security's Firewall](/components/firewall/firewall-overview/) blocks requests that contain patterns often used in attacks. It can only check requests that reach WordPress.

<a id="First-a-look-at-what-it-CANT-do-U-5b6"></a>
<a id="first-a-look-at-what-it-cant-do"></a>

## What it can't do

It can't:

-   stop DoS/DDoS attacks, which flood your site with traffic. Each request has already reached your server and used some of its resources before Shield can check it. Ask your host what protection they provide.
-   protect against lax security practices, such as sharing passwords. Signing in with a shared password looks like a normal login. You're responsible for keeping passwords private.
-   make outdated software safe. It may block some attacks, but it doesn't fix the weaknesses they target. You're responsible for keeping your site up to date.
-   protect against poor web hosting security. Your host is responsible for that (or you, if you host your own server).
-   protect against intrusion that doesn't go through WordPress, such as through FTP or your hosting control panel, because Shield only runs when WordPress is loaded.

<a id="Now-a-look-at-what-it-doesnt-do-9-asS"></a>
<a id="now-a-look-at-what-it-doesnt-do"></a>

## What it doesn't change

The firewall doesn't modify WordPress core files or your `.htaccess` files.

Other parts of Shield can change files. For example, you can use Shield to [repair WordPress core files](/guides/scan-results/repair-core-files/). See also [when Shield writes to `.htaccess` files](/start-here/basics/common-questions-about-shield/#Is-Shield-interfering-with-301-redirects-and-the-htaccess-wrW5P).

Read more about [how Shield's Firewall works](https://getshieldsecurity.com/blog/shield-security-plugin-part-3-firewall/).
