---
title: "Daily frequency"
---

By default, Shield runs all the scans you've turned on once a day. These can include the [Automatic WordPress File Scanner](/components/scans/automatic-file-scanner/), the [Abandoned Plugins](/components/scans/abandoned-plugins/) check and, with ShieldPRO, the [Vulnerability Scanner](/components/scans/vulnerability-scanner/).

[ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/) also lets you use the **Daily Scan Frequency** setting to run them up to 24 times a day, so you find problems sooner.

<a id="How-to-set-scan-frequency--GZzpy"></a>

## How to set scan frequency

1.  Go to **Shield → Configure → Scans → File scanning**.
2.  Below the WordPress File Scanner settings, move the **Daily Scan Frequency** slider to the number of scans you want each day.
3.  Click **Save changes**.

Changing the frequency doesn't start a scan straight away. Shield creates a new schedule, waits for its [start time](#when-scheduled-scans-start), then repeats the scans at your chosen interval. To scan sooner, [run a manual scan](/components/scans/run-a-manual-scan/).

To choose which scan results are emailed to you, see [alert options](/components/reports/alert-options/).

## When scheduled scans start

When Shield creates the scan schedule, it picks a random start time between 1 a.m. and 8 a.m. in your site's timezone. A new installation also gets its first scan within a few minutes.

WordPress normally runs scheduled tasks when someone visits your site, so scans can start late on a quiet site. If scheduled scans don't run at all, check that [your site can connect to itself](/guides/scan-results/fix-failed-loopback-requests/).

### Change the start hour

To choose the hour yourself, add this filter to a small custom plugin or your child theme's _functions.php_ file. This example uses 5 a.m. Use a whole number from 0 to 23, so 5 p.m. is 17.

```php
add_filter( 'shield/scan_cron_start_hour', function ( $hour ) {
	return 5;
} );
```

Shield still picks the minute, so the schedule's first scan starts between 5 a.m. and 6 a.m.

The filter doesn't move a schedule that already exists. To apply it, do one of these:

-   **ShieldPRO:** Change **Daily Scan Frequency** and save, then change it back and save again. This makes Shield create a new schedule.
-   **Free or ShieldPRO, with WP-CLI:** Run `wp cron event delete icwp-wpsf-all-scans`. Shield creates the schedule again the next time your site loads. If you can't use WP-CLI, ask your host to run the command.

**Important**: Don't deactivate and reactivate Shield to apply the filter. Deactivating it deletes your scan results and the copies saved by [File Locker](/components/scans/file-locker/).
