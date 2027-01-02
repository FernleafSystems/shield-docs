---
title: "Common bot behaviours"
---

A [bot signal](https://getshieldsecurity.com/blog/bot-signals/) is something a visitor does that suggests it may be a bot, such as trying to log in with a username that doesn't exist. One signal isn't proof, because genuine visitors can trigger some of them too. Repeated signals make a bot more likely.

<a id="How-to-detect-behaviors-common-to-bots-TdRly"></a>

## How to detect behaviors common to bots

You can configure 7 bot signals. This list shows what a visitor does to trigger each one, with links to the full guides:

-   [**Login bots**](/components/bot-detection/login-bots/)
    -   **Failed Login**: tries to log in with a real username but the wrong password.
    -   **Invalid Usernames**: tries to log in with a username that doesn't exist.
-   [**Probing bots**](/components/bot-detection/probing-bots/)
    -   **XML-RPC Access**: sends a request to XML-RPC, which some apps and services use to connect to your site.
    -   **404 Detect**: requests a page that doesn't exist.
    -   **Link Cheese**: follows an invisible, fake link that Shield adds to your pages. This feature is also called Mouse Trap. Read the [Mouse Trap guide](/components/bot-detection/mouse-trap/) before you turn it on, because it doesn't work on every site.
    -   **Invalid Script Load**: loads WordPress through a file that isn't normally used for that, such as `wp-load.php`.
-   [**Fake web crawlers**](/components/bot-detection/fake-crawlers-and-empty-user-agents/)
    -   **Fake Web Crawler**: claims to be a known crawler, such as Googlebot, but Shield can't confirm it.

Failed Login and Invalid Usernames are under **Shield → Configure → Login → Password guessing**. The other signals are under **Shield → Configure → Attacks → Bot signals**.

Choose how Shield responds to each signal, then click **Save changes**:

-   **Disabled**. Shield doesn't detect or log this signal.
-   **Activity Log Only**. Shield records the signal in the [WP Activity Log](/components/logs/review-site-activity/) without adding an offense. Use this to check that genuine visitors aren't being caught before choosing a stronger response.
-   **Increment Offense Counter**. Adds 1 offense to the visitor's IP address. When its offenses reach your [Offense Limit](/components/ip-blocking/offence-limit/), Shield blocks the address from your site.
-   **Double-Increment Offense Counter**. Adds 2 offenses, so the address reaches the limit sooner.
-   **Immediate IP Block**. Blocks the IP address the first time, without waiting for it to reach the limit. That includes a genuine visitor who triggers the signal once.

By default, Failed Login is set to Increment Offense Counter and Link Cheese is set to Disabled. All the other signals are set to Activity Log Only.

Signals only add offenses or block IP addresses while [automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) is on, which it is by default.
