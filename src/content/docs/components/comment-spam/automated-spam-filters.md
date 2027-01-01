---
title: "Automated spam filters"
---

The Automatic Bot Comment SPAM Protection detects automated bot-generated comment SPAM and handles it with the action you select.

These options are accessible from within the main Shield sidebar menu > Configure > Spam > **Comment spam**.

[![Bot comment protection uses silentCAPTCHA and sends detected comments to spam.](/downloads/e388a7190c720fd92b51.jpg)](/downloads/e388a7190c720fd92b51.jpg)

This screenshot shows Shield 22.1.8, where the Block Bot SPAM options are in the **Block Bot Comment SPAM** panel. In Shield 22.6.0, they are under **Comment spam**, and you choose the action with radio buttons instead of a drop-down list.

<a id="Automatic-Bot-Comment-SPAM-Protection-options-explanations-RTQ25"></a>

## Automatic Bot Comment SPAM Protection options explanations

<a id="Option-Block-Bot-SPAM-wyPpa"></a>

### Option: Block Bot SPAM

Turn this on to detect bot comment SPAM with [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/), Shield's exclusive bot-detection technology that removes the need for visible CAPTCHAs and similar visitor challenges. It is off by default.

<a id="Option-SPAM-Action-_z_vV"></a>

### Option: Bot SPAM Action

This option allows you to decide what happens to comments identified as bot SPAM.

Select one of the 4 options:

1.  **Move To Pending Moderation**
    
    This doesn't mark the comment as spam, but instead marks it as "pending" and you will need to approve it. This is not recommended.
    
2.  **Move To SPAM** (default)
    
    The comment will be immediately moved to the SPAM folder.
    
3.  **Move To Trash**
    
    The comment will be immediately moved to the Trash folder.
    
4.  **Block And Redirect**
    
    The comment processing will stop immediately and will not be inserted into the WordPress comments database - the comment submission will be redirected to the website's home page.
    

To learn more about this feature, [read this article here](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-5-ultimate-comment-spam-killer/).
