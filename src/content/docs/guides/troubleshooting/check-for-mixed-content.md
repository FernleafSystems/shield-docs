---
title: "Check for mixed content"
---

Mixed content is when a page opens over `https://` but tries to load something on it, such as an image, script or stylesheet, over `http://`. Anything loaded over `http://` can be read or changed on its way to the visitor.

To reduce that risk, [current browsers block most mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content), including scripts and stylesheets. They try to load most images, audio and video over `https://` instead. You may see a broken layout, a feature that doesn't work, missing images or a browser warning that the page isn't fully secure.

Shield doesn't find or fix mixed content. You need to correct the `http://` address where it's set.

## Find the http:// address

1.  Open the affected page in Chrome, Edge or Firefox on a computer. If the problem only appears when you're signed in, sign in first.
2.  Press **F12**, or right-click the page and choose **Inspect**. Open the **Console** tab, then reload the page.
3.  Look for messages that contain "mixed" or, in Firefox, "Upgrading insecure". Note the `http://` address of each file. If there are none, mixed content is unlikely to be causing the problem on that page.
4.  Use the address to work out where the file comes from:
    -   `/wp-content/plugins/name/` - The plugin with that folder name.
    -   `/wp-content/themes/name/` - The theme with that folder name.
    -   `/wp-content/uploads/` - Usually an image or file used in your content, a widget, or your theme or page builder settings.
    -   Another website - An embed, or a service added by a plugin, your theme or custom code. In the **Network** tab, find the file and check the **Initiator** column to see what requested it.

If the page opens without signing in, you can also try [Why No Padlock](https://www.whynopadlock.com/), an external checker.

## Fix it and check again

1.  If many of the addresses are on your own site, go to **Tools → Site Health** and look for **Your website does not use HTTPS**. If it isn't there, go to step 2. If it is, first check that your site opens at its `https://` address without a certificate warning. If it doesn't, ask your host to set up HTTPS before you go further. Switching WordPress to HTTPS before it works can lock you out of wp-admin.

    When HTTPS works, back up your database, then use **Update your site to use HTTPS** in Site Health. WordPress then uses `https://` for your site's own address and for many of the addresses in your pages that point to it. If there's no button, follow the advice shown there or ask your host. Afterwards, clear your caches, reload the page and check the Console again.
2.  Look for each remaining address in your content, widgets, custom code, and plugin and theme settings. When you find one, open its `https://` version in a new tab. If it loads, change `http://` to `https://`. If it doesn't load, use a different file or service, or remove it from the page.
3.  If you can't find the address in any of those places, it may be in a plugin's or theme's own code. Update that plugin or theme. If that doesn't help, contact its developer. Don't edit its files yourself, because the next update would overwrite your changes.
4.  Clear your page cache, and any server or CDN cache, then reload the page with the **Console** tab open. The problem is fixed when the mixed content messages are gone and the page looks and works as it should.
