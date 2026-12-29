---
title: "Registered user comments"
---

WordPress has this option available to help manage WordPress comments:

[![WordPress Discussion settings requiring a previously approved comment](/downloads/95d563ab459ae2d56210.png)](/downloads/95d563ab459ae2d56210.png)

This works on the following simple principle:

1.  A person has previously posted one comment and it was approved by an admin.
2.  The approval whitelists this visitor as being trusted to post comments in the future.
3.  All future comments from this visitor/user will be automatically approved.

This presents a problem because there’s nothing to say that because a person posts 1 comment that wasn’t considered spam, their future comments will be acceptable.

In-fact, 1 strategy that spammers can take is to post a harmless comment, have it approved, and then come back later and post more spammy comments knowing that they’ll be accepted automatically.

This issue can be mitigated by Shield's [SPAM Protection feature](/components/comment-spam/spam-protection-overview/), option 'Trusted Commenter Minimum' by increasing the minimum number of valid comments from one to ‘as many as you like‘. Even increasing this to two will go a long way to reducing spam and helping you identify spammers that employ the tactics above.

<a id="How-to-protect-against-comments-SPAM-by-registered-users-sd8AH"></a>

## How to protect against comments SPAM by registered users

To do this, you can configure 'Trusted User Roles' to automatically trust certain user roles, and not others. In this way, “subscribers” on your site will also have their comments vetted in exactly the same way as non-registered visitors. 

Just go to the main  Shield sidebar menu > Configure > SPAM > Block Bot Comment SPAM > **Trusted Commenters**.  Then, set the the minimum number of approved comments before commenter is trusted and list the trusted user roles.

[![Trusted Commenters settings show a minimum of two approved comments and a list of trusted roles.](/downloads/fcf51f6f7a0f39b59bcd.jpg)](/downloads/fcf51f6f7a0f39b59bcd.jpg)

Access to Trusted Commenters options

We also recommend you to read:

-   [Effective Tips on Stopping Comment Spam on Your WordPress Website](https://getshieldsecurity.com/blog/effective-tips-on-stopping-comment-spam-on-your-wordpress-website/)
