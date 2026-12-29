---
title: "Allow legitimate requests"
---

This is to be expected when the Shield Firewall is active. It's designed to, based on the rules you choose, block requests that match certain patterns.

If you're having trouble with this and it is blocking legitimate requests to your site from 3rd party services, then you have 2 options:

1) Remove the particular Firewall check that is blocking the important request

2) Whitelist the page/parameter that is receiving the request

<a id="First-you-need-to-find-the-block-fns48"></a>

## First, you need to find the block

So before you can do anything you need to know what's blocking your important requests. To do this:

1.  Simulate the important request
2.  Go immediately to the [WP Activity Log Viewer](/components/logs/review-site-activity/)

Once you have the request captured in the Activity Log, the entry will tell you exactly the parameter that was blocked, and the Firewall rule that blocked it

<a id="Second-unblock-all-future-requests-5_GYn"></a>

## Second, unblock all future requests

Now that you have the parameter and the rule, you can pick whichever option from the list above your prefer.

1) Go to the [Shield's Firewall](/components/firewall/request-filtering-options/) and disable the option that corresponds to the firewall rule that is found to be blocking your important requests;

or

2) Go to the Firewall and, in the text box for [white listing parameters](/components/firewall/page-and-parameter-exceptions/), enter the following line (where "**name\_of\_your\_parameter**" is the name of the parameter that you discovered was blocked and want to ensure never gets blocked)

~~~
*, name_of_your_parameter
~~~

Now simulate your important response and review the WP Activity Log Viewer to ensure it's not being blocked.

We also recommend you to read:

-   [How to interpret Firewall entries in the Activity Log and whitelist parameters (examples)](/components/firewall/review-firewall-log-entries/)
