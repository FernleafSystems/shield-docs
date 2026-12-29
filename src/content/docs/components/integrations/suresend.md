---
title: "SureSend"
---

Most WordPress sites aren't properly configured to send emails, so sometimes they don't arrive. We discuss this in detail [here](https://getshieldsecurity.com/blog/wordpress-email-deliverability/).

This is a critical issue when [2-Factor Authentication (2FA)](/components/2fa/email-verification/) emails don't go where they should. If these emails don't arrive, you can't log in.

<a id="What-is-SureSend-l9VfS"></a>

## What is SureSend?

SureSend is a service from Shield Security that helps your WordPress site send important emails, like 2FA codes, more reliably. It uses the ShieldNET API to make sure these emails always get delivered.

> **Important Points**
> 
> 1.  SureSend is for site admins only.
> 2.  It works only for 2FA emails.
> 3.  It's not a full dedicated email service replacement. If you use another email service, you might not need SureSend.

<a id="How-to-Enable-SureSend-for-2FA-DkE-D"></a>

## How to Enable SureSend for 2FA

To enable SureSend, please follow these steps:

1.  Go to the Shield > main sidebar menu > Integrations section.
2.  Enable SureSend Emails option

  

[![The Integrations panel shows SureSend selected for administrator two-factor login codes.](/downloads/ffdfb62cee7c29fe4730.jpg)](/downloads/ffdfb62cee7c29fe4730.jpg)

Access to SureSend Emails option

<a id="How-It-Works-JoXua"></a>

## How It Works

When site admins try to log in and need a 2FA login code, SureSend will email the code to their account's email address.

They can then use this 2FA code to complete their login.

For more background on SureSend, [read our release blog article here](https://getshieldsecurity.com/blog/introducing-suresend-reliable-wordpress-email-delivery/).

> **Note**: ShieldPRO is required for SureSend. To upgrade and get all the other features and benefits of ShieldPRO, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
