---
title: "Use Shield on multisite"
---

Install Shield once, then network activate it under **Plugins** in **Network Admin**. It then protects every site in the network.

All the sites share one set of Shield settings. Only network administrators (super admins) can change them, from the Shield menu in **Network Admin**. Administrators of individual subsites don't see this menu.

To use ShieldPRO, [activate your license](/start-here/shieldpro/activate-a-license/) with the address of the network's main site. ShieldPRO then works on every site in the network.

Before you rely on Shield across a network, check these differences:

-   **Hide Login** - It has no effect on multisite. [Your login page stays at `wp-login.php`](/components/login-protection/hide-the-login-page/#if-the-new-address-isnt-in-use).
-   **[Security Admin](/components/security-admin/security-admin-overview/)** - This uses a PIN to protect Shield and important WordPress settings. On multisite it protects fewer WordPress settings, and some restrictions don't apply to super admins. See [what it restricts on multisite](/components/security-admin/restriction-options/).
-   **Inactive themes** - Shield may [report a theme as inactive](/start-here/basics/common-questions-about-shield/#Security-Dashboard-Shield-indicates-parent-child-theme-as-a-security--T_FPw) when another site in the network is using it. Check every site before you delete a theme.
