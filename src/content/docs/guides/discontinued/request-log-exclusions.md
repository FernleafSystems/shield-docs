---
title: "Request log exclusions"
---

> **Historical reference**

Note: This option is no longer applicable to the latest version of the Shield Security plugin and is here for reference purposes only.

The Request Log Exclusions option is the exclusions system you can use to automatically skip the logging of web requests you know to be legitimate.

This reduces the size of your log and the speed at which it fills up, and also prevents your logs from filling up with "noise" (information you just don't need to have logged).

We recommend that you take a moment to consider which traffic you should exclude as there's no point in logging traffic that you don't need

<a id="How-does-the-Request-Log-Exclusions-work-6lGn2"></a>

## How does the Request Log Exclusions work?

When a web request reaches your site, Shield examines it against each exclusion category you have selected.

If the request matches ANY single one (or more) of the exclusions, it will not be logged.

The possible traffic exclusions are:

-   **Logged-In Users**– any requests made by a user that is considered to be “logged-in” to the WordPress site.
-   **WP Cron**
-   **Your server logs**
-   **Search Engine Spiders/Bots** – supports Google, Bing, Yahoo!, Duck Duck Go, Yandex, Apple, Baidu
-   **Uptime Monitoring services** – supports StatusCake, Pingdom, Uptime Robot

If you want to manually customize exclusions to skip the logging of web requests you know to be legitimate, you can use Custom Exclusions system.

This reduces the size of your log and also prevents your logs from filling up with information you might don't need to have logged. 

<a id="How-to-manually-customize-exclusions-Jg5mU"></a>

## How to manually customize exclusions

To demonstrate how to do this, we'll use an example...

Let's say we want to skip the logging of a web request called **_test-18_**.

We enter **_test-18_** into the Custom Exclusions text field located under the main navigation menu > Activity Logs section > click to edit logging settings (gear icon) > Request Logging tab. (see the screenshot below)

[![Request Logging panel showing a custom exclusion beneath the preset exclusions.](/downloads/24d1d3fc53b705ffc499.png)](/downloads/24d1d3fc53b705ffc499.png)

From now on, if the **_test-18_** text is present in either the User Agent or request Path (i.e. `https://yoursite.com/test-18`), it will be excluded from [HTTP Request Log](/components/logs/review-http-requests/). 

**Remember**: If a request matches any single exclusion text it will not be logged and your [Traffic HTTP Request Log Viewer](/components/logs/review-http-requests/) will not display these logs.

Also, **please note** that custom exclusions do not apply to the current logs. They apply to the future web requests _only_.
