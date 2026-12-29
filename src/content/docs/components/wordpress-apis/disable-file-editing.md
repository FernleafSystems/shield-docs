---
title: "Disable file editing"
---

By default, WordPress offers administrators the option to directly edit the PHP files for plugins and themes.

While this is convenient, it is a security risk where if someone gains unauthorized access to the WordPress dashboard, they can edit your plugin / theme files and add arbitrary code.

It is generally unnecessary to allow access to file editing and we recommend turning on this restriction which blocks access to file editing capabilities.

<a id="How-to-disable-file-editing--m0cRH"></a>

## How to disable file editing

The easiest was to achieve this is enabling the Shield's "Disable File Editing" option located under the main Shield's menu > Configure > Hardening > **Admin file editing**.

[![Disable File Editing is enabled under Hardening in the Admin file editing panel.](/downloads/d805dd7a3cc7df821522.jpg)](/downloads/d805dd7a3cc7df821522.jpg)

Access to Disable File Editing option

For more information about the WordPress file editing, [read the blog article here](https://getshieldsecurity.com/blog/block-wordpress-file-editing-security-basics-series-pt5/). 

We also recommend further locking down other security options [detailed here](/components/security-admin/restriction-options/).
