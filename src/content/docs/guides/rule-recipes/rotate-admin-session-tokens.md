---
title: "Rotate admin session tokens"
---

Shield Security has no setting that rotates session tokens automatically. With ShieldPRO, you can create a [custom security rule](/components/custom-rules/create-a-custom-rule/) to do it. The rule below gives administrators a new token about every two hours while they use the site, which can shorten the time a stolen login cookie is useful. If the new token is issued while they're opening or saving a page in wp-admin, WordPress asks them to log in again.

<a id="What-Does-It-Mean-To-Rotate-Session-Tokens-NqyK0"></a>

## What Does It Mean To Rotate Session Tokens?

When someone logs in, WordPress creates a session token and stores it in their login cookie. The cookie tells WordPress which user the browser is logged in as. Rotating the token replaces it with a new one, and the old one stops working.

<a id="Why-Would-You-Want-To-Rotate-A-WordPress-Session-Token-lqWRL"></a>

## Why Would You Want To Rotate A WordPress Session Token?

Someone who copies a login cookie can use it in another browser to access the site as that user. This is called session theft or hijacking. For example, malware on your computer can copy the cookie, or an attacker can read it from your requests if your site doesn't use HTTPS. Once the token has been rotated, the stolen cookie no longer works.

Rotation doesn't prevent theft, and it only helps if your browser triggers it first. Shield can't tell which browser is yours. If the thief's browser triggers the rotation, it can get the new token, and you're signed out. If you think a cookie has been stolen, [end that user's sessions](/components/users-and-sessions/manage-active-sessions/) and change their password.

<a id="Auto-Rotate-Admin-Session-Cookies-Rule-Summary-1Ji2n"></a>

## Auto Rotate Admin Session Cookies Rule Summary

-   **IF** a request comes from a valid public IP address; and
-   the user is logged in; and
-   the user is an admin; and
-   their session token is more than 7200 seconds (2 hours) old; **THEN**
-   replace the token and the login cookies.

If a rotation happens on a page outside wp-admin or during a background request, such as those an open wp-admin page sends, the user stays signed in and their session still expires at its original time.

The video [Admin session rotation](https://vimeo.com/908570538) shows the idea in an older version of ShieldPRO. Use the steps below for the current version.

### What administrators may notice

- **Login records and emails.** Rotations add **User Login** entries to the WP Activity Log, although nobody signed in. If you use [login notifications](/components/users-and-sessions/login-notifications/), a rotation can also send those emails.
- **Interrupted work.** If a rotation happens while you open or save a wp-admin page, you're taken to the login page and unsaved changes may be lost. A page opened before a rotation can also fail WordPress's security check when you submit it. Copy any unsaved work, reload the page and try again.
- **Remember Me.** After a rotation, closing the browser can sign the user out, even if they ticked **Remember Me**.

<a id="Setting-Up-Rule-Steps-2Vbmf"></a>

### Setting Up Rule Steps

The rule becomes active as soon as you create it, and a mistake in it could lock you out. Test it on a staging site first and check [how to regain access](/guides/regain-access/check-who-can-restore-access/) before you start.

1. Open **Shield → Configure → New Custom Rule**.
2. Under **If**, use **Add Another Condition** to add these four conditions. Leave each set to **As-Is** and join them with **AND**.
   - **Is Valid Public IP Address**, which doesn't match local or private addresses
   - **Is Logged In Normal**
   - **Is User Admin Normal**
   - **Shield Session Parameter Value Matches**, with these values:
     - **Session Parameter**: **Session Token Duration (seconds)**, which is the token's age
     - **Match Type**: **Greater Than**
     - **Compare Parameter Value To**: `7200`
3. Under **Then**, select **User Session Rotate Auth Cookies**.
4. Enter a **Rule Name**, such as **Rotate Admin Session Tokens**, and a **Description**, such as **Rotate admin session tokens after 2 hours**.
5. Leave [**Automatically honour Shield Security PRO's existing whitelisting rules and exceptions**](/components/custom-rules/rules-builder-reference/#whitelisting-checkbox) ticked, so that Shield skips the rule for exempt requests, such as those from bypassed IPs. Tick the second checkbox to accept responsibility for the rule.
6. Select **Create New Rule** below the form.

The rule appears in **Configure → Custom Rules Manager**. To stop it, switch it off there under **Active**.

### Check that the rule works

Use a connection with a public IP address that isn't on [Shield's bypass list](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD). Otherwise Shield skips the rule.

Check that the built-in [**Idle Timeout**](/components/users-and-sessions/session-options/#Option-Idle-Timeout-kr7E6) is **Off** or longer than two hours, and that any rule you created from the [admin idle timeout recipe](/guides/rule-recipes/set-an-admin-idle-timeout/) is switched off. Otherwise you'll be signed out during the test. Restore anything you change afterwards.

1. Sign in as an administrator. Open **Investigate → User Sessions** and note the **Login time** for your session. Then close all wp-admin tabs, so that an open page doesn't trigger the rotation early. Keep the browser running.
2. More than two hours after signing in, open your site's home page in the same browser to trigger the rotation. Then open **User Sessions** again.

You should still be signed in, and **Login time** should be later than the time you noted. Shield shows the time of the last rotation there. If it hasn't changed, check your IP address, the rule's conditions and that the rule is switched on. If you're asked to log in when you open **User Sessions**, your home page may have been cached, so the rotation happened in wp-admin instead. This suggests the rule works but doesn't confirm it, because logging in also changes **Login time**. Repeat the test with a page that isn't cached.

If you lose access to your site, [follow the recovery guide](/guides/regain-access/check-who-can-restore-access/) and switch off the rule.
