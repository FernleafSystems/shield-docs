---
title: "Locked out of your own site"
---

<a id="Are-you-the-site-owner-UT45z"></a>
<a id="are-you-the-site-owner"></a>

## Who can help you get back in?

- **Visitor or account holder** — Use a recovery option shown on screen or contact the site owner. Shield support can't grant access to someone else's site.
- **Administrator** — [Match the message to the recovery steps](/guides/regain-access/regain-access-to-your-site/). Verify the account holder's identity before helping them recover access.
- **Site owner** — Ask another authorised administrator for help first. If you're the only administrator and Shield has blocked your IP, check whether you can [use the unblock file](/guides/regain-access/use-the-unblock-file/) while protection stays on.

<a id="2-FTP-or-File-Manager---what-is-it-4zSm1"></a>
<a id="2-ftp-or-file-manager---what-is-it"></a>
<a id="before-using-the-hosting-file-manager"></a>

## Before you suspend Shield

**Suspending Shield affects everyone.** Using `forceoff` pauses normal activity and request logging without resetting your settings. Record the error and time. Use these emergency steps only if no administrator can sign in and the [steps for your problem](/guides/regain-access/regain-access-to-your-site/) haven't worked.

If Site Lockdown is intentional, leave it in place. Contact the person managing it or use a connection already allowed through.

Open your hosting file manager or connect by SFTP. Find the Shield folder for the affected site, usually `wp-content/plugins/wp-simple-firewall/`. Ask your host for help if you can't identify or edit it.

<a id="3-Now-continue-if-you-are-the-site-owner-and-you-know-what-FTPFile--GP9gL"></a>
<a id="3-now-continue-if-you-are-the-site-owner-and-you-know-what-ftpfile-manager-is"></a>

## Temporarily suspend Shield restrictions

1. In the Shield plugin folder itself, create an empty file named exactly `forceoff` with no extension. Leave the plugin active.
2. Open `wp-login.php` and sign in with your WordPress credentials. If the same block page appears, clear the cached copy of that page on the site and in your browser, then reload. Once you're in, correct the cause of the lockout. Otherwise, you may be locked out again when protection resumes.
   - **Lost phone** — [Register your replacement app](/components/2fa/remove-google-authenticator/#remove-the-app-from-your-account). Test sign-in after removing `forceoff`.
   - **Missing 2FA email** — Check your address in **Users → Profile**. Set up another 2FA method or [save a backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in) before removing `forceoff`. Restore protection before working with your host to trace missing emails.
   - **Hidden login** — Save the address shown under **Configure → Hide Login** for your next sign-in.
   - **IP block** — Under **Investigate → IP Rules**, check the address and range. Remove only a confirmed mistaken block.
   - **Unintended Site Lockdown** — Open **Configure → Site Lockdown**. If you confirm the site should be open, select **Turn off lockdown** and clear the page cache.
3. **Remove `forceoff` immediately, even if sign-in failed.** Delete it in the file manager or select **Delete 'forceoff' File** in Shield's warning. Check the folder to confirm the file is gone.

[![Warning that Shield protection is off with a link to delete the forceoff file](/downloads/91cc0f7750e8738e1ea7.jpg)](/downloads/91cc0f7750e8738e1ea7.jpg)

<a id="if-shield-wont-load"></a>

## If forceoff doesn't help

If you still can't reach WordPress, you or your host can temporarily rename the Shield folder. This stops the plugin loading. Record the original name first. Test once, then **restore the original name immediately, even if sign-in failed**. Check **Plugins** in WordPress and reactivate Shield if necessary. If sign-in worked only while the folder was renamed, contact your host or Shield support.

## Confirm protection and access

Check that Shield is active, protection is enabled and the warning has cleared. Restore any settings you changed for testing. Keep your session open while you sign in from a private window. If Shield's admin pages say your IP is whitelisted, Shield skips its checks for you, so use another connection for this test. Confirm that expected protections work, including email verification if you rely on it.

If you still can't sign in or confirm protection is back on, contact your host straight away.
