---
title: "Common questions about Shield"
---

<a id="Im-not-getting-my-2FA-code-by-email-Shield-is-broken-KxRtd"></a>

## I'm not getting my 2FA code by email. Shield is broken!

A missing code usually points to an email delivery problem. By default, Shield uses the same WordPress email system as the rest of your site.

If you're signing in, follow [Find a missing 2FA email](/guides/regain-access/find-a-missing-2fa-email/).

If you run the site, [read about fixing WordPress email delivery](https://www.icontrolwp.com/blog/wordpress-email-deliverability/). With ShieldPRO, you can also turn on [SureSend](/components/integrations/suresend/), which sends administrators' 2FA codes through Shield's own email service.

<a id="2FA-The-following-message-displays-One-Time-Password-OTP-was-not--9Hcsb"></a>
<a id="2fa-the-following-message-displays-one-time-password-otp-was-not-valid-please-try-again"></a>

## 2FA: "One Time Password (OTP) was not valid" or "Could not verify your 2FA codes"

Older versions of Shield show the first message. Current versions show **Could not verify your 2FA codes** when you sign in, and **That code didn't match** when you set up an authenticator app.

Authenticator app codes depend on the time, so they fail if your phone's clock or the server's clock is wrong, even by a minute or so. Set your phone to update its time automatically, then try the newest code. If it still fails, ask your host to check the server's clock. That was the cause in [this support thread](https://wordpress.org/support/topic/2fa-one-time-password-otp-was-not-valid-please-try-again/).

If you're using an emailed code, enter the one from the latest email. Each new code replaces the last.

If you still can't sign in, [try another 2FA method](/components/login-protection/authentication-portal/), [use a saved backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/) or [check your other recovery options](/guides/regain-access/regain-access-to-your-site/).

<a id="WP-Activity-Log-Viewer-displays-that-unidentified-user-publishing-an-Z-jXt"></a>
<a id="wp-activity-log-viewer-displays-that-unidentified-user-publishing-and-updating-posts"></a>

## WP Activity Log shows posts published or updated without a username

If the **Identity** column in Shield's activity log shows an IP address but no username, nobody was signed in when the change was made. That can be normal. For example, WordPress may have published a scheduled post, or a plugin or outside service may have updated posts for you.

Check the post type in the event message, as it may belong to one of your plugins. Then [open the request details and check the IP address](/components/logs/review-site-activity/). If the address is labelled **This Server**, the request came from the same server as your site. This is often a scheduled task or a plugin. **Request Type** shows how the change was made. For example, **CRON** means a scheduled task.

If you find posts or links you can't explain, treat it as a possible hack. Ask your host or a security specialist to help you find out how they were added.

<a id="Does-plugin-currently-detect-and-ban-cryptocurrency-miners-such-as-Coi-MAESM"></a>

## Does plugin currently detect and ban cryptocurrency miners such as Coinhive?

No. Shield has no specific check for cryptocurrency miners, such as scripts that use your visitors' browsers to mine.

Its [file scans](/components/scans/) can help you find the changed or unexpected files that an attacker may have used to add one. The free plugin checks WordPress core files. ShieldPRO can also check plugins, themes and other files, and look for PHP malware. These scans don't check your posts or settings in the database, so a script added there won't be found.

<a id="Does-Block-Username-Fishing-block-all-type-of-site-visitors-hQWn6"></a>

## Does "Block Username Fishing" block all type of site visitors?

No. [Block Username Fishing](/components/wordpress-apis/wordpress-obscurity-options/) only stops visitors who aren't signed in from opening addresses such as `/?author=1`, which can reveal a username. If you're signed in, or your IP address is whitelisted in Shield, the address works as normal.

<a id="I-have-selected-XRealIP-as-my-IP-source-but-it-reverts-back-to-the-R-ml-53"></a>

## I have selected X\_Real\_IP as my IP source but it reverts back to the REMOTE\_ADDR

This can happen when several sources show the same IP address. About once a month, when an administrator is using the WordPress admin area, Shield checks which source holds that administrator's IP address and saves the first match. It checks `REMOTE_ADDR` first, so it chooses that over `X_Real_IP` if both match.

Go to **Configure → Shield → General** and open the **IP Source** list, which shows the address each source holds. If `REMOTE_ADDR` shows your own IP address, keep it. A visitor can fake `X_Real_IP` by sending a false header, but can't fake `REMOTE_ADDR` that way.

If `REMOTE_ADDR` shows a different address, such as your proxy's, the monthly check isn't likely to be the cause. See [Visitor IP detection](/components/general-settings/visitor-ip-detection/).

<a id="WooCommerce-customers-are-unable-to-reset-passwords-CqSUH"></a>

## WooCommerce customers are unable to reset passwords

With its default settings, Shield doesn't check password resets, but it does if you've selected **Lost Password** under **Configure → Login → Bot protection on forms → Protected Forms**. Find the step that fails:

-   **Asking for the reset email** - If the form says **Bot Check Failed**, [resolve the failed bot check](/guides/troubleshooting/resolve-a-failed-bot-check/). If it says **Cooldown in effect**, [follow the login cooldown steps](/guides/regain-access/remove-a-login-cooldown/).
-   **Receiving the email** - WooCommerce sends this email, not Shield. Check [your site's email delivery](https://getshieldsecurity.com/blog/wordpress-email-deliverability/).
-   **Setting the new password** - Note the exact message the customer sees. It can show whether WooCommerce or another plugin is refusing the password.

If you still can't find the cause, [test for a plugin conflict](/guides/compatibility/debug-a-plugin-conflict/).

For bot checks on WooCommerce's other forms, see [third-party login support](/components/login-protection/third-party-login-support/).

<a id="Will-one-white-listed-IP-be-excluded-from-all-security-features-in-Shi-4tK2s"></a>

## Will one white listed IP be excluded from all security features in Shield?

No, but most restrictions are skipped. For example, Shield won't block the address, ask for 2FA or hide the login page from anyone using it. Scans and logs carry on as normal, and a few restrictions still apply. See [what whitelisting does and doesn't skip](/components/ip-blocking/scope-of-ip-exceptions/) before you whitelist an address.

<a id="I-have-more-than-1-WordPress-site-on-the-same-domain-do-I-need-to-ins-7UmmK"></a>

## I have more than 1 WordPress site on the same domain, do I need to install Shield on each individual site?

It depends on how the sites are set up:

-   **Separate WordPress installations** - Yes. Install Shield on each one, even if they share a domain or hosting account.
-   **One WordPress multisite network** - No. Install Shield once and network activate it. All the sites in the network share the same settings. See [Use Shield on multisite](/guides/compatibility/use-shield-on-multisite/).

<a id="My-site-is-being-attacked-from-overseas-Do-I-need-a-country-blocker-ro1ks"></a>

## My site is being 'attacked' from overseas. Do I need a country blocker?

Usually not. Attackers can use IP addresses in almost any country, and blocking a whole country can shut out genuine visitors. We've written [about security myths like this here](https://getshieldsecurity.com/blog/beware-new-security-theat-wordpress-misinformation-virus/).

Shield [blocks IP addresses automatically](/components/ip-blocking/bots-and-ips-overview/) when they repeatedly misbehave, wherever they are.

If you still need to restrict a country, read about [country blocking with Shield](/components/ip-blocking/country-blocking/) and [other geo-blocking methods](https://getshieldsecurity.com/blog/how-to-block-a-country-in-wordpress/).

You could also add [Cloudflare](https://www.cloudflare.com/), which has a free plan and can filter traffic before it reaches your site.

<a id="Do-transients-slow-down-my-site-M2NjJ"></a>

## Do transients slow down my site?

It's normal to see several transients from Shield, and they shouldn't noticeably slow your site down.

Transients are temporary saved results. Shield uses them to avoid repeating the same work. They expire on their own, and you don't need to delete them.

<a id="Is-Shield-interfering-with-301-redirects-and-the-htaccess-wrW5P"></a>

## Is Shield interfering with 301 redirects and the .htaccess?

Shield doesn't change the `.htaccess` file in your main WordPress folder unless you use [File Locker](/components/scans/file-locker/) (ShieldPRO) to restore a saved copy of it. Shield does create `.htaccess` files inside its own plugin and temporary folders to protect the files there.

Shield can redirect visitors in some cases. For example:

-   You've set a [redirect for your hidden login page](/components/login-protection/hidden-login-redirects/).
-   A [custom rule](/components/custom-rules/) redirects the request. This is the only way Shield sends a 301 redirect.
-   A user is signing in with 2FA or has to change their password.

If a 301 redirect in `.htaccess` isn't working, clear your site's cache and use a new private browser window for each test. Browsers and caching plugins can remember an old 301 redirect after you've changed or removed it. If it still fails, check for a custom rule. If there isn't one, [test on a staging copy](/guides/compatibility/debug-a-plugin-conflict/) with Shield active and then inactive. If the redirect fails both times, Shield is unlikely to be the cause. If it fails only while Shield is active, [ask us for help](/start-here/getting-help/prepare-a-support-request/).

<a id="Security-Dashboard-Shield-indicates-parent-child-theme-as-a-security--T_FPw"></a>
<a id="security-dashboard-shield-indicates-parent-child-theme-as-a-security-threat"></a>

## Shield says my parent or child theme is inactive

On a single site, Shield counts your active theme and its parent as in use, so it shouldn't list either as inactive. It lists inactive themes only when your site has more than one inactive theme. A security hole in an unused theme can still be exploited.

If your parent or child theme is listed, go to **Appearance → Themes** and check which theme is active. If the parent theme is active instead of the child, your child theme isn't being used. If the right theme is active, check whether the one listed is a second copy in a different folder. Ask your developer to check the setup before you delete anything.

**Note**: On a multisite network, Shield may list a theme that's active on another site in the network. Check every site before you delete a theme.

<a id="Should-I-allow-or-disallow-wp-adminadmin-ajaxphp-in-a-WordPress-rob-noi8F"></a>

## Should I allow or disallow /wp-admin/admin-ajax.php in a WordPress robot.txt file?

Allow it. Some themes and plugins use this address on public pages, and search engines may need it to load those pages properly. The `robots.txt` that WordPress creates for you already allows it.

Shield doesn't need any `robots.txt` rules for its protection to work. If you turn on Shield's [Mouse Trap](/components/bot-detection/mouse-trap/), which uses a hidden link to catch bad bots, it adds a rule of its own to the `robots.txt` that WordPress creates. That rule doesn't affect `admin-ajax.php`.

<a id="Shield-admin-is-out-of-order-VYmqA"></a>

## Shield admin is out of order

If Shield's pages look broken or jumbled, the likely cause is another plugin or your theme loading its own styles on every admin page.

First, reload the page and clear any caches. If it still looks wrong, use a staging copy of your site to disable your other plugins one at a time, then switch theme. Reload Shield's page after each change. When it loads normally, you've found the cause.

Ask that plugin or theme's developer to load their styles only on the admin pages that need them. You can also tell us which one it is so we can take a look.

If the page is blank, see [Diagnose a blank admin page](/guides/troubleshooting/diagnose-a-blank-admin-page/).

<a id="Plugin-is-not-showing-in-the-WordPress-dashboard-06oPS"></a>

## Plugin is not showing in the WordPress dashboard

First, check whether Shield is really missing. Don't delete anything yet.

-   **Different name** - Shield may be listed under another name if your site uses [White Label](/components/tools/white-label-options/).
-   **Multisite** - Look under **Plugins** in **Network Admin**, not on an individual site.
-   **Must-use mode** - This ShieldPRO option stops Shield being deactivated by accident. When [must-use mode](/guides/installation/run-shield-as-a-must-use-plugin/) is on, it's normal to see Shield under the **Must-Use** filter as well as in the main list. If it's only under **Must-Use**, its main files are probably missing or damaged.

If Shield is in the main list but an update failed, follow [Fix a failed Shield update](/guides/installation/fix-a-failed-shield-update/) instead.

If Shield isn't in the main list, try installing it again from **Plugins → Add Plugin**. If that works, activate Shield if it isn't already active, then check that your settings are still there. If WordPress says the folder already exists, Shield's files are probably damaged, so replace them using the steps below. An interrupted update can cause this.

Shield keeps its settings in your database, so installing it again, or renaming or deleting its folder in a file manager, doesn't remove them. Deactivating Shield from the **Plugins** page is different. It can erase your settings if [**Delete Plugin Settings**](/guides/installation/reset-shield-settings/) is on.

To replace damaged files:

1.  Back up your site's files and database, or ask your host to do it.
2.  Your site won't have Shield's protection from this step until you finish step 4. In must-use mode, WordPress may ask you to remove the must-use file. Leave it in place while you replace Shield's files.

    Open your hosting file manager or connect by SFTP. Rename the folder `/wp-content/plugins/wp-simple-firewall` to `wp-simple-firewall-old`.
3.  In WordPress, go to **Plugins → Add Plugin** and install [Shield Security from WordPress.org](https://wordpress.org/plugins/wp-simple-firewall/).
4.  If the **Plugins** page lists two copies, don't activate the one in `wp-simple-firewall-old`. If you're not sure which is which, delete that folder in the file manager first. Activate Shield if it isn't already active, then check that your settings are still there.
5.  When everything works, delete `wp-simple-firewall-old` in the file manager.

<a id="I-have-SSL-but-some-browsers-on-my-Android-device-say-that-my-site-is--Akc6-"></a>

## I have SSL but some browsers on my Android device say that my site is insecure

Shield doesn't manage your SSL certificate. Open the warning in the browser to see what it says:

-   **A warning about the certificate**, often covering the whole page - Ask your host to check that the certificate is valid and fully installed. Some devices, especially older ones, can reject a certificate that others accept.
-   **The page opens, but the browser says it isn't fully secure** - Something on the page, such as an image, script or stylesheet, may be loading over `http://`. A plugin, your theme or your own content could be the cause. See [Check for mixed content](/guides/troubleshooting/check-for-mixed-content/). If you still can't find the cause, disable your plugins one at a time on a staging copy, then switch theme, until the warning goes away.

<a id="Does-Shield-cause-401-errorblocking-nwDFf"></a>

## Does Shield cause 401 error/blocking?

Yes, in a few cases:

-   **REST API requests from visitors who aren't signed in** - Shield returns a 401 error if you've turned on [**Anonymous Rest API**](/components/wordpress-apis/xml-rpc-and-rest-api-settings/), which is off by default. This setting blocks those requests, except to the plugins and services on its exclusions list. A [custom rule](/components/custom-rules/) can do the same.
-   **Shield's own background requests** - These can return a 401 error if your sign-in or Security Admin session has expired. Reload the page, then sign in or enter your Security Admin PIN again.

Shield doesn't use 401 for its block pages, which normally return a 503 error.

If your whole site or login page returns a 401 error, or the browser opens its own username and password box, the cause is more likely to be password protection on your server. This is often set up with `.htaccess` and `.htpasswd` files. Ask your host to check.
