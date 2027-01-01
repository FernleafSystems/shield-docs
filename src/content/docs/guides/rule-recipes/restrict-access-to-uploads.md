---
title: "Restrict access to uploads"
---

If you want to stop visitors browsing `/wp-content/uploads/`, ask your host to disable directory listings. If the files themselves must be private, ask your host to restrict direct access to them too. Hiding a listing still leaves individual file URLs accessible to anyone who knows them unless you restrict access separately.

**Shield can only act on requests that reach WordPress.** If the web server or a CDN serves a directory listing or an uploaded image directly, a custom rule can't block it.

Your host's changes work without a Shield rule. The optional ShieldPRO rule below doesn't hide listings or protect files. It only replaces your site's usual response with your own message when WordPress handles the uploads directory path itself. If you want that message, test the rule on staging first. With or without the rule, use the directory and existing-file checks after the steps to confirm your host's changes.

1. Open **Configure → Custom Rules Manager → Create New Rule**.
2. Under **If**, select **Match Request Path**. Set **Match Type** to **Equals** and **Path To Match** to `/wp-content/uploads/`. Use the actual path on your site, including the trailing slash.
3. Under **Then**, select **PHP Die** and enter a **User Display Message** such as “Directory browsing is unavailable.”
4. Enter a rule name and description. Leave [**Automatically honour Shield Security PRO's existing whitelisting rules and exceptions**](/components/custom-rules/rules-builder-reference/#whitelisting-checkbox) selected, accept the responsibility warning and select **Create New Rule**.

Sign out and check each case. Make sure neither your IP address nor the uploads path is whitelisted. A bypass means Shield skips this rule even when the path matches.

- Open the directory URL. If you added the rule and WordPress handles the request, expect your message. **PHP Die** doesn't set a 403 status itself. If you see a file listing, ask your host to turn it off. A **403 Forbidden** response means only that this request was refused. If in doubt, ask your host to confirm which directories and files are protected.
- Open an existing file directly. Confirm that public images still load and that visitors can't open files you intended to keep private.
- Try a missing file under the directory. Expect your site's usual response, typically **404 Not Found**. The rule matches only the exact directory path, so it won't show your message for a child path or for the path without its trailing slash.

If the result is unexpected, switch off the rule in **Custom Rules Manager** and check with your host how the request is served.
