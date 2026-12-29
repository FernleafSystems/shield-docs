---
title: "SiteGround SG Optimizer"
---

We have discovered that the SiteGround Optimizer plugin causes some serious compatibility issues on the front-end of WordPress websites, in particular with Shield Security.

The areas that are primarily affected are around Javascript, and in-particular, Google reCAPTCHA and Login/Comments forms.

Trouble that stems from this incompatibility is where the bot protection and reCAPTCHA javascript is broken and users attempt to login but since the necessary Javascript hasn't been executed on the frontend, legitimate users are being flagged as "bots".

This eventually leads to IP addresses being blocked.

The options within the SG Optimizer plugin that cause issues are:

1.  **Defer Render-blocking JS**, and
2.  **Remove Query Strings From Static Resources**

If you go to the SG Optimizer plugin settings and review the Frontend options, try disabling the option to "Defer Render-blocking JS" and then enabling it again. You'll see that you're presented with a big warning that says it can break the site. But it appears that this warning is going unheeded for many people and is causing some strife.

[![SG Optimizer warning to check the website after deferring JavaScript](/downloads/993cc291ee63f22c577c.png)](/downloads/993cc291ee63f22c577c.png)

To mitigate this, we have now built-in protection into Shield to prevent this conflict causing trouble further down-the-line.

The WordPress admin page will present the notice with a link to automatically disable the SG Optimizer options that cause the conflict.

[![Shield warning about conflicting SiteGround Optimizer settings with a link to turn them off](/downloads/9ec30f470353b4261153.png)](/downloads/9ec30f470353b4261153.png)
