---
title: "Suspend a user manually"
---

Suspending a user signs them out everywhere and stops them logging in again until you unsuspend them, with [two exceptions](#what-suspension-doesnt-block). It doesn't delete the account or change the user's posts.

Manual suspension requires ShieldPRO. Any administrator can suspend or unsuspend other users. If [Security Admin](/components/security-admin/security-admin-overview/), Shield's own PIN protection, is on, only someone with Security Admin access can do this to an administrator.

<a id="How-to-manually-suspend-WordPress-user-Qu-IC"></a>

## How to manually suspend WordPress user

1.  Go to **Shield → Configure → Users → Suspended accounts**. Turn on **Allow Manual User Suspension**, which is off by default, and click **Save changes**. Leave it on: if you turn it off, suspended users can log in again until you turn it back on.

    [![Allow Manual User Suspension enabled under Configure, Users, Suspended accounts](/downloads/5f068f6930ac3fee1dd8.jpg)](/downloads/5f068f6930ac3fee1dd8.jpg)

2.  In the WordPress menu, go to **Users → All Users** and edit the user you want to suspend. You can't suspend your own account, so the checkbox isn't on your own profile.
3.  Check **Suspend Account** and click **Update User**. Shield ends all the user's sessions as soon as you save.

    [![WordPress user settings showing Suspend Account checked and a suspension timestamp.](/downloads/5d5204020cab7935c341.png)](/downloads/5d5204020cab7935c341.png)

4.  Review the user's application passwords and IP addresses, as described in [What suspension doesn't block](#what-suspension-doesnt-block).

When a suspended user tries to log in with the correct password, they're told the account is suspended and to contact the site administrator.

[![Suspended account notice asking the user to contact the website administrator](/downloads/82ae476a2c0e6675fc50.png)](/downloads/82ae476a2c0e6675fc50.png)

### What suspension doesn't block

-   **Application passwords**: these let other apps and services use your site as that user, through the REST API. Suspension doesn't stop them, so revoke any the user has on the same profile page. [Learn about application passwords](/guides/compatibility/use-application-passwords/).
-   **Whitelisted IP addresses**: a suspended user can still log in from an IP address on Shield's [bypass list](/components/ip-blocking/scope-of-ip-exceptions/), even though the profile page says they can never log in. Their past logins in the [WP Activity Log](/components/logs/review-site-activity/) show which addresses they've used. If one is on the bypass list, remove it, unless other people you trust still need it there. While it stays on the list, the suspended user can still log in from it.

## How to unsuspend the user

On the user's profile page, uncheck **Suspend Account** and click **Update User**. Their earlier sessions aren't restored, so they need to log in again.

To learn what to do about inactive WordPress accounts, read our [blog article on inactive users](https://getshieldsecurity.com/blog/block-inactive-wordpress-users/).
