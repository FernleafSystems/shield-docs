---
title: "silentCAPTCHA for comments"
---

[silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) is [Shield](https://getshieldsecurity.com/)'s exclusive bot-detection technology that removes the need for CAPTCHA and other challenges.

It distinguishes bad bots from all your other “good” traffic (humans + good bots).

When a visitor tries to post a comment, Shield checks their “[bot reputation score](/components/bot-detection/minimum-bot-score/)”. If it falls below your minimum score, Shield treats the comment as bot SPAM and applies the action you choose below.

Shield doesn't check comments from [trusted commenters](/components/comment-spam/registered-user-comments/). By default, anyone with at least one approved comment is trusted. With ShieldPRO, logged-in users with a standard WordPress role are trusted too.

<a id="How-to-access-this-option-and-what-happens-when-bots-are-detected-b8PDZ"></a>

## How to enable this option and know if it works

From the main Shield sidebar menu, go to Configure > Spam > **Comment spam** and turn on **Block Bot SPAM**.

Under **Bot SPAM Action**, select what happens to comments identified as bot SPAM:

1.  **Move To Pending Moderation**
    
    This doesn't mark the comment as spam, but instead marks it as "pending" and you will need to approve it. This is not recommended.
    
2.  **Move To SPAM** (default)
    
    The comment will be immediately moved to the SPAM folder.
    
3.  **Move To Trash**
    
    The comment will be immediately moved to the Trash folder.
    
4.  **Block And Redirect**
    
    The comment processing will stop immediately and will not be inserted into the WordPress comments database - the comment submission will be redirected to the website's home page.
    

Select **Save changes**.

[![Bot comment protection uses silentCAPTCHA and sends detected comments to spam.](/downloads/e388a7190c720fd92b51.jpg)](/downloads/e388a7190c720fd92b51.jpg)

This screenshot shows Shield 22.1.8, where the Block Bot SPAM options are in the **Block Bot Comment SPAM** panel. In Shield 22.6.0, they are under **Comment spam**, and you choose the action with radio buttons instead of a drop-down list.

To check that it works, look for **SPAM Blocked: silentCAPTCHA** in your [WP Activity Log](/components/logs/review-site-activity/). Shield records each detection there, whichever action you choose. Each detection also counts as an [offense](/components/ip-blocking/offence-limit/), and repeated offenses can get the visitor's IP address blocked.

For further details about silentCAPTCHA, [read the release blog article here](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/).
