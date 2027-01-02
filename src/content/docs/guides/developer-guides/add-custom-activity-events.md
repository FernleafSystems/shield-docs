---
title: "Add custom activity events"
---

With [ShieldPRO](https://getshieldsecurity.com/) 16.1 or later, you can add your own custom events to Shield's [Activity Log](/components/logs/review-site-activity/).

You need a developer with solid PHP and WordPress experience. Our support team can help with Shield errors caused directly by your implementation, but can't debug your custom code. If you find a bug in Shield, report it with full details, error logs and steps to reproduce it.

<a id="-What-Are-Custom-Activity-Logs-l2UyV"></a>

## What Are Custom Activity Logs?

Shield uses "events" to record site activity and to count offenses, which can [get an IP address blocked](/components/ip-blocking/offence-limit/). Your custom events can do both, alongside Shield's built-in events.

<a id="How-Can-You-Extend-The-Events-System-QlGRw"></a>

## How Can You Extend The Events System?

Define your events with a WordPress filter, then fire them from your own code. If any event key or `strings` value breaks [the rules for custom events](#Important-Points-To-Note-VZX5M), Shield discards all of your custom events.

<a id="Step-1---Create-A-Custom-Event-Definition-FzafH"></a>

### Step #1 - Create A Custom Event Definition

Use the `shield/events/custom_definitions` filter. Put your code in a small custom plugin or your child theme's `functions.php`. For example:

```php
add_filter( 'shield/events/custom_definitions', function ( array $events ) {

	$events[ 'custom_hello_world_event' ] = [
		'level'   => 'notice', // warning, notice or info
		'offense' => false, // set to true to increment offense counter
		'strings' => [
			'name'  => 'Custom Hello World Event Title',
			'audit' => [
				'This is the first sentence in the Activity Log entry.',
				'This is the 2nd sentence.',
			],
		],
	];

	return $events;
} );
```

<a id="Important-Points-To-Note-VZX5M"></a>

### Important Points To Note

**Timing**

Add the filter on every request, before the event is fired. Shield also uses the definition to display saved entries. The example above does this if you put it directly in your plugin file or `functions.php`.

**Event Key** (`custom_hello_world_event` from this example)

1.  Must begin with "`custom_`"
2.  Max length 50 characters
3.  May only contain lowercase letters **a-z** and underscore (<strong>\_</strong>)

**Level**

Use `warning`, `notice` or `info`. If you leave it out, Shield uses `notice`. By default, `info` events aren't saved in the Activity Log. See [which levels are saved and for how long](/components/logs/#how-long-shield-keeps-logs).

**Strings**

Both of these are required:

-   `name`: a non-empty string. It labels the event in the Activity Log and in the log's event filter.
-   `audit`: a non-empty array of strings. They're the details shown in the log entry.

This text is the same for every entry. Shield can add details to the text of its own events, but doesn't support this for custom events. Each entry still shows the time, the IP address and the user, if logged in.

**Offense**

Use `true` or `false` without quotes, because Shield treats `'false'` as `true`. If you leave it out, Shield uses `false`.

With `true`, every time the event fires, Shield records an offense against the visitor's IP address. Enough offenses will [block that IP address](/components/ip-blocking/offence-limit/), so take care not to block legitimate visitors.

<a id="Step-2---Fire-Your-Custom-Event-MUUuC"></a>

### Step #2 - Fire Your Custom Event

Call `shield_fire_event()` with your event key at the point in your code where the activity happens. Add any conditions needed so it doesn't fire at other times.

Check that the function exists first, as in the example below. Otherwise your code causes a fatal error whenever Shield is inactive.

This example is only for testing. Keep `offense` set to `false` while you test, so you don't add offenses to your own IP address.

```php
add_action( 'init', function () {
	if ( isset( $_GET[ 'test_my_event' ] )
		 && current_user_can( 'manage_options' )
		 && function_exists( 'shield_fire_event' ) ) {
		shield_fire_event( 'custom_hello_world_event' );
	}
} );
```

1.  Add this code after the event definition from Step #1.
2.  While logged in as an administrator, visit your site's address with `?test_my_event=1` added, e.g. `https://example.com/?test_my_event=1`.
3.  In Shield, open **Investigate → WP Activity Log** and look for **Custom Hello World Event Title**.
4.  Remove the test code. Keep the event definition and fire the event from your own code instead.

If there's no entry, check that ShieldPRO is active, that every custom event definition follows the rules above, and that the event's level is being saved. Shield doesn't show an error for an invalid definition or an unknown event key.
