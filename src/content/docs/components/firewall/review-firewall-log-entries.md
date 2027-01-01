---
title: "Review firewall log entries"
---

Shield's [Firewall](/components/firewall/firewall-overview/) is designed to analyse data sent to your WordPress website and block any requests that appear to be malicious. It also tests [GET and POST](/components/firewall/firewall-overview/).

The [5 Request Firewall blocking options](/components/firewall/request-filtering-options/) determine which patterns Shield checks for in request data.

The options are as follows:

-   **Directory Traversals** - Blocks directory traversal paths in application parameters (e.g. ../, ../../etc/passwd, etc).
-   **SQL Queries** - Checks for SQL patterns such as `union select` or `concat(`.
-   **Field Truncation** - Blocks field truncation attacks in application parameters.
-   **PHP Code** - Checks for patterns that look like PHP file includes. A legitimate save in a PHP file editor can trigger this check if Shield scans the submitted field.
-   **Aggressive Rules** - Checks for additional patterns that can also occur in legitimate submissions.

    **Important**: This option may increase false-positive firewall blocks.

1. Open **Investigate → [WP Activity Log](/components/logs/review-site-activity/)** and search for `firewall`. Find a **Firewall Block** event at the time of the request and check the IP address.
2. Open **Meta** to check the request path. Note the rule, pattern, parameter name and value in the event message. If it names a custom rule and lists `path` as the parameter, review that rule in **Custom Rules Manager**.
3. **Leave unexplained requests blocked.** If a known action fails, repeat it safely on staging without a Shield bypass and check for a matching event. Don't replay suspicious input from the log.
4. Only consider a [page and parameter exception](/components/firewall/page-and-parameter-exceptions/) for a confirmed false positive in a built-in check. Find **Whitelist Parameters** under **Configure → Attacks → Advanced options**. [Example #5](#Example-5-OneQb) shows how to add, test and remove an exception.

[![Advanced options under Attacks highlight the firewall Whitelist Parameters field.](/downloads/f3a4ed969c9692c50da4.jpg)](/downloads/f3a4ed969c9692c50da4.jpg)

Access to Whitelist Parameters option field

<a id="How-to-interpret-Firewall-entry-in-the-WP-Activity-Log-and-whitelist-p-KyELA"></a>

## How to interpret Firewall entry in the WP Activity Log and whitelist parameters

These examples include older log entries and masked values. The patterns shown may differ from those in your version. In Shield 22.6, **Aggressive Scan** is called **Aggressive Rules**.

<a id="Example-1-0q0uJ"></a>

### Example #1

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "#(\`|&lt;|>|\[|\]|{|}|?)#". The offending request parameter was "&lt;?xml\_version" with a value of "abcdxxxxxxxxxxx".

The parameter name is `<?xml_version`. A name alone isn't a reason to exclude it. Check which form, if any, submitted it.

<a id="Example-2-wR8rO"></a>

### Example #2

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "`https://testsite.com/`". The offending request parameter was "redirect" with a value of "abcdxxxxxxxx".

Check whether the action should send a `redirect` field and where it should lead. Leave an unexpected redirect blocked.

<a id="Example-3-zeZK3"></a>

### Example #3

Request blocked by firewall rule: Directory Traversals. Rule pattern detected: "#etc/passwd#i". The offending request parameter was "test-beta-19x" with a value of "../../../../etc/passwd".

Leave this unexplained request blocked. The value looks like an attempt to read a system file. Keep **Directory Traversals** enabled.

<a id="Example-4-GW678"></a>

### Example #4

Request blocked by firewall rule: PHP Code. Rule pattern detected: "abcdxxx". The offending request parameter was "page" with a value of "abcdxxxxxxxx".

Many requests use a field called `page`. Check the path and action before drawing conclusions from this masked value. Don't exclude `page` across the site.

<a id="Example-5-OneQb"></a>

### Example #5

Request blocked by firewall rule: PHP Code. Rule pattern detected: "abcdxxx". The offending request parameter was "test-field-input-url\_7" with a value of "abcdxxxxxxxx".

Suppose you reproduce a legitimate form submission to `/contact/` and confirm that only `test-field-input-url_7` needs an exception. Put the request path first, then a comma and the parameter name. Check the scope before saving.

```
/contact/, test-field-input-url_7
```

Shield looks for the page text anywhere in the request path, with matching case. This also covers `/contact/thanks/` and `/shop/contact/`. The field name must match in full, ignoring case. Shield skips firewall checks for all values of that field on matching paths.

1. If that scope is appropriate, add the path and field for your form on a new line in **Whitelist Parameters**. Keep existing entries and select **Save changes**.
2. Repeat the original action and check the log. Confirm the form works and that other paths still have the protection they need.
3. If the exception is too broad or doesn't fix the problem, remove it and save again.

<a id="Example-6-fi2yX"></a>

### Example #6

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "abcdxxx". The offending request parameter was "customized" with a value of "{"old\_sidebars\_widgets\_data":{"wp\_inactive\_widgets":\[\],"sidebar-1":\["search-2","recent-posts-2","recent-comments-2","archives-2","categories-2","meta-2"\],"sidebar-2":\[\],"sidebar-3":\[\]}}".

Shield 22.6 already excludes `customized` from its built-in parameter checks. If you see this older example in a log, check the event date and Shield version before changing anything.

<a id="How-to-use-asterisk-oAXOV"></a>

## How to use asterisk

An asterisk (`*`) in the first position extends the exception to every page. For example, `*, s, post_type, shop_view, add_to_wishlist` would skip checks for all four fields across the site. Using `posts.php, s, post_type, shop_view, add_to_wishlist` limits that scope to paths containing `posts.php`.

Avoid site-wide exceptions for a problem with a single form.
