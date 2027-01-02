---
title: "Use WP-CLI commands"
---

Apart from `pro-license`, Shield's WP-CLI commands need a ShieldPRO plan that includes WP-CLI. See [Access Control](#access-control).

<a id="Overview-XF_rP"></a>

## Overview

All Shield commands follow this pattern:

~~~
wp shield <command> [<subcommand>] [--options]
~~~

<a id="Command-Summary-Table-amSrU"></a>

## Command Summary Table

| Command | Description |
| --- | --- |
| [`wp shield opt-list`](#opt-list) | List all configuration options |
| [`wp shield opt-get`](#opt-get) | Get a configuration option value |
| [`wp shield opt-set`](#opt-set) | Set a configuration option value |
| [`wp shield export`](#export) | Export configuration to file |
| [`wp shield import`](#import) | Import configuration from file/URL |
| [`wp shield ip-rules add`](#ip-rules-add) | Add IP to bypass/block list |
| [`wp shield ip-rules remove`](#ip-rules-remove) | Remove IP from a list |
| [`wp shield ip-rules print`](#ip-rules-print) | Display IPs on a list |
| [`wp shield secadmin admin-add`](#secadmin-admin-add) | Add a Security Admin user |
| [`wp shield secadmin admin-remove`](#secadmin-admin-remove) | Remove a Security Admin user |
| [`wp shield secadmin pin`](#secadmin-pin) | Set or remove Security Admin PIN |
| [`wp shield scans run`](#scans-run) | Run security scans |
| [`wp shield crowdsec signals`](#crowdsec-signals) | Manage CrowdSec signals |
| [`wp shield pro-license`](#pro-license) | Manage ShieldPRO license |
| [`wp shield translations`](#translations) | Manage translation downloads |
| [`wp shield activity-log print`](#activity-log-print) | Print activity log |
| [`wp shield backups`](#backups) | Switch backups on or off, or show their status |
| [`wp shield debug-mode`](#debug-mode) | Manage debug mode |
| [`wp shield forceoff`](#forceoff) | Turn Shield's protection off or back on |
| [`wp shield reset`](#reset) | Reset plugin to defaults and delete its data |

## Configuration Commands

<a id="opt-list-nxFTu"></a>

### opt-list

List every option's key, name and current value.

**Synopsis:**

~~~
wp shield opt-list [--format=<format>] [--full]
~~~

**Options:**

| Option | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `--format` | string | No | table | Output format: `table`, `json`, `yaml`, `csv` |
| `--full` | flag | No | \- | Display all option details including type and default value |

**Notes:**

-   The list includes sensitive values, such as your hidden login address and API keys. If you save it to a file, keep the file private and outside your site's web root

**Examples:**

~~~
# List all options in table format
wp shield opt-list

# List all options with full details as JSON
wp shield opt-list --format=json --full

# Export options to CSV
wp shield opt-list --format=csv > /path/outside/web-root/shield-options.csv
~~~

<a id="opt-get-8XP3z"></a>

### opt-get

View the value of any configuration option.

**Synopsis:**

~~~
wp shield opt-get --key=<option_key>
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--key` | string | Yes | The option key to get |

**Notes:**

-   For checkbox options, values are displayed as "Y" (enabled) or "N" (disabled)
-   Array values are displayed in bracket notation
-   To find an option key, use [`opt-list`](#opt-list)

**Examples:**

~~~
# Check whether the firewall is set to block directory traversals
wp shield opt-get --key=block_dir_traversal

# List the WordPress forms selected for bot protection
wp shield opt-get --key=bot_protection_locations
~~~

<a id="opt-set-JwBKQ"></a>

### opt-set

Set the value of a configuration option.

**Synopsis:**

~~~
wp shield opt-set --key=<option_key> --value=<new_value>
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--key` | string | Yes | The option key to update |
| `--value` | string | Yes | The option's new value |

**Notes:**

-   For checkbox options, use "Y" to enable or "N" to disable
-   To find an option key, use [`opt-list`](#opt-list)
-   Options that hold a list of values can't be set with this command
-   The command reports "Option updated." even if Shield rejects the value or adjusts a number to fit the allowed range. Check the result with `opt-get`
-   To change the Security Admin PIN, use [`secadmin pin`](#secadmin-pin) instead. `opt-set` replaces any current PIN with one that won't work

**Examples:**

~~~
# Turn on firewall blocking of directory traversals
wp shield opt-set --key=block_dir_traversal --value=Y

# Keep Shield's settings when the plugin is deactivated
wp shield opt-set --key=delete_on_deactivate --value=N

# Set a numeric value: the login cooldown, in seconds
wp shield opt-set --key=login_limit_interval --value=10
~~~

<a id="export-b8iJ4"></a>

### export

Export configuration to file.

**Synopsis:**

~~~
wp shield export --file=<path> [--force]
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--file` | string | Yes | The absolute or relative path to the export file |
| `--force` | flag | No | Overwrite an existing file without asking for confirmation |

**Notes:**

-   Your plan must include file import and export. See [Access Control](#access-control)
-   The file contains sensitive settings. Use an absolute path to a private folder outside your site's web root. Relative paths start from the WordPress folder, where visitors may be able to download the file
-   The folder must already exist. If it doesn't, the command fails, even with `--force`, and leaves a folder with the file's name. Delete that folder before you try again
-   See [what the file includes](/guides/import-export/back-up-settings/)

**Examples:**

~~~
# Export configuration to a file
wp shield export --file=/path/outside/web-root/shield-config.txt

# Export and overwrite an existing file without confirmation
wp shield export --file=/path/outside/web-root/shield-config.txt --force
~~~

<a id="import-iOnvy"></a>

### import

Import configuration from an export file or from another WP site running Shield.

**Synopsis:**

~~~
wp shield import --source=<url_or_path> [--site-secret=<secret>] [--slave=<action>] [--force] [--delete-file]
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--source` | string | Yes | The URL of the source site or absolute path to import file |
| `--site-secret` | string | No | The 40-character secret key on the source site. Not required if this site is already in the source site's **Manage other sites** list |
| `--slave` | string | No | `add` or `remove` - Add or remove this site in the source site's **Manage other sites** list. Sites on that list can import its settings without the secret key. The secret key is required to `add` |
| `--force` | flag | No | Bypass confirmation prompt |
| `--delete-file` | flag | No | Delete the import file before applying the settings |

**Notes:**

-   Your plan must include file import and export, or Network Sync for a URL. See [Access Control](#access-control)
-   Importing overwrites this site's Shield settings and can't be undone. [Export the current settings](#export) first
-   Your Security Admin PIN and hidden login address can change too. See [what an import restores](/guides/import-export/back-up-settings/#restore-a-saved-configuration)
-   With `--delete-file`, the file is gone even if the import then fails. Keep another copy
-   `--site-secret` and `--slave` apply only when the source is a URL. The examples use `--prompt=site-secret` so that the key isn't saved in your shell history
-   Importing from a URL also turns on **Automatic Network Import/Export** on this site, and it stays on. It doesn't repeat a one-off import, but lets this site receive sync invitations and share its own settings with sites you approve or give its secret key. With `--slave=add`, this site also keeps importing settings from the source automatically. `--slave=remove` imports the settings once more, then stops the automatic imports. See [Set up automatic network sync](/guides/import-export/network-sync/)

**Examples:**

~~~
# Import from a file
wp shield import --source=/path/outside/web-root/shield-config.txt

# Import from a file without confirmation, and delete the file
wp shield import --source=/path/outside/web-root/shield-config.txt --delete-file --force

# Import from another site. WP-CLI asks for the secret key
wp shield import --source=https://example.com --prompt=site-secret

# Import and register as a slave site. WP-CLI asks for the secret key
wp shield import --source=https://example.com --slave=add --prompt=site-secret

# Import and remove slave registration
wp shield import --source=https://example.com --slave=remove
~~~

## IP Rules Commands

<a id="ip-rules-add-j1lUX"></a>

### ip-rules add

Add an IP address to one of your lists, white or black.

**Synopsis:**

~~~
wp shield ip-rules add --ip=<ip_address> --list=<list_name>
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--ip` | string | Yes | The IP address (supports single IPs and CIDR notation) |
| `--list` | string | Yes | The IP list to update: `bypass`, `white`, `block`, or `black` |

**Notes:**

-   `bypass` and `white` are synonyms (whitelist/allowlist). Shield [skips most of its restrictions](/components/ip-blocking/scope-of-ip-exceptions/) for these IPs, so add only addresses you trust
-   `block` and `black` are synonyms (blacklist/blocklist)
-   Shield 22.6.0 rejects the `--label` option. To add a rule with a label, [use the IP Rules page](/components/ip-blocking/investigate-ip-rules/#How-to-add-IP-to-the-bypasswhitelist-WS8Xt)

**Examples:**

~~~
# Add an IP to the bypass list
wp shield ip-rules add --ip=192.168.1.100 --list=bypass

# Block an IP address
wp shield ip-rules add --ip=10.0.0.50 --list=block

# Add a CIDR range to bypass
wp shield ip-rules add --ip=192.168.1.0/24 --list=white
~~~

<a id="ip-rules-remove-PJS_O"></a>

### ip-rules remove

Remove an IP address from one of your lists, white or black.

**Synopsis:**

~~~
wp shield ip-rules remove --ip=<ip_address> --list=<list_name>
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--ip` | string | Yes | The IP address or CIDR range to remove |
| `--list` | string | Yes | The IP list to update: `bypass`, `white`, `block`, or `black` |

**Notes:**

-   This also deletes any range on that list that contains the IP address or range you enter, which affects every address in the deleted range
-   Removing an IP from the `block` list also deletes CrowdSec rules for it

**Examples:**

~~~
# Remove an IP from the bypass list
wp shield ip-rules remove --ip=192.168.1.100 --list=bypass

# Unblock an IP address
wp shield ip-rules remove --ip=10.0.0.50 --list=block
~~~

<a id="ip-rules-print-n9PYD"></a>

### ip-rules print

Show the IPs on one of your lists.

**Synopsis:**

~~~
wp shield ip-rules print --list=<list_name>
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--list` | string | Yes | The IP list to show: `bypass`, `white`, `block`, `black`, or `crowdsec` |

**Notes:**

-   The `block` list includes manually blocked IPs, automatically blocked IPs and IPs with offenses that haven't reached the block limit
-   The `crowdsec` list shows IPs blocked via CrowdSec integration
-   Ranges appear without their size, so `192.168.1.0/24` is listed as `192.168.1.0`

**Examples:**

~~~
# Show all bypassed IPs
wp shield ip-rules print --list=bypass

# Show the block list (auto and manual)
wp shield ip-rules print --list=block

# Show CrowdSec blocked IPs
wp shield ip-rules print --list=crowdsec
~~~

## Security Admin Commands

<a id="secadmin-admin-add-PsxqB"></a>

### secadmin admin-add

Add a Security Admin user to the list of automatic sec-admins. These users [don't need the Security Admin PIN](/components/security-admin/persistent-security-admins/).

**Synopsis:**

~~~
wp shield secadmin admin-add [--uid=<user_id>] [--username=<username>] [--email=<email>]
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--uid` | integer | No\* | Administrator User ID |
| `--username` | string | No\* | Administrator username |
| `--email` | string | No\* | Administrator email address |

\*Exactly one identification method is required. The user must be a WordPress administrator.

**Examples:**

~~~
# Add by user ID
wp shield secadmin admin-add --uid=1

# Add by username
wp shield secadmin admin-add --username=admin

# Add by email
wp shield secadmin admin-add --email=admin@example.com
~~~

<a id="secadmin-admin-remove-vVPif"></a>

### secadmin admin-remove

Remove a Security Admin user from the list of automatic sec-admins.

**Synopsis:**

~~~
wp shield secadmin admin-remove [--uid=<user_id>] [--username=<username>] [--email=<email>]
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--uid` | integer | No\* | Administrator User ID |
| `--username` | string | No\* | Administrator username |
| `--email` | string | No\* | Administrator email address |

\*Exactly one identification method is required.

**Examples:**

~~~
# Remove by user ID
wp shield secadmin admin-remove --uid=2

# Remove by username
wp shield secadmin admin-remove --username=oldadmin

# Remove by email
wp shield secadmin admin-remove --email=oldadmin@example.com
~~~

<a id="secadmin-pin-nwhp3"></a>

### secadmin pin

Set or remove the [Security Admin](/components/security-admin/security-admin-overview/) PIN.

**Synopsis:**

~~~
wp shield secadmin pin [--set=<new_pin>] [--remove]
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--set` | string | No\* | Set a new Security Admin PIN |
| `--remove` | flag | No\* | Remove the existing PIN |

\*Provide exactly one of `--set` or `--remove`.

**Notes:**

-   The command's output shows the new PIN. Typing it after `--set=` also saves it in your shell history, so use `--prompt=set` instead
-   Removing the PIN turns off Security Admin protection, clears the list of Security Admin users and sends a notice to your [Report Email](/components/reports/reports-overview/) address

**Examples:**

~~~
# Set a new PIN. WP-CLI asks for it
wp shield secadmin pin --prompt=set

# Remove the existing PIN
wp shield secadmin pin --remove
~~~

## Scans Commands

<a id="scans-run-gPSOL"></a>

### scans run

Run all or selected Shield scans.

**Synopsis:**

~~~
wp shield scans run [--all] [--<scan_slug>]
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--all` | flag | No | Run all available scans |
| `--<scan_slug>` | flag | No | Run a specific scan by its slug |

**Notes:**

-   Specify `--all` or at least one scan slug
-   The scan slugs are `afs` (WordPress files, including malware scanning if it's turned on), `apc` (abandoned plugins) and `wpv` (vulnerabilities)
-   Scans that are turned off in Shield don't run
-   The command shows its progress and finishes when the scans do. To see what they found, [review the results in Shield](/guides/scan-results/)

**Examples:**

~~~
# Run all available scans
wp shield scans run --all

# Run specific scans
wp shield scans run --apc --wpv

# Run a single scan
wp shield scans run --afs
~~~

## CrowdSec Commands

<a id="crowdsec-signals-SXErT"></a>

### crowdsec signals

Perform actions with pending CrowdSec signals, the [reports of suspicious activity](/components/bot-detection/crowdsec-integration/#what-your-site-shares) that Shield sends to CrowdSec automatically.

**Synopsis:**

~~~
wp shield crowdsec signals --action=<action>
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--action` | string | Yes | Action to take with the signals: `list` or `push` |

**Notes:**

-   In Shield 22.6.0, `list` is accepted but doesn't show any signals
-   `push` doesn't print a result. If sending fails, the signals are lost

**Example:**

~~~
# Push signals to CrowdSec
wp shield crowdsec signals --action=push
~~~

## License Commands

<a id="pro-license-OCrWK"></a>

### pro-license

Manage the ShieldPRO license.

**Synopsis:**

~~~
wp shield pro-license [--action=<action>] [--api-key=<key>] [--force]
~~~

**Options:**

| Option | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `--action` | string | No | status | Action to perform on the ShieldPRO license: `status`, `verify`, `activate`, or `remove` |
| `--api-key` | string | No | \- | The API key to activate the license with. Required for `activate` |
| `--force` | flag | No | \- | Remove the license without confirmation, or activate again when a license is already active |

**Examples:**

~~~
# Check license status
wp shield pro-license --action=status

# Verify/refresh the license from the license server
wp shield pro-license --action=verify

# Activate the license on this site. WP-CLI asks for the API key
wp shield pro-license --action=activate --prompt=api-key

# Remove the license (with confirmation)
wp shield pro-license --action=remove

# Remove the license without confirmation
wp shield pro-license --action=remove --force
~~~

## Translation Commands

<a id="translations-dM-eN"></a>

### translations

Manage Shield plugin translation downloads.

**Synopsis:**

~~~
wp shield translations [--action=<action>] [--locale=<locale_code>] [--force]
~~~

**Options:**

| Option | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `--action` | string | No | status | Action to perform on translations: `list`, `queue`, `download`, `verify`, or `status` |
| `--locale` | string | No | \- | Locale code for download action (e.g., `de_DE`, `fr_FR`) |
| `--force` | flag | No | \- | Force download even if already cached |

**Actions:**

-   `list` - Display available translations from the ShieldNet API
-   `queue` - Show locales currently queued for download
-   `download` - Download a specific locale translation (requires `--locale`)
-   `verify` - Download every available translation to check it against its published hash, without installing it
-   `status` - Show translation cache status and the last download attempt

**Examples:**

~~~
# Check translation status
wp shield translations --action=status

# List available translations
wp shield translations --action=list

# Download German translations
wp shield translations --action=download --locale=de_DE

# Force re-download of French translations
wp shield translations --action=download --locale=fr_FR --force

# Check download queue
wp shield translations --action=queue

# Check that the available translations download correctly
wp shield translations --action=verify
~~~

## Utility Commands

<a id="activity-log-print-FeGig"></a>

### activity-log print

Print the activity log.

**Synopsis:**

~~~
wp shield activity-log print
~~~

**Notes:**

-   In Shield 22.6.0, this command prints an empty table. To see the log, open **Investigate → WP Activity Log** in Shield

### backups

Switch [ShieldBACKUPS](/guides/backups-and-restores/get-started-with-shieldbackups/) on or off for this site, or check the last backup.

**Synopsis:**

~~~
wp shield backups <on|off|status>
~~~

**Notes:**

-   The switch is on by default, but that doesn't activate ShieldBACKUPS for your site. While it's off, Shield refuses requests to start or continue a backup, so no new backups are made
-   `status` shows whether backups are on, whether the backup service has paused them, and the times and result of the last backup

**Examples:**

~~~
# Check the switch and the last backup
wp shield backups status

# Switch backups off
wp shield backups off

# Switch backups on
wp shield backups on
~~~

<a id="debug-mode-5waIY"></a>

### debug-mode

Manage the debug mode.

**Synopsis:**

~~~
wp shield debug-mode --action=<action>
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--action` | string | Yes | Action to take with the debug mode: `enable`, `disable`, or `status` |

**Notes:**

-   Debug mode tells Shield that this isn't a live site. Turn it off when you've finished testing. While it's on, Shield sends all its CrowdSec requests to CrowdSec's development server, including manual pushes. Blocklist updates don't come from the live service, so Shield may not block IPs newly added there. It also doesn't save new [CrowdSec signals](#crowdsec-signals) or send them automatically, and doesn't submit plugin and theme file hashes to WPHashes
-   `enable` turns on debug mode with a file. If the `ICWP_WPSF_MODE_DEBUG` PHP constant turned it on instead, WP-CLI can't turn it off. `status` shows which one is in use

**Examples:**

~~~
# Check debug mode status
wp shield debug-mode --action=status

# Enable debug mode
wp shield debug-mode --action=enable

# Disable debug mode
wp shield debug-mode --action=disable
~~~

<a id="forceoff-PEIJI"></a>

### forceoff

Turn Shield's protection off or back on with the `forceoff` file.

**Synopsis:**

~~~
wp shield forceoff [--action=<action>]
~~~

**Options:**

| Option | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `--action` | string | No | status | Action to take with the `forceoff` file: `create`, `delete`, or `status` |

**Notes:**

-   While the `forceoff` file is in the plugin directory, Shield's protection is off for everyone, and normal activity and request logging pauses
-   Use it only in an emergency, such as when Shield is causing a problem on your site, and delete the file as soon as you've finished. See [how to suspend Shield safely](/guides/regain-access/check-who-can-restore-access/#before-you-suspend-shield)
-   Shield's WP-CLI commands still work while the file is there, so you can delete it with this command

**Examples:**

~~~
# Check if forceoff file exists
wp shield forceoff --action=status

# Create forceoff file (suspend Shield's protection)
wp shield forceoff --action=create

# Delete forceoff file (restore Shield's protection)
wp shield forceoff --action=delete
~~~

<a id="reset-gAtsI"></a>

### reset

Reset the Shield plugin to default settings and delete its data.

**Synopsis:**

~~~
wp shield reset [--force]
~~~

**Options:**

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `--force` | flag | No | Bypass confirmation prompt |

**Warning:** This command permanently deletes your Shield settings and data, including logs, IP rules, scan results, reports, custom rules, users' 2FA registrations and the stored license details. You can't undo it.

[Export your settings](#export) first if you might need them. The export doesn't include the other data, except for up to 100 IP bypass rules. If Pro is off after the reset, run `wp shield pro-license --action=verify`.

**Examples:**

~~~
# Reset with confirmation prompt
wp shield reset

# Reset without confirmation
wp shield reset --force
~~~

<a id="Notes-0PHF-"></a>

## Notes

<a id="Access-Control-7vr8Y"></a>

### Access Control

The `pro-license` command works on every site, so you can use it to activate ShieldPRO. All other commands need an active ShieldPRO plan that includes WP-CLI. There's no Shield setting to turn access on or off.

To use `export`, or to import from a file, your plan must also include file import and export. To import from a URL, it must include Network Sync.

<a id="Execution-Timing-MJtfh"></a>

### Execution Timing

Shield adds its commands after WordPress loads the plugin. They're available only while Shield is active, and not when you run WP-CLI with `--skip-plugins`.

<a id="Getting-Help-GIOpE"></a>

### Getting Help

~~~
wp help shield <command>
~~~

For example:

~~~
wp help shield ip-rules add
wp help shield opt-set
~~~
