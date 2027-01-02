---
title: "Hide the login page"
---

Hide Login moves your WordPress login page from `wp-login.php` to an address you choose, so simple bots stop finding it. It also hides the admin area (`/wp-admin/`) from anyone who isn't signed in.

**Important**: This is not a security setting. Other plugins and themes can reveal the new address, so keep your real protections, such as [two-factor authentication](/components/2fa/), turned on. Links to the admin area, such as those in emails from other plugins, won't work for anyone who isn't signed in. Before you use this feature, [check how your site will behave](/components/login-protection/behaviour-of-hidden-login-pages/).

<a id="How-to-hide-your-WordPress-login-page-c2eKr"></a>

## How to hide your WordPress login page

1.  Go to **Shield → Configure → Hide Login**.
2.  In **Hide WP Login & Admin**, enter only the last part of the new address. For example, `secureurltest` gives you `https://www.example.com/secureurltest`. Use letters, numbers and hyphens. Shield removes any other characters.
3.  Select **Save Settings**.
4.  When the page reloads, check that it says **Your login page is hidden**. If it says **Not in use**, [see why below](#if-the-new-address-isnt-in-use).
5.  Save the new address shown there somewhere safe. Stay signed in while you [test it](#test-the-new-address), then share it with anyone else who signs in through the WordPress login page.

**Please note**

-   Visitors who aren't signed in can only reach the WordPress login page at the new address. [Whitelisted IP addresses](/components/ip-blocking/scope-of-ip-exceptions/) are the exception: for them, `wp-login.php` still works and the new address doesn't.
-   Don't delete or rename the `wp-login.php` file. Shield still uses it to show the login page at the new address.
-   Signed-out visitors whose IP isn't whitelisted see a "Not Found" (404) page like this one if they open `wp-login.php` or `/wp-admin/`. This page comes from Shield and isn't a server fault. You can [redirect them to another page](/components/login-protection/hidden-login-redirects/) instead.

[![Visiting the standard WordPress login path returns a Not Found error.](/downloads/d6ad8079dceeee6511c8.jpg)](/downloads/d6ad8079dceeee6511c8.jpg)

## Test the new address

1.  Stay signed in to your site in your current browser.
2.  Open a private window, or a different browser where you aren't signed in. If Shield's admin pages say your IP is whitelisted, test from another connection, such as a phone using mobile data. Hide Login doesn't apply to whitelisted IPs, so the test would mislead you.
3.  Open the old `wp-login.php` address. You should see the "Not Found" page, or the page you chose to redirect to.
4.  Open the new address and sign in.

If it doesn't work as you expect, go back to your original browser, clear **Hide WP Login & Admin** and select **Save Settings**. Your login page returns to `wp-login.php`.

## If the new address isn't in use

Shield keeps your setting but leaves the login page at `wp-login.php` for one of the reasons below. Before you fix it, make a note of the address you'll be using. It starts working as soon as the cause is fixed, and `wp-login.php` is then hidden.

-   Your site is a WordPress multisite network. Hide Login can't be used there.
-   Permalinks are set to **Plain** under **Settings → Permalinks** in WordPress. Choose any other structure.
-   The Rename WP Login or Theme My Login plugin is active. Deactivate it if you want to use Hide Login instead.
-   Your new address is already used by a page, post, category or other content, or is one WordPress reserves, such as `login`, `admin` or `dashboard`. Choose a different one.
-   Shield can't read the URL of each request because of how your hosting is set up. Ask your host for help.

## If you can't sign in

If your IP is whitelisted, sign in at `wp-login.php` instead of the new address.

If you've lost the new address, ask another administrator to check it under **Configure → Hide Login**. If no administrator can sign in, the site owner can [regain access using the `forceoff` file](/guides/regain-access/check-who-can-restore-access/). This temporarily suspends Shield, so `wp-login.php` works again. Before you delete the `forceoff` file, note the new address under **Configure → Hide Login**.

## Further reading

-   [Hide the WordPress login and admin pages](https://getshieldsecurity.com/blog/security-rename-wordpress-wp-login-php/)
-   [How to Modify Your WordPress Login URL for Enhanced Security](https://getshieldsecurity.com/blog/how-to-modify-your-wordpress-login-url-for-enhanced-security/)
