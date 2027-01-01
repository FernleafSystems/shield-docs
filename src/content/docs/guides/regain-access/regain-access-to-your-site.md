---
title: "Regain access to your site"
---

Keep any signed-in session open. Note the message, when it appeared and what you were trying to do. If you're visiting someone else's site, use the recovery options on screen or contact the site owner.

If you're the only administrator and can't sign in, try the steps for your message first. If they don't work, [check your recovery options](#if-no-administrator-can-sign-in).

<a id="Unblocking--Debugging-Guide-For-Site-OwnersAdmins-g3bca"></a>
<a id="unblocking--debugging-guide-for-site-ownersadmins"></a>

## Match the message to the problem

<a id="1-Unblock-your-IP-instantly-4Jij6"></a>
<a id="1-unblock-your-ip-instantly"></a>

### Access Restricted

Read **Restriction Details**, then use whichever option you're offered:

- **Unblock My IP** — Follow the prompt.
- **Unblock via Email** — Follow the prompt and open the emailed link in the same browser. This appears only if you're still signed in, which you can be even while your IP is blocked.

If you can't unblock yourself, don't rely on the page's wording. It calls every IP block temporary and shows a **Restrictions Lifted** time, but manual blocks don't expire and must be removed. If you know yours is temporary, wait until it expires before visiting again. Repeat visits can extend an automatic block. If you're still blocked or unsure whether the block is temporary, ask the site administrator.

As an administrator, enter the IP in **Investigate → Lookup** to see which rule blocks it, including any range. Then [find that rule](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/#find-the-cause-as-an-administrator) in **Investigate → IP Rules**. Check the cause before removing it, or the IP may be blocked again. If the rule covers a range, removing it lifts that block for every address in the range, not just yours.

If you're the only administrator and can't sign in, check whether you can [use the unblock file](/guides/regain-access/use-the-unblock-file/). You need access to the site's files, and Shield must be active with automatic IP blocking enabled. If a range rule blocks your IP, the file can lift that block for every address in the range. Follow the [emergency access steps](/guides/regain-access/check-who-can-restore-access/) instead if you can't confirm these requirements, if your IP may be in a range that must stay blocked or if the file doesn't work.

<a id="2-Recover-your-login-with-2FA-backup-codes-Lag78"></a>
<a id="2-recover-your-login-with-2fa-backup-codes"></a>

### Verify your login

By default, you have five minutes to verify your login. If that time runs out, start again with your username and password. If your usual method doesn't work, try another registered method or [sign in with a saved backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/).

- **No email** — Choose **Send OTP Code** on the **Email** tab or beside **Email OTP**, if offered. Check the mailbox for your WordPress account, including spam. Use the code for the current sign-in attempt. If no email arrives, ask your administrator to check your account address and ask the host to trace delivery.
- **Lost phone** — Once you're in, [replace your authenticator](/components/2fa/remove-google-authenticator/). If no method works, ask an authorised administrator to [verify your identity and reset 2FA for your account](/components/2fa/remove-google-authenticator/#help-a-locked-out-user).
- **The verification screen keeps returning** — Try signing in from a private window. If verification still takes you back to the same screen, ask the administrator to check for a cached copy of that page.

<a id="the-login-page-is-missing-or-sign-in-wont-last"></a>

### Other sign-in problems

- **Page not found** — Check your saved login address. If the site uses a custom address, ask an administrator to confirm it under **Configure → Hide Login**.
- **Cooldown in effect** — Stop submitting the form. Each attempt restarts the timer. [Wait a full cooldown period](/guides/regain-access/remove-a-login-cooldown/), then try once.
- **Bot Check Failed** — [Check the form's bot protection](/guides/troubleshooting/resolve-a-failed-bot-check/).
- **Repeated logout** — Ask an administrator who can sign in to look for **Session Locked** in the [activity log](/components/logs/review-site-activity/). Under **Configure → Users → Sessions**, they can check [**User Session Lock**](/components/users-and-sessions/session-locking/), **Idle Timeout** and **Session Lifetime Override**. A change of IP address, browser or hostname can end a locked session. If Shield shows the wrong address, check [visitor IP detection](/components/general-settings/visitor-ip-detection/).

### Only one action is blocked, or the whole site is locked

- **Request Blocked** — If only one form or action fails, [identify the firewall rule](/components/firewall/understand-a-blocked-request/) before making an exception.
- **Security Admin PIN** — If you're already signed in but can't change settings, ask a Security Admin for help. [PIN recovery](/guides/regain-access/recover-a-forgotten-security-admin-pin/) by email clears the PIN and the list of [persistent Security Admins](/components/security-admin/persistent-security-admins/), who don't need to enter it. Afterwards, set a new PIN and add those administrators back.
- **Site Is Under Lockdown** — Contact the owner. If you still have administrator access, check **Configure → [Site Lockdown](/components/tools/site-lockdown/)**. Select **Turn off lockdown** only if you confirm the site should be open.

<a id="Bonus-Tips-J18oH"></a>
<a id="bonus-tips"></a>
<a id="3-WP-Activity-Log-Viewer-and-Activity-Log-Glossary-5vO-k"></a>
<a id="3-wp-activity-log-viewer-and-activity-log-glossary"></a>

## Check the cause as an administrator

Use the [WP Activity Log](/components/logs/review-site-activity/) and [event glossary](/components/logs/activity-log-glossary/) to match the time, account and action. If a [custom rule](/components/custom-rules/) caused the block, review that rule first.

<a id="4-Page-cache-iOnQs"></a>
<a id="4-page-cache"></a>

If you suspect a cached page, clear the affected cache and reopen the page. You can sign in again from a fresh login page, but don't resubmit any other forms. Restore any cache settings you changed for testing.

<a id="5-Plugin-reset-SFomy"></a>
<a id="5-plugin-reset"></a>
<a id="6-Disable-plugin-temporarily--Nm7PH"></a>
<a id="6-disable-plugintemporarily"></a>
<a id="Important-Points-To-Note-QFdAu"></a>
<a id="important-points-to-note"></a>

## If no administrator can sign in

If no sign-in method works, the site owner or host can follow the [emergency access and restoration steps](/guides/regain-access/check-who-can-restore-access/). Those steps suspend Shield temporarily and keep your settings. Don't [reset Shield](/guides/installation/reset-shield-settings/) to fix a lockout. A reset erases your settings and other local data.

<a id="7-Helpdesk-solution-articles-T-JDj"></a>
<a id="7-helpdesk-solution-articles"></a>
<a id="How-To-Get-Support-lwpZR"></a>
<a id="how-to-get-support"></a>

## Get help

Give your host or [Shield support](/start-here/getting-help/contact-shieldpro-support/) the message, time and steps you've tried. Remove private details from screenshots. Never send passwords, verification codes or recovery links.
