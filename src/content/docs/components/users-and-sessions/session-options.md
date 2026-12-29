---
title: "Session options"
---

User Session Management feature allows you to better control user sessions on your WordPress site and expire idle sessions and prevent account hijacking and sharing. 

It's composed of the following options:

-   **User Session Management** (Session Hijacking Protection)
    
    (under Login Protection)
    
-   [**User/Admin Login Notification Email**](/components/users-and-sessions/login-notifications/)
-   [**User Sessions Management tool**](/components/users-and-sessions/manage-active-sessions/)
    
    (under Investigate)
    

<a id="User-Session-Management-options-explanations-ahga8"></a>

## User Session Management options explanations

<a id="Option-Session-Lifetime-Override--sgvMY"></a>

### Option: Session Lifetime Override

This option can be found under the [Login Protection feature](/components/login-protection/login-security-overview/) and helps you to specify how many days after login to automatically force re-login. 

**Note**: WordPress default is 2 days, or 14 days if you check the "Remember Me" box.

This cannot be less than "1". Default: "2".

<a id="Option-Idle-Timeout-kr7E6"></a>

### Option: Idle Timeout

This option is also a part of the Login Protection feature and helps you to specify how many hours after inactivity to automatically logout user.

If the user is inactive for the number of hours specified, they will be forcefully logged out next time they return.

Set to "0" to turn off this option.

**Note**: If the user has any browser activity whatsoever, this will affect their automatic logouts e.g. if they leave their browser window open and there are any background (AJAX) requests to the site, this will count as activity.

This is what users get when they:

**1) Close the browser window of the site**

[![WordPress login notice asking the user to sign in again after an idle session.](/downloads/47ac33872ea5c9d03a71.jpg)](/downloads/47ac33872ea5c9d03a71.jpg)

**2) Leave the browser window of the site opened and there's no a background requests to the site**

[![Session expired dialog asking the user to log in again](/downloads/9afcc14b5d07603ce2ba.jpg)](/downloads/9afcc14b5d07603ce2ba.jpg)

<a id="Option-User-Session-Lock-555pj"></a>

### Option: User Session Lock

A part of the Login Protection feature, [User Session Lock options](/components/users-and-sessions/session-locking/) help you to improve the protection of user sessions against theft and unauthorized access. By configuring the session locks options, you can significantly reduce the risk of user session hijacking.

There are 3 options for locking a WordPress user session:

1.  **IP Address** \- locks a user session to their original IP address.
2.  **Browser** - locks a user session to their web browser. The browser's "useragent" is used to determine the browser.
3.  **Hostname** \-  locks a user session to the original request hostname.

The all above detailed User Session Management options are located under the main Shield sidebar menu > Configure > Login > click Configure next to **Session Hijacking Protection** component.

[![Session Hijacking Protection settings for lifetime, idle timeout and session locking](/downloads/a544b6fbc18fc8418a77.jpg)](/downloads/a544b6fbc18fc8418a77.jpg)

Access to Session Hijacking Protection options

<a id="Options-UserAdmin-Login-Notification-Email-lgauX"></a>

### Options: User/Admin Login Notification Email

You can be notified by email every time an administrator user logs into your WordPress site.

Also, a notification can be sent to each user when a successful login occurs for their account.

[Read more about these options here](/components/users-and-sessions/login-notifications/).

<a id="User-Sessions-Management-tool-yOsP5"></a>

### User Sessions Management tool

[User Sessions Management tool](/components/users-and-sessions/manage-active-sessions/) can be found under the Tools menu.

You can use it to view and manage details of current user sessions on the site.

<a id="Example-fp8i6"></a>

#### **Example**

Let’s say you’re an administrator of a site, and you see that somehow, some way, someone else is logged into the site under your administrator username in another location – you can immediately take action against this.  Without being able to see currently active sessions, you are blind. User sessions simply give you a view on to who is on your site and where they are.

We also recommend you to read

-   [User Sessions – Who’s Logged Into My WordPress?](https://getshieldsecurity.com/blog/user-sessions-whos-logged-wordpress/)
