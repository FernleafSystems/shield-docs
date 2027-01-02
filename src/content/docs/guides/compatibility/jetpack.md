---
title: "Jetpack"
---

You can use Jetpack and Shield on the same site, but use only one of them to limit logins.

Jetpack's Login protection blocks repeated failed logins. Older versions called it **Protect** or **Brute force protection**. Shield's [login settings](/components/login-protection/login-security-overview/) also limit login attempts. With both on, either plugin could lock someone out, and changing the settings in one won't clear a block made by the other.

- **To use Shield's limits** - [Turn off Jetpack's Login protection](https://jetpack.com/support/protect/).
- **To use Jetpack's limits** - In Shield, go to **Configure → Login**. Set [**Login Cooldown Period**](/components/login-protection/login-cooldown/) to 0, set [**Failed Login** and **Invalid Usernames**](/components/bot-detection/login-bots/) to **Activity Log Only**, then select **Save changes**. [Shield's bot checks](/components/login-protection/protected-forms/) can stay on, but repeated failed checks can still get an IP address blocked.

<a id="-JetPack-Sharing-is-getting-blocked-LlIa4"></a>

## **JetPack Sharing is getting blocked**

Jetpack [uses XML-RPC and the REST API](https://jetpack.com/support/fixing-jetpack-connection-issues/) to communicate with your site. Two Shield settings under **Configure → Attacks → [XML-RPC and REST API](/components/wordpress-apis/xml-rpc-and-rest-api-settings/)** can block those requests. Both are off by default. When turned on:

- **Anonymous Rest API** blocks REST API requests from anyone who isn't signed in.
- **Disable XML-RPC** blocks XML-RPC requests.

If Jetpack or its sharing feature can't connect, find out what was blocked before you change anything:

1. Note the time and try to connect once. Repeated blocked XML-RPC requests can lead Shield to block the IP address that Jetpack connects from.
2. Open **Investigate → [WP Activity Log](/components/logs/review-site-activity/)** and look for these events at that time:
   - **Blocked: Anonymous REST API** - The message names the blocked namespace. If it's `jetpack` or `wpcom` and isn't in [**Rest API Exclusions**](/components/wordpress-apis/xml-rpc-and-rest-api-settings/#check-rest-api-exclusions), add it on its own line and select **Save changes**. Shield then allows requests to that name but still blocks others, so you can leave **Anonymous Rest API** on. Don't add any other name unless Jetpack's support confirms that Jetpack needs it.
   - **Blocked: XML-RPC** - Bots use XML-RPC too, so check that the entry's IP address is in [Jetpack's published ranges](https://jetpack.com/support/how-to-add-jetpack-ips-allowlist/). If it is, [allow Jetpack to use XML-RPC](#allow-jetpack-to-use-xml-rpc), then continue with step 3. If it isn't, ignore the entry.

   If you made no change, go to step 4.
3. Try to connect again. If it fails, check the log for new events:
   - **The event you made a change for** - Undo that change. For XML-RPC, count only entries from Jetpack's published ranges.
   - **A different event or namespace** - Repeat step 2 for it.

   If there's nothing else to fix, go to step 4.
4. In **Investigate → [IP Rules](/components/ip-blocking/investigate-ip-rules/)**, check whether any address in [Jetpack's published ranges](https://jetpack.com/support/how-to-add-jetpack-ips-allowlist/) is blocked. Search for the first part of each range. For example, for `192.0.64.0/18`, search for `192.0.` and look for addresses from `192.0.64.0` to `192.0.127.255`. If one is blocked, [find the cause and clear the block](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/#find-the-cause-as-an-administrator), then try to connect again. If none is, or Jetpack still can't connect, follow [Jetpack's connection guide](https://jetpack.com/support/fixing-jetpack-connection-issues/).

### Allow Jetpack to use XML-RPC

- **Keep XML-RPC blocked for everyone else** - [Whitelist Jetpack's published IP ranges](/components/ip-blocking/investigate-ip-rules/#How-to-add-IP-to-the-bypasswhitelist-WS8Xt) in Shield and leave **Disable XML-RPC** on. This [lifts most of Shield's restrictions](/components/ip-blocking/scope-of-ip-exceptions/) for those addresses, not just the XML-RPC one. Jetpack can change its ranges, so check them again if the connection later fails.
- **Allow XML-RPC for everyone** - Turn **Disable XML-RPC** off and select **Save changes**. This [removes the protection for the whole site](/components/wordpress-apis/effects-of-disabling-xml-rpc/), so use it only if you can't whitelist the ranges.
