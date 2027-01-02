---
title: WP Umbrella
---
You can use WP Umbrella with Shield. There's no Shield setting to turn on, and you don't need ShieldPRO. You only need to make changes if WP Umbrella is blocked, or before you turn on Site Lockdown.

[Site Lockdown](/components/tools/site-lockdown/) blocks WP Umbrella unless you [whitelist its addresses](/components/ip-blocking/investigate-ip-rules/#How-to-add-IP-to-the-bypasswhitelist-WS8Xt) first. Add the [published IP addresses](https://wp-umbrella.com/communication-with-our-service/) for its main connection and any other WP Umbrella services you use. They can change, so keep your whitelist up to date.

Shield is designed to exempt WP Umbrella from IP blocks, firewall rules and rate limits. **However, its list of WP Umbrella's IP addresses is out of date.** When we checked on 1 January 2027, it had none of the current ones, so Shield checks WP Umbrella's requests like any visitor's. This doesn't mean they'll be blocked.

## If WP Umbrella is blocked

1. Open **Shield → Investigate → [Web Request Log](/components/logs/review-http-requests/)** and find the request at the time WP Umbrella reported the problem. If there are several, look for one from an address on [WP Umbrella's published lists](https://wp-umbrella.com/communication-with-our-service/). Note its IP address and response code. If there's no matching request, ask your host whether their firewall blocked it.
2. Check that the address is on one of the [IP address lists WP Umbrella publishes](https://wp-umbrella.com/communication-with-our-service/). There's a separate list for each service, such as its main connection, uptime monitoring and broken link checker. If it isn't on any of them, don't whitelist it. Ask WP Umbrella's support team about it.
3. In **Shield → Investigate → [WP Activity Log](/components/logs/review-site-activity/)**, look for **Blocked: Anonymous REST API** from that address at the same time.
4. Apply the fix that matches:
   - **If you find it**, add `wp-umbrella` to your [**Rest API Exclusions**](/components/wordpress-apis/xml-rpc-and-rest-api-settings/#Option-Rest-API-Exclusions--u6g-W). Shield's **Anonymous Rest API** setting blocks requests that aren't logged in, even from whitelisted addresses, so whitelisting won't help. The exclusion lets anyone, not just WP Umbrella, send signed-out requests to the `wp-umbrella` part of your site's REST API.
   - **If you don't, but the response code is 503**, Shield may have shown its block page. [Whitelist the address](/components/ip-blocking/investigate-ip-rules/#How-to-add-IP-to-the-bypasswhitelist-WS8Xt) and the others on the list where you found it. WP Umbrella can connect from any of them. The lists can change, so check them from time to time and update your whitelist to match.
   - **If neither applies**, Shield probably didn't block the request. Ask WP Umbrella's support team about it.
5. After applying a fix, try the same action in WP Umbrella again. If it's still blocked, [contact our support team](/start-here/getting-help/contact-shieldpro-support/).
