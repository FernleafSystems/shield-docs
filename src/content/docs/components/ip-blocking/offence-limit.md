---
title: "Offence limit"
---

Each time a visitor does something that [counts as an offense](#What-are-all-the-actions-that-count-as-offenses-mDRN4), Shield records it against their IP address. When the number of offenses reaches your **Offense Limit**, Shield temporarily blocks that IP address from accessing the site, for [at least 1 hour by default](/components/ip-blocking/block-expiry/). With the default limit of 10, the 10th offense triggers the block. Everyone using the same IP address shares its offenses and its block.

<a id="Offense-Limit-option-configuration-1Rtqu"></a>

### Offense Limit option configuration

**Shield → Configure → Attacks → Automatic IP blocking**

Move the **Offense Limit** slider, then click **Save changes**. A lower limit blocks attackers sooner, but also makes it easier for genuine visitors to get blocked, for example after mistyping their password.

The option's help text says to set 0 to turn off automatic blocking, but the slider doesn't offer 0, so you can't turn it off here.

[![Automatic IP blocking settings with the Offense Limit slider showing 6 offenses.](/downloads/5501c59040f8e97799ff.jpg)](/downloads/5501c59040f8e97799ff.jpg)

<a id="What-are-all-the-actions-that-count-as-offenses-mDRN4"></a>

### What are all the actions that count as offenses?

With Shield's default settings, each of these adds 1 offense:

-   Attempt to log in with an existing username and the wrong password
-   Any attempt to log in while the [login cooldown](/components/login-protection/login-cooldown/) is in effect, even with the correct password
-   Any login attempt that fails Shield's [bot check](/components/login-protection/bot-checks-on-login/)
-   A failed login with an [application password](/guides/compatibility/use-application-passwords/)
-   Entering an incorrect 2FA code
-   Entering an incorrect [Security Admin](/components/security-admin/security-admin-overview/) PIN
-   Any request blocked by a [Firewall](/components/firewall/firewall-overview/) rule
-   Any request blocked by **Block Username Fishing**, which stops visitors looking up usernames by author ID
-   A comment that you mark as spam in WordPress. The offense goes to the commenter's IP address.

One login attempt can add 2 offenses. If the cooldown or bot check refuses an attempt with an existing username, it also counts as a failed login.

Other features add offenses only if you turn them on. These include:

-   [**Block Bot SPAM**](/components/comment-spam/silentcaptcha-for-comments/) and [**Block Human SPAM**](/components/comment-spam/human-spam-filters/), when Shield detects a spam comment
-   **Disable XML-RPC**, when a visitor tries to use XML-RPC
-   [Rate limiting](/components/firewall/traffic-rate-limiting/) (ShieldPRO)

Trying to open /wp-admin/, /login/ or wp-login.php while your [login page is hidden](/components/login-protection/behaviour-of-hidden-login-pages/) is only logged and doesn't count as an offense.

By default, login attempts with a username that doesn't exist and visits to pages that don't exist (404s) are **only logged**, unless you change these settings:

-   **Invalid Usernames**, under **Shield → Configure → Login → Password guessing**. You can also change how wrong passwords count here, with **Failed Login**.
-   **404 Detect**, under **Shield → Configure → Attacks → Bot signals**. The [other bot signals](/components/bot-detection/common-bot-behaviours/) here don't add offenses by default either.

To make one of these count, choose:

-   **Increment Offense Counter** - adds 1 offense.
-   **Double-Increment Offense Counter** - adds 2 offenses.
-   **Immediate IP Block** - blocks the IP address the first time, unless a limit of 0 saved earlier has turned off automatic blocking.

<a id="How-it-works-kGN2K"></a>

## How it works

Different kinds of offense count toward the same limit. For example, with a limit of 3, a visitor reaches it by entering the wrong password for an existing username once, then sending 2 requests that the Firewall blocks.

From their next request, Shield shows them a block page instead of your site. The block is removed automatically after at least the [Auto Block Expiration](/components/ip-blocking/block-expiry/) time (1 hour by default). Each visit from that IP address while it's blocked restarts that time.

If an IP address stays below the limit, its offenses are cleared after at least the Auto Block Expiration time without a new offense.

To see an IP address's offenses and whether it's blocked, go to **Shield → Investigate → IP Rules**. You can also [block, unblock or whitelist IP addresses](/components/ip-blocking/investigate-ip-rules/) there.

### Who isn't blocked

Reaching the limit doesn't block:

-   [Whitelisted IP addresses](/components/ip-blocking/scope-of-ip-exceptions/)
-   Search engines and other services that Shield recognises and trusts
-   Visitors whose score, which measures how likely they are to be human, is high enough for [High Reputation Bypass](/components/bot-detection/high-reputation-bypass/). The IP Rules table shows "Blocked/High Reputation" for these.

Being logged in doesn't prevent a block, even for administrators. If you're locked out, [follow the steps to clear an IP block](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/).
