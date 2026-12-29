---
title: "Page and parameter exceptions"
---

It’s possible to specify certain factors that completely by-pass all Firewall checking. In principle, you should not need to whitelist anything or anyone unless you have discovered a collision with another plugin.

This option is located under the Shield main navigation menu > Configure > Attacks > **Advanced options**.

[![Advanced options under Attacks highlight the firewall Whitelist Parameters field.](/downloads/f3a4ed969c9692c50da4.jpg)](/downloads/f3a4ed969c9692c50da4.jpg)

Access to Whitelist Parameters option field

<a id="Whitelist-Parameter-option-explanations-XxWpr"></a>

## Whitelist Parameter option explanations

The following option should be used sparingly and with caution since you never want to whitelist anyone, even yourself unless you really must.

<a id="Option-Whitelist-Parameters-ZtPpv"></a>

### Option: Whitelist Parameters

**How does the pages/parameters whitelist work?**

It is a comma-separated list of pages and parameters. A NEW LINE should be taken for each new page name and its associated parameters.

The first entry on each line (before the first comma) is the page name. The rest of the items on the line are the parameters.

The following are some simple examples to illustrate:

**edit.php, featured**

On the edit.php page, the parameter with the name ‘featured’ will be ignored.

**admin.php, url, param01, password**

Any parameters that are passed to the page ending in ‘admin.php’ with the names ‘url’, ‘param01’ and ‘password’ will be excluded from the firewall processing.

\*, url, param, password

Putting a star first means that these exclusions apply to all pages. So for every page that is accessed, all the parameters that are url, param and password will be ignored by the firewall.

Here're a few examples of the Firewall entries and what should be whitelisted (please also see the screenshot at the end of the page):

<a id="Example-1-Evujk"></a>

### Example #1

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "#(\`|&lt;|>|\[|\]|{|}|?)#". The offending request parameter was "&lt;?xml\_version" with a value of "abcdxxxxxxxxxxx".

The parameter to whitelist is "&lt;?xml\_version". So the rule would be:

**\*, &lt;?xml\_version**

Alternatively, you can go to Advanced options and turn off the "Aggressive Scan" option as that's the firewall rule being triggered.

<a id="Example-2-AlxgF"></a>

### Example #2

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "`https://testsite.com/`". The offending request parameter was "redirect" with a value of "abcdxxxxxxxx".

The parameter to whitelist is "redirect". So the rule would be:

**\*, redirect**

Alternatively, you can turn off the "Aggressive Scan" option as that's the firewall rule being triggered.

<a id="How-to-use--asterisks-ni7wa"></a>

### How to use \* (asterisks)

\* (asterisks) refers to _all pages_ and for example, you want to whitelist the parameters for all pages:

-   s
-   post\_type
-   shop\_view
-   add\_to\_wishlist

To achieve this, you use the following rule as each page (or asterisk) can only appear once:

**\*, s, post\_type, shop\_view, add\_to\_wishlist**

This will whitelist those 4 parameters for all pages. (see the screenshot below)

Another example is if you want to do this for 1 particular page, e.g.:

**posts.php, s, post\_type, shop\_view, add\_to\_wishlist**

**Important**: This is an advanced setting where you can by-pass the firewall for a given page such as ‘hello.php’, or by-pass the firewall for a given parameter sent to that page. This is useful where certain pages/plugins submit data that you always want to leave untouched by the firewall.

**Please note** that this is a place for whitelisting page request parameters only, and can't be used for whitelisting IP addresses. If you'd like to whitelist IPs, you can use [IP Management and Analysis tool here](/components/ip-blocking/investigate-ip-rules/).

For more information on how the Shield's Firewall works, [read the blog article here](https://getshieldsecurity.com/blog/shield-security-plugin-part-3-firewall/).

For examples of the Firewall entries in the WP Activity Log, how to interpret them and whitelist parameters, [read the article here](/components/firewall/review-firewall-log-entries/).
