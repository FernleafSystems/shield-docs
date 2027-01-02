---
title: "Troubleshoot IP source changes"
---

You choose an **IP Source** in Shield, such as `HTTP_CF_CONNECTING_IP`, but later find it has changed to `REMOTE_ADDR` or another source. This setting tells Shield [where to find each visitor's IP address](/components/general-settings/visitor-ip-detection/). Shield can [change it automatically](#why-does-this-happen). This is usually harmless if the new source shows your own address when you connect the same way your visitors do. If it shows a proxy's address instead, Shield can treat many visitors as one, and blocking that address can lock them all out.

## Check the new source

If you already know that no source shows your address, for example because the IP source guide sent you here, go to [No source shows your address](#no-source-shows-your-address).

If you don't know whether your site is behind a proxy such as Cloudflare, or how to connect through it, ask your host first.

The guide to choosing the IP source covers the full check. Before you save anything there:

- If only a source other than `REMOTE_ADDR` shows your address, don't skip the guide's checks for false headers. Visitors may be able to fake the address in these sources, and Shield doesn't check for that when it picks one.
- If you chose a specific source and it's missing from the **IP Source** list, don't save yet. Your choice may still be saved but unavailable on this visit, with **Automatically Detect Visitor IP** showing in its place, and saving would replace it. First follow [If the source you need isn't listed](/components/general-settings/visitor-ip-detection/#if-the-source-you-need-isnt-listed). If your site no longer uses the proxy that source belongs to, or your host says it can't be listed, you can choose from the sources that are listed.

Then follow [Choose the IP source](/components/general-settings/visitor-ip-detection/#choose-the-ip-source) from start to finish, even if the new source shows your address. If its final check on a different connection fails, come back to [Confirm the fix](#confirm-the-fix).

### No source shows your address

Don't save changes under **Shield → Configure → Shield → General** yet. Your saved source may be missing from the list on this visit, and saving would replace it.

1. Check whether a listed address is also yours. Compare it with your public IP address. If only one of the two contains colons, one is IPv6 and the other is IPv4, so both could be yours. Look for the listed address in your device or router's network details, or ask your internet provider. If it's yours, treat it as a match.
2. If none is yours, tell your host which sources are listed and what each one shows. Ask them which one should hold the visitor's address, and to correct it if it doesn't. If your site is behind a proxy and they can't correct the source it uses, ask them to put visitors' addresses in `REMOTE_ADDR` instead, accepting them only from the proxy's servers.
3. Once you have a match, go back to [Choose the IP source](/components/general-settings/visitor-ip-detection/#choose-the-ip-source) and complete it.

## Confirm the fix

The guide ends with a check on a different connection. If the source doesn't show the address you expect there, use only step 1 of [No source shows your address](#no-source-shows-your-address) to check whether both addresses belong to that connection, before you change anything. If they do, your source is correct and you're done. If they don't, ask your host which source always holds the visitor's address and can't be faked with a false header. Then select it, save and check again.

<a id="Why-does-this-happen-kUqlR"></a>
<a id="why-does-this-happen"></a>

## Why the source changes

Shield checks the source about once a month, when an administrator opens a page in the WordPress admin area. It looks up that administrator's public IP address, then saves the first source that contains it. It checks `REMOTE_ADDR` first, so `REMOTE_ADDR` replaces your choice if both show that address. This can happen soon after you choose a source, because saving it doesn't delay the next check. If no source contains the administrator's address, the setting stays as it is.

If your site is behind a proxy but that administrator connects straight to the server, for example through their computer's hosts file, `REMOTE_ADDR` holds their address. Shield then saves it for the whole site, even though it holds the proxy's address for everyone else.

If **Automatically Detect Visitor IP** is selected, which is the default, Shield checks up to once a day until it finds a match, then saves that source in its place.

An imported settings file can also replace the setting, and so can [network sync](/guides/import-export/network-sync/), which copies settings from a master site to others.

## If the source changes again

You can't turn off the monthly check, so fix the cause, then [check the source](#check-the-new-source) once more:

- **An administrator connects straight to the server** — Ask whether any of them does, and check your own connection too. Anyone who does needs to connect through the proxy.
- **The site uses network sync** — Check whether the **IP Source** value in the [sync profile](/guides/import-export/network-sync/#choose-which-settings-stay-in-sync) on the master site suits this site. If it doesn't, [exclude the setting from this site's imports](/guides/import-export/back-up-settings/#find-import-exclusions).
- **Neither applies, or it still changes** — Give your host the source names and what each one shows. Ask them to put visitors' addresses in `REMOTE_ADDR`, accepting them only from your proxy's servers if you use one. Shield checks `REMOTE_ADDR` first, so the monthly check should then keep it.
