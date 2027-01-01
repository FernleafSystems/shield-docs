---
title: "Prevent IP blocks for signed-in users"
---

These temporary ShieldPRO rules let signed-in administrators and, optionally, Editors skip **automatic IP blocks only**. Shield blocks the IP address, so offences by anyone using it can also lock out signed-in users. The rules don't remove the IP rule, override a manual or CrowdSec block, or help someone who still needs to sign in.

**Use these rules only if [CrowdSec IP Blocking](/components/bot-detection/crowdsec-integration/) is already set to Disabled on both staging and live sites.** Check **Configure → Attacks → CrowdSec → CrowdSec IP Blocking**. A staging site can block IPs on CrowdSec's list even if it doesn't [share activity with CrowdSec](/components/bot-detection/crowdsec-integration/#How-does-CrowdSec-integration-work-21bAA).

If **Block Request** or **Block Request With Ability To Auto-Unblock** is selected on either site, keep that setting and skip the rules below. With CrowdSec IP Blocking enabled, Shield checks for automatic blocks before these rules can prevent them, even for IPs that aren't on CrowdSec's list.

Instead, [check the WP Activity Log](/components/logs/review-site-activity/) and confirm the block type under **Investigate → IP Rules**. If legitimate activity triggered an automatic block, correct the cause and select **Delete IP** only on the affected address's **Auto Block** row. Confirm the deletion.

The older ShieldPRO video [Prevent IP blocks for signed-in users](https://vimeo.com/908627415) shows the idea. Use the conditions below for Shield 22.6.

<a id="Prevent-IP-Blocking-for-Admins-Rule-Summary-Ne15W"></a>

<a id="prevent-ip-blocking-for-admins-rule-summary"></a>

## Set up and test the rules

Use the rule only while you investigate [offences](/components/ip-blocking/offence-limit/). Avoid whitelisting the IP, which can affect everyone sharing it.

This test deliberately triggers an automatic block on the test IP. Use an isolated staging site that doesn't share test activity with CrowdSec.

1. Choose a dedicated public test IP outside [Shield's bypass list](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD). Use a normal page and missing pages whose paths are outside the [Request Path Whitelist](/components/ip-blocking/allow-request-paths/). Otherwise Shield may skip the checks.
2. Sign in as an administrator from the test IP. If testing the Editor rule, sign in an Editor and a Contributor in separate browser sessions from the same IP. The Contributor lets you check that another signed-in role is still blocked. Stay signed in throughout the test.
3. Have a second administrator sign in from a different IP to manage the test block.
4. Under **Configure → Attacks → Automatic IP blocking**, check **Offense Limit**. Stop if it's zero, as that disables automatic blocking.
5. Under **Bot signals**, note the current **404 Detect** setting. Select **Increment Offense Counter** and **Save changes**.
6. In a separate, signed-out browser on the test IP, open a missing page such as `/shield-test-missing-1/` that returns a WordPress 404. Have the second administrator check **Offenses** for that IP under **Investigate → IP Rules**. Try one missing page at a time until the count reaches the limit. If the count doesn't rise, stop requesting pages.
7. Have the second administrator restore **404 Detect** to the setting you noted and select **Save changes**, even if the test failed. If the count didn't reach the limit, [clean up](#clean-up-and-go-live) and stop.

Continue only if both checks pass.

- Under **Investigate → IP Rules**, the test IP shows **Auto Block** and **Blocked**. **Blocked/High Reputation** means Shield isn't enforcing the automatic block.
- The administrator's browser and the signed-out browser both show the block when you open a normal page from the test IP.

If either check fails, [clean up](#clean-up-and-go-live), then stop or repeat the setup with another dedicated public test IP outside Shield's bypass list.

<a id="Setting-Up-Admin-User-Role-Rule-Steps-VL_-R"></a>

### Setting Up Admin User Role Rule Steps

1. As the second administrator, open **Configure → Custom Rules Manager → Create New Rule**.
2. Under **If**, use **Add Another Condition** to join these three conditions with **AND**. Leave each set to **As-Is**.
   - **Is Valid Public IP Address**
   - **Is Logged In Normal**
   - **Is User Admin Normal** — this checks the WordPress capability `manage_options`, which custom roles can also have.
3. Under **Then**, select **Prevent Shield IP Auto Block**. Leave out **Is IP Blocked Auto** as a condition. It checks for a block before the exception takes effect, so Shield can still block the request.
4. Enter **Prevent Admin IP Blocks** as the rule name and **Prevent automatic IP blocks for signed-in administrators** as the description.
5. Leave [**Automatically honour Shield Security PRO's existing whitelisting rules and exceptions**](/components/custom-rules/rules-builder-reference/#whitelisting-checkbox) selected so that Shield skips the rule for requests it already exempts, such as those from bypassed IPs. Accept the responsibility warning and select **Create New Rule**. The rule becomes active immediately.

From the test IP, open the same page in the administrator's browser and the signed-out browser. The signed-in administrator should see the page and the signed-out visitor should still see the block. If either check fails, [clean up](#clean-up-and-go-live) and don't use the rule on your live site.

If you don't need the Editor rule, skip to [Clean up and go live](#clean-up-and-go-live).

<a id="Setting-Up-Admin-And-Editor-User-Roles-Rule-Steps-it75n"></a>

### Setting Up Admin And Editor User Roles Rule Steps

To limit the exception to the Administrator and Editor roles, switch off **Prevent Admin IP Blocks** in **Custom Rules Manager** first. Otherwise that rule could let the administrator through even if the new rule fails.

As the second administrator, create two rules with different names using the steps above. In the first, replace **Is User Admin Normal** with **User Has WP Role** and enter `administrator` in **User Role**. Repeat the steps for the second rule with `editor`. Keep **AND** and the other conditions in each rule.

Avoid **User Has WP Capability** with `edit_posts` for this purpose. Authors, Contributors and users with custom grants can have that capability too.

Repeat the test on the same page from the test IP. The Administrator and Editor should see the page. The Contributor and signed-out visitor should still see the block. If any result differs, [clean up](#clean-up-and-go-live) and don't use these rules on your live site.

### Clean up and go live

After testing, or if you stop early, switch off any staging rules you created in **Custom Rules Manager**. If the test IP has an **Auto Block** row under **Investigate → IP Rules**, have the second administrator select **Delete IP** on that row and confirm.

If the tests pass and you need the exception, confirm **CrowdSec IP Blocking** is already **Disabled** on your live site. Then recreate there either **Prevent Admin IP Blocks** or the two role rules, whichever you tested and need. Don't combine them, as the first rule also covers custom roles with `manage_options`. [Monitor the WP Activity Log](/components/logs/review-site-activity/), correct the cause of the offences and switch off the temporary rules. If you lose access, [follow the recovery guide](/guides/regain-access/check-who-can-restore-access/).

We also recommend you to read:

-   [What Is The Custom Rules Builder And How To Use it?](/components/custom-rules/create-a-custom-rule/) (+Video)
-   [A collection of examples for building your own custom security rules](/guides/rule-recipes/) (+Videos)
-   [A Complete Guide To The Shield's Custom Rules Builder](/components/custom-rules/rules-builder-reference/)
