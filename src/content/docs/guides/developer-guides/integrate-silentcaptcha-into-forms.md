---
title: "Integrate silentCAPTCHA into forms"
---

## Shield silentCAPTCHA Integration Guide

Use this guide to add Shield's silentCAPTCHA check to any form or request-processing system that runs on a WordPress site with Shield active. [silentCAPTCHA](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/) runs checks in the visitor's browser and scores their IP address on its activity on your site, from 0 (likely a bot) to 100 (likely human). Shield adds the silentCAPTCHA script to your site's pages, so your form doesn't need a widget or extra fields.

### 1) Shield functions to integrate

#### A) Bot verdict function (used to decide block/allow)

-   Primary: `\FernleafSystems\Wordpress\Plugin\Shield\Functions\test_ip_is_bot`
-   Fallback: `\shield_test_ip_is_bot`
-   Signature: `test_ip_is_bot( $IP = null ): bool`
-   Meaning:
    -   `true` => Shield says this IP is a bot. This can include legitimate clients that never load a page, such as webhooks and API clients, because they don't complete silentCAPTCHA's browser checks
    -   `false` => no bot verdict: the visitor's score met your [silentCAPTCHA Bot Minimum Score](/components/bot-detection/minimum-bot-score/), or silentCAPTCHA is disabled. It isn't proof that the visitor is human
-   Do not pass an explicit IP address. Call without arguments and let Shield determine the visitor IP itself.

#### B) Threshold function (used to detect if silentCAPTCHA is disabled)

-   Primary: `\FernleafSystems\Wordpress\Plugin\Shield\Functions\get_silentcaptcha_bot_threshold`
-   Fallback: `\shield_get_silentcaptcha_bot_threshold`
-   Signature: `get_silentcaptcha_bot_threshold(): int`
-   Meaning:
    -   numeric `0` => silentCAPTCHA is disabled, because the silentCAPTCHA Bot Minimum Score is `0`
    -   above `0` => silentCAPTCHA is active with a configured threshold

### 2) Resolution and call method

For each function, try the primary name first, then the fallback:

1.  check `is_callable($fn)` before calling
2.  call `call_user_func($fn)` inside `try/catch (\Throwable $e)`. In rare cases (e.g. plugin misconfiguration), Shield functions may throw, and this keeps the error out of your application
3.  if the function is missing or throws, try the fallback. If both are missing or throw, there is no result. Fail open: carry on without it

### 3) Enforcement flow

Run this in one central validation stage, after your own checks and on or after WordPress's `init` action. Shield's functions aren't available until Shield has loaded.

1.  skip the Shield check if the request should not be validated, such as one from a webhook or API client
2.  skip it if previous validators already produced blocking errors
3.  skip it if your integration is disabled, globally or for this form or endpoint
4.  call the bot verdict function without passing an IP
5.  block only when result is strict `true`
6.  allow when result is strict `false`, or when there is no result (fail-open)

### 4) Suggested toggle model

-   Global toggle: enable/disable Shield integration system-wide
-   Local toggle: optional per-form/per-endpoint enable flag

### 5) Threshold check pattern

Run this where the site's administrator manages your integration:

1.  call the threshold function
2.  if it returns `0`, display a notice that silentCAPTCHA is disabled
3.  if there is no result, don't display that notice, because the status is unknown

### 6) Pseudocode

Adapt this code to fit your framework and coding conventions. Replace the `myplugin_` prefix with your own, so the function names don't clash with another plugin's.

~~~php
/**
 * Returns true if Shield says the visitor is a bot, false if it doesn't, or null if Shield is unavailable.
 */
function myplugin_resolve_shield_bot_verdict() {
    $callables = [
        '\FernleafSystems\Wordpress\Plugin\Shield\Functions\test_ip_is_bot',
        '\shield_test_ip_is_bot',
    ];

    foreach ( $callables as $fn ) {
        if ( is_callable( $fn ) ) {
            try {
                return call_user_func( $fn ); // bool — Shield determines the visitor IP
            }
            catch ( \Throwable $e ) {
            }
        }
    }

    // Shield is not available (not installed, or callable threw an exception).
    // Return null so the caller can fail-open and allow the request.
    return null;
}

/**
 * Returns true if silentCAPTCHA is enabled, false if disabled, or null if Shield is unavailable.
 */
function myplugin_is_shield_silentcaptcha_enabled() {
    $callables = [
        '\FernleafSystems\Wordpress\Plugin\Shield\Functions\get_silentcaptcha_bot_threshold',
        '\shield_get_silentcaptcha_bot_threshold',
    ];

    foreach ( $callables as $fn ) {
        if ( is_callable( $fn ) ) {
            try {
                return call_user_func( $fn ) > 0;
            }
            catch ( \Throwable $e ) {
            }
        }
    }

    // Threshold function is not available — silentCAPTCHA status is unknown.
    return null;
}

// --- Bot verdict: run while validating a submission, after the checks in section 3, steps 1 to 3 ---

$verdict = myplugin_resolve_shield_bot_verdict();
if ( $verdict === true ) {
    // block submission — Shield identified this visitor as a bot
}
elseif ( $verdict === false ) {
    // allow submission: the visitor met the minimum score, or silentCAPTCHA is disabled
}
else {
    // $verdict is null — Shield is unavailable. Fail-open and allow the request.
}

// --- silentCAPTCHA status: run where you show your integration's settings ---

$enabled = myplugin_is_shield_silentcaptcha_enabled();
if ( $enabled === false ) {
    // Shield is installed but silentCAPTCHA is disabled — display UI notice
}
~~~
