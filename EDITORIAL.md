# Editing Shield articles

Start with the question that brought the reader here. Keep what helps them answer it, act on it or avoid harm. Assume they know WordPress, but not Shield's own terms.

## Cut words, not meaning

Try deleting a sentence before rewriting it. Keep any condition, consequence or choice the reader would otherwise have to guess.

| Before | After | Why |
| --- | --- | --- |
| “To get your invoice, please follow these steps.”<br>“Start with step one.” | Delete both | The heading and numbered steps already say this. |
| This option can be enabled under the Shield main sidebar > Configure > Users > Advanced options > **2FA Remember Me**. Simply set the number of days that Shield will “remember” a successful 2FA login. | In **Shield → Configure → Users → Advanced options**, set **2FA Remember Me** to the number of days Shield should remember a successful 2FA login. | The path shows where to go. The action stays outside it. |
| If it was successful, the QR code image will no longer be visible. | The activation date and a **Remove** button replace the QR code. | It names what appears on success, not just what disappears. |

## Explain settings in context

Link a setting to its guide and say what it changes here. Its name alone doesn't explain that.

**Before**

> Shield waits five days, or longer if you've set a longer Update Delay.

**After**

> With [**Self AutoUpdate**](src/content/docs/components/general-settings/shield-automatic-updates.md) set to **Let The Plugin Decide**, WordPress can install a Shield update automatically once five days have passed since Shield first detected it. ShieldPRO's [**Update Delay**](src/content/docs/components/scans/update-delay.md) postpones automatic WordPress core, plugin and theme updates. Setting it to **7 days** also extends Shield's own wait to seven days in total. Shorter delays leave it at five.

Now the effect, the start of the wait and the total are clear. Example links here open repo files. In articles, use site paths such as `/components/scans/update-delay/`.

## Keep the main path clear

- **Give each procedure one home.** [Enable Google Authenticator](src/content/docs/components/2fa/enable-google-authenticator.md) links to the backup code steps instead of repeating them.
- **Move exceptions out of the steps** unless they change what to do now. In the same article, help for a missing setup button has its own section.
- **Warn before an action that can't be undone**, even if another article covers recovery. “Select **Import Options**” alone hides this risk.

> Importing overwrites existing settings and can't be undone. Download the current settings first if you might need them again.

## State the ShieldPRO requirement once

If the article lists prerequisites, include it there. [Get started with ShieldBACKUPS](src/content/docs/guides/backups-and-restores/get-started-with-shieldbackups.md) needs ShieldPRO Plus and says so in one bullet.

> - Run the latest version of Shield with your [ShieldPRO Plus](https://getshieldsecurity.com/pricing/) license [active on this site](src/content/docs/start-here/shieldpro/activate-a-license.md).

Otherwise, if the whole task needs ShieldPRO, make this marker the first paragraph. It appears as a label on the website and a bold link in Beacon, our in-app help.

```md
**[ShieldPRO only](/start-here/shieldpro/compare-shieldpro-features/)**
```

For a task across several sites, change only the link text, such as **ShieldPRO required on both sites** or **ShieldPRO required on each site**.

If only part of an article needs ShieldPRO, mark that part, as [Shield settings](src/content/docs/components/general-settings/shield-settings.md) does for Beta Access.

## Check before changing advice

- **Shield:** check labels, paths, defaults and behaviour in the current version. Before retiring an article, check whether the setting has just moved, as silentCAPTCHA did from **Bots and IPs** to **Attacks**.
- **Prices, plans, licenses and services:** use [Which articles to recheck](ARTICLE-MAINTENANCE.md) to find the source and every affected article.
- **Screenshots:** use a current one where it shows a control or result better than prose. Keep paths and warnings in text.

## Test it on a fresh reader

Give someone only the current article and its images. Ask them to read to the end, then quote anything they can't understand and name what's missing, without filling the gap themselves.

Then compare it with the original for anything useful that was lost. Being better than the original isn't enough if it's still unclear on its own.
