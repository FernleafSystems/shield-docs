---
title: "Shield automatic updates"
---

To control automatic updates for Shield itself, open **Configure → Shield → Advanced options → Self AutoUpdate**. Choose an option and select **Save changes**. This setting takes precedence over the auto-update choice for Shield on the WordPress **Plugins** screen.

[![Self AutoUpdate set to Let The Plugin Decide under Shield advanced options](/downloads/9114dc048bcf75814f4c.jpg)](/downloads/9114dc048bcf75814f4c.jpg)

ShieldPRO's separate [**Update Delay**](/components/scans/update-delay/) setting postpones automatic updates for WordPress core, plugins and themes.

| Self AutoUpdate | When WordPress can update Shield automatically |
| --- | --- |
| **Let The Plugin Decide** (default) | After five days if **Update Delay** is **Off** or set to five days or less. If you choose **7 days**, the total wait is seven days. |
| **Disabled** | Never. You'll need to update Shield manually. |
| **As Soon As Possible** | At the next automatic update run, even if you've set an Update Delay. |

With **Let The Plugin Decide**, the wait starts when Shield first detects an update on your site. It starts again if Shield detects a newer version.

WordPress can install the update on its next scheduled run after the wait ends. If Shield doesn't update, [check scheduled update jobs](/guides/installation/check-scheduled-update-jobs/).
