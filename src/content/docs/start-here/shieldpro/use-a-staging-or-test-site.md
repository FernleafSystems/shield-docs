---
title: "Use a staging or test site"
---

<a id="Future-Plans-KvU9c"></a>
<a id="future-plans"></a>

ShieldPRO has no special license for dev or staging sites. To use Pro on a staging site with its own URL, activate a license for that URL.

<a id="Staging-Site-License-Alternative-Option-LQI3m"></a>
<a id="staging-site-license-alternative-option"></a>

## License your staging site

Your staging site's domain must point to a public IP address. You can't add a site that runs only on your own computer, but you can still use the free version of Shield there.

1. In [Sites Manager](https://getshieldsecurity.com/account/sites/), click **+ Activate Sites**. This opens a form that shows how many unused licenses you have. Nothing is activated yet.
2. If you have no unused licenses, [ask Shield support](https://getshieldsecurity.com/support/) whether your staging URL counts towards your license limit, and how to add it if it doesn't. If it counts, choose one of these:
    - [Upgrade your subscription](/start-here/shieldpro/upgrade-a-subscription/) to cover more sites. Today you pay only the [pro-rata price difference](https://getshieldsecurity.com/pricing/).
    - [Move your live site's license to staging](/start-here/shieldpro/manage-site-licenses/#move-a-license-to-another-site). **The live site loses Pro protection until you move it back.**
3. [Add the staging URL in Sites Manager](/start-here/shieldpro/manage-site-licenses/#how-to-add-site-license), if you haven't already.
4. On the staging site, [check the license](/start-here/shieldpro/activate-a-license/#check-the-license-on-your-site). Shield shows **Licence Active** when Pro is on.

<a id="Considerations-When-Importing-To-And-From-Staging-Sites-CwCF9"></a>
<a id="considerations-when-importing-to-and-from-staging-sites"></a>

## Copy your site between live and staging

After you copy your live site to staging, [check the license](/start-here/shieldpro/activate-a-license/#check-the-license-on-your-site) on the staging site. Pro turns off there if the check finds no [license for the staging URL](#license-your-staging-site). While Pro is off, Pro-only options use their defaults. Your saved Pro settings return when Pro is active again.

If you push staging to live and replace the live database, you also replace the live site's Shield settings and license status. If your live site uses Pro, follow these steps so you can recover them after the push:

1. Before the push, [download a backup of the live site's Shield settings](/guides/import-export/back-up-settings/). Pro must be active there, so if you moved its license to staging, [move it back](/start-here/shieldpro/manage-site-licenses/#move-a-license-to-another-site) first.
2. Push staging to live.
3. On the live site, [check the license](/start-here/shieldpro/activate-a-license/#check-the-license-on-your-site) and make sure Shield shows **Licence Active**.
4. Review the Shield settings on the live site. If you want the previous ones back, [restore your saved file](/guides/import-export/back-up-settings/#restore-a-saved-configuration).

To copy only Shield settings, without the rest of the site, see [Copy settings from staging to live](/guides/import-export/staging-to-live/).
