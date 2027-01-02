---
title: "SureSend"
---

SureSend helps administrators receive their emailed [2-Factor Authentication (2FA)](/components/2fa/email-verification/) login codes. If email is your only 2FA method and the code doesn't arrive, you can be locked out.

Many WordPress sites aren't properly configured to send emails, so some never arrive. Our blog explains [why WordPress email is unreliable and how to fix it](https://getshieldsecurity.com/blog/wordpress-email-deliverability/).

<a id="What-is-SureSend-l9VfS"></a>

## What is SureSend?

SureSend is an email service from Shield Security. It sends administrators' 2FA login codes through ShieldNET, our own online service, instead of through your site's email. If Shield can't send a code this way, your site tries to send it instead. SureSend can't guarantee delivery, because a mail provider can still delay or reject a message, or treat it as spam.

> **Important Points**
> 
> 1.  SureSend requires [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/).
> 2.  SureSend is for site admins only. These are users who can manage WordPress settings (the `manage_options` capability), normally those with the Administrator role.
> 3.  It works only for 2FA login codes. All other emails, including other users' codes, still use your site's email.
> 4.  If your site already sends its email through a dedicated email service, you might not need SureSend.

<a id="How-to-Enable-SureSend-for-2FA-DkE-D"></a>

## How to Enable SureSend for 2FA

SureSend doesn't turn on email 2FA for you. First, [set up email 2FA](/components/2fa/set-up-email-verification/), which includes confirming or skipping a verification email. Your site sends that email, not SureSend. Make sure email 2FA applies to your administrator account.

1.  Go to **Shield → Configure → Users → Two-factor authentication**.
2.  Under **Enable Email Authentication**, find **SureSend Emails** and select **2FA Login Codes (admins only)**.
3.  Select **Save changes**.

### Check that it works

1.  Stay logged in, so you can change the settings if a code doesn't arrive.
2.  In a private browser window, log in with an administrator account that uses email 2FA. If Shield offers other 2FA methods too, choose email and select **Send OTP Code**.
3.  Open the email in that account's mailbox. If SureSend sent it, the subject starts with **[SureSend]**. Use the code to finish logging in.

If the code arrives without **[SureSend]** in the subject, your site sent it instead. Check that the option is saved and that the account is an administrator.

If both are correct, open **Shield → Investigate → WP Activity Log** and look for a message starting "Failed to send email (type: 2fa)". It means Shield couldn't send the code through SureSend. In Shield 22.6, this message wrongly says "silentCAPTCHA" instead of "SureSend". If there's no such message, or SureSend keeps failing, [contact support](/start-here/getting-help/contact-shieldpro-support/).

If no code arrives, follow [Find a missing 2FA email](/guides/regain-access/find-a-missing-2fa-email/).

<a id="How-It-Works-JoXua"></a>

## How It Works

SureSend emails the code to the address on the administrator's account, without an [auto-login link](/components/2fa/email-auto-login-links/).

If Shield can't reach ShieldNET, or ShieldNET reports an error, your site tries to send the code itself. This doesn't happen if ShieldNET accepts the request but the email is later delayed or rejected, because Shield can't see that.

To send the email, Shield gives ShieldNET the administrator's email address, the login code, the IP address used to log in, the time and your site's timezone. It also sends your site's address and details that let ShieldNET verify the site.

For more background, read our 2020 blog post, [Introducing SureSend](https://getshieldsecurity.com/blog/introducing-suresend-reliable-wordpress-email-delivery/).
