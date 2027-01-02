---
title: "Session options"
---

Shield's session settings control how long users stay logged in to your WordPress site, and can help stop someone else using a stolen login session.

To change them, go to **Shield → Configure → Users → Sessions**. Select **Save changes** when you're done. Changed limits and locks also apply to users who are already logged in, except that a longer session lifetime only applies from their next login.

**Note**: The session limits and locks don't apply to requests from an [IP address whitelisted with Shield](/components/ip-blocking/scope-of-ip-exceptions/).

<a id="User-Session-Management-options-explanations-ahga8"></a>

## User Session Management options explanations

<a id="Option-Session-Lifetime-Override--sgvMY"></a>

### Option: Session Lifetime Override

This option sets the maximum number of days a login can last. After that, the user must log in again, even if they've been active.

You can choose 1, 2, 3, 7, 14 or 30 days. Default: 2 days.

**Note**: This option can shorten a WordPress login but can't extend it. The WordPress default is 2 days, or 14 days if the user checks the "Remember Me" box. For example, at Shield's default of 2 days, "Remember Me" logins end after 2 days instead of 14. At 7 days, logins without "Remember Me" still end after WordPress's 2 days.

<a id="Option-Idle-Timeout-kr7E6"></a>

### Option: Idle Timeout

This option sets how many hours a user can be inactive. After that, they're logged out the next time they return.

You can choose 1, 4, 12, 24 or 48 hours, or **Off**. Default: 48 hours.

The idle timeout can't be longer than the session lifetime. If it is, Shield reduces it to match when you save. For example, with a lifetime of 1 day, a 48-hour idle timeout becomes 24 hours.

**Note**: Any request the user's browser makes to your site counts as activity and delays the logout. This includes background (AJAX) requests from a window that's been left open.

After an idle logout, a user who returns to the WordPress admin area is asked to log in again. If they left an admin page open but it stopped making requests, for example because their computer was asleep, WordPress may show this message over the page:

[![Session expired dialog asking the user to log in again](/downloads/9afcc14b5d07603ce2ba.jpg)](/downloads/9afcc14b5d07603ce2ba.jpg)

<a id="Option-User-Session-Lock-555pj"></a>

### Option: User Session Lock

This option needs ShieldPRO. It helps stop someone else using a stolen login session. If a detail you've locked changes during a session, Shield ends that session and the user must log in again.

You can select more than one lock. None are selected by default:

-   **IP Address** - locks a user session to their original IP address.
-   **Browser** - locks a user session to their web browser, by comparing the browser's user agent.
-   **Hostname** - locks a user session to the domain name used to log in to the site.

Some everyday changes, such as a new IP address, can also log users out. [Choose which session locks to use](/components/users-and-sessions/session-locking/#How-the-User-Session-Lock-options-work-uD20h).

<a id="Options-UserAdmin-Login-Notification-Email-lgauX"></a>
<a id="options-useradmin-login-notification-email"></a>

### Option: User Login Notification Email

This option is on the same **Sessions** screen. It emails each user when a successful login occurs for their account. It's off by default.

A separate alert emails you when an administrator logs in. You'll find it under **Shield → Reports**.

[Set up either email and see when they're sent](/components/users-and-sessions/login-notifications/).

<a id="User-Sessions-Management-tool-yOsP5"></a>

### User Sessions Management tool

To see who is logged in now, go to **Shield → Investigate → User Sessions**. You can also [log users out](/components/users-and-sessions/manage-active-sessions/) from there.

<a id="Example-fp8i6"></a>
<a id="example"></a>

#### If someone else is logged in as you

Compare the IP address, browser details and login time in the table to find the session that isn't yours. Select it and click **Delete Selected** to log it out, then change your password.

Further reading:

-   [User Sessions – Who’s Logged Into My WordPress?](https://getshieldsecurity.com/blog/user-sessions-whos-logged-wordpress/)
