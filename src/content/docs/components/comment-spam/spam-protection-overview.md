---
title: "Spam protection overview"
---

Shield can check WordPress comments for SPAM from bots and people. It can also check contact forms for SPAM from bots. Most form plugins need ShieldPRO for this, but [Easy Form Builder](/components/integrations/easy-form-builder/) and [Everest Forms](/components/integrations/everest-forms/) have their own free integrations.

Find Shield's spam settings under **Shield → Configure → Spam**.

[![The Comment spam settings in Shield 22.6.0, with Contact forms and Advanced options listed below Comment spam.](/downloads/4805c0294a138e322613.png)](/downloads/4805c0294a138e322613.png)

All settings are available in the free version unless marked ShieldPRO.

Under **Comment spam**:

-   [**Block Bot SPAM**](/components/comment-spam/automated-spam-filters/) - Use [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) to detect comment SPAM posted by bots, and choose what happens to it. It is off by default. silentCAPTCHA works in the background, so commenters have nothing to solve.
-   [**Block Human SPAM**](/components/comment-spam/human-spam-filters/) - Use a list of common SPAM words to detect comment SPAM posted by humans, and choose what happens to it. It is off by default.
-   [**Comments Cooldown**](/components/comment-spam/comment-cooldown/) - Help prevent comment floods by setting a minimum time between the comments Shield checks, even if they're from different people. The default is 10 seconds. Comments that arrive sooner are treated as human SPAM. It only works when Block Human SPAM is on.

Under **Contact forms**:

-   [**Contact Form SPAM**](/components/integrations/protect-a-contact-form/) (ShieldPRO only) - Block SPAM from suspected bots in supported contact form plugins, without your users having to click CAPTCHAs. Select the form plugins to protect, or turn on [Auto-Integrations](/components/integrations/automatic-integrations/) to have Shield select them for you. None is selected by default.

Under **Advanced options**:

-   [**Trusted Commenter Minimum**](/components/comment-spam/registered-user-comments/) - Set how many approved comments someone needs before Shield trusts them and stops checking their comments for SPAM. The default is 1.
-   [**Trusted User Roles**](/components/comment-spam/registered-user-comments/) (ShieldPRO only) - Choose user roles whose comments Shield doesn't check for SPAM. By default, all the standard WordPress roles are selected.
