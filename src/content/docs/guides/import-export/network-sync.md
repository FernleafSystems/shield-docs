---
title: Set up automatic network sync
description: Set up a sync profile on the master site and connect clients to receive its settings.
---

You can share Shield settings from one **master site** with other WordPress sites, called **clients**. Each site needs a ShieldPRO plan that includes Network Sync. To check, open **Configure → Import/Export → Network Sync** in Shield on each site. If you see the **Automatic Network Import/Export** switch, the site's plan includes it.

Clients receive the settings saved in the master's **sync profile**, which is separate from the master's own settings. Saving settings on the master alone won't update clients. To update them, [change the sync profile](#choose-which-settings-stay-in-sync).

To set up a client, approve it on the master, then connect from the client. It can join the network for automatic updates or import the profile once.

## Approve a client on the master site

> Only connect sites you trust. An import overwrites matching settings on the client. [Back up the client's settings](/guides/import-export/back-up-settings/) before connecting it. Restoring that backup also returns **Automatic Network Import/Export** and the master site connection to their saved state. It won't remove imported IP bypass rules, which let requests from the listed IPs skip Shield's security checks.

1. On both sites, open **Configure → Import/Export → Network Sync** in Shield and turn on **Automatic Network Import/Export**. Both sites need this on, even for a one-time import.
2. On the master, [review the sync profile](#choose-which-settings-stay-in-sync). It controls which settings clients receive and whether they also receive IP bypass rules and sidebar shortcuts. Leave **Share manual IP bypass rules with client sites** off unless you trust those IPs on every client. If it's on, even a one-time import adds these rules.
3. Select **Manage other sites → Add client sites** and enter the client's WordPress home URL, including any site path. Use HTTP or HTTPS without a username or password. Shield rejects localhost and private IP addresses, but not domains that point to private addresses. Make sure the domain leads to the intended site from the master's server. If you can't check this, ask the master's host to confirm it.
4. Confirm that you trust the client to receive the profile, then choose how it will connect. Both choices approve the client, but no settings transfer until you finish on the client.
   - **By invitation**, for automatic updates: leave **Send an invitation to each site** checked and select **Send invitations**. Then [accept the invitation on the client](#by-invitation).
   - **Manually**, for automatic updates or a one-time import: clear **Send an invitation to each site** and select **Add sites**. Then [connect from the client](#manual-connection).

## Connect the client

Import exclusions keep selected settings on this client unchanged. They don't block IP bypass rules or sidebar shortcuts shared by the master.

### By invitation

On the client, select **Click to review** in the invitation notice at the top of a Shield admin page. Verify the master's URL. Select **Manage options import exclusions** to choose any settings that must stay local to this client, then confirm that you trust the master. **Accept Invite** joins the network, imports the profile immediately and enables future updates.

If no invitation appears, check that **Automatic Network Import/Export** is turned on in Shield on the client. A site can't receive a new invitation while it's joined to a master, has any sites listed under its own **Manage other sites** or has an invitation waiting for review. Rejecting an invitation pauses new ones for an hour. An approved client can [connect manually](#manual-connection) without waiting.

### Manual connection

If the client shows **My master site**, it has already joined a network. [Disconnect it](#stop-automatic-imports) before joining another or using **Import once**.

1. On the client's **Network Sync** tab, select **Join a network** and enter the master's WordPress home URL. Make sure its domain leads to the intended site from the client's server. If you can't check this, ask the client's host to confirm it.
2. Choose **Join network** for automatic updates. For a single transfer without a lasting connection, choose **Import once**.
3. Under **Master site verification**, select **Master site already trusts this site**. You've already approved this client on the master, so you don't need a secret key.
4. Select **Manage options import exclusions** to choose any settings that must stay local to this client.
5. Confirm that you trust the master to overwrite settings, then select **Join network** or **Import settings**.

### Check the import

- **Joined clients** can check **My master site** for **Settings imported**.
- For **Import once**, look for **Options imported successfully**. After the page reloads, check that a setting you imported matches the profile. Choose one the client didn't exclude. The client remains approved on the master. When access is no longer needed, open **Manage other sites** on the master and select **Remove site** (the trash icon) for that client.

If the import failed, check these before retrying:

- The URL entered on the client is the master's WordPress home URL.
- The client's WordPress home URL is listed under **Manage other sites** on the master.
- **Automatic Network Import/Export** is turned on at both sites.

## Choose which settings stay in sync

On the master's **Network Sync** tab, select **Manage other sites → Configure sync profile**.

Shield creates the profile from the master's current settings when you first open it or add a client. Later changes to the master's settings aren't copied automatically. To change what clients receive:

- **Copy the master's current settings:** select **Copy settings from this site**, then **Copy**. This replaces the profile's values and saves them immediately. Its exclusions stay in place.
- **Edit the profile's values:** change them here, then select **Save Settings**. The master's own settings don't change.
- **Include or exclude settings:** choose whole groups, or expand a group to choose individual settings. These choices save automatically. Settings excluded here aren't sent to any client.

You can also share the following items. Shield takes them directly from the master at each import, so you don't need to copy them into the profile. Select **Save Settings** after changing either option.

- **Share manual IP bypass rules with client sites:** sends IP addresses you've [added to the master's bypass list](/components/ip-blocking/investigate-ip-rules/#How-to-add-IP-to-the-bypasswhitelist-WS8Xt) to every client that imports the profile, including one-time imports. Requests from these IPs skip Shield's security checks on those clients, including the firewall, IP blocking, two-factor authentication and the Security Admin PIN. Leave this off unless you trust every IP on every client. Each import includes up to 100 rules. If the master has more, check **Investigate → IP Rules** on each client and add any missing IPs you need. Turning sharing off won't [remove rules already imported](#stop-automatic-imports).
- **Share sidebar shortcuts with client sites:** adds the master's [shortcuts to Shield pages](/guides/upgrades/v22-6/) to the Shield sidebar on joined clients, alongside their own. One-time imports don't include them. Turning sharing off removes them from clients at the next sync.

Joined clients import the profile daily. The master also prompts them to import sooner after:

- **A saved profile change**, including **Copy**, or a change to the master's shared shortcuts. Shield waits at least a minute after the last change.
- **A new bypass IP on the master**, if IP sharing is on. Shield doesn't add the one-minute wait.

On the master, **Settings sent** under **Manage other sites → Current Sync** confirms only that the master exported the profile. [Check the import](#check-the-import) on the client to confirm it applied the settings.

## Stop automatic imports

On the client, select **Network Sync → My master site → Disconnect**. This keeps the current settings and imported IP bypass rules, but removes the master's shared shortcuts. To revoke access to the profile, also remove the client under **Manage other sites** on the master.

To remove imported bypass rules, first stop the master from adding them again. If the client used **Import once**, skip to deleting the rules.

- **For this client only:** disconnect it.
- **One IP, for every client:** delete its rule from the master's **Investigate → IP Rules**. This also ends its bypass on the master.
- **All IPs, for every client:** turn off IP sharing in the master's sync profile and select **Save Settings**.

Clients keep the rules they already imported. On each affected client, open **Investigate → IP Rules**, look for bypass rules with labels starting **Imported-** and [delete those you don't want](/components/ip-blocking/investigate-ip-rules/#How-to-remove-IP-from-the-bypasswhitelist-vxlIG).

## Transfer settings by file

For a one-time transfer without connecting the sites, [download a settings file](/guides/import-export/back-up-settings/) on the source site. The file uses that site's current settings, not its sync profile, and includes up to 100 of its manual IP bypass rules.

> After the import, requests from the IPs in those rules [skip Shield's security checks](#choose-which-settings-stay-in-sync) on the receiving site. Only import the file if you trust them all there.
>
> Importing the file also replaces the receiving site's **Automatic Network Import/Export** setting and master site connection with the source's. This can disconnect it from its master or point it to a different one. Check both on the **Network Sync** tab afterwards.

On the receiving site, open **Import/Export File**, choose the file under **Import settings**, confirm the overwrite and select **Import Options**. See [Copy settings from staging to live](/guides/import-export/staging-to-live/) for the full procedure.

- [Back up settings to a file](/guides/import-export/back-up-settings/)
- [Copy settings from staging to live](/guides/import-export/staging-to-live/)
