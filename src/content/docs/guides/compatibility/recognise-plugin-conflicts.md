---
title: "Recognise plugin conflicts"
---

A plugin conflict is something that occurs when two plugins are incompatible with one another.

For example, when you're having issues with one plugin functioning properly, often the problem is caused by a conflict with another plugin.

**Note**: [Detecting the conflict](/guides/compatibility/debug-a-plugin-conflict/) is very important step to take because the problem can be resolved easily.

The following is known issue you may get when using Shield with other certain plugins.

<a id="Elementor-Pro-wont-edit-pages-unless-its-in-safe-mode-s68JW"></a>

## Elementor Pro wont edit pages unless its in safe mode

If Elementor Pro doesn't edit pages unless its in safe mode, the problem is likely caused by Elementor using iframes and your restrictions break it.

In this case, you will need to review Shield's HTTP Headers settings.

You may go to the Advanced Security Headers > Block iFrames, and then change settings from 'Block All iFrames' to 'On: Allow iFrames On The Same Domain'.

<a id="Avada-Live-builder-wont-load-or-edit-pages-W-8Du"></a>

## Avada Live builder won't load or edit pages

Just like for Elementor, you'll need to change Block iFrames setting in Shield - set to 'On: Allow iFrames On The Same Domain'. 

<a id="Conflict-with-WP-Bakery-plugin-SggDF"></a>

## Conflict with WP Bakery plugin

For example, the theme Xtore uses WP Bakery as builder. It has the functionality called 'Static Blocks' and it uses role management to decide which user can use these blocks.

When you have Security Admin - **Admin Users** option enabled in Shield, the static blocks edition with WP Bakery does not work for other admins. It does work for editors and all other allowed users.

In this case, you'll need to disable Admin Users option.

Our code will simply restrict certain capabilities, namely 'edit\_users' and 'create\_users' and only in the specific case of HTTP POST requests pertaining to the modification of a user's administrator role.

We're not sure how the WP Bakery plugin would be triggering it, but it's quite possible they are... but then they'd have to then also be looking up the capabilities mentioned above.

The other possibility, and frankly the most likely, is that they're using the function "get\_editable\_roles()" to determine whether the current user is an admin, or ratherwhat their role is. This is quite unorthodox but it's our first suspicion here.

If get\_editable\_roles() contains "administrator", then it suggests that the user is admin. The converse also being true. But in the case of this Security Admin option, we remove "administrator" from the list of editable roles. When you contact the WP Bakery plugin developers, you could suggest they don't use this as a reliable indicator of role level... far better use "user\_can( 'manage\_options' )".
