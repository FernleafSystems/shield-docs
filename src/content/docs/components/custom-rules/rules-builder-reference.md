---
title: "Rules builder reference"
---

Use ShieldPRO’s [Custom Security Rules Builder](/components/custom-rules/create-a-custom-rule/) to choose which requests a rule affects and what happens when it matches.

**Test on a staging site first.** A new rule can take effect immediately and block your own access. Keep an administrator signed in, check [how to regain access](/guides/regain-access/check-who-can-restore-access/) and leave Shield's existing whitelisting rules and exceptions enabled.

<a id="How-Does-Security-Rule-Work-e3lUZ"></a>

## How Does Security Rule Work?

A Security Rule is simple, it works like this:

**IF** `{{ certain conditions are met }}`    **THEN** `{{ take specific actions }}`   

For both examples, use an existing test page that WordPress serves without a redirect or a cached response. We'll use `/rule-test/`. Substitute your page's exact path, including the trailing slash. Check that the page opens both signed in and signed out before you start.

<a id="Example-1-WP-Die-For-Non-Logged-In-Users-as-a-Rule-VFzw6"></a>

### Example 1: WP Die For Non-Logged In Users, as a Rule

**If** a signed-out visitor opens the test page, **WP Die** stops that request and displays a message.

1. Open **Configure → Custom Rules Manager → Create New Rule**.
2. Under **If**, select **Match Request Path**. Choose **Equals** for **Match Type** and enter `/rule-test/` in **Path To Match**. Leave this condition set to **As-Is**. **Equals** compares the whole path, including case, without the query string.
3. Select **Add Another Condition** and choose **Is Logged In Normal**. Select **Invert** and join the conditions with **AND**. Both must match.
4. Under **Then**, select **WP Die**. Enter “The user is not logged in.” in **User Display Message**.
5. Enter a **Rule Name** such as **Signed out test** and a **Description** such as **Stop signed-out requests to the test page**.

**Check the confirmation boxes before saving**

- Keep _Automatically honour Shield's existing whitelisting rules and exceptions_ selected. That lets Shield skip this rule for exempt requests, including a whitelisted IP or when `forceoff` is active. Clearing it requires an additional warning acknowledgement and can make it harder to regain access.
- Read and accept _Creating custom rules is an advanced feature and I accept full responsibility for any problems arising from the rules I create._

Shield validates the form as you edit it. Resolve any errors, check the path, **AND** and **Invert**, then select **Create New Rule**.

**"Invert" option**

**As-Is** matches signed-in users for **Is Logged In Normal**. **Invert** reverses just that condition, so it matches signed-out visitors.

To correct a rule, switch it off under **Active** in **Custom Rules Manager** and use the edit button.

[![Custom Rules Manager highlighting the edit button for an active rule.](/downloads/03d04972e5d59b76bbc1.jpg)](/downloads/03d04972e5d59b76bbc1.jpg)

Select **Update This Rule** after editing, then switch the corrected rule back on under **Active** before testing.

From a connection without a Shield bypass, open `/rule-test/` in a signed-out browser. You should see the message below. Confirm that the same page opens normally when signed in and that other pages still open when signed out. Switch off the test rule in **Custom Rules Manager** when finished.

[![WordPress error page stating that the user is not logged in.](/downloads/2bdba9fc98bba2739cf3.png)](/downloads/2bdba9fc98bba2739cf3.png)

<a id="Example-2-Browser-UserAgent-as-a-Rule-GYMRp"></a>

### Example 2: Browser UserAgent, as a Rule

User agent is something web browsers send to the server and say "this is what I'm using to browse this website". Sometimes bots can fake this.

This example stops signed-out requests to the same test page only if the user agent contains `Mozilla`. Many browsers send that text, so it doesn't identify a particular browser.

Start with the first rule switched off. Create a new rule with a different name and description. Join all three conditions with **AND**.

1. **Match Request Path** — **Equals**, `/rule-test/`, **As-Is**.
2. **Match Request Useragent** — **Contains (case-insensitive)**, `Mozilla` in **Match Useragent**, **As-Is**.
3. **Is Logged In Normal** — **Invert**.

**Contains** looks for literal text. **Regular Expression** takes a pattern with delimiters, such as `#Mozilla#i` for a case-insensitive match. For this example, enter just `Mozilla` with **Contains (case-insensitive)**.

Select **WP Die** and enter “Your user agent contains Mozilla.” as the **User Display Message**. Check the same confirmation boxes as before and select **Create New Rule**.

**"OR" option**

This table compares just the user agent and sign-in conditions.

| User agent contains `Mozilla` | Signed out | Both conditions match (AND) | At least one matches (OR) |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |
| Yes | No | No | Yes |
| No | Yes | No | Yes |
| No | No | No | No |

**Keep AND selected.** The builder applies **OR** to all three conditions together. The path alone would then stop every non-exempt request to the test page, and either of the other conditions could stop requests elsewhere.

Test the four cases on staging with **AND**. Only the first should show your message. For the last two cases, use your browser’s developer tools to override the user agent with `RuleTest/1.0`. Reload the test page signed in and signed out, then restore the default user agent. Check another page too, then switch off the test rule.

<a id="What-Should-I-Know-About-Draft-Rules-MPXMb"></a>

## What Should I Know About Draft Rules?

Shield saves an unfinished rule as a draft while you work. A draft doesn't run. If you edit an active rule, its saved version still applies until you update it or switch it off.

Draft rules can be found under the Custom Rules Manager section.

[![Custom Rules Manager with the first rule switched off and editing controls highlighted](/downloads/9e3a5cbf289eff8db5c5.jpg)](/downloads/9e3a5cbf289eff8db5c5.jpg)

Example: Draft rule saved

If you reopen the builder within five minutes of the last draft update, Shield can restore your unfinished changes. After that, it uses the last saved version of an existing rule or a blank form for a new rule.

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
