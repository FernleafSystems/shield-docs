---
title: "Restrict logins by country"
---

This ShieldPRO example uses two rules. The first collects country data for public IP addresses. The second stops signed-out requests to `/wp-login.php` unless the IP's country code is `GB`. It also affects password resets and other actions on that path. It doesn't cover other login paths or requests that bypass Shield.

Watch the older ShieldPRO video [Login country restrictions](https://vimeo.com/908609951). Check the data source and test the rules below before using them on your site.

<a id="Restrict-Access-To-WordPress-Login-Page-Using-Geo-IP-Country-Data-Rule-YVn7E"></a>

## Restrict Access To WordPress Login Page Using Geo IP Country Data Rule Summary

**Missing or incorrect country data can lock you out.** Inverting a match for `GB` also rejects a request when Shield has no country code. If you need to allow unknown locations, don't use this rule. An IP's country can be inaccurate and doesn't prove where the user is.

Ask your host to confirm that Shield sees the visitor's public IP. If you use Cloudflare, check that only your trusted proxy can supply the country header. Otherwise, you'll need a developer or an integration to supply country data through the `shield/get_ip_geo_data` filter. Without a trusted source, stop here.

<a id="Setting-Up-Rules-Steps-Aimup"></a>

### Setting Up Rules Steps

Test on a staging site that uses the same country data source as your live site. Keep an administrator signed in and check [who can restore access](/guides/regain-access/check-who-can-restore-access/) before creating either rule. New rules activate immediately.

For each rule, open **Configure → Custom Rules Manager → Create New Rule**. Enter a distinct rule name and description, keep Shield's existing whitelisting rules and exceptions enabled, accept the responsibility warning and select **Create New Rule** to save.

**#1 Rule: Collect Geo IP data**

1. Under **If**, select **Is Valid Public IP Address**.
2. Under **Then**, select **Update IP Geo Data**. Tick **Use CloudFlare As Geo Data Source?** only if your host confirmed the Cloudflare setup. Save the rule.
3. Visit the site from known UK and non-UK public IPs. Make sure neither test IP nor the login path bypasses Shield. In **Investigate → WP Activity Log**, select a recorded IP address to open **Investigate IP**. Use **IP Lookup** to select each test IP. Under **Overview → IP Identity**, check **Country**. If the code is wrong or shows **Unknown** for either known location, resolve that before proceeding.

**#2 Rule: Restrict Access To WordPress Login Page from outside a specific country**

Under **If**, use **Add Another Condition** to join all four conditions with **AND**.

1. **Is Valid Public IP Address** — **As-Is**.
2. **Is Logged In Normal** — **Invert** to match signed-out visitors.
3. **Match Request Path** — **As-Is**. Set **Match Type** to **Equals** and **Path To Match** to `/wp-login.php`. Check the actual login path on your site. Case and trailing slashes matter. A query string doesn't change the path.
4. **Match Request Country Code** — enter `GB` in **Country Code** and select **Invert**.

Under **Then**, select **PHP Die**. Enter a **User Display Message** such as “Login is unavailable from this connection. Contact the site administrator.” Save the rule as **Prevent WP Login Access Outside GB** with a description of who it affects.

<a id="Ordering-Of-The-Rules-XdzxT"></a>

### Ordering Of The Rules

In **Custom Rules Manager**, put the collection rule above the restriction rule. Drag the rows to reorder them if needed. Ordering alone can't supply missing data.

Test signed out on staging without a bypass. Include a first visit from an IP that Shield hasn’t seen before, as Shield can reuse stored country data.

| Country for the test IP | Expected result at `/wp-login.php` |
| --- | --- |
| `GB` | The login form opens and you can sign in with a valid account. |
| Another country | The rule displays your message. |
| Unknown | The rule displays your message, even for a UK visitor. |

Check that other pages still open and signed-in users are unaffected by this rule. If you can't verify these results, switch off the restriction in **Custom Rules Manager** and leave it off the live site.

If the tests pass, keep an administrator signed in on the live site. Set up the collection rule there and verify the country codes before adding the restriction. Repeat the tests without a bypass and switch off the restriction if any result differs.

If you lose access, [follow the recovery guide](/guides/regain-access/check-who-can-restore-access/) and deactivate the restriction.

We also recommend you to read:

-   [What Is The Custom Rules Builder And How To Use it?](/components/custom-rules/create-a-custom-rule/) (+Video)
-   [A collection of examples for building your own custom security rules](/guides/rule-recipes/) (+Videos)
-   [A Complete Guide To The Shield's Custom Rules Builder](/components/custom-rules/rules-builder-reference/)
