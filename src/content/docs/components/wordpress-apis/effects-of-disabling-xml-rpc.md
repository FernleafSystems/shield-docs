---
title: "Effects of disabling XML-RPC"
---

XML-RPC lets apps and services outside your site use WordPress features, such as fetching or publishing posts. Turning on [Disable XML-RPC](/components/wordpress-apis/xml-rpc-and-rest-api-settings/) stops them from using these features through XML-RPC unless they're exempt from Shield's restrictions. This helps protect your whole site against password guessing through XML-RPC, but it can affect Jetpack, the WordPress mobile apps for Android and iOS, and other plugins or services.

Open **Configure → Attacks → XML-RPC and REST API** and check whether **Disable XML-RPC** is on or off. If it's on and your apps and services work, leave it on and stop here. Don't turn it off just to test. If a feature fails or the setting is off, use the steps below to find out whether your apps and services can work with it on.

## Before you test

Test with the feature you need, and repeat the same action each time. If that would take a payment or change live content, ask the provider for a safe way to test it. Don't keep retrying a failed connection, because repeated blocked requests can cause Shield to block the connecting IP address.

You'll need the connecting IP address to check whether Shield is blocking or exempting it. This is the address an app or service uses to contact your site. For an app on your phone or computer that connects directly to your site, search for "what is my IP" in a browser on the same device and network. For an online service, ask the provider for all the IP addresses it connects from.

## If Disable XML-RPC is already on

If a feature fails:

1. Note the error, the time and the connecting IP address. Ask the provider whether the feature needs XML-RPC and whether there's another way to connect.
2. In the [WP Activity Log](/components/logs/review-site-activity/), look for a **Blocked: XML-RPC** event at that time from the connecting IP address. A match means Shield blocked an XML-RPC request. A missing entry doesn't rule out a block.
3. [Check whether Shield is blocking the connecting IP address and why](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/#find-the-cause-as-an-administrator). A block may be intentional, so remove it only if that guide's checks show it's safe. If you remove it, test once. If the feature works, leave **Disable XML-RPC** on and stop here. If the address stays blocked, leave the setting on and go to step 6.
4. If there's another way to connect, use it and test once. If the feature works, leave **Disable XML-RPC** on and stop here.
5. If the feature needs XML-RPC and there's no alternative, review the risk with your site administrator or host before you turn **Disable XML-RPC** off, because this removes the protection for the whole site. If you turn it off, save and test once. If the feature works, stop here. If it fails, turn the setting back on and save.
6. If the feature still doesn't work, give the provider the error and time, and stop here.

## If Disable XML-RPC is off

1. Check for exemptions, and leave any you find in place:
   - **Path** — Check whether the [Request Path Whitelist](/components/ip-blocking/allow-request-paths/) covers `xmlrpc.php`, the path XML-RPC requests use. If it does, stop here. **Disable XML-RPC** won't block XML-RPC on that path even when it's on, so testing from any connection can't show whether a feature would work without the exemption.
   - **IP address** — Check whether the connecting IP address is on Shield's [bypass list](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD). If it is, **Disable XML-RPC** won't affect requests from that address, so a feature that needs XML-RPC would still appear to work. Test from a connection that isn't exempt if you can. If you can't, skip steps 2–4 for that feature.
2. Test each feature you need. If one already fails, **Disable XML-RPC** isn't the cause. [Check whether Shield is blocking the connecting IP address](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/#find-the-cause-as-an-administrator) and follow that guide if it is. If you safely remove a block, test once more. If the feature still doesn't work, give the provider the error and time. Continue only with the features that work.
3. Turn on **Disable XML-RPC**, select **Save changes** and test each of those features again. If they all still work, leave the setting on and stop here.
4. If a feature now fails, turn **Disable XML-RPC** off, save and test it once more. If it still fails, [check for an IP block](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/#find-the-cause-as-an-administrator) as in step 2.
   - **The feature works again** — Ask the provider whether it needs XML-RPC and whether there's another way to connect.
     - If it doesn't need XML-RPC, repeat step 3 once.
     - If it does but there's another way to connect, switch to that first, then repeat step 3 once.
     - If it needs XML-RPC and there's no alternative, leave the setting off if you need the feature.

     If the feature fails when you repeat step 3, turn the setting off, save, give the provider the error and time, and stop here.
   - **The feature still fails** — Leave the setting off, as it was before the test. Give the provider the error and time, and stop here.

For more information about the XML-RPC system, [read the blog article here](https://getshieldsecurity.com/blog/block-wordpress-xmlrpc/).
