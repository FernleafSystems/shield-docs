---
title: "Create a custom rule"
---

A custom rule tells Shield what to do when a request matches the conditions you choose. For example, it can stop signed-out visitors opening a particular page.

**You need ShieldPRO to create custom rules.** See [what ShieldPRO includes and how to buy it](/start-here/shieldpro/compare-shieldpro-features/).

<a id="The-Custom-Rules-Builder-Summary-jSm9N"></a>
<a id="the-custom-rules-builder-summary"></a>

## Before you start

**A rule can lock you out.** A new rule becomes active as soon as you save it, and it can affect administrators too. Test it on a staging site first, and check [how to regain access](/guides/regain-access/check-who-can-restore-access/) before you save.

For your first rule, follow the [worked example](/components/custom-rules/rules-builder-reference/#Example-1-WP-Die-For-Non-Logged-In-Users-as-a-Rule-VFzw6). It gives the exact values to enter for a test page and shows how to check the result.

<a id="How-to-use-Custom-Rules-Builder--PUDME"></a>
<a id="how-to-use-custom-rules-builder"></a>

## Create and test the rule

1. Open **Shield → Configure → New Custom Rule**.

   [![Shield menu with Configure, Custom Rules Manager and New Custom Rule highlighted beside an empty Create New Rule form](/downloads/96be6b9c6ea48426747f.jpg)](/downloads/96be6b9c6ea48426747f.jpg)

   The new rule form in an earlier Shield version. Your menu may look slightly different.

2. Under **If**, choose a condition and fill in any fields that appear. Leave **As-Is** selected to match requests that meet the condition, or select **Invert** to match those that don't.
3. To use more than one condition, select **Add Another Condition**. Keep **AND** selected if every condition must match. With **OR**, any one of them is enough.
4. Under **Then**, which appears once you've chosen a condition, choose what Shield should do and fill in any fields that appear.
5. Enter a **Rule Name** and **Description**.
6. Leave [**Automatically honour Shield Security PRO's existing whitelisting rules and exceptions**](/components/custom-rules/rules-builder-reference/#whitelisting-checkbox) selected. Shield then skips the rule for [bypassed IPs](/components/ip-blocking/investigate-ip-rules/#How-to-reviewmanage-whitelisted-IPs-4tusD) and [whitelisted paths](/components/ip-blocking/allow-request-paths/). Clearing the box can make it harder to regain access if you're locked out.
7. Read the responsibility statement and tick its box to accept it.
8. Check your conditions again, then select **Create New Rule**. The rule is now active, and the button changes to **Update This Rule**. If you can't select **Create New Rule**, look for an empty field, an error or a responsibility box you haven't ticked.
9. Test a request that should match and one that shouldn't, using an IP that isn't bypassed and a path that isn't whitelisted. If either result is wrong, [switch the rule off](#switch-off-edit-or-delete-a-rule) before you edit it.

## Switch off, edit or delete a rule

Open **Configure → Custom Rules Manager** and find the rule.

- **Switch it off.** Use the switch under **Active**. Do this first if the rule doesn't work as you expected.
- **Edit or delete it.** Use the buttons under **Actions**. After editing, select **Update This Rule** to save. If you switched the rule off, switch it back on under **Active**.

If the form for a new or existing rule opens with unfinished changes, see [how drafts and **Reset** work](/components/custom-rules/rules-builder-reference/#What-Should-I-Know-About-Draft-Rules-MPXMb).

## More help with custom rules

-   [Custom rule recipes](/guides/rule-recipes/) for logins, admin sessions, uploads and IP blocks
-   [WordPress Security DIY With Shield’s Custom Rules Builder](https://getshieldsecurity.com/blog/custom-security-rules-builder/)
-   [Custom Rules Builder video](https://vimeo.com/908715157), recorded in an older ShieldPRO version
