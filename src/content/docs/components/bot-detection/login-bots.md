---
title: "Login bots"
---

Login bots are automated programs that try to get into your site by guessing usernames and passwords. Shield spots them using bot signals.

A [bot signal](https://getshieldsecurity.com/blog/bot-signals/) is something a visitor does that suggests it may be a bot, such as trying to log in with a username that doesn't exist. One signal isn't proof, because genuine visitors can mistype their login details too. Repeated signals make a bot more likely.

<a id="How-to-detect-and-capture-login-bots-Jaqmv"></a>

## How to detect and capture login bots

Shield detects login bots using 2 signals:

1.  **Failed Login**. A visitor tries to log in with a valid username but the wrong password. One failure may be a user who's forgotten their password, but 20 in a row are probably a bot.
2.  **Invalid Usernames**. A visitor tries to log in with no username, or with one that doesn't exist, including the default `admin` if you've removed that account.

You can choose how Shield responds to each signal:

-   **Disabled**. Shield doesn't detect or log this signal.
-   **Activity Log Only**. Shield records the signal in the [WP Activity Log](/components/logs/review-site-activity/) without adding an offense. Use this to check that genuine visitors aren't being caught before choosing a stronger response.
-   **Increment Offense Counter**. Adds 1 offense to the visitor's IP address. When its offenses reach your [Offense Limit](/components/ip-blocking/offence-limit/), Shield blocks the address from your site.
-   **Double-Increment Offense Counter**. Adds 2 offenses, so the address reaches the limit sooner. For example, it would reach a limit of 10 on the 5th attempt instead of the 10th.
-   **Immediate IP Block**. Blocks the IP address the first time, without waiting for it to reach the limit.

Signals only add offenses or block IP addresses while [automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) is on, which it is by default.

**Important**: Legitimate users may get their password wrong, so avoid setting Failed Login to **Immediate IP Block**. It would block them after 1 mistake. They can mistype their username too, so check the Activity Log before choosing a stronger response for Invalid Usernames.

Shield doesn't detect or log either signal for [whitelisted IP addresses](/components/ip-blocking/scope-of-ip-exceptions/).

Go to **Shield → Configure → Login → Password guessing**. Move each slider to the response you want, then click **Save changes**.

[![Failed logins and invalid usernames both increment the offense counter under Password guessing.](/downloads/d9c90096c001145e60f5.jpg)](/downloads/d9c90096c001145e60f5.jpg)

The image shows both options set to **Increment Offense Counter**. That's the default for Failed Login, but the default for Invalid Usernames is **Activity Log Only**.

To review or unblock an IP address, use the [IP Rules table](/components/ip-blocking/investigate-ip-rules/).
