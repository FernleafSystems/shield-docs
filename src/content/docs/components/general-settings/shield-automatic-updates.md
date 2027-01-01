---
title: "Shield automatic updates"
---

To control automatic updates for Shield itself, open **Configure → Shield → Advanced options → Self AutoUpdate**. Choose an option and select **Save changes**. This setting takes precedence over the auto-update choice for Shield on the WordPress **Plugins** screen.

[![Self AutoUpdate set to Let The Plugin Decide under Shield advanced options](/downloads/9114dc048bcf75814f4c.jpg)](/downloads/9114dc048bcf75814f4c.jpg)

| Self AutoUpdate | When WordPress can update Shield automatically |
| --- | --- |
| **Let The Plugin Decide** (default) | After five days or ShieldPRO's [Update Delay](/components/scans/update-delay/), whichever is longer. The wait starts when Shield first detects that version and starts again for each newer version. |
| **Disabled** | Never. You'll need to update Shield manually. |
| **As Soon As Possible** | At the next automatic update run, even if you've set an Update Delay. |

For example, with **Let The Plugin Decide**, a two-day Update Delay leaves the wait at five days. A seven-day Update Delay makes it seven days in total.

WordPress runs updates on a schedule, so installation can happen later. If an update is overdue, [check scheduled update jobs](/guides/installation/check-scheduled-update-jobs/).
