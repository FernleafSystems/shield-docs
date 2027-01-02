---
title: "Investigate a SourceMap error"
---

[Source maps](https://developer.mozilla.org/en-US/docs/Glossary/Source_map) are files that help developers debug code. Messages about them in your browser's console don't stop a page working. If Shield's admin pages load normally, there's nothing to fix.

This example is from an older version of Shield, so your messages may differ:

```text
DevTools failed to load SourceMap: Could not load content for https://your-site.com/wp-content/plugins/wp-simple-firewall/resources/js/bootstrap.bundle.min.js.map: HTTP error: status code 403, net::ERR_HTTP_RESPONSE_CODE_FAILURE
```

[![Developer tools report HTTP 403 errors while loading JavaScript and CSS source maps.](/downloads/dae99625fb57a75d5199.png)](/downloads/dae99625fb57a75d5199.png)

If a Shield page never finishes loading, or says it's unable to load, something else is stopping it. To find the cause:

1.  Open your browser's console (press **F12** and select **Console**). Reload the Shield page and look for errors about anything other than `.map` files. If one says a file ending in `.js` failed to load, note its address and status code. Ask your host or whoever manages your site's firewall, cache or CDN why that file isn't loading.
2.  If no error names a `.js` file, or you see a different error, follow [Diagnose a blank admin page](/guides/troubleshooting/diagnose-a-blank-admin-page/) to check Shield's requests, your error logs, your theme and other plugins.

The problem is solved when the page's content appears after you reload it, even if the source map messages are still in the console.
