---
title: "Request filtering options"
---

The five **Firewall rules** control which suspicious patterns Shield looks for in the data sent to your site, such as URL variables and submitted form fields. When a value matches a rule that's turned on, Shield blocks the request and records a **Firewall Block** event in the [WP Activity Log](/components/logs/review-site-activity/). It also counts an offence against the IP address, and repeated offences can lead to an [automatic IP block](/components/ip-blocking/automatic-ip-blocking/).

**Recommendation**: Keep the three rules that are on by default. **PHP Code** and **Aggressive Rules** add more checks but are more likely to block genuine requests. If you turn them on, do it one at a time and check that your forms, editors and plugins still work. Use a staging site if you can, because your own blocked tests count as offences too and could get your IP address blocked. If something stops working, [find out which rule blocked the request](/components/firewall/understand-a-blocked-request/) before you turn anything off. You may only need [an exception for one parameter](#Option-Whitelist-Parameters-sEzXj).

Go to **Shield → Configure → Attacks → Firewall rules**. Select **Save changes** after changing them.

[![Firewall rules under Attacks, with Directory Traversals, SQL Queries and Field Truncation on, and PHP Code and Aggressive Rules off.](/downloads/69ea09e411610012949d.png)](/downloads/69ea09e411610012949d.png)

<a id="Request-Firewall-blocking-options-explanations-xb-F5"></a>
<a id="request-firewall-blocking-options-explanations"></a>

## What each rule blocks

<a id="Option-Directory-Traversals-XVZgh"></a>

### Option: Directory Traversals

On by default. Blocks [directory traversal](/components/firewall/path-traversal-protection/) paths in submitted data (e.g. `../`, `../../etc/passwd`).

Visitors typically have no need to send file paths that move between directories on the server. This rule might block genuine submissions that contain code snippets or file paths.

<a id="Option-SQL-Queries-wkn7Z"></a>

### Option: SQL Queries

On by default. Blocks patterns associated with SQL database queries (e.g. `union select`, `concat(`).

You typically shouldn’t have SQL queries in data submitted to your site.

<a id="Option-Field-Truncation-FUZ43"></a>

### Option: Field Truncation

On by default. Blocks values containing 49 or more spaces, tabs or line breaks in a row, or a hidden null character. Attackers can use these to make a database or application cut a value short.

<a id="Option-PHP-Code-dSzaB"></a>

### Option: PHP Code

Off by default. Blocks data containing code that tries to load PHP files (e.g. `include(...)`, `require(...)`). It doesn't look for other PHP code.

You typically shouldn’t have this kind of code in data submitted to your site. If you edit PHP code through a form in your WordPress dashboard, this option might block you from saving code that loads other files this way.

<a id="Option-Aggressive-Scan-jnY3T"></a>
<a id="option-aggressive-scan"></a>

### Option: Aggressive Rules

Off by default. Adds stricter checks for more kinds of suspicious data (e.g. `eval(`, `base64_`, `localhost`).

**Important**: This rule can block ordinary text. For example, it blocks three full stops in a row (`...`), which a visitor could type in a contact form.

<a id="Additional-Request-Firewall-Options-U_ZJ8"></a>

## Advanced Firewall options

<a id="Option-Whitelist-Parameters-sEzXj"></a>

### Option: Whitelist Parameters

If a rule blocks a genuine request, you can make Shield skip all firewall checks for the parameters (fields) you name on the pages you specify. It still checks everything else. This option is under **Configure → Attacks → Advanced options**.

See [how to add a page and parameter exception](/components/firewall/page-and-parameter-exceptions/#add-an-exception).

<a id="Option-Send-Email-Report-uw80_"></a>

### Option: Firewall Blocks alert email

Off by default. Shield can send an email to your **Report Email** each time the firewall blocks a request.

**Important**: Use this alert with caution. During a bot attack it can fill your inbox, and your host could block your site from sending email.

Go to **Reports → Reporting & Alerts Configuration → Email notifications** and find **Security Alerts**. Select **Customise alerts**, turn on **Firewall Blocks** and select **Save changes**.

See [how alert profiles affect the Firewall Blocks alert](/components/reports/alert-options/#how-the-firewall-blocks-option-works).

## Further reading

For more background, read the blog article on [how Shield's firewall works](https://getshieldsecurity.com/blog/shield-security-plugin-part-3-firewall/).
