---
title: "Session locking"
---

Shield's User Session Lock feature helps protect your users' logged-in sessions against theft. It's a ShieldPRO feature, and no locks are turned on by default.

If malware on a user's device steals their WordPress login cookies, a hacker can "pretend" to be that user without logging in. Session locks help prevent this by tying each session to details recorded when it was created.

For example, if you lock sessions to an IP address and stolen cookies are used from a different one, Shield immediately destroys the session. The real user is logged out too, and has to log in again.

<a id="How-the-User-Session-Lock-options-work-uD20h"></a>

## How the User Session Lock options work

You can turn on any combination of these locks:

- **Browser**: the best place to start if you're not sure, as it rarely interrupts users.
- **IP Address**: add this for stronger protection if your users' IP addresses don't change often.
- **Hostname**: only matters if your site can be reached at more than one domain name.

If any lock you've turned on no longer matches, the user is logged out of that session and has to log in again. Their separate logins on other devices aren't affected.

To choose your locks, open **Shield → Configure → Users → Sessions**. Under **User Session Lock**, select the ones you want, then click **Save changes**. They also apply to users who are already logged in. After you save, a user is logged out on their next page load only if a detail you've locked has changed since they logged in. Afterwards, check that your site still works as expected.

**Note**: Session locks don't apply to requests from [whitelisted IP addresses](/components/ip-blocking/scope-of-ip-exceptions/).

<a id="Option-IP-Address-ONt-p"></a>

### Option: IP Address

This option locks a user session to the IP address it started from. A change of IP address during the session triggers the lock, such as when a user moves to another location or switches a VPN on or off.

**Note**: Some ISPs change IP addresses frequently, and a phone's address changes when it moves between Wi-Fi and mobile data. Decide if the increase in security is worth the inconvenience of more frequent logins. A password manager makes logging in again much quicker.

<a id="Option-Browser-irJWW"></a>

### Option: Browser

This option locks a user session to the browser's user agent: the text a browser sends to your site to identify itself. Updating the browser during a session can change the user agent and trigger the lock.

This lock won't stop a thief who also copies the user agent.

**See the Browser lock in action (Chrome example)**

First, make sure the **Browser** lock is turned on and saved, and that your own IP address isn't whitelisted in Shield.

1. Log into your site, right-click anywhere on the page and select **Inspect** to open Developer Tools.
2. Click the three dots in the top-right corner of Developer Tools, then **More tools → Network conditions**.
3. Next to **User agent**, uncheck **Use browser default**.
4. Put this Firefox user agent into the custom field:

   ~~~
   Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0
   ~~~

   **Important**: If you try a different user agent, don't choose a search engine crawler such as Googlebot. Shield's [Fake Web Crawler signal](/components/bot-detection/fake-crawlers-and-empty-user-agents/) may detect it and, depending on your settings, count an [offense](/components/ip-blocking/offence-limit/) or block your IP address.

5. Press F5 to reload. You'll be logged out and directed to your login page.
6. Check **Use browser default** again **before** you log back in. Otherwise your new session will be locked to the Firefox user agent, and you'll be logged out again when Chrome goes back to its own.

To test this in Firefox, use [this User-Agent Switcher add-on](https://addons.mozilla.org/en-GB/firefox/addon/uaswitcher/) to choose the user agent of a different browser, then reload the page. Switch back to the default user agent before you log in again.

<a id="Option-Hostname-ZCRxC"></a>

### Option: Hostname

This option locks a user session to the domain name used when it started, so the session can't be used at a different one. If your site responds to more than one domain name, users who move between them may have to log in again. On most sites, this option won't cause any practical issues.

It won't stop stolen cookies being used at the same domain name.

<a id="WP-Activity-Logging-for-Session-Locks-_Khfo"></a>

## WP Activity Logging for Session Locks

When a lock logs a user out, Shield records a "Session Locked" entry in your [WP Activity Log](/components/logs/review-site-activity/). An entry isn't proof of theft, as ordinary changes such as a new IP address can also trigger a lock.
