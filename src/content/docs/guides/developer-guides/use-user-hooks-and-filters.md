---
title: "Use user hooks and filters"
---

These filters let your code change whether Shield treats a user's password as expired, or their account as idle or suspended.

Shield passes your callable its own result, `true` or `false`, followed by the additional parameters listed. Always return a `bool`. Any other type can cause a PHP fatal error.

The features these filters adjust require [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/). Each section says which settings must be on. Shield doesn't run the filters for requests from an IP address on its [bypass list](/components/ip-blocking/scope-of-ip-exceptions/).

**Important**: These filters decide who can log in. At login, returning `true` refuses the user, even an administrator. Returning `false` lets them past that check, even if Shield would have refused them. None of the filters signs out users who are already logged in, or stops [application passwords](/guides/compatibility/use-application-passwords/) from working through the REST API.

Add your code to a small custom plugin or your child theme's `functions.php`. Try it on a staging site first, from an IP address that isn't on the bypass list.

## \[Filter\] Is User Password Expired?

This filter adjusts the result of Shield's [password expiration](/components/users-and-sessions/password-policies/#Option-Password-Expiration-tBOFh) check. Shield uses it:

-   at login, when **Enforce Password Policies**, **Password Expiration** and **Auto-Suspend Expired Passwords** are all on
-   when a logged-in user opens the WordPress admin area, if **Enforce Password Policies** is on. Returning `true` here sends them to reset their password.

Filter: `shield/user/is_user_password_expired`

Return Type: `bool` (strict)

Additional Parameters:

1.  \[`\WP_User` \]`$user`
2.  \[`int` \] `$passAge` - the age (seconds) of the current password as determined by Shield
3.  \[`int` \] `$expireTTL` - the maximum password age (seconds). This is `0` if **Password Expiration** is off.

Available Since: v19.1.16

Code Example:

~~~
add_filter(
    'shield/user/is_user_password_expired',
    function ( $isExpired, $user, $passAge, $expireTTL ) {
       return $isExpired && \in_array( 'administrator', $user->roles );
    },
    10, 4
);
~~~

With this example, password expiration applies only to administrators. All other users can keep logging in with an expired password. A user who is refused can [reset their password to log in again](/components/users-and-sessions/suspend-users-automatically/#how-a-suspended-user-gets-back-in).

## \[Filter\] Is User Account Idle?

This filter adjusts the result of Shield's [idle account](/components/users-and-sessions/suspend-users-automatically/) check. Shield uses it at login when **Auto-Suspend Idle Users** is on and at least one role is selected under **Auto-Suspend Idle User Roles**. The filter then runs for users in every role, not only the selected ones.

Filter: `shield/user/is_user_account_idle`

Return Type: `bool` (strict)

Additional Parameters:

1.  \[`\WP_User` \]`$user`
2.  \[`int` \] `$idleFor` - the time (seconds) since the user last logged in or changed their password, as recorded by Shield
3.  \[`string[]` \] `$rolesToSuspend` - the slugs of the roles selected under **Auto-Suspend Idle User Roles**, such as `editor`

Available Since: v19.1.16

**Warning**: The example below can suspend you. A suspended administrator must reset their password to log in again, so check that your site can send password reset emails before you use it.

Code Example:

~~~
add_filter(
    'shield/user/is_user_account_idle',
    function ( $isIdle, $user, $idleFor, $rolesToSuspend ) {
       return $isIdle ||
          ( \in_array( 'administrator', $user->roles ) && $idleFor > MONTH_IN_SECONDS );
    },
    10, 4
);
~~~

This example also suspends any administrator who has been idle for more than 30 days, even if the Administrator role isn't selected in Shield.

## \[Filter\] Is User Account Hard Suspended?

This filter adjusts the result of Shield's check for a [manual ("hard") suspension](/components/users-and-sessions/suspend-a-user-manually/). Shield uses it at login, for every user, when **Allow Manual User Suspension** is on.

Filter: `shield/user/is_user_hard_suspended`

Return Type: `bool` (strict)

Additional Parameters:

1.  \[`\WP_User` \]`$user`

Available Since: v19.1.16

Code Example:

~~~
add_filter(
    'shield/user/is_user_hard_suspended',
    function ( $isHardSuspended, $user ) {
       return $isHardSuspended ||
          get_user_meta( $user->ID, 'my_account_on_hold', true ) === '1';
    },
    10, 2
);
~~~

This example also refuses login to any user whose `my_account_on_hold` user meta is `1`. `my_account_on_hold` is an example name for a value that your own code sets.

Resetting their password doesn't let these users back in. Your code must delete the value or change it. Shield doesn't show them as suspended on the WordPress Users page.

**Warning**: Keep `$isHardSuspended ||` in your own version. Without it, users you've suspended manually can log in again.
