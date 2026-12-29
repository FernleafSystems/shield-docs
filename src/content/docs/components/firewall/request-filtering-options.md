---
title: "Request filtering options"
---

There are 5 Firewall Blocking options that determine what data is checked on each page request. Depending on certain incompatibilities with other plugins, you may need to disable certain options to ensure maximum compatibility.

Recommendation: Turn on as many options here as you can. If you find an incompatibility or something stops working, uncheck 1 option at a time until you find the problem or [review the WP Activity Log](/components/logs/review-site-activity/). 

These options are located under the Shield main navigation menu > Configure > Attacks > **Firewall rules**.

[![Attacks configuration showing the enabled firewall rules.](/downloads/2bb4cce71c56471070f7.jpg)](/downloads/2bb4cce71c56471070f7.jpg)

Access to Web Application Firewall (WAF) options

<a id="Request-Firewall-blocking-options-explanations-xb-F5"></a>

## Request Firewall blocking options explanations

The following options help you to chose what kind of malicious data to scan for.

<a id="Option-Directory-Traversals-XVZgh"></a>

### Option: Directory Traversals

This option will block [directory traversal](/components/firewall/path-traversal-protection/) paths in application parameters (e.g. ../, ../../etc/passwd, etc).

There is typically no need for file paths that indicates attempts to move between directories on the filesystem. Be careful, as this might interfere with sites that publish content containing code snippets.

<a id="Option-SQL-Queries-wkn7Z"></a>

### Option: SQL Queries

This option will block sql in application parameters (e.g. union select, concat(, /\*\*/, ..), etc).

<a id="Option-Field-Truncation-FUZ43"></a>

### Option: Field Truncation

This option will block field truncation attacks in application parameters.

Much like file system traversals, you typically shouldn’t have SQL queries in data submitted to your site. This option will try to look for keywords and patterns associated with SQL queries.

<a id="Option-PHP-Code-dSzaB"></a>

### Option: PHP Code

This option will block any data that appears to try and include PHP files. It will probably block saving within the Plugin/Theme file editors.

Just like SQL, WordPress terms etc., you typically shouldn’t have PHP code in data submitted to your site. If you use the plugins/themes editor, this might trip the Firewall checks.

<a id="Option-Aggressive-Scan-jnY3T"></a>

### Option: Aggressive Scan

This option aggressively blocks data. It employs a set of aggressive rules to detect and block malicious data submitted to your site.

**Important**: Be careful with this option. It may cause an increase in false-positive firewall blocks.

<a id="Additional-Request-Firewall-Options-U_ZJ8"></a>

## Advanced Firewall options

<a id="Option-Whitelist-Parameters-sEzXj"></a>

### Option: Whitelist Parameters

Under Advanced options you can specify certain factors that completely by-pass all Firewall checking.

[Read more about this here.](/components/firewall/page-and-parameter-exceptions/)

For further reading on Shield's WAF, [read the blog article here](https://getshieldsecurity.com/blog/shield-security-plugin-part-3-firewall/).

<a id="Option-Send-Email-Report-uw80_"></a>

### Option: Firewall Blocks alert email

This option, is located under the Reports section > Reporting & Alerts Configuration > **Instant Alerts**. When enabled, it will send the administrators an email notifying them of a firewall block incident. 

[Read more about this option here.](/components/reports/alert-options/)

**Important**: Use this option with caution - if you get hit by automated bots you may send out too many emails and you could get blocked by your host.

For more information on how the Shield's Firewall works, [read the blog article here](https://getshieldsecurity.com/blog/shield-security-plugin-part-3-firewall/).
