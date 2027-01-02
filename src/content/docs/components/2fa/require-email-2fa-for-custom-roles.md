---
title: "Require email 2FA for custom roles"
---

Custom roles registered in WordPress appear in Shield's settings alongside the built-in ones, so you don't normally need any code to [enforce 2FA by email](/components/2fa/enforce-email-2fa/) for them.

## Select the role in Shield

1.  [Set up email 2FA](/components/2fa/set-up-email-verification/) if you haven't already. Once it's on, users in every selected role must verify their login, including administrators by default. Complete step 2 before you sign out.
2.  Make sure an administrator can still get in if the emailed codes don't arrive, for example by [creating and saving a backup code](/guides/regain-access/sign-in-with-a-2fa-backup-code/#create-a-backup-code-while-signed-in).
3.  Go to **Shield → Configure → Users → Two-factor authentication**.
4.  Under **Enforce - Email Authentication**, select your custom role, then select **Save changes**.
5.  Keep your current session open. In a private browser window, sign in as a user with that role. After the password, Shield should ask for a verification code. Enter the emailed code to finish signing in.

    **If the code doesn't arrive**, switch off **Enable Email Authentication** in your open session and select **Save changes**, so that nobody is locked out. [Check your site's email delivery](/components/2fa/test-email-delivery/), then switch the option back on, save and test again.

## Add roles with code

If you'd rather choose the enforced roles in code, for example to use the same setup on several sites, use the `shield/2fa_email_enforced_user_roles` filter. Complete steps 1 and 2 above first.

Add this to a small custom plugin or your child theme's _functions.php_ file. Replace `my-custom-role` with your role's slug, not its display name. To see your site's slugs, open the details arrow beside **Enforce - Email Authentication** and look under **All User Roles Available On This Site**.

~~~php
add_filter( 'shield/2fa_email_enforced_user_roles', function ( $roles ) {
	$roles[] = 'my-custom-role';
	return $roles;
} );
~~~

To add more roles, repeat the `$roles[]` line for each one. While email 2FA is on, the roles are enforced as soon as the code is running, but may not appear selected under **Enforce - Email Authentication** until Shield next saves its settings. You don't need to select them there.

Test as in step 5 above.

**Important**: Once Shield has saved these roles in its settings, removing your code doesn't remove them. To stop enforcing a role, remove the code first. Then, if the role is selected under **Enforce - Email Authentication**, unselect it and select **Save changes**.

### If you already use the old filter

Shield no longer uses the `odp-shield-2fa_email_user_roles` filter, so code that relies on it doesn't enforce anything. This includes code copied from our earlier GitHub gist. Complete steps 1 and 2 above first, because the roles are enforced as soon as you update the code. Then replace the old name with `shield/2fa_email_enforced_user_roles` and test as in step 5 above.

<a id="let-users-manage-2fa-on-your-website"></a>

## Add 2FA settings to your frontend

This is separate from enforcing roles. With ShieldPRO, you can [embed 2FA controls](/components/2fa/embed-2fa-controls/) on a page of your site, so signed-in customers and clients can manage their own 2FA without opening their WordPress profile.
