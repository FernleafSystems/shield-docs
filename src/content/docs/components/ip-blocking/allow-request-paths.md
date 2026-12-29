---
title: "Allow request paths"
---

This option is used to prevent requests to particular paths on your site from triggering the IP blacklisting system.

That is to say, if you specify the following whitelisted path:

~~~
/my-whitelisted-path/
~~~

... and a visitor makes a request to your site to this URL: 

`https://www.my-website.com` **/my-whitelisted-path/**

... and it triggers the Shield Security system to blacklist or blackmark the visitor IP address, this trigger will be ignored.

This option is accessible from within the main sidebar menu > Configure > Attacks > **Advanced options**.

[![Request Path Whitelist field in the advanced settings for Attacks.](/downloads/0d729ef03ffa0d2330f7.jpg)](/downloads/0d729ef03ffa0d2330f7.jpg)

Access to Request Path Whitelist option

This should be used with care as you could inadvertently whitelist paths that should be protected.

If you find you're adding a lot of paths to this list, then you're probably doing it wrong and you should contact support for guidance. For example, you shouldn't whitelist your "wp-admin", or "wp-login.php" paths... these should always remain protected and shouldn't be whitelisted.

An example where you might want to always whitelist a path is for a particular API request against the site. We do this for our Shield Security Pro license checking to ensure that websites do not inadvertently blacklist their IP address with us and can no longer check for a licenses.

<a id="All-Path-Entries-Are-Exact-Comparisons-U2zK7"></a>

## **All Path Entries Are Exact Comparisons**

For each rule, if the path of the request path matches exactly with your rule, then the request will be whitelisted.

Here is one example:

~~~
/my-whitelisted-path/
~~~

This will whitelist the following request paths:

-   /my-whitelisted-path/

But it will not whitelist the following:

-   /my-whitelisted-path/abc/
-   /my-whitelisted-path/abc/123/

<a id="You-May-Use-The-Wildcard-Character--To-Match-Multiple-Characters-Z3gsg"></a>

## **You May Use The Wildcard Character (\*) To Match Multiple Characters**

The example above was of an _exact_ match rule.

But to make your rule match the other 2 requests above, you can use an asterisk (\*) to match any character. For example:

~~~
/my-whitelisted-path/*
~~~

This rule will match the following:

-   /my-whitelisted-path/
-   /my-whitelisted-path/abc/
-   /my-whitelisted-path/abc/123/

<a id="All-Path-Entries-Are-Treated-As-Case-Insensitive-gh44h"></a>

## **All Path Entries Are Treated As Case-Insensitive**

This means that the path:

~~~
/my-whitelisted-path/
~~~

will match:

-   /my-whitelisted-path/
-   /My-Whitelisted-Path/
-   /MY-WHITELISTED-PATH/

<a id="There-Is-No-Automatic-Adjustment-for-Trailing-Slash-vHQBo"></a>

## **There Is No Automatic Adjustment for Trailing Slash (/)**

Every website handles the trailing slash differently. And Shield does not try to handle them automatically.

This means that if you want to ensure that you whitelist "/my-whitelisted-path/" and "/my-whitelisted-path", you must specify both rules, e.g.:

~~~
/my-whitelisted-path/
/my-whitelisted-path
~~~

<a id="All-Whitelist-Entries-Are-Matched-Only-Against-The-Path-NOT-The-Query-LcF7R"></a>

## **All Whitelist Entries Are Matched Only Against The Path, NOT The Query String**

This means that if a visitor requests:

~~~
/my-whitelisted-path/abc/123/?param1=value1&param2=value2
~~~

only the section **before** the "?" will be examined, and "**?param1=value1&param2=value2**" will be completely ignored.

<a id="All-Whitelist-Entries-Are-Tested-Against-Your-WP--Home-Page-URL-r59Of"></a>

## **All Whitelist Entries Are Tested Against Your WP & Home Page URL**

If any of your whitelist rules match your WP Home URL, they are automatically removed.

For example, if you simply suppled "/", this will match against your home URL and be removed from the list.
