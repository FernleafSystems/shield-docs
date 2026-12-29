---
title: "Visitor self-unblocking"
---

When Shield blocks a request, the visitor is always warned. They’re given plenty of notice to discontinue what they’re doing, or they’ll get blocked.

But many site visitors will ignore these warning, until eventually their IP address is **fully blocked** and they can no longer access the site.

Then they'll contact the site admin. Dealing with these requests is frustrating for all parties.

To avoid this, visitors or logged-in users that have had their IP address blocked by Shield can unblock their IP address immediately.

<a id="How-to-allow-visitors-to-automatically-unblock-themselves-from-Shield-cR3I8"></a>

## How to allow visitors to automatically unblock themselves from Shield

There are 2 auto-unblocking options available:

1.  **With Shield silentCAPTCHA Bot Protection** \- checking the bot protection checkbox
2.  **Magic Email Links To Unblock Logged-In Users** \- using auto-unblock link sent by email

You can use 1 of them, or both.

These options are located under the Shield main sidebar menu > Configure > Attacks > Automatic IP Blocking > **User Auto Unblock**.

[![User Auto Unblock offers silentCAPTCHA and magic email links for signed-in users.](/downloads/cd85690d0c1d6e44a810.jpg)](/downloads/cd85690d0c1d6e44a810.jpg)

Access to User Auto Unblock options

**Important**: There are certain differences between these 2 options. For example, "magic links" option works for logged-in users _only_. Please read on to learn how they work.

<a id="How-does-the-Protected-By-silentCAPTCHA-option-work-tjx0C"></a>

### How does the Protected By silentCAPTCHA option work?

When your site visitors or users get blocked by Shield, they'll just need to click the "Unblock My IP Address" button and confirm the checkbox.

Once they've done that, they'll be unblocked automatically and redirected to the site login page.

**Important:**

-   The button to unblock your IP is protected by silentCAPTCHA bot-protection just like in the WordPress login page. This prevents automation by bots that are blocked.
-   Inline with our move towards exclusively using our [silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/), we’ve updated the User Auto Unblock feature to use silentCAPTCHA to ensure that bots can’t automatically unblock themselves. GASP checkbox is hidden.
-   A visitor will only be able to remove themselves from the block list once in 1 hour period. That is, if they’re blocked, and they unblocked themselves, then get blocked again, they will have to wait at least 1 hour before they can unblock themselves. Or wait until [the block expires](/components/ip-blocking/block-expiry/).

<a id="How-does-the-Magic-Email-Links-To-Unblock-Logged-In-Users-option-work-39b34"></a>

### How does the Magic Email Links To Unblock Logged-In Users option work?

When Shield blocks a logged-in user, they can request an auto-unblock link on the block page.

They then click the link in the email.

Once they've done that, they'll be unblocked automatically.

**Important:**

-   This can be used for the logged-in users _only_
-   A user will only be able to remove themselves from the block list **once in 1 hour period**. That is, if they’re blocked, and they unblocked themselves, then get blocked again, they will have to wait at 1 hour (60 min) before they can unblock themselves. Or wait until [the block expires](/components/ip-blocking/block-expiry/).

> **Note**: ShieldPRO is required for this feature. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).

You may also want to read:

-   [How to remove an IP address from blacklist using the 'unblock' file flag](/guides/regain-access/use-the-unblock-file/)
