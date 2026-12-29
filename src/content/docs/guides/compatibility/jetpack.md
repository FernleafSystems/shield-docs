---
title: "Jetpack"
---

JetPack does a lot of things, so it's easily likely to interfere or conflict with a lot of plugins.

There is a known conflict between the Shield's [Users Protection feature](/components/users-and-sessions/user-protection-overview/) and JetPack's '**Protect**' option. 

You cannot use both at the same time and may face lock outs.

Also, there is a conflict between JetPack Brute Force Module and Shield's [Login Protection Zone](/components/login-protection/login-security-overview/).

<a id="-JetPack-Sharing-is-getting-blocked-LlIa4"></a>

## **JetPack Sharing is getting blocked**

If JetPack Sharing is getting blocked when it tries to connect, you can unblock it through the Firewall Zone and [turn "Anonymous Rest API" option off.](/components/wordpress-apis/xml-rpc-and-rest-api-settings/) 

If the problem still remains, turn "Disable XML-RPC" option off.

For more information about these Firewall Zone options, [read the article here](/components/wordpress-apis/xml-rpc-and-rest-api-settings/).
