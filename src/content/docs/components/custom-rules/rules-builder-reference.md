---
title: "Custom rule examples, drafts and Reset"
---

Use ShieldPRO’s [Custom Security Rules Builder](/components/custom-rules/create-a-custom-rule/) to choose which requests a rule affects and what happens when it matches.

**Test on a staging site first.** A new rule can take effect immediately and block your own access. Keep an administrator signed in, check [how to regain access](/guides/regain-access/check-who-can-restore-access/) and leave Shield's existing whitelisting rules and exceptions enabled.

<a id="How-Does-Security-Rule-Work-e3lUZ"></a>

## How Does Security Rule Work?

**IF** `{{ certain conditions are met }}`    **THEN** `{{ take specific actions }}`   

For both examples, use an existing test page that opens without a redirect. If your site uses a page cache, exclude just this page in your caching plugin or ask your host to do it, then clear its cached copy. We'll use `/rule-test/`. Substitute your page's exact path, including the trailing slash. Check that the page opens both signed in and signed out before you start.

Use a public IP outside [Shield's bypass list](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD) and a test page outside the [Request Path Whitelist](/components/ip-blocking/allow-request-paths/). Otherwise Shield skips the rule while its [whitelisting checkbox](#whitelisting-checkbox) is selected. If your IP is on the bypass list, test from another connection instead of removing it.

<a id="Example-1-WP-Die-For-Non-Logged-In-Users-as-a-Rule-VFzw6"></a>

### Example 1: WP Die For Non-Logged In Users, as a Rule

**If** a signed-out visitor opens the test page, **WP Die** stops that request and displays a message.

1. Open **Configure → Custom Rules Manager** and select **Create New Rule**. This opens the form and can restore a recent [unfinished draft](#what-should-i-know-about-draft-rules). To clear a draft you don't want, select **Reset**.
2. Under **If**, select **Match Request Path**. Choose **Equals** for **Match Type** and enter `/rule-test/` in **Path To Match**. Leave this condition set to **As-Is**. **Equals** compares the whole path, including case, without the query string.
3. Select **Add Another Condition** and choose **Is Logged In Normal**. **As-Is** matches signed-in users. Select **Invert** to reverse just this condition so it matches signed-out visitors. Join the conditions with **AND**. Both must match.
4. Under **Then**, select **WP Die**. Enter “The user is not logged in.” in **User Display Message**.
5. Enter a **Rule Name** such as **Signed out test** and a **Description** such as **Stop signed-out requests to the test page**.

<a id="whitelisting-checkbox"></a>

**Check the confirmation boxes before saving**

- Leave the _Automatically honour Shield Security PRO's existing whitelisting rules and exceptions_ checkbox selected. Shield then skips this rule for exempt requests, including bypassed IPs and whitelisted paths, and for everyone while the [`forceoff` recovery file](/guides/regain-access/check-who-can-restore-access/#temporarily-suspend-shield-restrictions) is in place. If you clear it, the rule ignores all these exemptions, even `forceoff`. Clearing it requires an additional warning acknowledgement and can make it harder to regain access.
- Read and accept _Creating custom rules is an advanced feature and I accept full responsibility for any problems arising from the rules I create._

Shield validates the form as you edit it. Resolve any errors, check the path, **AND** and **Invert**, then select the **Create New Rule** button below the form to save and activate the rule immediately.

Open `/rule-test/` in a signed-out browser. You should see the message below. Confirm that the same page opens normally when signed in and that other pages still open when signed out.

[![WordPress error page stating that the user is not logged in.](/downloads/2bdba9fc98bba2739cf3.png)](/downloads/2bdba9fc98bba2739cf3.png)

To correct a rule, switch it off under **Active** in **Custom Rules Manager** and use the edit button. If you see [unfinished changes](#what-should-i-know-about-draft-rules) you don't want, select **Reset** to restore the last saved version.

[![Custom Rules Manager highlighting the edit button for an active rule.](/downloads/03d04972e5d59b76bbc1.jpg)](/downloads/03d04972e5d59b76bbc1.jpg)

Select **Update This Rule** after editing, then switch the corrected rule back on under **Active** before testing again.

Switch off the test rule in **Custom Rules Manager** when finished.

<a id="Example-2-Browser-UserAgent-as-a-Rule-GYMRp"></a>

### Example 2: Browser UserAgent, as a Rule

A user agent is text a browser sends to identify itself. Bots can fake it.

This example stops signed-out requests to the same test page only if the user agent contains `Mozilla`. Many browsers send that text, so it doesn't identify a particular browser.

Start with the first rule switched off. Create a new rule with a different name and description. Join all three conditions with **AND**.

1. **Match Request Path** — **Equals**, `/rule-test/`, **As-Is**.
2. **Match Request Useragent** — **Contains (case-insensitive)**, `Mozilla` in **Match Useragent**, **As-Is**.
3. **Is Logged In Normal** — **Invert**.

**Contains** looks for literal text. **Regular Expression** takes a pattern with delimiters, such as `#Mozilla#i` for a case-insensitive match. For this example, enter just `Mozilla` with **Contains (case-insensitive)**.

Select **WP Die** and enter “Your user agent contains Mozilla.” as the **User Display Message**. Check the same confirmation boxes as before and select **Create New Rule** below the form.

**"OR" option**

On `/rule-test/`, the path condition always matches. This table shows what the rule would do on that page with **AND** or **OR**.

| User agent contains `Mozilla` | Signed out | Message with AND | Message with OR |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |
| Yes | No | No | Yes |
| No | Yes | No | Yes |
| No | No | No | Yes |

**Keep AND selected.** With **OR**, the path alone would stop every non-exempt request to the test page. Either of the other conditions could stop requests elsewhere.

Test all four cases on `/rule-test/` with **AND**. Only the first should show your message.

1. In your browser's developer tools, open **Network** and reload the test page. Select the page request and check its `User-Agent` request header. For the first two cases, use a browser whose header contains `Mozilla`.
2. Open the test page signed out and signed in. For the last two cases, use the developer tools to override the user agent with `RuleTest/1.0` and repeat both tests.
3. Restore the default user agent. Check that another page opens normally, then switch off the test rule.

<a id="What-Should-I-Know-About-Draft-Rules-MPXMb"></a>

## What Should I Know About Draft Rules?

Shield saves an unfinished rule as a draft while you work. A draft doesn't run. If you edit an active rule, its saved version still applies until you update it or switch it off.

To resume work, use the edit button in **Custom Rules Manager** within five minutes of the rule's last change.

- **New rule.** Look for the draft row with blank **Details** and a disabled **Active** switch. Selecting **Create New Rule** in the manager also reopens this draft. To activate it, complete the form and select the **Create New Rule** button below it.
- **Existing rule.** Use the row with the rule's saved name.

[![Custom Rules Manager highlighting a new draft with blank details and a disabled Active switch.](/downloads/9e3a5cbf289eff8db5c5.jpg)](/downloads/9e3a5cbf289eff8db5c5.jpg)

After five minutes without a change, the builder stops restoring the draft.

- **New rule.** Shield can delete the entire draft. Select **Create New Rule** in the manager to start again.
- **Existing rule.** The builder opens the last saved version. If you switch the rule on or off, or reorder the rules, the five minutes start again and older unfinished edits can reappear. Check the form before saving. Use **Reset** to discard unfinished edits.

<a id="What-Should-I-Know-About-Reset-Option-446Uz"></a>

## What Should I Know About Reset Option?

Look for **Reset** at the bottom of the rule form.

[![Reset is highlighted below an unfinished custom rule with two conditions.](/downloads/c205ef96bcd5d89c7db2.jpg)](/downloads/c205ef96bcd5d89c7db2.jpg)

Example: Reset rule option

For a new rule, **Reset** clears the form. When editing an existing rule, **Reset** discards unfinished changes and restores the last saved version. To deactivate the rule, use **Custom Rules Manager**.

We also recommend you to read:

-   [What Is The Custom Rules Builder And How To Use it?](/components/custom-rules/create-a-custom-rule/) (+Video)
-   [WordPress Security DIY With Shield’s Custom Rules Builder](https://getshieldsecurity.com/blog/custom-security-rules-builder/)
-   [A collection of examples for building your own custom security rules](/guides/rule-recipes/) (+Videos)
