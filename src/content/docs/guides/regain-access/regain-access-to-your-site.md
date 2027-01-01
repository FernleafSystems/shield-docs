---
title: "Regain access to your site"
---

Keep any signed-in session open. Note the message, when it appeared and what you were trying to do. If you're visiting someone else's site, use the recovery options on screen or contact the site owner.

If you're the only administrator and can't sign in, [check your recovery options](#if-no-administrator-can-sign-in).

<a id="Unblocking--Debugging-Guide-For-Site-OwnersAdmins-g3bca"></a>
<a id="unblocking--debugging-guide-for-site-ownersadmins"></a>

## Match the message to the problem

<a id="1-Unblock-your-IP-instantly-4Jij6"></a>
<a id="1-unblock-your-ip-instantly"></a>

### Access Restricted

Read **Restriction Details**. If offered, choose **Unblock My IP** and follow the prompt, or choose **Unblock via Email** and open the emailed link in the same browser.

For a temporary block, wait until it expires before visiting again. Repeat visits can extend an automatic block. Manual blocks don't expire, even if the page shows a time. Contact the administrator if you're unsure or still blocked.

An administrator can check **Investigate → IP Rules** for the affected address. Review the reason and scope before removing a block. A range can cover other visitors too.

If you're the only administrator and can't sign in, check whether you can [use the unblock file](/guides/regain-access/use-the-unblock-file/) with Shield still active.

<a id="2-Recover-your-login-with-2FA-backup-codes-Lag78"></a>
<a id="2-recover-your-login-with-2fa-backup-codes"></a>

### Verify your login

By default, you have five minutes to verify your login. If the challenge expires, sign in again. Try another registered method or [sign in with a saved backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/).

- **No email** — Choose **Send OTP Code** on the **Email** tab or beside **Email OTP**, if offered. Check the mailbox for your WordPress account, including spam. Use the code for the current sign-in attempt. If no email arrives, ask your administrator to check your account address and ask the host to trace delivery.
- **Lost phone** — Once you're in, [replace your authenticator](/components/2fa/remove-google-authenticator/). If no method works, ask an authorised administrator to [verify your identity and reset 2FA for your account](/components/2fa/remove-google-authenticator/#help-a-locked-out-user).
- **The verification screen keeps returning** — Try signing in from a private window. If verification still takes you back to the same screen, ask the administrator to check for a cached copy of that page.

<a id="the-login-page-is-missing-or-sign-in-wont-last"></a>

### Other sign-in problems

- **Page not found** — Check your saved login address. If the site uses a custom address, ask an administrator to confirm it under **Configure → Hide Login**.
- **Cooldown in effect** — [Wait a full cooldown period](/guides/regain-access/remove-a-login-cooldown/) before trying again.
- **Bot Check Failed** — [Check the form's bot protection](/guides/troubleshooting/resolve-a-failed-bot-check/).
- **Repeated logout** — Look for a session lock in the activity log. Under **Configure → Users → Sessions**, check **User Session Lock**, **Idle Timeout** and **Session Lifetime Override**. A change of IP address, browser or hostname can end a locked session. If Shield shows the wrong address, check [visitor IP detection](/components/general-settings/visitor-ip-detection/).

### Only one action is blocked, or the whole site is locked

- **Request Blocked** — If only one form or action fails, [identify the firewall rule](/components/firewall/understand-a-blocked-request/) before making an exception.
- **Security Admin PIN** — If you're already signed in but can't change settings, ask a Security Admin for help. [PIN recovery](/guides/regain-access/recover-a-forgotten-security-admin-pin/) can clear persistent Security Admins as well as the PIN. Restore both after recovery.
- **Site Is Under Lockdown** — Contact the owner. If you still have administrator access, check **Configure → [Site Lockdown](/components/tools/site-lockdown/)**. Select **Turn off lockdown** only if you confirm the site should be open.

<a id="Bonus-Tips-J18oH"></a>
<a id="bonus-tips"></a>
<a id="3-WP-Activity-Log-Viewer-and-Activity-Log-Glossary-5vO-k"></a>
<a id="3-wp-activity-log-viewer-and-activity-log-glossary"></a>

## Check the cause as an administrator

Use the [WP Activity Log](/components/logs/review-site-activity/) and [event glossary](/components/logs/activity-log-glossary/) to match the time, account and action. If a [custom rule](/components/custom-rules/) caused the block, review that rule first.

<a id="4-Page-cache-iOnQs"></a>
<a id="4-page-cache"></a>

If you suspect a cached page, clear the affected cache and try again. Restore any cache settings you changed for testing.

<a id="5-Plugin-reset-SFomy"></a>
<a id="5-plugin-reset"></a>
<a id="6-Disable-plugin-temporarily--Nm7PH"></a>
<a id="6-disable-plugintemporarily"></a>
<a id="Important-Points-To-Note-QFdAu"></a>
<a id="important-points-to-note"></a>

## If no administrator can sign in

If no sign-in method works, the site owner or host can follow the [emergency access and restoration steps](/guides/regain-access/check-who-can-restore-access/). Don't reset Shield to fix a lockout. You'll lose your settings and other local data.

<a id="7-Helpdesk-solution-articles-T-JDj"></a>
<a id="7-helpdesk-solution-articles"></a>
<a id="How-To-Get-Support-lwpZR"></a>
<a id="how-to-get-support"></a>

## Get help

Give your host or [Shield support](/start-here/getting-help/contact-shieldpro-support/) the message, time and steps you've tried. Remove private details from screenshots. Never send passwords, verification codes or recovery links.
