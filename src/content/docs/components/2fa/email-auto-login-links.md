---
title: "Email auto-login links"
---

Auto-Login Links add a one-time link to the [two-factor authentication (2FA) email](/components/2fa/email-verification/), alongside the login code. Users can click the link instead of entering the code.

> **Note**: This feature requires ShieldPRO. [Compare ShieldPRO features](/start-here/shieldpro/compare-shieldpro-features/).

[Set up email 2FA](/components/2fa/set-up-email-verification/) first. Then go to **Shield → Configure → Users → Two-factor authentication**, switch on **Enable Auto-Login Links** and select **Save changes**. The setting applies to everyone who verifies their login by email.

[![Enable Auto-Login Links switched on in the email authentication settings](/downloads/abd256b92333a1cb5061.jpg)](/downloads/abd256b92333a1cb5061.jpg)

After you enter your username and password, Shield sends the email automatically if email is your only active 2FA method, apart from a backup code. Otherwise, select **Send OTP Code** on the verification page to request it.

To finish logging in, click the link under "Autologin URL" in the email, or enter the code as usual. You'll be logged in where you open the link. For example, if you start on your computer but click the link on your phone, you'll be logged in on your phone, not your computer.

Emails sent through [SureSend](/components/integrations/suresend/), Shield's own delivery service for administrators' 2FA codes, contain only the code.

Each link works once. It also stops working if you request a newer code, or when the login request expires (after 5 minutes by default). If the request has expired, log in again to get a new email.

If you suspect that your mailbox or a user's mailbox has been compromised, secure it first, starting with its password. You can also turn off **Enable Auto-Login Links** until it's secure. This removes the link from new emails, but anyone who can read the mailbox can still read the login codes.
