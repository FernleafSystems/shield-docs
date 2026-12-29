---
title: "Activate a license"
---

When you go Pro, you wont ever need a license key. That means you don't have to worry about upgrading 1 site, then upgrading another, and being left with a stack of different keys to sort out.

We've given this innovation an obvious name: [Keyless Activation](https://getshieldsecurity.com/blog/keyless-activations/).

<a id="How-to-activate-your-Pro-license-jpqmd"></a>

## **How to activate your Pro license**

Firstly, make sure that you have Shield Security plugin installed on this site. If you don't, please follow these steps:

1.  Log in to your WordPress site dashboard.
2.  Go to Plugins section > Add New.
3.  Search for Shield Security.
4.  Click Install, then Activate.

**Note**: If for any reason you can't install it in that way, you can install it from a .zip file by downloading the plugin directly from [WordPress repository here](https://wordpress.org/plugins/wp-simple-firewall/).

Once you've have it installed, then you simply

1.  Log into your ShieldPRO account here:
    
    [https://getshieldsecurity.com/account/](https://getshieldsecurity.com/account/)
    
2.  Select 'Sites Manager' section here:
    
    [https://getshieldsecurity.com/account/sites/](https://getshieldsecurity.com/account/sites/)
    
3.  [Add the URL of your WordPress site to your account](/start-here/shieldpro/manage-site-licenses/)
4.  The Pro license should be automatically activated on your site, but if it doesn't, log into your site and go to the Shield main sidebar menu > Dashboard > select "Shield Pro License (Go PRO!)"
5.  Hit the "Check License Now" button.

Use the screenshot below as a guide for this step.

[![Keyless license activation instructions highlighting Check Licence Now beneath the masked site URL.](/downloads/2d5e7bf4bf46bc7d6a5a.jpg)](/downloads/2d5e7bf4bf46bc7d6a5a.jpg)

Access to Check License button

Pro features will be automatically licensed on the site within 30 seconds.

**Please note** that licenses may only be checked once in every 20 seconds. Checks more frequent than this will automatically be skipped.

If you have any trouble with activation, just click a little "Debug" link beneath the "Check License Now" button and send us an error you see. 

In case you get this error,

~~~
stream_socket_client(): SSL operation failed with code 1. OpenSSL Error messages:\nerror:14077410:SSL routines:SSL23_GET_SERVER_HELLO:sslv3 alert handshake failure\nstream_socket_client(): Failed to enable crypto\nstream_socket_client(): unable to connect to ssl://onedollarplugin.com:443 (Unknown error)
~~~

please contact your web host and let them know of it. The problem is that your PHP installation is not up-to-date and cannot initiate outgoing SSL connection to our site.

Our site does not support the insecure SSLv3 and your site is trying to use this. Only your host can resolve this error.
