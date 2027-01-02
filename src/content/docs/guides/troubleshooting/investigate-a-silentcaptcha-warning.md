---
title: "Investigate a silentCAPTCHA warning"
---

Use this guide if Shield's **Debug Info** page shows **No** beside **NotBot Frontend JS Loading**. Older versions of Shield also showed this warning in the silentCAPTCHA settings: **"Important: Shield couldn't determine whether the silentCAPTCHA JS was loading correctly on your site."**

[silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) uses a small JavaScript file, called NotBot in Shield's diagnostics, to help tell people from bots. If it doesn't load, genuine visitors can be treated as bots.

For other messages, use these guides:

- **A warning about the minimum score or complexity**, under **Configure → Attacks → silentCAPTCHA**: see [minimum bot score](/components/bot-detection/minimum-bot-score/) or [silentCAPTCHA complexity](/components/bot-detection/silentcaptcha-complexity/).
- **Bot Check Failed** on a login form: see [Resolve a failed bot check](/guides/troubleshooting/resolve-a-failed-bot-check/).

## Run Shield's check

1. Open [**Configure → Debug Info**](/components/tools/open-debug-info/). Shield runs the check each time this page loads.
2. Under **Shield Security Info → Capabilities** (**Shield Security PRO Info** on ShieldPRO), find **NotBot Frontend JS Loading**.

Shield looks for the script's address in your home page's HTML. If it can't find it, Shield's online service, ShieldNET, tries the same check from outside your site.

- **Yes** means at least one check found the script's address. It doesn't prove that visitors get the script or that it runs, because this test can skip your page cache and Shield's check of the visitor's IP address. To be sure, [check the page in a browser](#check-the-page-in-a-browser).
- **No** means neither check found it. The script may be missing, or the checks may not have reached the page.

## If the result is No

1. **Check that Shield is on.** If a warning says Shield Security is not currently protecting your site, a [`forceoff` file](/guides/regain-access/check-who-can-restore-access/#temporarily-suspend-shield-restrictions) is suspending Shield, including silentCAPTCHA. Once nobody needs the file, select **Delete 'forceoff' File** in the warning. If a notice says all security protection is completely disabled, use its link to turn protection back on.
2. **Check the minimum score.** Go to **Configure → Attacks → silentCAPTCHA**. If **silentCAPTCHA Bot Minimum Score** is 0, silentCAPTCHA is off, so Shield doesn't load the script and **No** is expected. To turn it on, [choose a minimum score](/components/bot-detection/minimum-bot-score/).
3. **Reload Debug Info a few minutes later.** A slow home page can make the check fail temporarily.
4. **Look at Can Loopback Request**, also under **Capabilities**. If it says **No**, your site may not be able to send requests to itself, which can stop Shield's own check reaching your home page. [Fix failed loopback requests](/guides/scan-results/fix-failed-loopback-requests/) with your host. If they need your server's address to allow these requests, look under **System Info → Environment → Server IPs**.
5. **Check the page in a browser**, as described below. If the script loads without errors on your home page and the pages with your forms, visitors are getting it and you don't need to clear the **No**. The checks may be blocked or timing out, or an optimisation tool may have changed the script's address.

## Check the page in a browser

1. Open your home page in a private window, without signing in.
2. Open the browser's developer tools, select **Network** and reload the page.
3. Search the list for `shield-silentcaptcha.bundle.js`. Check that it loads without an error, then look for related errors under **Console**. If a tool combines or renames your scripts, the file may not appear under this name. Turn that tool off on a staging copy and check there before deciding the script is missing.
4. Repeat this on a page with a form you want to protect, such as the login page.

If the script is missing or fails to load:

- **Check the visitor IP address.** Shield leaves the script out when it detects a private or local address for the visitor. Check that [IP Source](/components/general-settings/visitor-ip-detection/) shows your own public address.
- **Check page caching and script optimisation.** Clear the page cache and check again. If the script is still missing, [compare the page with these features on and off](/guides/troubleshooting/resolve-a-failed-bot-check/#How-to-solve-Bot-Check-failed-on-your-login-form-yfFFP) on a private staging copy, as described in steps 4 and 5 of that guide. If one of them is the cause, exclude the affected page or Shield's script from that feature on your live site.

## Confirm the fix

Repeat the browser check on the affected page with your normal caching and optimisation settings on. The script should load without errors. Then test the form in a private window and check that it submits without a bot check warning. Debug Info should also say **Yes**, unless something is blocking the checks.

If the script still doesn't load, send your host or [Shield support](/start-here/getting-help/prepare-a-support-request/) the page address, the time, the Debug Info result and any script errors. Don't send the whole Debug Info page, because it includes private details about your site.
