---
title: "Let users manage email 2FA"
---

With [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/), you can let users turn [two-factor authentication (2FA)](/components/2fa/how-2fa-works/) by email on or off for their own account. When it's on, Shield emails them a code to enter when they log in.

<a id="How-to-allow-user-to-turn-onoff-2FA-by-email-for-their-user-account--f7j_4"></a>

## How to allow user to turn on/off 2FA by email for their user account

Email 2FA must already be [set up and switched on for your site](/components/2fa/set-up-email-verification/).

**Allow Any User** gives this choice to every user, except those with any role selected under [**Enforce - Email Authentication**](/components/2fa/enforce-email-2fa/).

**Important**: After you unselect a role, email 2FA stops for its users unless they have another selected role or had already turned it on themselves.

1.  Go to **Shield → Configure → Users → Two-factor authentication**.
2.  Under **Enforce - Email Authentication**, unselect each role whose users should have the choice.
3.  Turn on **Allow Any User**.
4.  Select **Save changes**.

[![Two-factor authentication settings with Allow Any User enabled for email verification.](/downloads/5196e4eefbab772f416b.jpg)](/downloads/5196e4eefbab772f416b.jpg)

This screenshot was taken before any roles were unselected.

<a id="Example-YGqYN"></a>

#### **Example**

In this example, **Subscriber** is unselected, so subscribers can choose whether to use email 2FA. It's still enforced for every other role.

[![Email authentication optional for subscribers with Allow Any User enabled](/downloads/77cd0d03101c1df853ec.jpg)](/downloads/77cd0d03101c1df853ec.jpg)

## What your users need to do

Users who have the choice can turn email 2FA on or off with the **Email Authentication** switch on their Profile or Login Security page. Which of these pages they see depends on your [2FA User Config Page setting](/components/2fa/user-configuration-pages/). For users with an enforced role, the switch is on and locked.

Before turning it on, users should check that they can receive email at the address on their account. Without the emailed code, another 2FA method or a saved [backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/), they can't log in. The switch saves immediately.

The next time they log in, Shield asks for the emailed code. If email is their only 2FA method, apart from a backup code, the code is sent automatically. Otherwise, they select **Send OTP Code**.

The verification page may look different from this screenshot, depending on your [2FA Verification Page setting](/components/2fa/advanced-verification-settings/).

[![Email login verification shows six empty boxes and confirms that a new code was sent.](/downloads/ccbe80f3d887261025d5.jpg)](/downloads/ccbe80f3d887261025d5.jpg)
