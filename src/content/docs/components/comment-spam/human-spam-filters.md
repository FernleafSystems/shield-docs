---
title: "Human spam filters"
---

The Human Comment SPAM protection filter uses a 3rd party SPAM dictionary to detect human-based comment SPAM. This feature, unlike other SPAM tools such as Akismet, will not send your comment data to 3rd party services for analysis.

The all Human Comment SPAM options are accessible from within the main Shield sidebar menu > Configure > SPAM > **Block Human Comment SPAM**.

[![Human comment spam blocking enabled with Move to Trash selected as the action.](/downloads/5a1f06db4960e36c0625.jpg)](/downloads/5a1f06db4960e36c0625.jpg)

Access to Human Comment SPAM options

<a id="Human-SPAM-options-explanations-WCXj5"></a>

## Human Comment SPAM options explanations

<a id="Option-Block-Human-SPAM-filter-LbOEI"></a>

### Option: Block Human SPAM

This option scans the content of WordPress comments for keywords that are indicative of SPAM and marks the comment according to your preferred setting below.

<a id="Option-Comments-Cooldown-fBsR8"></a>

### Option: Comments Cooldown

Prevents comment floods and ensures a minimum period before any further comments are accepted on the site.

[Read more here.](/components/comment-spam/comment-cooldown/)

<a id="Option-SPAM-Action-W6j13"></a>

### Option: SPAM Action

When a comment is detected as being SPAM from a human commenter, the comment will be categorised based on the setting.

This option allows you to decide how to categorise comments when identified to be SPAM.

Select one of the 4 options from the drop-down list:

1.  **Mark as pending moderation**
    
    This doesn't mark the comment as spam, but instead marks it as "pending" and you will need to approve it. This is not recommended.
    
2.  **Mark as SPAM**
    
    The comment will be immediately moved to the SPAM folder.
    
3.  **Move to trash**
    
    The comment will be immediately moved to the Trash folder.
    
4.  **Reject and redirect**
    
    The comment processing will stop immediately and will not be inserted into the WordPress comments database - the comment submission will be redirected to the website's home page.
    

For more information on this, [read the blog article here](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-5-ultimate-comment-spam-killer/).
