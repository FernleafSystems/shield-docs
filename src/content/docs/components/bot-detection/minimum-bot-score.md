---
title: "Minimum bot score"
---

**silentCAPTCHA Bot Minimum Score** sets the lowest score a visitor needs to pass Shield's bot check, [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/). The default is 45, which is a good place to start.

Shield works out a separate visitor score for each IP address, based on its activity on your site. Scores run from 0 (highly likely to be a bot) to 100 (almost certainly human).

When a visitor tries to log in or post a comment, Shield compares their score with your minimum. A score equal to the minimum passes. If the score is lower, Shield refuses the login. For a comment, it applies your [Bot SPAM Action](/components/comment-spam/silentcaptcha-for-comments/) setting. [Logins are checked by default](/components/login-protection/bot-checks-on-login/#choose-which-forms-are-checked), but comments only if **Block Bot SPAM** is on.

Choose a higher minimum to catch more bots, with more risk of stopping genuine visitors. Choose a lower minimum to reduce that risk, but let more bots through. Setting it to 0 turns off this score check.

<a id="Bot-Minimum-Score-configuration-lrsuc"></a>

## Bot Minimum Score configuration

Go to **Shield → Configure → Attacks → silentCAPTCHA**. Move the **silentCAPTCHA Bot Minimum Score** slider, then click **Save changes**. This setting applies to the whole site.

[![The silentCAPTCHA Bot Minimum Score slider is set to 45.](/downloads/f20242131a7fcefd1e4d.jpg)](/downloads/f20242131a7fcefd1e4d.jpg)

<a id="How-to-reset-Bot-Minimum-Score-0-8ku"></a>

<a id="how-to-reset-ip-reputation-score"></a>

### How to reset a visitor score

Lowering the minimum affects every visitor. If one genuine visitor keeps failing the check, reset their score instead. First, [confirm the failure and find their IP address](/guides/troubleshooting/resolve-a-failed-bot-check/).

A reset deletes the [bot signals](https://getshieldsecurity.com/blog/bot-signals/) recorded for that IP address, its [offenses](/components/ip-blocking/offence-limit/) and any automatic block. The deleted signals include ones that raise the score, such as completed silentCAPTCHA checks. The reset doesn't remove manual or CrowdSec blocks, or change your minimum score setting.

To reset the score, go to **Shield → Investigate** and click the IP address in **WP Activity Log** or **IP Rules**. The [Investigate IP dialog](/components/ip-blocking/investigate-ip-rules/) opens on the **Overview** tab. Click **Reset** beside **Local Reputation**.

Ask the visitor to reload the page before they retry. The silentCAPTCHA checks can then run again, and completing them raises the score. A passing score isn't guaranteed.

The dialog's **Bot Risk** and **Local Reputation** percentages run the opposite way to the visitor score: higher means more likely to be a bot. A visitor score of 45 appears as 55%. The large **Signal Score** is the visitor score without the 0–100 limit, so it can be negative or above 100.

<a id="silentCAPTCHA-Bot-detection-scoring-improvements-SEoGc"></a>

<a id="silentcaptcha-bot-detection-scoring-improvements"></a>

### What changes a visitor's score

-   Completing the silentCAPTCHA checks raises the score. They run automatically in the visitor's browser. Shield uses a small cookie, icwp-wpsf-notbot, to track which visitors have completed them, unless you turn on [Cookie-free silentCAPTCHA](/components/bot-detection/cookie-free-silentcaptcha/).
-   Past successful logins from the IP address raise the score.
-   [Bot-like behaviour](https://getshieldsecurity.com/blog/bot-signals/) lowers the score.
