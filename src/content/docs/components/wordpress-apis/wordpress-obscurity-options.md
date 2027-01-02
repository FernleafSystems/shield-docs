---
title: "WordPress obscurity options"
---

Disable File Editing stops administrators editing plugin and theme files in the dashboard. Block Username Fishing makes usernames harder to find, and Clean WP Files deletes files that WordPress doesn't need.

**Note**: Obscurity means hiding details about your site from public view. It is not true security, so Block Username Fishing and Clean WP Files are optional. If your site uses **Plain** permalinks, read the warning under [Block Username Fishing](#Option-Block-Username-Fishing-pwvGg). Disable File Editing is different: we recommend keeping it on, so that someone who gets into an administrator account can't use the WordPress editors to add harmful code.

<a id="The-WordPress-Obscurity-options-explanations-yUMt-"></a>
<a id="the-wordpress-obscurity-options-explanations"></a>

<a id="Option-Disable-File-Editing-q1E1V"></a>

## Option: Disable File Editing

**Shield → Configure → Hardening → Admin file editing**. On by default.

It removes the option to directly edit plugin and theme files from within the WordPress admin area. Administrators using a [whitelisted IP](/components/ip-blocking/scope-of-ip-exceptions/) can still edit them. Apart from that exception, this option is equivalent to setting "DISALLOW\_FILE\_EDIT" to TRUE.

Read more about [disabling file editing](/components/wordpress-apis/disable-file-editing/).

<a id="Option-Block-Username-Fishing-pwvGg"></a>

## Option: Block Username Fishing

**Shield → Configure → Login → Password guessing**. On by default.

It blocks the ability to discover WordPress usernames based on author IDs. WordPress normally redirects an address such as `/?author=1` to that author's page, and the page's address often includes their username.

Shield blocks a request when the visitor isn't signed in and the URL has an `author` parameter whose value contains a digit. The visitor sees a block page. Shield records **Blocked: Author Fishing** in the [WP Activity Log](/components/logs/review-site-activity/) and adds 1 [offense](/components/ip-blocking/offence-limit/) to the visitor's IP address. Repeated offenses can lead to Shield blocking that address.

**Important**: If your WordPress permalinks are set to **Plain**, author page links use `?author=` and the author's ID. Visitors who aren't signed in can't open them, and each attempt counts as an offense. If visitors need those links, turn this option off.

This option doesn't block requests that Shield exempts, such as those from [whitelisted IPs](/components/ip-blocking/scope-of-ip-exceptions/). It also doesn't hide usernames that appear elsewhere, such as in author page addresses like `/author/name/`.

Read more about [blocking username fishing by author ID](https://getshieldsecurity.com/blog/block-username-fishing-using-author-ids-scans/) on our blog.

<a id="Option-Clean-WP-Files-VIUlJ"></a>

## Option: Clean WP Files

**Shield → Configure → Hardening → Admin file editing**. Off by default.

It deletes `wp-config-sample.php`, `readme.html` and `license.txt` from the main WordPress folder. Anyone who can open `readme.html` or `license.txt` in a browser can tell that your site runs WordPress. The cleanup process runs once each day, so it also removes these files if a WordPress update puts them back.
