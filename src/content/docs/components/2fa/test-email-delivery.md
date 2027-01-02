---
title: "Test email delivery"
---

With [email two-factor authentication (2FA)](/components/2fa/email-verification/), users need a code from their email to log in. If your site can't send email reliably, they can be locked out, and so can you.

There are two things to check:

1.  **Your site can send email.** Shield tests this with a verification email when you first turn on email 2FA.
2.  **Codes reach your users.** The verification email goes to one address only, so you need to test this separately with a real login.

To set up email 2FA from the start, follow the [step-by-step setup guide](/components/2fa/set-up-email-verification/).

<a id="How-to-confirm-that-your-website-can-send-emails-L3D58"></a>

## How to confirm that your website can send emails

**Before you start**:

-   If you already see the notice **Email 2FA isn't on yet**, start at step 2.
-   If email 2FA is already on, go to [Check that codes reach your users](#check-that-codes-reach-your-users) instead.
-   If email 2FA is off but this check was completed or skipped before, Shield doesn't repeat it. Email 2FA turns on for the selected roles (including administrators by default) as soon as you save in step 1, so stay logged in.

**1)** Go to **Shield → Configure → Users → Two-factor authentication**, turn on **Enable Email Authentication** and select **Save changes**. Shield sends the verification email and shows the notice **Email 2FA isn't on yet**. If the notice doesn't appear, email 2FA is already on, so go straight to [testing a login](#check-that-codes-reach-your-users).

**2)** Check the partly hidden address in the notice. It's your [**Report Email**](/components/reports/reports-overview/#How-to-use-Report-Email-option-s9v6n) or, if that isn't set, the WordPress admin email address. Point to the information icon beside it to see which. It may not be the address on your own user account. If it's wrong, [change it and resend the email](#change-the-verification-address).

**3)** In that mailbox, find the email with the subject **Confirm this site can send email**. Check the spam folder too.

**4)** Select **Confirm email works** in the email. The link must open in a browser where you're logged in to the site as an administrator. If your email opens links in a different browser, copy the link from the email and paste it into the right one.

When you see **Email 2FA is now available**, the check is complete. From their next login, users in the roles selected under [**Enforce - Email Authentication**](/components/2fa/enforce-email-2fa/) need to verify their login. This includes administrators by default, so stay logged in until you've [tested a real login](#check-that-codes-reach-your-users).

## If the verification email doesn't arrive or the link doesn't work

The notice appears on Shield's pages until you verify, skip the check or turn off email 2FA. It shows where the email stands:

-   **Sent … Check spam too.** Your site reported the email as sent, but that doesn't prove it was delivered. If it's not in the mailbox or spam folder, select **Resend**. If the new email doesn't arrive either, [fix your site's email](#fix-your-sites-email).
-   **The link has expired.** Links work for 24 hours. Select **Resend** to get a new one.
-   **Not sent. Check your site's email setup.** Your site couldn't send the email. [Fix your site's email](#fix-your-sites-email), then select **Resend**.

Each new email replaces the last one, so always use the link in the newest email. If that link doesn't work, make sure you're logged in as an administrator in the same browser, then open it again.

<a id="change-the-verification-address"></a>

If the address is wrong, change your [**Report Email**](/components/reports/reports-overview/#How-to-use-Report-Email-option-s9v6n), select **Save changes**, then return to the notice and select **Resend**. Shield's reports and admin notifications will go to the new address too.

If you don't want to continue, select **Turn off email 2FA** in the notice.

**Important**: **Skip verification** in the notice turns on email 2FA without checking that email arrives. If login codes then don't arrive, anyone who relies on email 2FA can't log in, including you. Don't use it to get around a missing email.

## Check that codes reach your users

Login codes go to the email address on each user's WordPress account, not to the address used above. Test with your own account first:

**1)** Keep your current session open, so you can still change settings if the code doesn't arrive.

**2)** Under **Users** in WordPress, check that the account has the right email address.

**3)** In a private browser window, log in with that account. It must be one that email 2FA applies to. If Shield shows other 2FA methods too, select **Send OTP Code**. If email is the only method, the code is sent automatically.

**4)** In that account's mailbox, open the new email containing your login code, and use the code to finish logging in.

If you aren't asked for a code, check these:

-   **The user's role** is selected under **Enforce - Email Authentication**.
-   **Your IP address** isn't [whitelisted](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD). Shield skips 2FA for whitelisted addresses, and a notice at the top of its pages tells you if yours is one. Test from a different network instead.
-   [**Remember Me**](/components/2fa/remember-me/) (ShieldPRO) isn't skipping 2FA for you. It recognises your IP address and browser, even in a private window. Test in a different browser instead.

To check that another user receives codes, ask them to log in while you stay logged in. If you use [SureSend](/components/integrations/suresend/) (ShieldPRO), Shield's own email delivery service, test a non-administrator too. SureSend sends only administrators' login codes, so other users' codes use your site's own email. One successful test doesn't prove that every mailbox will accept your site's email.

If a code doesn't arrive, follow [Find a missing 2FA email](/guides/regain-access/find-a-missing-2fa-email/). If you can't fix it straight away, turn off **Enable Email Authentication** in the session you kept open and select **Save changes**, so that nobody is locked out.

## Fix your site's email

Except for administrators' login codes sent with SureSend (ShieldPRO), Shield's emails depend on your site's own email setup. A site that isn't set up properly may send some emails and not others, or stop sending at any time. Our blog explains [why WordPress email is unreliable and how to fix it](https://getshieldsecurity.com/blog/wordpress-email-deliverability/).

We recommend using a dedicated email service that's properly configured for your site. We use [Postmark](https://getshieldsecurity.com/blog/postmark-preferred-transactional-email/). If you're not sure how your site sends email, ask your host.

After you change your email setup, test it again. If the notice **Email 2FA isn't on yet** is still showing, select **Resend**. Otherwise, [test a real login](#check-that-codes-reach-your-users).
