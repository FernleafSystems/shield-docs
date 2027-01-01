---
title: "Allow request paths"
---

ShieldPRO's **Request Path Whitelist** can bypass IP blocking and other checks, including login verification. Use it only if every request covered by the exception can safely skip those checks. Never add admin or login paths.

If a single form field triggers a firewall rule, try a [page and parameter exception](/components/firewall/page-and-parameter-exceptions/) for that field first.

<a id="All-Path-Entries-Are-Exact-Comparisons-U2zK7"></a>
<a id="all-path-entries-are-exact-comparisons"></a>
<a id="You-May-Use-The-Wildcard-Character--To-Match-Multiple-Characters-Z3gsg"></a>
<a id="you-may-use-the-wildcard-character--to-match-multiple-characters"></a>
<a id="All-Path-Entries-Are-Treated-As-Case-Insensitive-gh44h"></a>
<a id="all-path-entries-are-treated-as-case-insensitive"></a>

## Check which paths the entry can cover

In Shield 22.6, an entry can match the start of a request path even without a wildcard. For example, `/orders/` also matches `/orders/history/` and `/Orders/History/`. Matching ignores case. An asterisk (`*`) can match multiple characters, including slashes.

<a id="There-Is-No-Automatic-Adjustment-for-Trailing-Slash-vHQBo"></a>
<a id="there-is-no-automatic-adjustment-for-trailing-slash-"></a>
<a id="All-Whitelist-Entries-Are-Matched-Only-Against-The-Path-NOT-The-Query-LcF7R"></a>
<a id="all-whitelist-entries-are-matched-only-against-the-path-not-the-query-string"></a>

The trailing slash matters. `/orders/` doesn't match `/orders`. Removing the slash extends the exception to paths such as `/orders-export/`. A query string such as `?view=summary` can't narrow the match. If you need to allow only one exact route, avoid a path exception.

<a id="All-Whitelist-Entries-Are-Tested-Against-Your-WP--Home-Page-URL-r59Of"></a>
<a id="all-whitelist-entries-are-tested-against-your-wp--home-page-url"></a>
<a id="test-the-exception-on-a-staging-site"></a>

## Add and test a path

1. On a staging site, reproduce the problem from an IP address that isn't on the bypass list. If Shield's admin pages say your IP is whitelisted, it's on that list, so use another connection. Check how Shield handles the intended request, a child path and a similarly named path.
2. Open **Configure → Attacks → Advanced options**. Under **Automatic IP blocking**, enter the narrowest path on its own line in **Request Path Whitelist**. Select **Save changes**.

   [![Request Path Whitelist field in the advanced settings for Attacks.](/downloads/0d729ef03ffa0d2330f7.jpg)](/downloads/0d729ef03ffa0d2330f7.jpg)

3. Reopen the list to check what Shield saved. Shield filters out entries that match the home page.
4. Repeat the same checks. Confirm that the intended action works and other routes still have the protection they need. If you can't confirm both, remove the entry, save and leave it off the live site. Repeat the change and checks on the live site only if both checks pass on staging.
