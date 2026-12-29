---
title: "silentCAPTCHA for comments"
---

[silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) is [ShieldPRO](https://getshieldsecurity.com/)'s exclusive bot-detection technology that removes the needs for CAPTCHA and other challenges.

This feature is designed to replace the CAPTCHA and Bot Protection options. It distinguishes bad bots from all your other “good” traffic (humans + good bots).

All visitors who try to post a comment get a “ [bot reputation score](/components/bot-detection/minimum-bot-score/)” and if they make a request that falls below the score, the request will be rejected.

<a id="How-to-access-this-option-and-what-happens-when-bots-are-detected-b8PDZ"></a>

## How to enable this option and know if it works

This option is accessible from within the main Shield sidebar menu > Configure > SPAM > **Block Bot Comment SPAM**.

It also allows you to decide how to categorise comments when identified to be SPAM.

Select one of the 4 options from the drop-down list:

1.  **Mark as pending moderation**
    
    This doesn't mark the comment as spam, but instead marks it as "pending" and you will need to approve it. This is not recommended.
    
2.  **Mark as SPAM**
    
    The comment will be immediately moved to the SPAM folder.
    
3.  **Move to trash**
    
    The comment will be immediately moved to the Trash folder.
    
4.  **Reject and redirect**
    
    The comment processing will stop immediately and will not be inserted into the WordPress comments database - the comment submission will be redirected to the website's home page.
    

[![Bot comment protection uses silentCAPTCHA and sends detected comments to spam.](/downloads/e388a7190c720fd92b51.jpg)](/downloads/e388a7190c720fd92b51.jpg)

Access to Block Bot SPAM options (silentCAPTCHA for comments)

Once a bot triggers the Shield's offense, silentCAPTCHA will block the request and your [WP Activity Log](/components/logs/review-site-activity/) will record this for you.

For further details about silentCAPTCHA, [read the release blog article here](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/).
