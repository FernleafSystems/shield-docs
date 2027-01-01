---
title: "Recover a forgotten Security Admin PIN"
---

The [Security Admin](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-2-super-admin/) PIN protects settings after you sign in to WordPress. If you can't sign in, [check the message on the login screen](/guides/regain-access/regain-access-to-your-site/) first.

If another Security Admin can open Shield, ask them to [set a new PIN](#restore-and-test-security-admin). On ShieldPRO, an administrator listed under **Security Admins** can do this without entering the old PIN.

Otherwise, try email recovery first. If that's unavailable, the site owner can use a `forceoff` file as a last resort.

<a id="How-to-use-the-Allow-Email-Override-option-IDp4g"></a>

## How to use the Allow Email Override option

Open Shield in your WordPress administrator account. On Multisite, use **Network Admin**. **Disable Security Admin via Email** appears on the PIN prompt only if **Allow Email Override** was already on under **Configure → Security Admins → Security Admin**.

On the PIN prompt, check that you can access the masked address below **Disable Security Admin via Email**. Shield sends the link to the [Report Email](/components/reports/reports-overview/) address, or the site administrator's email if no report address is set. An administrator with access can check **Reports → Reporting & Alerts Configuration → Email notifications**. If you can't access the address, ask the site owner to [use a `forceoff` file](#How-to-use-a-forceoff-file-to-switch-off-the-Security-Admin-restrict-8VEeQ).

[![Forgotten PIN prompt offering to disable Security Admin by email.](/downloads/4515cfc8dbaeb1e187dd.jpg)](/downloads/4515cfc8dbaeb1e187dd.jpg)

**Opening the emailed link turns off Security Admin and clears both the PIN and the list of persistent Security Admins.** Check which administrators should regain access before continuing.

1. Select **Disable Security Admin via Email** and confirm the request.
2. Look for **Please Confirm Security Admin Removal**. Check that you requested it and that the username in the message is yours.
3. Open the link in the same browser while signed in to the WordPress account that requested it. Once the restrictions are removed, [restore Security Admin immediately](#restore-and-test-security-admin).

If Shield rejects the link, you may see “Unexpected data. Please try again.” Check that you're signed in to the account that requested it and reopen the link. If it still fails, request a new one.

<a id="How-to-use-a-forceoff-file-to-switch-off-the-Security-Admin-restrict-8VEeQ"></a>

## How to use a 'forceoff' file to switch off the Security Admin restrictions

Use this only if no Security Admin can help and the email option is missing or doesn't work. The `forceoff` file [suspends Shield protection](/guides/regain-access/check-who-can-restore-access/#temporarily-suspend-shield-restrictions) for everyone and pauses normal logging.

1. As the site owner, open your hosting file manager or connect by SFTP. In the Shield folder, usually `wp-content/plugins/wp-simple-firewall/`, create an empty file named `forceoff` with no extension. Leave Shield active.
2. While signed in as a WordPress administrator, reload Shield and [set the new PIN](#restore-and-test-security-admin) as in step 1 below.
3. **Delete `forceoff` immediately, even if the change failed.** Check that the file is gone and Shield's warning has cleared before testing.

## Restore and test Security Admin

1. Open **Configure → Security Admins → Security Admin**. Enter and confirm a new [Security Admin PIN](/components/security-admin/turn-security-admin-on-or-off/). If you want email recovery available in future, check that **Allow Email Override** is on. Select **Save changes**.

   [![Allow Email Override is enabled below the Security Admin PIN and timeout settings.](/downloads/b9a7a8d483a15cfdf7d9.jpg)](/downloads/b9a7a8d483a15cfdf7d9.jpg)

2. On ShieldPRO, check the **Security Admins** list. Add back any authorised persistent administrators who were removed and save the changes.
3. Keep your session open. Sign in again in a private window and open Shield. Check that it prompts for the new PIN and accepts it. Whitelisted IPs skip the prompt. If Shield says yours is whitelisted, use another connection for this test. Persistent Security Admins also skip the prompt. If you're listed, use an unlisted administrator account for this test if available.
