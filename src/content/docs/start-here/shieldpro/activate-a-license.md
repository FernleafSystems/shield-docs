---
title: "Activate a license"
---

ShieldPRO doesn't use license keys. Instead, you add your site's URL to your ShieldPRO account. We call this [Keyless Activation](https://getshieldsecurity.com/blog/keyless-activations/).

<a id="How-to-activate-your-Pro-license-jpqmd"></a>

## **How to activate your Pro license**

Before you start, [install and activate Shield Security](/start-here/basics/meet-shield-security/#Shield-Installation-Instructions-ZJBT_) on your site if you haven't already.

1.  Log in to your [ShieldPRO account](https://getshieldsecurity.com/account/) and open [Sites Manager](https://getshieldsecurity.com/account/sites/).
2.  [Add the URL of your WordPress site to your account](/start-here/shieldpro/manage-site-licenses/#how-to-add-site-license). The linked guide shows which URL to use.

Shield should then activate Pro automatically. This runs in the background, so it may not happen straight away. When Pro is on, Shield's own sidebar shows **Shield Pro License**.

## **Check the license on your site**

Do this if Pro hasn't activated or you don't want to wait.

1.  Log in to your site and open the Shield Dashboard.
2.  In Shield's own sidebar, select **Upgrade to Shield Pro**. If you see **Shield Pro License** instead, Pro is on and you're finished. But if you've copied the site or changed its URL, follow **Copied site or changed URL** below.
3.  Click **Check Licence Now**.

    [![Keyless license activation instructions highlighting Check Licence Now beneath the masked site URL.](/downloads/2d5e7bf4bf46bc7d6a5a.jpg)](/downloads/2d5e7bf4bf46bc7d6a5a.jpg)

If Shield finds your license, the page reloads and shows **Licence Active**. If it doesn't, see [If Shield can't find your license](#if-shield-cant-find-your-license).

Leave at least a minute between checks. The page says 20 seconds, but Shield won't check again sooner than a minute.

**Copied site or changed URL:** Shield can still show Pro as on from the old URL. Make sure the site's current URL is [in your account](/start-here/shieldpro/manage-site-licenses/), then select **Shield Pro License** and click **Check License**.

**Expired license:** once you've renewed, select **Upgrade to Shield Pro** and click **Check License**.

## **If Shield can't find your license**

1.  Compare the site's URL in [Sites Manager](https://getshieldsecurity.com/account/sites/) with **URL To Activate** on the license page. They must match. If they don't, add the URL shown on the license page to Sites Manager.
2.  Check the license again, at least a minute after your last check.
3.  If that doesn't work, click **Debug**, near the check button. The message tells you whether your site can reach our license server:
    - **Successfully connected to license server**: the connection works. [Contact support](/start-here/getting-help/contact-shieldpro-support/).
    - **Could not resolve host IP address** or **Failed to connect to license server**: ask your web host to check that your site can connect to `api.getshieldsecurity.com`. Once they've fixed it, check the license again. If they find no problem, [contact support](/start-here/getting-help/contact-shieldpro-support/).

When you contact support, include the Debug message and your site's URL. Remove passwords and other private details from any screenshots or logs you send.
