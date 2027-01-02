---
title: "Hidden login redirects"
---

When you [hide your WP Login and Admin pages](/components/login-protection/hide-the-login-page/), signed-out visitors who open your old login URL (`wp-login.php`) or admin area see a "404 Not Found" error page:

[![Visiting the standard WordPress login path returns a Not Found error.](/downloads/d6ad8079dceeee6511c8.jpg)](/downloads/d6ad8079dceeee6511c8.jpg)

This tells the visitor that the page doesn't exist, without revealing that your login page has moved.

To send visitors to another page on your site instead, such as your homepage or a friendlier 404 page, use the **WP Login & Admin Redirect** option.

<a id="How-does-WP-Login--Admin-Redirect-option-work-illI3"></a>

## How does WP Login & Admin Redirect option work?

Go to **Shield → Configure → Hide Login**. Don't use your new login address for the redirect, because that would reveal it. In **WP Login & Admin Redirect**, enter one of these paths, then click **Save Settings**:

-   **Your homepage**: use a forward slash, `/`. If your WordPress and site addresses differ, see the last note below.
-   **Your theme's 404 page**: use a path that doesn't exist on your site, such as `/404`. Don't do this if [**404 Detect**](/components/bot-detection/probing-bots/) is set to add offenses or block IPs, because redirected visitors can collect offenses and be blocked. If you've created your own 404 page, use its path instead.
-   **Any other page**: use its path, such as `/blog`.

For the default "404 Not Found" page, leave the field empty, or clear it and save.

To check the redirect, visit your old login URL in a private browser window. If your IP address is [whitelisted in Shield](/components/ip-blocking/scope-of-ip-exceptions/), you'll see the normal login page instead, so test from a different connection. To prevent loops, Shield won't redirect the same browser again for a few seconds and shows the "Not Found" page instead, so wait at least 10 seconds before testing again.

<a id="Important-Notes-Y5ktp"></a>

### Important Notes

-   The redirection option **does not support redirecting to other websites**. Always enter a path. If you enter a full URL starting with "https://", the redirect may go to the wrong page or not happen at all.
-   Paths can contain only letters, numbers, hyphens, underscores, full stops and forward slashes. Shield removes anything else, so you can't use an address such as `/?page_id=5`.
-   If you use import/export to copy this setting to other sites, each site redirects to the same path on its own address.
-   Paths are added to the **WordPress Address (URL)** shown in WordPress under **Settings → General**. If this is different from your **Site Address (URL)**, for example because WordPress is installed in a subdirectory, any path you enter may lead to the wrong address, including `/` for your homepage. In that case, a developer can set the full address with a [WordPress filter](/components/login-protection/behaviour-of-hidden-login-pages/#Advanced-Custom-Setting-l14qu).
