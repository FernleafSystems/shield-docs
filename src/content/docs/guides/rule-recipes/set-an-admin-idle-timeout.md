---
title: "Set an admin idle timeout"
---

Shield's built-in [**Idle Timeout**](/components/users-and-sessions/session-options/#Option-Idle-Timeout-kr7E6) logs out every inactive user after the same number of hours. To reduce the risk that an admin session is misused, this recipe uses a [custom security rule](/components/custom-rules/create-a-custom-rule/) to log out administrators after 1 hour without activity. The built-in limit, if on, still applies to everyone.

Custom security rules need ShieldPRO.

The video [Idle admin timeout](https://vimeo.com/908557006) shows an older version of ShieldPRO. Use the steps below for the current version.

<a id="Logout-Idle-Admins-Rule-Summary-sdgun"></a>

## Logout Idle Admins Rule Summary

-   **IF** a request comes from a valid public IP address; and
-   the user is logged in; and
-   the user is an admin; and
-   the session has been idle for more than 1 hour; **THEN**
-   log out the current user session.

Shield checks this when the browser next contacts your site. An open WordPress admin page regularly contacts the site in the background, which counts as activity. An administrator who leaves one open may not be logged out.

<a id="Setting-Up-Rule-Steps-xoM45"></a>

### Setting Up Rule Steps

**Before you start**, check [how to regain access](/guides/regain-access/check-who-can-restore-access/) in case a mistake in the rule locks you out. The rule takes effect as soon as you save it, so try it on a staging site first if you have one.

1.  Open **Configure → Custom Rules Manager** and select **Create New Rule**.
2.  Under **If**, add these four conditions, selecting **Add Another Condition** before each new one. Leave each set to **As-Is** and join them with **AND**.
    -   **Is Valid Public IP Address**, so the rule won't log out administrators on local or private addresses
    -   **Is Logged In Normal**
    -   **Is User Admin Normal**
    -   **Shield Session Parameter Value Matches**, with these settings:
        -   **Session Parameter**: **Idle Interval (seconds)**
        -   **Match Type**: **Greater Than**
        -   **Compare Parameter Value To**: `3600` (1 hour). Enter the number only.
3.  Under **Then**, select **User Session Logout Current**.
4.  In **Rule Name**, enter "Logout Idle Admins".
5.  In **Description**, enter "Logout idle admins after 1hr".
6.  Leave the [whitelisting checkbox](/components/custom-rules/rules-builder-reference/#whitelisting-checkbox) ticked, so that Shield skips this rule for exempt requests, such as those from bypassed IPs. Then tick the box to accept responsibility for the rule.
7.  Select the **Create New Rule** button below the form.

The rule now appears in **Custom Rules Manager**, already switched on under **Active**.

<a id="Rule-Testing-lbt3Q"></a>

### Rule Testing

Test from a public IP address that isn't on [Shield's bypass list](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD). Check that the built-in **Idle Timeout** is **Off** or longer than 1 hour. Otherwise, it could be what logs you out. If you change it for the test, restore it afterwards.

1.  Log in as an admin.
2.  Close every tab that has your site open, but keep the browser running. Closing the browser can log you out even if the rule isn't working.
3.  Wait about 65 minutes without opening the site in that browser.
4.  Open your site's `/wp-admin/` address in the same browser.

You should see the WordPress login page instead of the dashboard. It doesn't say that your session was idle. If you use [**Hide Login**](/components/login-protection/behaviour-of-hidden-login-pages/), you'll see a 404 page, or the page you've chosen to redirect to. Log in again at your custom login address.

If you still see the dashboard, check that your IP address is public and not bypassed, and that no tab had the site open. Also check the rule's conditions and that it's switched on.

If the rule locks you out, follow [the recovery steps](/guides/regain-access/check-who-can-restore-access/). Once you're in, switch the rule off under **Active** in **Custom Rules Manager**.

For other examples, see [Custom rule recipes](/guides/rule-recipes/).
