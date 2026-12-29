---
title: "Suspend a user manually"
---

Until now, WordPress user accounts are either on, or non-existent. There’s been no option to suspend user account such that they’re still on your site, but login isn’t permitted.

Shield helps admins to suspend a user and prevent any further login. It doesn’t delete the user, or affect their posts or change any other aspect of the account. It simply prevent authentication by that user and thereby no login is possible.

Only the admin may unsuspend these accounts.

<a id="How-to-manually-suspend-WordPress-user-Qu-IC"></a>

## How to manually suspend WordPress user

First, you may go to the main Shield sidebar menu > Configure > Users > Suspended Accounts and enable "Allow Manual User Suspension" option.

[![Allow Manual User Suspension enabled under Configure, Users, Suspended accounts](/downloads/5f068f6930ac3fee1dd8.jpg)](/downloads/5f068f6930ac3fee1dd8.jpg)

Access to Allow Manual User Suspension option

Then, you may go to the profile page of the user you want to suspend > check the "Suspend Account" checkbox > and click to save:

[![WordPress user settings showing Suspend Account checked and a suspension timestamp.](/downloads/5d5204020cab7935c341.png)](/downloads/5d5204020cab7935c341.png)

The user account that is “suspended” will never be able to log into the site (until they’re unsuspended).

**Note**: To unsuspend the user, just uncheck the "Suspend Account" checkbox.

When a suspended user tries to login, they’ll be told the account is suspended and they’ll be directed to contact the site administrator:

[![Suspended account notice asking the user to contact the website administrator](/downloads/82ae476a2c0e6675fc50.png)](/downloads/82ae476a2c0e6675fc50.png)

To learn what to do about inactive WordPress accounts, [read the blog article here](https://getshieldsecurity.com/blog/block-inactive-wordpress-users/).
