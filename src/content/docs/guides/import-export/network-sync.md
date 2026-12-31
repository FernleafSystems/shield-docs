---
title: Set up automatic network sync
description: Set up a sync profile on the master site and connect clients to receive its settings.
---

With an eligible ShieldPRO plan, you can use one **master site** to share a **sync profile** with other WordPress sites, called **clients**. The profile starts with the master's settings and keeps its own values. Saving settings on the master alone won't update clients.

## Approve a client on the master site

> An import overwrites the matching settings on the client. [Back up the client's settings](/guides/import-export/back-up-settings/) before connecting it.

1. Open **Configure → Import/Export → Network Sync** in Shield and turn on **Automatic Network Import/Export**.
2. [Review the sync profile](#choose-which-settings-stay-in-sync) before the client's first import.
3. Select **Manage other sites → Add client sites** and enter the client's URL.
4. To connect manually as described below, clear **Send an invitation to each site**. Check the URL, confirm that you trust the site to receive the profile and select **Add sites**.

## Connect the client

1. On the client site, open the same **Network Sync** tab and turn on **Automatic Network Import/Export**.
2. Select **Join a network** and enter the master's URL.
3. Choose **Join network** for ongoing updates. For a single transfer without a lasting connection, choose **Import once**.
4. Under **Master site verification**, select **Master site already trusts this site** for the client you approved.
5. Confirm the overwrite, then select **Join network** or **Import settings** to complete your chosen action.

## Choose which settings stay in sync

On the master's **Network Sync** tab, select **Manage other sites → Configure sync profile**.

- Include or exclude whole groups, or expand a group to choose individual settings. These choices save automatically.
- To share the master's current settings, select **Copy settings from this site**, then **Copy**. This replaces the profile's values and keeps its exclusions.
- To edit values directly in the profile, make your changes and select **Save Settings**.

Joined clients check daily. When the saved profile changes, Shield queues a sync for active clients and waits at least a minute after the last change before notifying them.

On the master, open **Manage other sites** and check **Current Sync** for each client.

## Transfer settings by file

For a one-time transfer without connecting the sites, [download a settings file](/guides/import-export/back-up-settings/) on the source site. On the receiving site, open **Import/Export File**, choose the file under **Import settings**, confirm the overwrite and select **Import Options**. See [Copy settings from staging to live](/guides/import-export/staging-to-live/) for the full procedure.

- [Back up settings to a file](/guides/import-export/back-up-settings/)
- [Copy settings from staging to live](/guides/import-export/staging-to-live/)
