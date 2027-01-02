---
title: "Beta access"
---

Turn on Beta Access to have WordPress offer you beta versions of the Shield Security plugin as updates. It's off by default.

We recommend enabling Beta Access _only_ after receiving advice from [our Customer Support team](/start-here/getting-help/contact-shieldpro-support/).

> **Note**: [ShieldPRO](https://getshieldsecurity.com/) is required for this option. [Compare ShieldPRO features](/start-here/shieldpro/compare-shieldpro-features/).

A beta version of Shield:

-   may contain unknown bugs.
-   may contain fixes, not yet in a public release, for bugs that affect only some customers.
-   is not supported like a public release. If you have a problem with one, [check whether to go back to your original version or just tell us](/guides/installation/install-a-beta-version/#check-the-beta-is-running).

## Before you turn it on

-   **Prepare your site.** Use a staging copy, not your live site. Make a backup you can restore and note your current Shield version, in case you need to go back to it. See [what to do before installing a beta](/guides/installation/install-a-beta-version/#How-to-install-a-beta-version-of-the-plugin-X38RY).
-   **Check Self AutoUpdate.** Betas follow the same [Shield automatic update setting](/components/general-settings/shield-automatic-updates/) as public releases, so WordPress can install one without asking you. To choose when a beta installs, set **Self AutoUpdate** to **Disabled**, on the same page as Beta Access. This also stops automatic updates to public releases.

## Turn on Beta Access

1.  Go to **Shield → Configure → Shield → Advanced options**.
2.  Turn on **Beta Access** and save your changes.

    [![Beta Access is switched on at the bottom of Shield advanced options.](/downloads/e345d469d7ce67ad6e85.jpg)](/downloads/e345d469d7ce67ad6e85.jpg)

3.  In the main WordPress menu, go to **Dashboard → Updates** and select **Check again**. If a beta is available, it's listed as a normal Shield update. To confirm that it's a beta, check that its version number is higher than the one on [Shield's WordPress.org page](https://wordpress.org/plugins/wp-simple-firewall/).

If there's a public release newer than your installed version, WordPress offers that instead. Install it, then check again for a beta.

After installing a beta, [check that it's running](/guides/installation/install-a-beta-version/#check-the-beta-is-running).

## Turn off Beta Access

1.  Go to **Shield → Configure → Shield → Advanced options**, turn off **Beta Access** and save your changes.
2.  If a beta is still listed under **Dashboard → Updates**, select **Check again** to clear it.
3.  If you changed **Self AutoUpdate**, set it back to your previous choice.

Turning off Beta Access stops new beta offers, but doesn't remove a beta you've already installed. You'll still be offered any public release with a higher version number. To stop using the beta before then, [return to your original version](/guides/installation/install-a-beta-version/#to-revert-back-to-the-original).
