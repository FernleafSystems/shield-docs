---
title: "Remember Me"
---

With the "Remember Me" option, users who have completed [2-factor authentication (2FA)](/components/2fa/how-2fa-works/) can skip it for a set number of days on the same browser and IP address. They still need their username and password.

**ShieldPRO is required for this option.** [Compare ShieldPRO features](/start-here/shieldpro/compare-shieldpro-features/).

<a id="How-to-use-2FA-Remember-Me-option-P1OXK"></a>

## How to use 2FA "Remember Me" option

Go to **Shield → Configure → Users → Advanced options**. Move the **2FA Remember Me** slider to the number of days Shield should remember a successful 2FA login, then select **Save changes**. This example uses 7 days.

[![Advanced user settings with 2FA Remember Me set to seven days.](/downloads/0fc948e1f9e633bfed8c.jpg)](/downloads/0fc948e1f9e633bfed8c.jpg)

The next time a user logs in, the 2FA verification page shows a **Remember me for 7 days** checkbox.

Users should only select it on a computer and browser that they alone use. On a public or shared computer, someone else who knows their password could log in without 2FA.

To be remembered, they select the checkbox before completing verification:

[![Remember me for 7 days is checked on the login verification screen.](/downloads/b5ff24633830a9667189.jpg)](/downloads/b5ff24633830a9667189.jpg)

If they finish logging in with an [auto-login link](/components/2fa/email-auto-login-links/) from their email instead, they won't be remembered.

**Important**: If the user's IP address or browser details change, for example on a different network or after a browser update, they'll be asked for 2FA again.

If you later turn the option off or choose fewer days, the change also applies immediately to logins Shield has already remembered.

For more background, read [our blog article on the "Remember Me" option](https://getshieldsecurity.com/blog/two-factor-auth-remember-me/).
