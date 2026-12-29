---
title: "Enforce email 2FA"
---

Before we explain this, it's important to know that, when you enable [email-2FA](/components/2fa/email-verification/), it will apply _only_ on the selected (listed) user roles. If you don't select (list) any of the user roles, 2FA will not work.

<a id="How-to-enforce-email-2FA-for-your-users-E1MNo"></a>

## How to enforce email-2FA for your users

If you go to the Shield main sidebar menu > Configure > Users > Two-factor authentication > **Enforce - Email Authentication**, you'll see the list of the user roles, such as contributor, author, administrator, subscriber, shop\_manager, etc. ( see the screenshot below)

Here, you can provide custom roles for email-2FA enforcement.

Let's say you want to enforce email-2FA for Administrators and Subscribers.

You'll just need to [set-up email-based 2FA](/components/2fa/set-up-email-verification/) and make sure that those roles are listed (selected).

**Note**: If a user has multiple roles assigned to it, all roles will be checked against this list.

[![Email authentication enforced for administrators and subscribers](/downloads/7fd56d79bc3f04354f48.jpg)](/downloads/7fd56d79bc3f04354f48.jpg)

Access to Enforce - Email Authentication & example roles

Next time Administrators and Subscribers try to login, they'll be enforced to email-based authentication as shown in the screenshot below.

[![Email login verification shows six empty boxes and confirms that a new code was sent.](/downloads/ccbe80f3d887261025d5.jpg)](/downloads/ccbe80f3d887261025d5.jpg)

2FA-email login verification
