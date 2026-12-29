---
title: "Persistent Security Admins"
---

The Persistent Security Admins option is a part of the [Security Admin system](https://getshieldsecurity.com/blog/shield-wordpress-security-plugin-part-2-super-admin/), allowing you to assign specific admin users as Security Admins. This means that these admins won't need to authorise with a security admin PIN; they will automatically become Security Admins.

Before you start using this option, please ensure that

1.  [Security Admin system is enabled](/components/security-admin/turn-security-admin-on-or-off/)
2.  Specified users have admin role
    
    (To verify a user’s admin role, please go to the Users page in your WordPress admin area and check their role.)
    

<a id="How-to-use-Persistent-Security-Admins-option-l0iJw"></a>

## How to use Persistent Security Admins option

To use this option, please go to the main sidebar menu > Configure > Security Admin > Security Admin Protection > **Security Admins** field<strong>.</strong>

You can include:

1.  Username (e.g., **_test admin 1_**); or
2.  user email (e.g., <strong><em>`user@example.invalid`</em></strong>); or
3.  user ID (e.g., **_17_**).

  

**Important Notes**

1.  If you add a user who does not have an admin role, the settings will not apply, and the field will remain empty.
2.  If you enter an email address or user ID, it will be converted to the associated username.

After setting up Persistent Security Admins, the next time these listed admin users log in, they will automatically be recognized as Security Admins without needing to enter a [security admin PIN](/components/security-admin/turn-security-admin-on-or-off/).

> **Note**: ShieldPRO is required for Persistent Security Admin option. To upgrade and get all the other features and benefits of ShieldPRO, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
