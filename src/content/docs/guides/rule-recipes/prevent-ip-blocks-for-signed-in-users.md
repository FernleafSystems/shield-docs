---
title: "Prevent IP blocks for signed-in users"
---

**Use either recipe only if CrowdSec IP Blocking is already set to Disabled.** These temporary ShieldPRO rules let signed-in administrators and, optionally, Editors skip **automatic IP blocks only**. They don't remove the IP rule, override a manual or CrowdSec block, or help someone who still needs to sign in.

Before testing, check **Configure → Attacks → CrowdSec → CrowdSec IP Blocking** on both staging and live. If either blocking option is selected, leave it in place and skip both recipes. Shield checks for automatic blocks before the exception runs, even if the IP isn't on CrowdSec's list.

Instead, [check the WP Activity Log](/components/logs/review-site-activity/) and confirm the block type under **Investigate → IP Rules**. If legitimate activity triggered an automatic block, correct the cause and select **Delete IP** only on the affected address's **Auto Block** row. Confirm the deletion.

The older ShieldPRO video [Prevent IP blocks for signed-in users](https://vimeo.com/908627415) shows the idea. Use the conditions below for Shield 22.6.

<a id="Prevent-IP-Blocking-for-Admins-Rule-Summary-Ne15W"></a>

## Prevent IP Blocking for Admins Rule Summary

Use the rule only while you investigate [offences](/components/ip-blocking/offence-limit/). Avoid whitelisting the IP, which can affect everyone sharing it.

Use an isolated staging site that doesn't share test activity with CrowdSec. That alone doesn't confirm **CrowdSec IP Blocking** is disabled. Keep an administrator signed in from a dedicated public test IP without a bypass. If testing the Editor rule, sign in an Editor and a Contributor in separate browser sessions on the test IP before triggering the block. Have a second administrator sign in from a different IP.

1. Under **Configure → Attacks → Automatic IP blocking**, check that **Offense Limit** is above zero. Zero disables automatic blocking.
2. Under **Bot signals**, note the current **404 Detect** setting. Select **Increment Offense Counter** and **Save changes**.
3. In a separate, signed-out browser on the test IP, open a missing page such as `/shield-test-missing-1/` that returns a WordPress 404. Have the second administrator check **Offenses** for that IP under **Investigate → IP Rules**. Try one missing page at a time until the count reaches the limit. If the count doesn't rise, stop requesting pages and go to step 4.
4. Have the second administrator restore **404 Detect** and save, even if the test fails.

Continue only if the test IP shows **Auto Block** and **Blocked** and the signed-out browser sees the block on a normal page. **Blocked/High Reputation** means Shield isn't enforcing the automatic block. If either check fails, stop or repeat the setup from a different dedicated public test IP without a bypass.

<a id="Setting-Up-Admin-User-Role-Rule-Steps-VL_-R"></a>

### Setting Up Admin User Role Rule Steps

1. As the second administrator, open **Configure → Custom Rules Manager → Create New Rule**.
2. Under **If**, use **Add Another Condition** to join these three conditions with **AND**. Leave each set to **As-Is**.
   - **Is Valid Public IP Address**
   - **Is Logged In Normal**
   - **Is User Admin Normal** — this checks the WordPress capability `manage_options`, which custom roles can also have.
3. Under **Then**, select **Prevent Shield IP Auto Block**. Leave out **Is IP Blocked Auto** as a condition. If you check for a block here, Shield can remember “blocked” for the rest of the request and ignore the exception.
4. Enter **Prevent Admin IP Blocks** as the rule name and **Prevent automatic IP blocks for signed-in administrators** as the description.
5. Keep Shield's existing whitelisting rules and exceptions enabled, accept the responsibility warning and select **Create New Rule**. The rule becomes active immediately.

On the same test IP, check that the signed-in administrator gets through and the signed-out browser still sees the block. If either check fails, switch off the rule in **Custom Rules Manager** and leave it off your live site.

<a id="Setting-Up-Admin-And-Editor-User-Roles-Rule-Steps-it75n"></a>

### Setting Up Admin And Editor User Roles Rule Steps

To limit the exception to the Administrator and Editor roles, use two rules with different names. In the first, replace **Is User Admin Normal** with **User Has WP Role** and enter `administrator` in **User Role**. Repeat the steps for the second rule with `editor`. Keep **AND** and the other conditions in each rule.

Avoid **User Has WP Capability** with `edit_posts` for this purpose. Authors, Contributors and users with custom grants can have that capability too. Repeat the test with an Editor and an ordinary Contributor. Only the Editor should get the exception in that comparison.

After testing, switch off the staging rules. Have the second administrator clear only the test block under **Investigate → IP Rules** by selecting **Delete IP** on the test address’s **Auto Block** row and confirming.

If the tests pass and you need the exception, confirm **CrowdSec IP Blocking** is already **Disabled** on your live site before recreating only the tested rules there. [Monitor the WP Activity Log](/components/logs/review-site-activity/), correct the cause of the offences and switch off the temporary rules. If you lose access, [follow the recovery guide](/guides/regain-access/check-who-can-restore-access/).

We also recommend you to read:

-   [What Is The Custom Rules Builder And How To Use it?](/components/custom-rules/create-a-custom-rule/) (+Video)
-   [A collection of examples for building your own custom security rules](/guides/rule-recipes/) (+Videos)
-   [A Complete Guide To The Shield's Custom Rules Builder](/components/custom-rules/rules-builder-reference/)
