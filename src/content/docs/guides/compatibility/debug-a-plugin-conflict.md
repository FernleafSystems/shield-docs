---
title: "Debug a plugin conflict"
---

Our security plugin is split up into several distinct and independently running areas/security zones. Each Security Zone does something different and with the huge array of WordPress plugins out there, you may find a conflict between what's running on your site, and our security plugin.

This doesn't mean anything is broken, the problem is just the sharing of data between plugins and how each plugin handles things differently.  Sometimes we can work around plugins, sometimes they can improve their code to work better with the plugin... it just depends.

<a id="How-to-debug-the-problemconflict-ZN62h"></a>

## How to debug the problem/conflict

If you find something isn't working on your site and you think it's relating to our security plugin here is what you need to do to debug it, and then report it with as much detail as you can::

Your goal here is to find each Security Zone and its associated option, that interferes with your problem.

1.  Ensure you're running the latest version of the plugin - upgrade if you're not. Do you still have the problem?
2.  Deactivate the security plugin and try to replicate the problem
3.  If the problem persists while our plugin deactivated, then the problem doesn't relate to our plugin.  If the problem disappears, go to step 3.
4.  Reactivate the security plugin.  Again, reproduce the problem with the plugin active.
5.  Make a note of all Security Zones currently active in the security plugin.
6.  Deactivate the all features of 1 of the currently active Security Zones - try again to reproduce the problem.  If you can reproduce it, you have found **a Security Zone** that could be the source of the problem.
7.  Reactivate the Security Zone's features you deactivated in step 6 and repeat steps 6 and 7 for all currently active Security Zones.  There may be more than 1 Security Zone interfering with your problem behaviour.
8.  For each Security Zone that you have found to be the source, go to the plugin settings for this Zone. Deactivate each sub-option in turn and try to reproduce the original problem.
    
    Once you find a particular option that, when deactivated, solves your original problem, make a note of it.
    
9.  When you have a list of these, please provide this and full details of your problem. The more specific you can be with this information, the faster and easier I can help solve the problem and identify if it's a bug with our plugin, or a bug with another plugin.

For the best place to start with your support ticket submission, please [follow this link here](https://getshieldsecurity.com/support/).

**Please note** that only [ShieldPRO members](https://getshieldsecurity.com/) will receive technical support.

<a id="Very-important-information-you-should-include-with-your-support-reques-kVc0i"></a>

### Very important information you should include with your support request

Please understand the more information you provide about what's happening, the better we can help.  "It doesn't work" helps in no way at all.

Here is some helpful information you should probably provide with your support request:

-   Does this problem happen while you're logged in as an Administrator user?
-   Have you white listed your IP? Have you white listed logged-in administrators?
-   Do you have more than 1 website and can you replicate the problem on more than 1 site?
-   What are all the Security Zones you have active at the moment?
-   Is this a WordPress site, or WPMS site?
-   Are you running other WordPress security plugins?
-   Does the problem occur when you temporarily disable your caching plugin or server-side cache?
-   If it's relating to logins, are you using WordPress login plugins that create new, customize, and/or modify your login forms?
-   Does this occur with certain themes? Have you tried changing themes or using one of WordPress's Twenty-Something themes?
