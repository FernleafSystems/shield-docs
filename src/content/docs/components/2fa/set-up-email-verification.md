---
title: "Set up email verification"
---

With email-based [2-factor authentication (2FA)](/components/2fa/how-2fa-works/), users enter a code sent to their email address after their password. A stolen password alone isn't enough to sign in.

Before you start, check two email addresses:

-   **Shield's Report Email** receives one verification email, which confirms that your site can send email. Make sure you can open this inbox. If you haven't set a Report Email, Shield uses the **Administration Email Address** under **Settings → General** in WordPress. You can [check or change the Report Email](/components/reports/reports-overview/#How-to-use-Report-Email-option-s9v6n).
-   **Each user's own email address** receives their login codes. Make sure the WordPress account of anyone who'll need codes has a current address.

If your site's email is unreliable, [fix it first](/components/2fa/test-email-delivery/#fix-your-sites-email).

<a id="How-to-set-up-Shields-email-based-2FA-embi5"></a>

## How to set-up Shield's email-based 2FA

**Turning email 2FA back on?** If you've already confirmed or skipped the verification email, email 2FA applies to the selected roles as soon as you save. After step 3, stay signed in and go straight to [testing a login](#test-a-login-before-you-sign-out).

1. Go to **Shield → Configure → Users → Two-factor authentication** and switch on **Enable Email Authentication**.

   [![Enable Email Authentication switched on under Users and Two-factor authentication](/downloads/95de4aefb6be5f743262.jpg)](/downloads/95de4aefb6be5f743262.jpg)

   The roles selected in this screenshot are only an example.

2. Under [**Enforce - Email Authentication**](/components/2fa/enforce-email-2fa/), select the roles that must use email 2FA. Administrator, Editor, Author and Contributor are selected by default. Users without a selected role won't be asked for an email code, unless you [let them turn on email 2FA themselves](/components/2fa/let-users-manage-email-2fa/) (ShieldPRO).

3. Select **Save changes**, and stay signed in until you've tested a login. The first time you set this up, Shield sends the verification email and shows **Email 2FA isn't on yet**, with the address it was sent to partly hidden. Nobody is asked for an email code until you complete the next step.

4. In the Report Email inbox, open the email with the subject **Confirm this site can send email** and select **Confirm email works**. The link must open in a browser where you're signed in to the site as an administrator. If you aren't, sign in and open the link again.

   The link works for 24 hours, and only the newest email's link works. If the email hasn't arrived, check the spam folder, then select **Resend** in the **Email 2FA isn't on yet** message. If it still doesn't arrive, [check your site's email delivery](/components/2fa/test-email-delivery/).

   **Important**: The same message offers **Skip verification**, which turns email 2FA on without checking that email arrives. Avoid it unless you already know your site's email is reliable. If login codes don't arrive, anyone relying on email 2FA can be locked out, including you.

5. The link opens a page that shows **Email 2FA is now available**. Email 2FA is now on for the roles you selected.

## Test a login before you sign out

The verification email only proves that your site can reach the Report Email inbox. It doesn't prove that codes reach each user's own inbox.

1. Keep your current session open so you can change the settings if something goes wrong. You can also [save a backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in) for your account, which lets you sign in once if a login email doesn't arrive.
2. In a private browser window, sign in with an account whose role you selected.
3. If email is the account's only 2FA method, apart from a backup code, the code is sent automatically. Otherwise, select **Send OTP Code**.
4. Enter the code from that account's inbox. Check the spam folder too.

If you reach the site as that user, email 2FA is working for that account. If the code doesn't arrive, [find the missing email](/guides/regain-access/find-a-missing-2fa-email/). If you can't fix it straight away, switch off **Enable Email Authentication** in your open session and select **Save changes**, so that nobody is locked out.

Ask your other users to check that they can receive a code too, especially if their email is with a different provider.

## Optional settings

With ShieldPRO, you can also:

-   add [Auto-Login Links](/components/2fa/email-auto-login-links/) to the emails, so users can select a link instead of entering the code.
-   use [SureSend](/components/integrations/suresend/), Shield's own email delivery service, to send administrators' login codes.
