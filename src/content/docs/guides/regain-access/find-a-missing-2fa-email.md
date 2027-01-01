---
title: "Find a missing 2FA email"
---

<a id="2-Factor-Authentication-by-Email--yeNEn"></a>

## 2-Factor Authentication by Email

1. If Shield hasn't already sent a code, select **Send OTP Code** beside **Email OTP** on the default WordPress-style form. On **Verify your login**, choose **Email** to find **Send OTP Code**. If you have another [2FA method](https://getshieldsecurity.com/blog/security-multi-two-factor-authentication-wordpress/) besides a backup code, you need to request the email.
2. Check the mailbox for the WordPress account you're signing in to, including spam and any folders used by mail filters.
3. If your latest email for this sign-in attempt includes an auto-login link, you can use it instead of the code. Otherwise, enter the latest code. Select **Complete Login** on the WordPress-style form or **Verify My Login** on **Verify your login**. A new code replaces the previous one. If the verification screen expires, sign in again.

<a id="Why-havent-you-received-email-with-the-Authentication-Code-F-h9y"></a>

### Why haven't you received email with the Authentication Code?

If there's no email option, try another registered method. Ask your administrator whether email 2FA is enabled for your account.

If you requested a code but it hasn't arrived, your account may have an old email address, the site may have failed to send the message or your mail provider may have blocked it.

<a id="What-if-you-have-checked-all-the-above-but-theres-still-no-verificat-RPeGe"></a>

### What if you have checked all the above, but there's still no verification email?

Try another method shown on the verification screen or [sign in with a saved backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/). If you use a backup code, save a replacement once you're in.

Ask your site administrator to check your account address and trace delivery with the host or email provider. Give them the time of your request. Never share your code.

**For administrators** — If the email option is missing, open Shield as a Security Admin. If you see **Email 2FA isn't on yet**, check the delivery status and masked address. The setup email, **Confirm this site can send email**, goes to Shield's report address, which defaults to the site administrator's email. Select **Resend** if needed and open the latest setup link while signed in as an administrator. Avoid **Skip verification** when delivery is in doubt, as users could be locked out.

If there's no notice, check **Enable Email Authentication** under **Configure → Users → Two-factor authentication**. It must be on. If the user's role isn't selected, **Allow Any User** must also be on and the user must have enabled email 2FA for their account.

Receiving the setup email doesn't confirm delivery to a user's mailbox. See [WordPress email deliverability](https://getshieldsecurity.com/blog/wordpress-email-deliverability/) and [using Postmark for transactional email](https://getshieldsecurity.com/blog/postmark-preferred-transactional-email/).

<a id="What-if-you-were-locked-out-by-your-own-site-during-the-email-verifica-UTG-D"></a>

### What if you were locked out by your own site during the email verification process?

If no method works, contact the site administrator. If you own the site and no administrator can sign in, follow the [emergency access and restoration steps](/guides/regain-access/check-who-can-restore-access/). Once back in, keep your session open. After restoring protection, test email verification in a private window.
