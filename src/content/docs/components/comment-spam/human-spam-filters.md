---
title: "Human spam filters"
---

The Human Comment SPAM protection filter uses a 3rd party SPAM dictionary to detect human comment SPAM, which is posted by people rather than bots. Shield downloads the dictionary to your site and checks comments there. Unlike SPAM tools such as Akismet, this filter doesn't send your comments to 3rd party services for analysis.

Go to **Shield → Configure → Spam → Comment spam**. After changing any of the options below, select **Save changes**.

[![Human comment spam blocking enabled with Move to Trash selected as the action.](/downloads/5a1f06db4960e36c0625.jpg)](/downloads/5a1f06db4960e36c0625.jpg)

This screenshot shows Shield 22.1.8, where the Block Human SPAM options are in the **Block Human Comment SPAM** panel. In Shield 22.6.0, they are under **Comment spam**, and you choose the action with radio buttons instead of a drop-down list.

<a id="Human-SPAM-options-explanations-WCXj5"></a>

## Human Comment SPAM options explanations

<a id="Option-Block-Human-SPAM-filter-LbOEI"></a>

### Option: Block Human SPAM

Turn this on to check comments for signs of human SPAM. It is off by default. Shield looks for words and phrases from the dictionary in the comment text and in the commenter's name, email address, URL, IP address and browser user agent. If it finds a match, it applies the **SPAM Action** below. It does the same if an earlier comment from the same IP address was caught this way and is still pending, in SPAM or in Trash.

Shield doesn't check comments from [trusted commenters](/components/comment-spam/registered-user-comments/). By default, anyone with at least one approved comment is trusted.

<a id="Option-SPAM-Action-W6j13"></a>

### Option: SPAM Action

1.  **Move To Pending Moderation** (default)
    
    Holds the comment until you approve it. Genuine comments can contain words from the dictionary, so this is the safest choice if you want to review them yourself.
    
2.  **Move To SPAM**
    
3.  **Move To Trash**
    
4.  **Block And Redirect**
    
    Shield rejects the comment without saving it and redirects the visitor to your home page. You can't recover a genuine comment blocked this way.
    

With the first 3 options, Shield adds a note with the reason to the top of the comment. Before you approve a comment, edit it to delete the note. Otherwise, visitors will see the note as part of the comment.

Whichever action you choose, each detection counts as an [offense](/components/ip-blocking/offence-limit/), and repeated offenses can get the visitor's IP address blocked. Shield also records each detection in your [WP Activity Log](/components/logs/review-site-activity/).

<a id="Option-Comments-Cooldown-fBsR8"></a>

### Option: Comments Cooldown

Prevents comment floods by setting a minimum time between comments across the whole site, even when they come from different people. It only works when **Block Human SPAM** is on, and is set to 10 seconds by default. Comments that arrive too soon get the **SPAM Action** you chose above and count as offenses. Trusted commenters are exempt.

See [how the comment cooldown works](/components/comment-spam/comment-cooldown/) for help choosing an interval.

For more information, read our [blog article on human SPAM protection](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-5-ultimate-comment-spam-killer/).
