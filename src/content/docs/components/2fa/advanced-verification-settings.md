---
title: "Advanced verification settings"
---

These options adjust two-factor authentication (2FA) but don't turn it on. You'll need at least one [2FA method](/components/2fa/how-2fa-works/) in use first.

-   [**2FA Remember Me**](/components/2fa/remember-me/) (ShieldPRO) - Lets users choose, when they verify, to skip 2FA at later logins on the same browser and IP address for the number of days you set (up to 90). Off by default.
-   [**Allow Backup Codes**](/guides/regain-access/sign-in-with-a-2fa-backup-code/) - Lets each user generate a single-use code for when their other 2FA methods are unavailable. Off by default. Users must [generate and save their code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in) while they're still signed in. If your site uses email 2FA, turn this on and save your own code too, as you could be locked out if your host blocks email.
-   **2FA Verification Page** - Sets which page users see when they verify their login:
    -   **WP Login Page** (default) - Looks like the WordPress login page.
    -   **Custom Shield MFA Page** - Shield's own page. Choose this if 2FA conflicts with your WordPress login page or doesn't work properly there.
-   [**2FA User Config Page**](/components/2fa/user-configuration-pages/) - Sets where users manage their own 2FA. Select one or both:
    -   **WP User Profile Page** (default) - Adds 2FA settings to the WordPress profile. Keep this selected if administrators need to view or remove 2FA for other users.
    -   **Dedicated WP Admin Page** - Adds a separate **Login Security** page to the WordPress admin menu.

<a id="Where-to-find-these-options-dwUXd"></a>

## Where to access these options

Go to **Shield → Configure → Users → Advanced options**. Select **Save changes** after changing an option.

[![Advanced user options showing two-factor verification and setup page choices.](/downloads/19b7d5b2542e4925bc39.jpg)](/downloads/19b7d5b2542e4925bc39.jpg)

Example settings, not the defaults

**Note**: If an emailed code doesn't arrive, [find a missing 2FA email](/guides/regain-access/find-a-missing-2fa-email/). If you're already locked out, [find out who can restore access](/guides/regain-access/check-who-can-restore-access/).
