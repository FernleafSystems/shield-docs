---
title: "ShieldNET"
---

> **Important**: ShieldNET runs automatically in the background. There's no ShieldNET option to turn on or configure.

<a id="What-is-the-ShieldNET-zs0cl"></a>

## What is the ShieldNET?

ShieldNET is our online service that supports the Shield plugin on your site. It also holds evidence about IP addresses.

An IP address that's new to your site may already have attacked others. You can [check what ShieldNET knows about it](#check-an-ip-address-with-shieldnet), but Shield doesn't use this evidence to block visitors.

For the background to ShieldNET, [read the 2021 launch post or watch the video here](https://getshieldsecurity.com/blog/shieldnet-wordpress-network-threat-intelligence/).

<a id="How-does-the-ShieldNET-work-0yW9X"></a>

## How does the ShieldNET work?

On every site, ShieldNET provides:

-   The scoring rules Shield uses to judge whether a visitor is a [bot or human](/components/bot-detection/minimum-bot-score/). If Shield can't download them, it uses its built-in rules.
-   The hostname, risk score and evidence for an IP address you check.
-   Shield's translations.

With ShieldPRO, it also supports features such as [File Locker](/components/scans/file-locker/) and [SureSend](/components/integrations/suresend/) emails.

Earlier versions of Shield sent ShieldNET a record of visitors' [offenses](/components/ip-blocking/offence-limit/) and bot signals, as the launch post describes. Shield 22.6 no longer does this. It does send usage statistics, such as event totals and Shield's settings. ShieldPRO always sends them. The free version sends them only if you turn on **Anonymous Usage Statistics**.

If your host restricts outgoing connections, see [which hostnames to allow](/components/general-settings/outbound-connections/).

### Check an IP address with ShieldNET

Open the IP address in the [Investigate IP panel](/components/ip-blocking/investigate-ip-rules/#ip-investigate-dialog). On the **Overview** tab:

-   **Signal Score**, **Bot Risk** and **Local Reputation** are based on that address's activity on your own site. A higher **Signal Score** means the visitor is more likely human, and [High Reputation Bypass](/components/bot-detection/high-reputation-bypass/) lets in automatically blocked visitors whose score is high enough. Higher **Bot Risk** and **Local Reputation** percentages mean the visitor is more likely a bot. If your site has no record of the address, the panel shows "No rating" instead of these scores.
-   **rDNS** is the address's hostname. When you open the panel, Shield sends the address to ShieldNET to look this up. It can show "Data not available", because not every address has a hostname and lookups sometimes fail.
-   **View IP Details** opens the **IP Info / Bot Or Not** page on our website. It shows ShieldNET's risk score and evidence for the address, with details such as its country and network.

The ShieldNET risk score is out of 100, and a higher score means a higher risk. It can differ from **Bot Risk**, which uses only your own site's records. ShieldNET's score and evidence aren't proof of what the address is doing now, so check its activity on your own site before you decide whether to [block it yourself](/components/ip-blocking/block-an-ip-manually/).

**Note**: If ShieldNET has little or no information about an address, that doesn't mean the address is safe.
