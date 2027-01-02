---
title: "Enforce email 2FA"
---

When you enforce [email 2FA](/components/2fa/email-verification/) for a user role, every user with that role must verify their login after entering their password. They can use a code sent to their email address, or any other 2FA method they've already set up.

With ShieldPRO, you can also [let users whose roles aren't selected turn on email 2FA themselves](/components/2fa/let-users-manage-email-2fa/).

<a id="How-to-enforce-email-2FA-for-your-users-E1MNo"></a>

## How to enforce email-2FA for your users

**Important**: Login codes go to the email address on each user's WordPress account. Before you enforce a role, including your own, make sure its users can open the inbox for that address. A user who can't receive the code, and has no other 2FA method, won't be able to log in.

**1)** Go to **Shield → Configure → Users → Two-factor authentication**. If **Enable Email Authentication** is off, switch it on, but don't save until you've chosen your roles. Enforcement can start as soon as you save.

**2)** Under **Enforce - Email Authentication**, select the roles you want to enforce, and unselect any you don't. Contributor, Author, Editor and Administrator are selected by default. All the user roles on your site are listed, including custom roles. If a user has multiple roles, email 2FA is enforced if any one of them is selected. In this example, Administrator and Subscriber are selected:

[![Email authentication enforced for administrators and subscribers](/downloads/7fd56d79bc3f04354f48.jpg)](/downloads/7fd56d79bc3f04354f48.jpg)

**3)** Select **Save changes**. If you see **Email 2FA isn't on yet**, [verify that your site can send email](/components/2fa/set-up-email-verification/#How-to-set-up-Shields-email-based-2FA-embi5), starting at step 4 of that guide. Enforcement starts once that's done.

**4)** Stay logged in, and test a login in a private browser window using an account with one of the selected roles. If that account has another 2FA method, select **Send OTP Code**. Otherwise, the code is sent automatically. One working account doesn't prove that every user's mailbox receives codes, so [check that codes reach your other users](/components/2fa/test-email-delivery/#check-that-codes-reach-your-users) too.

If the code doesn't arrive, use the session that's still open to switch off **Enable Email Authentication** and select **Save changes**, so that nobody is locked out. Then [check your site's email delivery](/components/2fa/test-email-delivery/). When you switch it back on and save, enforcement applies at once.

From their next login, users with a selected role are asked to verify:

[![Email login verification shows six empty boxes and confirms that a new code was sent.](/downloads/ccbe80f3d887261025d5.jpg)](/downloads/ccbe80f3d887261025d5.jpg)

Your page may look different, depending on your [**2FA Verification Page**](/components/2fa/advanced-verification-settings/) setting, but the login works the same way.
