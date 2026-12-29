---
title: "XML-RPC and REST API settings"
---

The WordPress XML-RPC & REST API options purpose is to lockdown certain core WordPress system features.

**Recommendation**: This depends on your usage and needs for certain WordPress functions and features.

These options are located under the Shield main navigation menu > Configure > **Attacks**.

[![Attacks settings show XML-RPC and anonymous REST API restrictions with namespace exclusions.](/downloads/d6905f8bdcdff45e03f0.jpg)](/downloads/d6905f8bdcdff45e03f0.jpg)

Access to block XML-RPC & REST API options

<a id="The-WordPress-API--XML-RPC-options-explanations-IhKgh"></a>

## The WordPress XML-RPC & REST API options explanations

<a id="Option-Disable-XML-RPC-YtEDS"></a>

### Option: Disable XML-RPC

This option's purpose is to protect you against any possible XML-RPC brute force login attacks.

In [this blog post here](https://getshieldsecurity.com/blog/block-wordpress-xmlrpc/) we explain

-   what XML-RPC system is
-   what it lets you do
-   why you might want to disable it and how

**Important**: If this option is disabled, you should be [aware of the certain implications](/components/wordpress-apis/effects-of-disabling-xml-rpc/).

If you want to completely turn off the whole XML-RPC system, click to disable this option.

**How to check and confirm XML-RPC functionality is disabled?**

There is a very simple website provided to help you confirm that your XML-RPC is disabled.

1.  Go to: [http://xmlrpc.eritreo.it/](http://xmlrpc.eritreo.it/)
2.  Enter your WordPress site URL in the ‘Address’ field
3.  Click the ‘Check’ button.

You should receive a response page detailing how your XML-RPC server isn’t available.

To learn more about the XML-RPC system, [read the blog article here](https://getshieldsecurity.com/blog/block-wordpress-xmlrpc/).

<a id="Option-Disable-Anonymous-Rest-API-fVmix"></a>

### Option: Disable Anonymous Rest API

This option helps you to disable anonymous access to the [REST API](https://developer.wordpress.org/rest-api/reference/).

In most cases, REST APIs should be accessed only by authorized parties (users or apps). You can choose to completely disable anonymous access to the REST API.

**Important**: Enabling this option may break plugins that use the REST API for your site visitors.

For more information about the REST API integration for Shield Security, [read this blog article here](https://getshieldsecurity.com/blog/wordpress-rest-api-deep-shield-security-integration/).

<a id="Option-Rest-API-Exclusions--u6g-W"></a>

### Option: Rest API Exclusions

You can add custom exclusions (namespaces) to the anonymous REST API block; just enter them in the REST API Exclusions field.

Some plugins (e.g. Contact Form 7) use the REST API anonymously so you need to provide exclusions for them to work correctly.

Please contact the developer of a plugin to ask them for their REST API namespace if you need it.

Some common namespaces:

-   contact-form-7
-   jetpack
-   tho
-   woocommerce
-   tribe
-   wpstatistics
-   iawp
-   shield
-   wiserrw
-   wp-mail-smtp
