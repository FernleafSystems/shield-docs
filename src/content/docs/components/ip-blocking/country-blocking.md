---
title: "Country blocking"
---

Shield has no setting to block visitors by country. With ShieldPRO, you can create custom rules that restrict access by country, but your site needs an external source of country data, such as Cloudflare. To do this for the WordPress login page, follow [Restrict logins by country](/guides/rule-recipes/restrict-logins-by-country/). Incorrect country data can lock you out, so read the guide's warnings first.

Country blocking relies on matching IP addresses to countries, which isn't entirely accurate. It can block genuine visitors and let unwanted ones through. That's why Shield doesn't have a country block list.

Instead, Shield's [automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) responds to what visitors do, not where they are. It counts offenses, such as failed logins, and temporarily blocks an IP address that reaches your limit.

If you don't have ShieldPRO or a source of country data, see our 2021 article on [other ways to block a country in WordPress](https://getshieldsecurity.com/blog/how-to-block-a-country-in-wordpress/). Check that any plugin it mentions is still maintained before you install it.
