---
title: "Review firewall log entries"
---

Shield's [Firewall](/components/firewall/firewall-overview/) is designed to analyse data sent to your WordPress website and block any requests that appear to be malicious. It also tests [GET and POST](/components/firewall/firewall-overview/).

There are [5 Request Firewall blocking options](/components/firewall/request-filtering-options/) that determine what data is checked on each page request. Depending on certain incompatibilities with other plugins, you may need to disable certain options to ensure maximum compatibility, or to whitelist parameters.

The options are as follows:

-   **Directory Traversals** - Blocks directory traversal paths in application parameters (e.g. ../, ../../etc/passwd, etc).
-   **SQL Queries** - Blocks sql in application parameters (e.g. union select, concat(, /\*\*/, ..), etc).
-   **Field Truncation** - Blocks field truncation attacks in application parameters.
-   **PHP Code** - Blocks any data that appears to try and include PHP files. It will probably block saving within the Plugin/Theme file editors.
-   **Aggressive Scan** - Aggressively blocks data. It employs a set of aggressive rules to detect and block malicious data submitted to your site.
    
    **Important**: Be careful with this option. It may cause an increase in false-positive firewall blocks.
    

When Firewall blocks something on your site, the first thing to do is to go to your [WP Activity Log](/components/logs/review-site-activity/) and filter for Firewall entries. It'll tell you the exact offending parameter you need to whitelist.

Once you find the Firewall entries (what's triggering the block), use the Whitelist Parameters option field to [whitelist parameters](/components/firewall/page-and-parameter-exceptions/) that's getting blocked.

This option is located under the Shield main navigation menu > Configure > Attacks > **Advanced options**.

[![Advanced options under Attacks highlight the firewall Whitelist Parameters field.](/downloads/f3a4ed969c9692c50da4.jpg)](/downloads/f3a4ed969c9692c50da4.jpg)

Access to Whitelist Parameters option field

<a id="How-to-interpret-Firewall-entry-in-the-WP-Activity-Log-and-whitelist-p-KyELA"></a>

## How to interpret Firewall entry in the WP Activity Log and whitelist parameters

Here're a few examples of the Firewall entries and what should be whitelisted (please also see the screenshots at the end of the article).

<a id="Example-1-0q0uJ"></a>

### Example #1

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "#(\`|&lt;|>|\[|\]|{|}|?)#". The offending request parameter was "&lt;?xml\_version" with a value of "abcdxxxxxxxxxxx".

The parameter to whitelist is "&lt;?xml\_version". So the rule would be:

**\*, &lt;?xml\_version**

Alternatively, you can turn off the "Aggressive Scan" option as that's the firewall rule being triggered.

<a id="Example-2-wR8rO"></a>

### Example #2

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "`https://testsite.com/`". The offending request parameter was "redirect" with a value of "abcdxxxxxxxx".

The parameter to whitelist is "redirect". So the rule would be:

**\*, redirect**

Alternatively, you can turn off the "Aggressive Scan" option as that's the firewall rule being triggered.

<a id="Example-3-zeZK3"></a>

### Example #3

Request blocked by firewall rule: Directory Traversals. Rule pattern detected: "#etc/passwd#i". The offending request parameter was "test-beta-19x" with a value of "../../../../etc/passwd".

The parameter to whitelist is "test-beta-19x". So the rule would be:

**\*, test-beta-19x**

Alternatively, you can turn off the "Directory Traversals" option as that's the firewall rule being triggered.

<a id="Example-4-GW678"></a>

### Example #4

Request blocked by firewall rule: PHP Code. Rule pattern detected: "abcdxxx". The offending request parameter was "page" with a value of "abcdxxxxxxxx".

Parameter to whitelist is: 

**\*, page**

Alternatively, you can turn off the "PHP Code" option as that's the firewall rule being triggered.

<a id="Example-5-OneQb"></a>

### Example #5

Request blocked by firewall rule: PHP Code. Rule pattern detected: "abcdxxx". The offending request parameter was "test-field-input-url\_7" with a value of "abcdxxxxxxxx".

**\*, test-field-input-url\_7**

... as that's the name of the parameter holding the value that's triggering the block.

<a id="Example-6-fi2yX"></a>

### Example #6

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "abcdxxx". The offending request parameter was "customized" with a value of "{"old\_sidebars\_widgets\_data":{"wp\_inactive\_widgets":\[\],"sidebar-1":\["search-2","recent-posts-2","recent-comments-2","archives-2","categories-2","meta-2"\],"sidebar-2":\[\],"sidebar-3":\[\]}}".

Parameter to whitelist is:

**\*, customized**

<a id="How-to-use-asterisk-oAXOV"></a>

## How to use asterisk

The asterisk refers to the page name, so you can say "all pages" using asterisk "\*", or specify a page: plugins.php, parameter\_name.

For example, you want to whitelist the following parameters for all pages:

-   s
-   post\_type
-   shop\_view
-   add\_to\_wishlist

To achieve this, you use the following rule as each page (or asterisk) can only appear once:

**_\*, s, post\_type, shop\_view, add\_to\_wishlist_**

Or, **_excerpt_** parameter.

[![The firewall whitelist contains an example exception for the excerpt parameter.](/downloads/bab218b8e3958ff7995e.jpg)](/downloads/bab218b8e3958ff7995e.jpg)

Example: Whitelist "excerpt" parameter for all pages

Here is additional example of the whitelisted parameter,

**\*, returnurl**

[![Firewall parameter exclusion entered under Advanced options in Attacks](/downloads/a59efafd23279f3dfd6e.jpg)](/downloads/a59efafd23279f3dfd6e.jpg)

Example: Whitelist "returnurl" parameter for all pages

Another example is if you want to do this for 1 particular page, e.g.:

**_posts.php, s, post\_type, shop\_view, add\_to\_wishlist_**
