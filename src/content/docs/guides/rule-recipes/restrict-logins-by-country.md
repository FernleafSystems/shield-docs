---
title: "Restrict logins by country"
---

This ShieldPRO example uses two rules. The first collects country data for public IP addresses. The second stops signed-out visitors with public IPs from opening `/wp-login.php` unless Shield identifies their IP as belonging to the allowed country. It also affects password resets and other actions on that path. This recipe doesn't support custom login URLs, such as those set with [**Hide Login**](/components/login-protection/hide-the-login-page/). It also doesn't cover other login paths or requests that bypass Shield.

Watch the older ShieldPRO video [Login country restrictions](https://vimeo.com/908609951). Check the data source and test the rules below before using them on your site.

<a id="Restrict-Access-To-WordPress-Login-Page-Using-Geo-IP-Country-Data-Rule-YVn7E"></a>

<a id="restrict-access-to-wordpress-login-page-using-geo-ip-country-data-rule-summary"></a>

## Before you create the rules

**Missing or incorrect country data can lock you out.** If Shield can't identify the IP's country, the rule blocks access to the login page even from the allowed country. If you need to allow unknown locations, don't use this rule. An IP's country can be inaccurate and doesn't prove where the user is.

These rules need an external source of country data. Ask your host to confirm that [Shield detects the visitor's public IP](/components/general-settings/visitor-ip-detection/).

- **Cloudflare.** Ask your host to confirm that your site accepts the `CF-IPCountry` header only from Cloudflare. Otherwise visitors could supply their own country code.
- **Other sources.** You'll need a developer or an integration to provide the country code through the `shield/get_ip_geo_data` filter.

Without a trusted source, stop here.

You'll also need three public IPs for testing: two in the allowed country and one outside it. One of the allowed-country IPs must be new to Shield. Don't visit your staging or live site from it until you test a first visit there.

<a id="Setting-Up-Rules-Steps-Aimup"></a>

## Setting Up Rules Steps

Test on a staging site that uses the same country data source as your live site. Keep an administrator signed in. The restriction doesn't affect signed-in users, so they can switch it off in **Custom Rules Manager** if it blocks the login page. Check [who can restore access](/guides/regain-access/check-who-can-restore-access/) before creating either rule. New rules activate immediately.

For each rule, open **Configure → Custom Rules Manager → Create New Rule**. Enter a distinct rule name and description. Leave [**Automatically honour Shield Security PRO's existing whitelisting rules and exceptions**](/components/custom-rules/rules-builder-reference/#whitelisting-checkbox) selected so that Shield skips the rule for requests it already exempts, such as those from bypassed IPs. Accept the responsibility warning.

**#1 Rule: Collect Geo IP data**

1. Under **If**, select **Is Valid Public IP Address**.
2. Under **Then**, select **Update IP Geo Data**. Tick **Use CloudFlare As Geo Data Source?** only if your host confirmed the Cloudflare setup. Select **Create New Rule** to save and activate it.
3. Use the other two test IPs, one in the country you want to allow and one outside it. Check that neither is on [Shield's bypass list](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD) and that the [Request Path Whitelist](/components/ip-blocking/allow-request-paths/) doesn't cover the login path. Shield skips these rules for exempt requests.
4. Visit the login page from both IPs. In **Investigate → WP Activity Log**, select a recorded IP address to open **Investigate IP**. Use **IP Lookup** to select each test IP. Under **Overview → IP Identity**, check **Country**. If the code is wrong or shows **Unknown** for either test IP, ask your host or developer to check the country data before proceeding.

**#2 Rule: Restrict Access To WordPress Login Page from outside a specific country**

Under **If**, use **Add Another Condition** to join all four conditions with **AND**.

1. **Is Valid Public IP Address** — **As-Is**.
2. **Is Logged In Normal** — **Invert** to match signed-out visitors.
3. **Match Request Path** — **As-Is**. Set **Match Type** to **Equals** and **Path To Match** to `/wp-login.php`. If WordPress is in a subfolder, include it, for example `/wordpress/wp-login.php`. Case matters. Leave out any query string.
4. **Match Request Country Code** — in **Country Code (ISO 3166-1 alpha-2)**, enter `GB` to allow the United Kingdom. For another country, enter its two-letter ISO code in uppercase instead. Select **Invert** so the rule stops requests that don't match the allowed code.

Under **Then**, select **PHP Die**. Enter a **User Display Message** such as “Login is unavailable from this connection. Contact the site administrator.” Name the rule for the country you chose, for example **Prevent WP Login Access Outside GB**, and describe who it affects. **Don't save yet.** Shield automatically keeps the unsaved rule as a temporary draft.

<a id="Ordering-Of-The-Rules-XdzxT"></a>

### Ordering Of The Rules

1. Open **Custom Rules Manager** in another tab. Find the [restriction rule's draft](/components/custom-rules/rules-builder-reference/#what-should-i-know-about-draft-rules) with blank **Details** and a disabled **Active** switch. If it isn't there, it may have expired. Reload the builder, enter the rule again and repeat this step.
2. Make sure the collection rule is above the draft so Shield checks the country code after collecting it. Drag the rows to reorder them if needed.
3. Back in the builder, check that **Country Code** matches the country you want to allow. Select **Create New Rule** to activate the restriction.

Test the login page signed out on staging from both IPs. Shield can reuse stored country data, so also test a first visit from the allowed-country IP you kept unused, after checking that it isn't on the bypass list. The login form should open. This confirms that Shield collects the country before the restriction checks it.

The **Unknown** row is explanatory. You don't need to reproduce it.

| Country for the test IP | Expected result at `/wp-login.php` |
| --- | --- |
| Allowed country | The login form opens and you can sign in with a valid account. |
| Another country | The rule displays your message. |
| Unknown | The rule displays your message, even for a visitor in the allowed country. |

Check that other pages still open and signed-in users are unaffected by this rule. If you can't verify these results, switch off the restriction in **Custom Rules Manager** and leave it off the live site.

If the tests pass, keep an administrator signed in on the live site. Confirm that the three test IPs and login path aren't exempt there. Set up the collection rule and verify the country codes from the same two IPs as on staging before adding the restriction. Keep the third IP unused until the first-visit test. Check the order before activation, then repeat the tests. Switch off the restriction if any result differs or you can't verify it.

If you lose access, [follow the recovery guide](/guides/regain-access/check-who-can-restore-access/) and deactivate the restriction.

We also recommend you to read:

-   [What Is The Custom Rules Builder And How To Use it?](/components/custom-rules/create-a-custom-rule/) (+Video)
-   [A collection of examples for building your own custom security rules](/guides/rule-recipes/) (+Videos)
-   [A Complete Guide To The Shield's Custom Rules Builder](/components/custom-rules/rules-builder-reference/)
