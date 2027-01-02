---
title: "Disable a known PIN"
---

Disabling Security Admin deletes your PIN and turns off the whole Security Admin system. It also clears the list of [persistent Security Admins](/components/security-admin/persistent-security-admins/), who have access without entering the PIN. Shield's settings, and [anything else the PIN protects](/components/security-admin/restriction-options/), will be open to other WordPress administrators until you set a new PIN.

If you only want a different PIN, open **Configure → Security Admins → Security Admin**, enter and confirm the new PIN under **Security Admin PIN**, then select **Save changes**. Anyone who has already entered the old PIN keeps access until their Security Admin session [times out](/components/security-admin/access-timeout/).

To disable your current Security Admin PIN:

1. In Shield, open **Configure → Security Admins**. Enter your current PIN if asked. [Forgotten your PIN?](/guides/regain-access/recover-a-forgotten-security-admin-pin/)
2. In the **Security Admin** section, look at the **Security Admins** field. If it lists any persistent Security Admins, note the names so you can add them back later.
3. Select **Disable Security Admin** at the top of the page, then confirm.

[![Security Admins configuration highlighting the Disable Security Admin button.](/downloads/4edf7803835f0a67812c.jpg)](/downloads/4edf7803835f0a67812c.jpg)

Security Admin is off when **Disable Security Admin** no longer appears and the page says "A PIN needs to be set to enable the Security Admin."

To turn it back on, [set a new Security Admin PIN](/components/security-admin/turn-security-admin-on-or-off/).

<a id="Forgotten-PIN-sahV2"></a>

## Forgotten PIN?

If you can't open Shield because you've forgotten your PIN, [recover your Security Admin access](/guides/regain-access/recover-a-forgotten-security-admin-pin/).
