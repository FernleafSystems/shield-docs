---
title: "Let users manage email 2FA"
---

[Two-factor authentication (2FA)](/components/2fa/how-2fa-works/) is one of the best ways to secure account access. It presents an extra obstacle, another layer of complexity to unauthorized account access.

Shield Security has integrated easy-to-use two-factor authentication (2FA) by email. You have the ability to

1.  [Enforce email-2FA for your users](/components/2fa/enforce-email-2fa/) ; or 
2.  allow any user to turn it on/off for their user account.

<a id="How-to-allow-user-to-turn-onoff-2FA-by-email-for-their-user-account--f7j_4"></a>

## How to allow user to turn on/off 2FA by email for their user account

Before you perform the steps outlined here, you must ensure that [email-2FA system for your WordPress site is enabled](/components/2fa/set-up-email-verification/).

Once the system has been enabled, you'll need to turn on 'Allow Any User' option accessible from within the main sidebar menu > Configure > Users > Two-factor authentication.

[![Two-factor authentication settings with Allow Any User enabled for email verification.](/downloads/5196e4eefbab772f416b.jpg)](/downloads/5196e4eefbab772f416b.jpg)

Access to Allow Any User option

Once you've done this, the particular user role will have the ability to turn on/off email-2FA for their user account.

<a id="Example-YGqYN"></a>

#### **Example**

We'd like to allow our site subscribers to decide whether they want to use email-2FA or not.

So, the first step we need to do is to turn on 'Allow Any User' option (as explained above) and then uncheck the 'Subscriber' user role from the ['Enforce - Email Authentication' list](/components/2fa/enforce-email-2fa/). (see the screenshot below)

[![Email authentication optional for subscribers with Allow Any User enabled](/downloads/77cd0d03101c1df853ec.jpg)](/downloads/77cd0d03101c1df853ec.jpg)

**Important**: If you leave 'Subscriber' user role on the list, they'll be enforced for email-2A. This means that they'll not have the ability to decide whether they want to use it for their user account or not.

Once you have this set, your site subscribers can go to their Profile or Login Security page and turn on/off email-2FA for their user account by checking/unchecking the email-2FA checkbox.

If they want to use email-2FA for their user account, they'll need to check the 'Email Authentication' checkbox from their profile and click to save. 

Or, they can do this from within the [User 2FA Setup Page](/components/2fa/user-configuration-pages/).

Next time they try to login, they'll be presented with the OTP window and prompted to verify their identity with the email-2FA code. (see the screenshot below)

[![Email login verification shows six empty boxes and confirms that a new code was sent.](/downloads/ccbe80f3d887261025d5.jpg)](/downloads/ccbe80f3d887261025d5.jpg)

If they don't want to use email-2FA for their user account, they can leave 'Email Authentication' checkbox unchecked.

> **Note**: ShieldPRO is required for this feature. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
