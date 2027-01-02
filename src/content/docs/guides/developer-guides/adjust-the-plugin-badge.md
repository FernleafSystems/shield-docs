---
title: "Adjust the plugin badge"
---

You can adjust the [plugin badge](/components/general-settings/plugin-badge/) with filters provided by the plugin, or with your own CSS. Your changes can apply to the floating badge, and to badges you add with a shortcode or widget. The text filter and CSS work without ShieldPRO.

Add filter code to a small custom plugin or your child theme's `functions.php` file.

<a id="Adjust-Text-Displayed-BbspY"></a>

## Adjust Text Displayed

By default the text displayed is _Protected By_ followed by the plugin name, such as _Protected By Shield Security_. If [White Label](/components/tools/white-label-options/#Custom-Plugin-Badge-Ijb6h) is turned on, the text is _Protected By_ followed by your White Label plugin name.

The text may be different if there is a translation available.

To change the text, use the `icwp_shield_plugin_badge_text` filter:

~~~php
add_filter( 'icwp_shield_plugin_badge_text', function ( $text ) {
	return 'This Site Is Protected';
} );
~~~

Shield prints this text as HTML, so don't include content from visitors or other untrusted sources.

<a id="Adjust-All-Settings-73DLy"></a>

## Adjust All Settings

\[Pro Only\] The `shield/plugin_badge_attributes` filter lets you change more of the badge. We recommend this is used with caution, as a mistake can break the badge or its link.

It passes two parameters:

1.  `$attributes` - an array with the keys below. Always return this array.
2.  `$isFloating` - `true` for the floating badge, `false` for the shortcode or widget.

You can change these keys:

-   `protected_by` - the text on the badge. This replaces any text set with the filter above. Shield prints it as HTML too, so don't include content from visitors or other untrusted sources.
-   `name` - the plugin name in the badge's screen reader labels. It doesn't change the text on the badge.
-   `url` - the full address of the page the badge opens, starting with `http://` or `https://`.
-   `logo` - the full URL of the badge logo.
-   `custom_css` - extra CSS for the badge. Write it on one line, without quotes, backslashes or the characters `>`, `<` and `&`. Shield escapes these, which can break your CSS.
-   `nofollow` - set to `true` to add `nofollow` to the badge link. The default is `false`.

This example changes the text and colours of the floating badge:

~~~php
add_filter( 'shield/plugin_badge_attributes', function ( $attributes, $isFloating ) {
	if ( $isFloating ) {
		$attributes[ 'protected_by' ] = 'Shield is keeping you safe';
		$attributes[ 'custom_css' ] = '#icwpWpsfSiteBadge.floating_badge { background: #1f2937; color: #ffffff; }';
	}
	return $attributes;
}, 10, 2 );
~~~

If your existing code uses the deprecated filter name `icwp_shield_plugin_badge_attributes`, change it to `shield/plugin_badge_attributes`. The parameters are the same.

<a id="Adjusting-Styles-GRE7Q"></a>

## Adjusting Styles

In your site's own CSS, use `#icwpWpsfSiteBadge` to style the badge and the elements inside it. To style only the floating badge, not the shortcode or widget, use `#icwpWpsfSiteBadge.floating_badge`.

<a id="Plugin-Badge-Shortcode-NHv80"></a>

## Plugin Badge Shortcode

To show the badge in a post or page, even when the floating badge is turned off, add this shortcode:

~~~
[SHIELD_BADGE /]
~~~
