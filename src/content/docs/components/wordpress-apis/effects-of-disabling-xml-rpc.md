---
title: "Effects of disabling XML-RPC"
---

Turning on [Disable XML-RPC](/components/wordpress-apis/xml-rpc-and-rest-api-settings/) blocks WordPress XML-RPC methods for requests subject to Shield's restrictions. Features that use those methods can stop working.

Check whether your Jetpack features, WordPress mobile apps for Android or iOS, plugins or other services use XML-RPC. The effect depends on how each client connects.

1. Open **Configure → Attacks → XML-RPC and REST API** and note the current setting. If **Disable XML-RPC** is already on, stop here. Don't turn it off just to test.
2. If it's off, test a normal operation with each required client, such as fetching posts. Use a connection and request path without Shield exemptions. A bypass can make an incompatible client appear to work.
3. Turn on **Disable XML-RPC**, select **Save changes** and repeat the same operation. If a required feature that worked before now fails, restore the previous setting, save and test again.

For more information about the XML-RPC system, [read the blog article here](https://getshieldsecurity.com/blog/block-wordpress-xmlrpc/).
