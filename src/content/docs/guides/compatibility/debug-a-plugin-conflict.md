---
title: "Debug a plugin conflict"
---

If you suspect a conflict between Shield and another plugin, first record the exact steps, expected result, error and time. Save any relevant [WP Activity Log](/components/logs/review-site-activity/) entries and note the plugin versions and settings.

<a id="How-to-debug-the-problemconflict-ZN62h"></a>

## How to debug the problem/conflict

Use a private staging copy with a restorable backup. Keep an administrator session open. Before testing, open Shield on staging from the connection you'll use. If a notice says no security features apply to you, use another connection, because Shield is skipping its checks and the problem may not appear. Test the same action with the same user role and connection each time.

1. Try to reproduce the problem on staging. If you can't, stop and compare staging with the live site. If you can, test any available Shield update on staging. Stop if the update resolves the problem.
2. **Deactivating Shield clears scan results and File Locker's saved copies.** Under **Configure → Shield → Advanced options**, check whether **Delete Plugin Settings** (can erase settings and other Shield data) or **Run In MU Mode** (can keep Shield running) is on. Skip to step 4 if either setting is on, if you can't verify both are off or if you need to keep those records.
3. Deactivate Shield only on the private staging copy. On Multisite, ask the network administrator to do this on an isolated copy of the network. Try the action once, reactivate Shield immediately and repeat the test. If the problem persisted with Shield off, Shield is unlikely to be the cause. Record both results and stop unless the problem cleared with Shield off and returned with it on.
4. Match the failed action and any log entry to an area in **Configure**, such as **Login → Bot protection on forms** for a failed login bot check. Record one relevant setting's value, turn it off and save. Try the action again, then restore the original value, save and retest.
5. If the problem clears with the setting off and returns when you restore it, note that setting as a possible cause and stop. Otherwise, try another relevant setting. Change only one thing at a time.
6. If no setting explains the problem, check whether deactivating the other plugin could delete data. If so or you're unsure, skip this test. Otherwise, leave Shield active and test with the other plugin disabled. Reactivate it immediately and retest. If the problem clears only while that plugin is off, it may be involved too.

When you stop, restore all settings and confirm protection is back on.

For the best place to start with your support ticket submission, please [follow this link here](https://getshieldsecurity.com/support/).

**Please note** that only [ShieldPRO members](https://getshieldsecurity.com/) will receive technical support.

<a id="Very-important-information-you-should-include-with-your-support-reques-kVc0i"></a>

### Very important information you should include with your support request

Include the steps, versions, errors and results with each setting on and off. Remove private details from logs and screenshots. These questions can help narrow down the cause.

-   Does this problem happen while you're logged in as an Administrator user?
-   Did your IP address or administrator account bypass any Shield checks?
-   Do you have more than 1 website and can you replicate the problem on more than 1 site?
-   Which Shield features are active?
-   Is this a WordPress site, or WPMS site?
-   Are you running other WordPress security plugins?
-   On staging, does the problem occur with page or server caching temporarily disabled?
-   If it's relating to logins, are you using WordPress login plugins that create new, customize, and/or modify your login forms?
-   Does this occur with certain themes? Have you tested a default WordPress theme on staging?
