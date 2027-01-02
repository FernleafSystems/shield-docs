---
title: "Plugin visibility"
---

To hide the WordPress **Plugins** page from administrators who haven't entered the Security Admin PIN, use the Security Admin [restriction options](/components/security-admin/restriction-options/):

1.  If you haven't already, [set a PIN to turn on Security Admin](/components/security-admin/turn-security-admin-on-or-off/). Nothing is restricted until you do.
2.  In Shield, go to **Configure → Security Admins → What the PIN protects**.
3.  Under **Plugins**, select **Activate** to restrict access to the whole page. This also restricts **Install**, **Update** and **Delete**, so you don't need to select them. Then select **Save changes**.

Other administrators can then no longer open the Plugins page, or activate, install, update or delete plugins from the WordPress dashboard. If they try to access _/wp-admin/plugins.php_ directly, they'll get a message that they're not allowed to access that page. The **Plugins** menu is hidden too, unless it contains another page they can still open, such as WordPress's **Plugin File Editor**.

These users can still open the Plugins page:

-   Administrators who have entered the Security Admin PIN, until their session times out.
-   Administrators listed as [persistent Security Admins](/components/security-admin/persistent-security-admins/), who don't need the PIN (ShieldPRO).
-   Administrators using a [whitelisted IP address](/components/ip-blocking/scope-of-ip-exceptions/).
-   Super admins on WordPress Multisite.

To check the result, log in with an administrator account that isn't covered by this list, from an IP address that isn't whitelisted. You shouldn't be able to open the Plugins page.

If the **Plugin File Editor** is the only other page restricted administrators can open in the **Plugins** menu, [disabling file editing](/components/wordpress-apis/disable-file-editing/) hides the editor and the menu. Separate menus that plugins add elsewhere in the dashboard may still appear.
