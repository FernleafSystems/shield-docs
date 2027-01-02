---
title: "Registered user comments"
---

Shield's [SPAM Protection feature](/components/comment-spam/spam-protection-overview/) can check comments even when WordPress would approve them automatically. You choose what happens to comments it identifies as SPAM, such as holding them for moderation. However, Shield doesn't check comments from commenters it trusts. It trusts a commenter if either of these applies:

-   **Approved comments:** their email address has at least as many approved comments as your **Trusted Commenter Minimum**. The default is 1. This applies to visitors and registered users alike.
-   **User role (ShieldPRO only):** they're logged in with a role selected in **Trusted User Roles**. By default, these are Administrator, Editor, Author, Contributor and Subscriber, so Shield doesn't check even their first comment.

WordPress has a similar setting under **Settings → Discussion**, **Comment author must have a previously approved comment**:

[![WordPress Discussion settings requiring a previously approved comment](/downloads/95d563ab459ae2d56210.png)](/downloads/95d563ab459ae2d56210.png)

With this on, once a person has an approved comment, WordPress lets their future comments appear without holding them for approval, unless another Discussion setting holds them. Spammers can take advantage of this by posting a harmless comment, having it approved, then posting SPAM.

Increasing Shield's **Trusted Commenter Minimum**, even to 2, helps against this tactic because Shield checks more of a person's comments before trusting them. It has no effect on users with a role selected in **Trusted User Roles**, and doesn't change the WordPress setting.

<a id="How-to-protect-against-comments-SPAM-by-registered-users-sd8AH"></a>

## How to protect against comments SPAM by registered users

These steps make Shield check registered users' comments until they reach your minimum. With ShieldPRO, this depends on deselecting their roles in step 3. Without ShieldPRO, role trust doesn't apply, so skip that step.

1.  Go to **Shield → Configure → Spam → Comment spam**. Make sure [**Block Bot SPAM**](/components/comment-spam/automated-spam-filters/), [**Block Human SPAM**](/components/comment-spam/human-spam-filters/) or both are turned on. Without them, Shield doesn't check comments for SPAM.
2.  Go to **Advanced options** and use the **Trusted Commenter Minimum** slider to choose 1, 2, 3, 5 or 10 approved comments.
3.  If you have ShieldPRO, deselect the roles you don't want to trust under **Trusted User Roles**, such as Subscriber. A user with several roles is trusted if any one of them is selected.
4.  Select **Save changes**.

[![Trusted Commenters settings show a minimum of two approved comments and a list of trusted roles.](/downloads/fcf51f6f7a0f39b59bcd.jpg)](/downloads/fcf51f6f7a0f39b59bcd.jpg)

This screenshot shows Shield 22.1.8, where these options are in the **Trusted Commenters** panel and Subscriber is still a trusted role. In Shield 22.6.0, they are under **Advanced options**, with a slider for the minimum and a button for each role.

Comments approved before you changed the settings count towards the minimum. For example, if your minimum is 5, Shield still trusts a subscriber who already has 5 approved comments, even with Subscriber deselected.

If you want to review every comment from subscribers, however many they've had approved, turn on **Comment must be manually approved** under **Settings → Discussion** in WordPress. This holds other visitors' comments for approval too.
