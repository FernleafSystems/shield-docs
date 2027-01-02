---
title: "User configuration pages"
---

By default, users manage their own 2FA settings on their WordPress user profile page. You can choose to offer a separate page in the WordPress admin area instead, or both.

-   **WP User Profile Page** (default): adds a **Multi-Factor Authentication** section to each user's **Profile** page.
-   **Dedicated WP Admin Page**: adds a **Login Security** page to the WordPress admin menu, under **Users** for administrators and under **Profile** for users who can't manage other users. It makes 2FA settings easier to find than on the longer profile page.

**Before you turn off WP User Profile Page**: turning it off also removes the **Multi-Factor Authentication** section that administrators see when they edit another user's profile. Administrators need that section to remove that user's 2FA, for example [when the user is locked out](/components/2fa/remove-google-authenticator/#help-a-locked-out-user). The **Login Security** page only manages your own 2FA.

Go to **Shield → Configure → Users → Advanced options**. Find **2FA User Config Page**, select one or both, then select **Save changes**.

[![Advanced user options with both the profile and dedicated admin pages enabled for 2FA setup](/downloads/71f9a5a24cc2c81be0dc.jpg)](/downloads/71f9a5a24cc2c81be0dc.jpg)

If you clear both options, Shield switches **WP User Profile Page** back on.

**Note**: With ShieldPRO, you can also [add the 2FA settings to a page on your site](/components/2fa/embed-2fa-controls/) for logged-in users, using a shortcode.
