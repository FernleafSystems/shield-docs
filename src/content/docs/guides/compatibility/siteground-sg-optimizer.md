---
title: "SiteGround SG Optimizer"
---

SiteGround's SG Optimizer plugin is now called **Speed Optimizer**. If real visitors can't log in or submit forms while you're using it with Shield, check its JavaScript deferral setting.

SiteGround [warns](https://www.siteground.com/tutorials/wordpress/speed-optimizer/frontend-optimization) that **Defer Render-blocking JavaScript** may cause issues with scripts that must run in a certain order. Shield's [silentCAPTCHA](/components/bot-detection/) uses JavaScript to help tell people from bots. If deferral stops its script from running, Shield may mistake a real visitor for a bot, and repeated failed checks can get their IP address blocked.

## If visitors can't log in or submit forms

1. Go to **Speed Optimizer → Frontend → JavaScript**. If **Defer Render-blocking JavaScript** is on, add `shield-silentcaptcha.bundle.js` to **Exclude from Deferral of Render-blocking JS**. If it's off, skip to step 4.
2. Ask someone who still has the problem to try the form once more, without logging in first. Speed Optimizer doesn't defer scripts for logged-in users, so your own test while logged in won't show the problem. If they see **Access Restricted**, their [IP address may be blocked](/guides/regain-access/clear-an-ip-block-and-prevent-repeats/), so ask someone else.
3. If the form works, keep the exclusion. If it doesn't, turn deferral off and ask them to try once more.
4. If deferral was already off or turning it off didn't help, restore your original settings and [debug the plugin conflict](/guides/compatibility/debug-a-plugin-conflict/).

## Historical: the 2019 conflict warning

In December 2019, Shield added a warning that two SG Optimizer options were breaking sites and some Shield features: **Defer Render-blocking JS** and **Remove Query Strings From Static Resources**. It included a link to turn both off. Shield 17.0 removed the warning in 2023. SiteGround's current guide gives no similar warning about removing query strings.

Old SG Optimizer message about deferring JavaScript:

[![Historical screenshot: old SG Optimizer message advising users to check their website after deferring JavaScript](/downloads/993cc291ee63f22c577c.png)](/downloads/993cc291ee63f22c577c.png)

Old Shield warning, no longer shown:

[![Historical screenshot: removed Shield warning about two SG Optimizer settings, with a link to turn them off](/downloads/9ec30f470353b4261153.png)](/downloads/9ec30f470353b4261153.png)
