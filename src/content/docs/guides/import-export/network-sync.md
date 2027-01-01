---
title: Set up automatic network sync
description: Set up a sync profile on the master site and connect clients to receive its settings.
---

With an eligible ShieldPRO plan on each site, you can use one **master site** to share a **sync profile** with other WordPress sites, called **clients**. The profile starts with the master's settings and keeps its own values. Saving settings on the master alone won't update clients.

## Approve a client on the master site

> Only connect sites you trust. An import overwrites matching settings on the client. [Back up the client's settings](/guides/import-export/back-up-settings/) before connecting it. Restoring this backup won't remove imported IP bypass rules.

1. On both sites, open **Configure → Import/Export → Network Sync** in Shield and turn on **Automatic Network Import/Export**.
2. On the master, [review the sync profile](#choose-which-settings-stay-in-sync) before approving the client. Leave **Share manual IP bypass rules with client sites** off unless you trust those IPs to bypass Shield restrictions on every client. Even a one-time import can add these rules.
3. Select **Manage other sites → Add client sites** and enter the client's WordPress home URL, including any site path. Use HTTP or HTTPS without credentials. Shield rejects localhost and private IP addresses entered directly, but a hostname can resolve to a private address. Before approval, check that the master resolves the hostname to the intended site. Ask your host if unsure.
4. Choose how to connect and confirm that you trust the client to receive the profile.
   - For an **invitation** to receive ongoing updates, leave **Send an invitation to each site** checked and select **Send invitations**.
   - To **connect manually** for ongoing updates or a one-time import, clear **Send an invitation to each site** and select **Add sites**.

## Connect the client

### By invitation

On the client, select **Click to review** in the invitation notice at the top of a Shield admin page. Verify the master's URL, use **Manage options import exclusions** to protect local settings and confirm that you trust the master. **Accept Invite** imports the profile immediately and enables future updates.

If no invitation appears, check that Network Sync is enabled on the client. A site can't receive a new invitation while it has a master, active clients or a pending invitation. Rejecting an invitation pauses new ones for an hour. An approved client can [connect manually](#manual-connection) without waiting.

### Manual connection

If the client shows **My master site**, [disconnect from the current master](#stop-automatic-imports) before joining another network.

1. On the client's **Network Sync** tab, select **Join a network** and enter the master's WordPress home URL. Check that the client resolves the hostname to the intended site.
2. Choose **Join network** for ongoing updates. For a single transfer without a lasting connection, choose **Import once**.
3. Under **Master site verification**, select **Master site already trusts this site** for the client you approved.
4. Select **Manage options import exclusions** to keep any settings that must stay local to this client.
5. Confirm that you trust the master to overwrite settings, then select **Join network** or **Import settings**.

### Check the import

- **Joined clients** can check **My master site** for **Settings imported**.
- For **Import once**, look for **Options imported successfully**. After the page reloads, check that a setting you imported matches the profile. Choose one the client didn't exclude. The client remains approved on the master. When access is no longer needed, open **Manage other sites** on the master and select **Remove site** (the trash icon) for that client.

If the import failed, check the URLs and the master's client list before retrying.

## Choose which settings stay in sync

On the master's **Network Sync** tab, select **Manage other sites → Configure sync profile**.

- Include or exclude whole groups, or expand a group to choose individual settings. These choices save automatically.
- To share the master's current settings, select **Copy settings from this site**, then **Copy**. This replaces the profile's values and keeps its exclusions.
- After editing profile values or sharing options, select **Save Settings**.

Joined clients check daily. When the saved profile changes, Shield queues a sync for active clients and waits at least a minute after the last change before notifying them.

On the master, **Settings sent** under **Manage other sites → Current Sync** confirms only that the master exported the profile. [Check the import](#check-the-import) on the client to confirm it applied the settings.

## Stop automatic imports

On the client, select **Network Sync → My master site → Disconnect**. This keeps the current settings. To revoke access to the profile, also remove the client under **Manage other sites** on the master.

Disconnecting or turning off IP sharing leaves existing bypass rules in place. On the client, open **Investigate → IP Rules** and [remove any unwanted imported bypasses](/components/ip-blocking/investigate-ip-rules/#How-to-remove-IP-from-the-bypasswhitelist-vxlIG).

## Transfer settings by file

For a one-time transfer without connecting the sites, [download a settings file](/guides/import-export/back-up-settings/) on the source site. On the receiving site, open **Import/Export File**, choose the file under **Import settings**, confirm the overwrite and select **Import Options**. See [Copy settings from staging to live](/guides/import-export/staging-to-live/) for the full procedure.

- [Back up settings to a file](/guides/import-export/back-up-settings/)
- [Copy settings from staging to live](/guides/import-export/staging-to-live/)
