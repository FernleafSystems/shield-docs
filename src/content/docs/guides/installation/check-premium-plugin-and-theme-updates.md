---
title: "Check premium plugin and theme updates"
---

If other items update automatically but a premium/pro plugin or theme doesn't, work through these checks. If nothing is updating automatically, see [Diagnose a site that will not auto-update](/guides/installation/diagnose-a-site-that-will-not-auto-update/) instead.

1.  **Is an update available?** Go to **Dashboard → Updates** (in **Network Admin** on multisite) and select **Check again**. If the developer has released a newer version but it isn't listed, check that your licence is active on this site. Many premium plugins and themes need an active licence to receive updates.
2.  **Are auto-updates enabled for it?** For a plugin, look in the **Automatic Updates** column on the **Plugins** screen. For a theme, go to **Appearance → Themes** and select the theme. On multisite, use the **Automatic Updates** column under **Network Admin → Plugins** or **Network Admin → Themes**. If you see **Enable auto-updates**, select it. **Disable auto-updates** means they're already on. If you see **Auto-updates disabled** with no link, go to step 3.
3.  **Is Shield delaying it?** If you use ShieldPRO, check whether [Update Delay](/components/scans/update-delay/) is on. It makes automatic updates wait a set number of days after Shield first detects them. If it's on, wait for the delay to end or install the update yourself. During the delay, WordPress can show **Auto-updates disabled** with no link to change it. If you see this when Update Delay is off or you don't use ShieldPRO, another plugin or custom code may be the cause. See step 6 of [Diagnose a site that will not auto-update](/guides/installation/diagnose-a-site-that-will-not-auto-update/).

WordPress normally runs automatic updates twice a day, so after these checks allow a day, plus any delay, before looking again.

Contact the developer if the plugin or theme shows no auto-updates setting at all, or still doesn't update after the wait. Many premium plugins and themes use their own update system, which may not work with WordPress automatic updates. Ask whether theirs does.
