---
title: "Recognise plugin conflicts"
---

In a plugin conflict, one plugin, or one of its settings, stops another plugin working properly. A typical sign is that the problem goes away when you turn off one of the plugins.

The issues below have been reported when using Shield with certain page builders. If your problem isn't listed, or the checks below don't explain it, follow [Debug a plugin conflict](/guides/compatibility/debug-a-plugin-conflict/) to find the cause safely on a staging site.

<a id="Elementor-Pro-wont-edit-pages-unless-its-in-safe-mode-s68JW"></a>

## Elementor Pro wont edit pages unless its in safe mode

Elementor's Safe Mode loads the editor without your theme or other plugins, such as Shield. If the editor works only in Safe Mode, one of them may be stopping it. If it fails in Safe Mode too, skip to the check with your host below.

Elementor shows your page in a frame (iFrame) while you edit it. If Shield is set to block all frames, [the editor may not load](https://elementor.com/help/elementor-not-loading/).

1.  In Shield, go to **Configure → Hardening → Browser security headers** and check **Block iFrames**.
2.  If it's set to **On: Block All iFrames**, change it to **On: Allow iFrames On The Same Domain** and select **Save changes**. This is Shield's default, and it still stops other websites showing your pages in frames.
3.  Clear any page cache, then reload the editor with Safe Mode off.

If the editor still doesn't load, check these in order. If you changed **Block iFrames**, leave it on the new setting, as more than one thing may be blocking frames.

1.  If you've added [Content Security Policy](/components/http-headers/content-security-policy/) rules in Shield, look for `frame-ancestors`. This rule controls which sites can show your pages in a frame, so it needs to allow your own site, for example `frame-ancestors 'self'`.
2.  If the editor fails in Safe Mode too, ask your host whether the web server sends a header that blocks frames. If it does, ask them to allow frames from your own site.
3.  Follow [Debug a plugin conflict](/guides/compatibility/debug-a-plugin-conflict/).

<a id="Avada-Live-builder-wont-load-or-edit-pages-W-8Du"></a>

## Avada Live builder won't load or edit pages

Shield's **Block iFrames** setting can also stop Avada Live working.

1.  In Shield, go to **Configure → Hardening → Browser security headers**. If **Block iFrames** is set to **On: Block All iFrames**, change it to **On: Allow iFrames On The Same Domain** and select **Save changes**.
2.  Clear any page cache, then reload Avada Live.

If it still doesn't load, leave **Block iFrames** on the new setting if you changed it, and check these in order:

1.  If you've added Content Security Policy rules in Shield, check that `frame-ancestors` allows your own site, as explained in [the steps for Elementor](#Elementor-Pro-wont-edit-pages-unless-its-in-safe-mode-s68JW).
2.  Ask your host whether the web server sends a header that blocks frames. If it does, ask them to allow frames from your own site.
3.  Follow [Debug a plugin conflict](/guides/compatibility/debug-a-plugin-conflict/).

<a id="Conflict-with-WP-Bakery-plugin-SggDF"></a>

## Conflict with WP Bakery plugin

This was reported with the XStore theme, which uses WP Bakery as its builder. With Shield's **Admin Users** option on, administrators without [Security Admin](/components/security-admin/security-admin-overview/) access couldn't edit the theme's Static Blocks with WP Bakery, although editors and other allowed users could.

**Admin Users** is under **Configure → Security Admins → What the PIN protects**. It stops administrators creating, deleting, promoting or demoting other administrators unless they have Security Admin access. Entering the Security Admin PIN gives an administrator this access until they log out or it times out.

If **Admin Users** is off, it isn't the cause, so follow [Debug a plugin conflict](/guides/compatibility/debug-a-plugin-conflict/). If it's on, test it, on a staging site if you have one:

1.  Log in as an affected administrator who isn't a [Persistent Security Admin](/components/security-admin/persistent-security-admins/) (who always has Security Admin access), from an IP address that isn't [whitelisted in Shield](/components/ip-blocking/scope-of-ip-exceptions/), as Shield doesn't apply **Admin Users** to either. Without entering the PIN, try to edit a Static Block. If the edit works, you don't have this conflict.
2.  If it fails, open Shield, enter the Security Admin PIN and try the same edit again. If it still fails, **Admin Users** isn't the cause. Follow [Debug a plugin conflict](/guides/compatibility/debug-a-plugin-conflict/) instead.

If the edit works only after you enter the PIN, one of the PIN's restrictions is involved, and **Admin Users** is the likely one. Choose one of these:

-   **Keep Admin Users on** - The administrator enters the PIN before editing Static Blocks. The PIN also gives access to Shield's settings and everything else it protects, so share it only with people who should have that access.
-   **Turn Admin Users off** - This removes its protection for every administrator, so do it only if you can't share the PIN. Turn it off and save, then log out and back in to end PIN access. Try the edit again in the same way, without the PIN. If it still fails, turn the option back on and follow [Debug a plugin conflict](/guides/compatibility/debug-a-plugin-conflict/). If it works, **Admin Users** was the cause. If you tested on a staging site, turn the option off on your live site too.

Please also report the problem to the developers of WP Bakery and your theme. We haven't confirmed why the option has this effect, but these details may help them:

-   While **Admin Users** is on, Shield removes `administrator` from the list returned by `get_editable_roles()` for anyone without Security Admin access. That function lists the roles a user can assign to others, not the role they have.
-   The builder or theme may use this list to decide whether the current user is an administrator. If so, a capability check such as `current_user_can( 'manage_options' )` would be more reliable.
-   Shield also withholds the `edit_users` and `create_users` capabilities, but only when a submitted form would create an administrator or change another administrator's account. This is less likely to be the cause.
