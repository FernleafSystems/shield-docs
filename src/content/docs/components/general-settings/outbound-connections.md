---
title: "Outbound connections"
---

If your host restricts outbound HTTPS connections, allow the hostnames for the Shield features you use. These are common destinations for Shield 22.6.0. Your site may need others depending on your configuration.

| Hostname | Purpose |
| --- | --- |
| `api.getshieldsecurity.com` | Verify a [ShieldPRO](https://getshieldsecurity.com/) license using keyless activation. |
| `net.getshieldsecurity.com` | Contact ShieldNET for File Locker keys and decryption, IP reputation checks, access tokens for WPHashes (`api.orlesecurity.com`), license activation with an API key, translations and SureSend two-factor emails. Shield also sends plugin telemetry here when ShieldPRO is active or when you turn on **Anonymous Usage Statistics** in Shield Free. |
| `api.orlesecurity.com` | Use WPHashes to get reference file hashes, check plugins and themes for known vulnerabilities, download malware patterns and [validate WordPress user email addresses](/components/users-and-sessions/registration-spam/). Malware pattern downloads and email validation also need `net.getshieldsecurity.com` for an access token. |
| `raw.githubusercontent.com` | Download the comment spam list and fetch malware signatures if WPHashes doesn't supply a complete set. |
| `api.aptoweb.com` | Identify premium plugins and check the server clock in Debug Info. |
| `api.yubico.com` | Verify one-time passwords when YubiKey authentication is enabled. |
| `wphashes.com` | Used only to convert a security report to PDF. |
| `api.pwnedpasswords.com` | Check for leaked passwords using the first five characters of the password hash. |
| `api.crowdsec.net` | Send signals to CrowdSec and retrieve blocking decisions. |
| `switches.orlesecurity.com` | Check whether Shield Backups is paused. |

For [Network Sync](/guides/import-export/network-sync/), allow each client to contact the master's hostname and the master to contact each approved client's hostname.

Use hostnames because IP addresses can change. After changing the firewall rules, retry the affected feature. If it still fails, ask your host to check the outbound firewall logs for blocked requests, including redirects. Verify any additional destination before allowing it.
