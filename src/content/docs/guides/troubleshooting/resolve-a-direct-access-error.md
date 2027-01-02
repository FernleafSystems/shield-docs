---
title: 'Resolve a "Direct Access to this location is not allowed" error'
---

You enable Shield and see **"Direct Access to this location is not allowed."** When you disable Shield, the error goes away.

Shield's own files don't contain this message, so it probably comes from another plugin, your theme, custom code or the web server. Shield may still be involved, because the error only appears while it's active.

## If you can't reach wp-admin

Ask your host for help, or follow the [site owner's emergency steps](/guides/regain-access/check-who-can-restore-access/#before-you-suspend-shield) to get back in. They turn off Shield's protection for everyone, so restore it as soon as you've signed in. If the error locks you out again, ask your host to do the checks below.

## Find what's showing the message

1. Record the exact wording, the address in your browser, what you were doing and the time. Note anything that changed shortly before the error began, such as an update or work by your host. If you can, note the page's HTTP status from the **Network** tab of your browser's developer tools. The status helps you or your host find the request in the logs.
2. Check the [PHP and web server error logs](/start-here/getting-help/find-the-error-logs/) for entries at that time. Look for a file path, a plugin or theme name, or the words "Permission denied".
3. Ask your host or developer to search the files in `wp-content` for `Direct Access to this location`, ignoring upper and lower case. Don't edit or delete any file they find, as the message may be a deliberate security check.

## Act on what you find

- **The text is in a plugin or theme, or the logs name one** — That's the likely source. On a staging copy, first check that the error appears. If it doesn't, ask your host to compare the two sites. If it does, install any available updates for Shield and that plugin or theme, then try again. If that fixes it, make the same updates on your live site. If the error remains, [test for a plugin conflict](/guides/compatibility/debug-a-plugin-conflict/) and send the results to the developer of that plugin or theme.
- **The text is in custom code** — Ask whoever maintains that code to find out why it shows the message.
- **The text isn't in `wp-content`** — Ask your host to check the site's other files, the web server configuration and any server security rules.
- **The logs say "Permission denied"** — Ask your host to check the ownership and permissions of the file or folder named in the log. Don't loosen permissions as a guess.

If you still can't find the source, [prepare a support request](/start-here/getting-help/prepare-a-support-request/) with the details you recorded. Remove private information from logs and screenshots first.

## Confirm it's fixed

On your live site, with Shield active, repeat the action that caused the error. Then check that your home page, login page and wp-admin all open without the message.
