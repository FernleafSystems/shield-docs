---
title: "silentCAPTCHA integrations"
---

If a “Learn more” link in your form plugin brought you here, you’re in the right place. To use silentCAPTCHA on your form, see [where to turn it on](#How-It-Integrates-With-Your-Forms-_pMr1).

<a id="What-Is-Shield-Security-71UzI"></a>

## What Is Shield Security?

[Shield Security](https://wordpress.org/plugins/wp-simple-firewall/) is a WordPress security plugin. It includes a firewall, login protection, bot detection and malicious IP blocking. The free version includes silentCAPTCHA. Shield must be installed and active on the same site as your forms.

<a id="What-Is-silentCAPTCHA-UHEkR"></a>

## What Is silentCAPTCHA?

Shield [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) is the anti‑bot system built into the Shield Security plugin. It helps protect your WordPress site against automated spam and malicious submissions, without showing visitors a CAPTCHA or puzzle.

The checks run in the background, and your forms look the same as before.

<a id="What-silentCAPTCHA-Actually-Does-YARyw"></a>

## What silentCAPTCHA Actually Does

Shield keeps a score for each IP address that visits your site. The higher the score, the more likely the visitor is human. Two main things change it:

-   **A background challenge.** When a visitor opens a page, their browser solves a small puzzle by itself. Solving it raises the score. Bots typically don't do this work.
-   **Activity from that IP address.** A successful login raises the score, for example. Failed logins and other [bot-like behaviour](https://getshieldsecurity.com/blog/bot-signals/) lower it.

When someone submits a protected form, Shield compares their score, from 0 to 100, with your [minimum score](/components/bot-detection/minimum-bot-score/), which is 45 by default. If the score is lower, Shield treats the visitor as a bot. The submission is then refused or marked as spam, depending on the form. Otherwise, it continues as usual.

No bot check is right every time. A genuine visitor can sometimes fail, for example if their browser blocks JavaScript and can't solve the challenge. If that happens, see [how to resolve a failed bot check](/guides/troubleshooting/resolve-a-failed-bot-check/).

<a id="How-This-Is-Different-From-Standard-CAPTCHA-Y3QDj"></a>
<a id="Why-WordPress-Site-Admins-Choose-silentCAPTCHA-E22bv"></a>
<a id="why-site-admins-choose-silentcaptcha"></a>

## How This Is Different From Standard CAPTCHA

Many CAPTCHA systems interrupt visitors: they show a challenge, wait for a correct answer, and only then let the submission continue. That can cause problems:

-   slower form completion and drop‑offs
-   lower conversion rates on key forms
-   extra hurdles for users with accessibility needs
-   frustration when challenges are hard to solve
-   ongoing reliance on external CAPTCHA services

silentCAPTCHA _**doesn't**_ ask people to prove anything. The visitor's browser does the work, and your own site decides the result.

<a id="How-It-Integrates-With-Your-Forms-_pMr1"></a>
<a id="What-It-Means-When-You-Enable-silentCAPTCHA-6YR2X"></a>
<a id="what-it-means-when-you-configure-silentcaptcha"></a>

## How It Integrates With Your Forms

silentCAPTCHA is on by default, but at first it checks only logins, on WordPress's own login form and on plugin login forms that use WordPress's standard login process. You turn it on for any other forms you want to protect. You don't need shortcodes or API keys. Where you turn it on depends on the form:

| Form | Where to turn on the check | Shield version |
| --- | --- | --- |
| [Easy Form Builder](/components/integrations/easy-form-builder/) and [Everest Forms](/components/integrations/everest-forms/) | In the form plugin's main settings. Everest Forms also needs it turned on in each form. | Free |
| WordPress login, registration and lost password | In Shield: [**Protected Forms**](/components/login-protection/protected-forms/). Only **Login** is selected by default. | Free |
| WordPress comments | In Shield: [**Block Bot SPAM**](/components/comment-spam/silentcaptcha-for-comments/) | Free |
| [Supported contact form plugins](/components/integrations/contact-form-support/), such as Contact Form 7 | In Shield: [**Contact Form SPAM**](/components/integrations/protect-a-contact-form/) | ShieldPRO |
| User forms from [supported plugins](/guides/compatibility/check-membership-plugin-compatibility/), and [WooCommerce](/components/integrations/woocommerce-protection/) checkout | In Shield: [**User Forms Bot Detection**](/components/login-protection/protected-forms/). Login, registration and lost password forms must also be selected under **Protected Forms**. | ShieldPRO |

Easy Form Builder and Everest Forms built silentCAPTCHA into their own plugins. They ask Shield for its verdict. You don't need to select them in Shield.

If you use page caching and the silentCAPTCHA cookie causes problems with it, turn on [Cookie-free silentCAPTCHA](/components/bot-detection/cookie-free-silentcaptcha/).

<a id="Designed-for-Modern-Bot-Threats-2pFOd"></a>

## Designed for Modern Bot Threats

Some bots can solve or bypass a visible CAPTCHA. silentCAPTCHA doesn't rely on a single test. Its score also reflects what an IP address has done elsewhere on your site, such as failed logins or requests for pages that don't exist.

This means a bot can fail the check because of its earlier behaviour, even if it fills in the form correctly.

<a id="Privacy-and-GDPR-1Ih3O"></a>

## Privacy and GDPR

silentCAPTCHA doesn't use an external CAPTCHA service. Your own site creates the challenge, checks the answer and works out the score.

It does store some data:

-   **On your site:** Shield stores visitors' IP addresses with the activity used to score them.
-   **In the visitor's browser:** silentCAPTCHA sets a short-lived cookie, `icwp-wpsf-notbot`. With [Cookie-free silentCAPTCHA](/components/bot-detection/cookie-free-silentcaptcha/) turned on, it uses the browser's local storage instead.

Two related Shield features send visitors' IP addresses elsewhere:

-   **CrowdSec:** this separate feature is on by default. It [reports suspicious activity to CrowdSec](/components/bot-detection/crowdsec-integration/#what-your-site-shares), such as spam caught by the comment and contact form checks you turn on in Shield. To stop this, set **CrowdSec IP Blocking** to **Disabled**. Shield then also stops blocking IP addresses on CrowdSec's list.
-   **IP lookups:** when you investigate an IP address in Shield, it sends that address to ShieldNET, our own service, to look up its hostname.

Using silentCAPTCHA doesn't by itself make a site GDPR compliant. Consider the points above when you write your privacy policy, and ask a legal adviser if you're unsure what applies to you.

<a id="How-To-Configure-silentCAPTCHA-In-Shield-lycVz"></a>

## How To Configure silentCAPTCHA In Shield

These settings control how the check works. They don't add it to a form: for that, see [where to turn it on](#How-It-Integrates-With-Your-Forms-_pMr1).

The defaults suit most sites. To review them, go to **Shield > Configure > Attacks > silentCAPTCHA**. You'll see:

-   [**silentCAPTCHA Bot Minimum Score**](/components/bot-detection/minimum-bot-score/): the score a visitor needs to pass. Setting it to 0 turns the check off, including for forms in Easy Form Builder and Everest Forms.
-   [**silentCAPTCHA Complexity**](/components/bot-detection/silentcaptcha-complexity/): how hard the background challenge is.
-   [**Cookie-free silentCAPTCHA**](/components/bot-detection/cookie-free-silentcaptcha/): runs the checks without the cookie.

If you change anything, click **Save changes**.

[![silentCAPTCHA settings under Attacks: Bot Minimum Score 45, Complexity Medium and Cookie-free silentCAPTCHA off.](/downloads/315e9d12a7e7dd3a7e7e.png)](/downloads/315e9d12a7e7dd3a7e7e.png)

silentCAPTCHA options with their default values
