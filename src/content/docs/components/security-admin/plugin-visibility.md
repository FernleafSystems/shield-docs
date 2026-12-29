---
title: "Plugin visibility"
---

Yes, this is possible.

To hide plugins (the entire Plugins page) from non-security admin users, you can use Security Admin Restriction feature [detailed here](/components/security-admin/restriction-options/).

If you select "Activate" option for "Plugins", you'll restrict access to your site plugins - the whole Plugins page will be hidden for non-security admin users. 

Also, if they try to access _/wp-admin/plugins.php_ directly, they'll get message that they're not allowed to access that page.

_Only_ the security admins authorised with the [security admin PIN](/components/security-admin/turn-security-admin-on-or-off/)) will be able to access this page.
