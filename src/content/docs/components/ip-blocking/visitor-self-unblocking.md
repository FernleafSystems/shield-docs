---
title: "Visitor self-unblocking"
---

Shield can sometimes block genuine visitors, who then have to ask you for help. With [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/), you can let visitors unblock their own IP address from the block page.

This only works for Shield's automatic blocks. Visitors can't remove blocks you've added manually, and CrowdSec blocks have a [separate setting](/components/bot-detection/crowdsec-integration/#CrowdSec-IP-Blocking-option-U7ZJ7).

<a id="How-to-allow-visitors-to-automatically-unblock-themselves-from-Shield-cR3I8"></a>

## How to allow visitors to automatically unblock themselves from Shield

Go to **Shield → Configure → Attacks → Automatic IP blocking**. Under **User Auto Unblock**, select one or both options, then click **Save changes**:

-   **Protected By silentCAPTCHA** \- any visitor can unblock their IP by ticking a box to confirm they're accessing the site legitimately. Despite its name, this option doesn't check the visitor's [bot score](/components/bot-detection/minimum-bot-score/). Apart from the tick box, its only bot check is a hidden field meant to catch simple bots.
-   **Magic Email Links To Unblock Logged-In Users** \- users who are already signed in can unblock their IP with a link sent by email. Your site must be able to send email.

If you select both, signed-in users are only offered the email option. With either option, a visitor can only unblock their IP once an hour.

[![User Auto Unblock offers silentCAPTCHA and magic email links for signed-in users.](/downloads/cd85690d0c1d6e44a810.jpg)](/downloads/cd85690d0c1d6e44a810.jpg)

<a id="How-does-the-Protected-By-silentCAPTCHA-option-work-tjx0C"></a>

### How does the Protected By silentCAPTCHA option work?

On the block page, titled **Access Restricted**, the visitor:

1.  Clicks **Unblock My IP**.
2.  Ticks **I confirm that I'm accessing this site legitimately**.
3.  Clicks **Unblock My IP Address**.

Shield then unblocks their IP and redirects them to the site's home page.

<a id="How-does-the-Magic-Email-Links-To-Unblock-Logged-In-Users-option-work-39b34"></a>

### How does the Magic Email Links To Unblock Logged-In Users option work?

On the **Access Restricted** page, the signed-in user:

1.  Clicks **Unblock via Email**.
2.  Clicks **Send Auto-Unblock Link To My Email**.
3.  Opens the link from the email in the same browser.

Shield then unblocks their IP and redirects them to the site's home page.

## If no unblock button appears

Check that an unblock option is enabled and, if you only use email links, that the visitor is signed in. Shield also hides the button:

-   For 1 minute after an unsuccessful unblock attempt.
-   If the visitor already unblocked their IP within the last hour.
-   If the IP was blocked manually, or by CrowdSec with self-unblocking turned off.

In the first two cases, the visitor can return after the minute or hour and try again. To wait out the block instead, they must stay off your site until [an automatic block expires](/components/ip-blocking/block-expiry/), because every visit, even to the block page, can restart the block time. CrowdSec blocks expire on a date set by CrowdSec, and visits don't extend them. Manual blocks don't expire.

To remove a block yourself, or find out why a visitor keeps getting blocked, [look up their IP address](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/#find-the-cause-as-an-administrator). If no administrator can sign in, [use the unblock file](/guides/regain-access/use-the-unblock-file/).
