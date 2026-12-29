---
title: "Comment tokens and cooldown"
---

> **Historical reference**

**Note: These options have been deprecated and completely removed. This article is for refference use only. Comments Cooldown is now a separate option and you can read more about it here:**

[Comments Cooldown](/components/comment-spam/comment-cooldown/)

_Before trying to understand these options, please read the explanation of what_ [_G.A.S.P. Comments Protection is here_](/guides/discontinued/gasp-comment-protection/)<em>.</em>

_This can be a little complicated to understand fully, but don't worry... simply going with the defaults that the plugin provides you will offer seriously good protection against automated spambot comments._

## _What is the 'Comments Cooldown' option?_

_If you think about it, how often would you, as a visitor to a site/blog, open up an article and immediately comment on that page within a few seconds?_

_It never happens. So we thought it made sense to use this normal,_ <em>human</em><em>, behaviour to our advantage and block automated spambots from posting to a page.</em>

_And this is the cooldown feature. It's the part of the_ [_Comments SPAM feature_](/components/comment-spam/spam-protection-overview/)<em>.</em> 

_After a page is loaded, a visitor must wait X seconds before being allowed to post to a site.  The unique token they "received" (they didn't actually personally received anything - it's embedded within the comments form) has a cooldown period assigned to it._

[![Comment form displaying a five-second wait before submission.](/downloads/27dbc5f0b7e0c6a775c3.jpg)](/downloads/27dbc5f0b7e0c6a775c3.jpg)

_So, when a comment is posted to a page, the WordPress Shield Security plugin will look-up the unique token, check that it's being used on the correct page, and check whether the "visitor" actually waited the correct length of time.  If they didn't, we know it's a bot._

_Simple! :)_ 

## _What is the 'Comment Token Expire' option?_

_Since all page visits are assigned a unique token with which visitors are allowed to post a comment, that token must be allowed to expire eventually, or a spambot can "save up" these tokens and use them later._

_But you don't want your visitors to come to a page, read it and then post a comment only to find it's too late and they lose their comment.  So, we disable the submit button for the comment form and give them a message to explain that if they want to post a comment, they'll need to refresh their page.  Not a bit hassle._

_If you set this value sufficiently high, this wont bother most visitors, but be careful not to make it too large._
