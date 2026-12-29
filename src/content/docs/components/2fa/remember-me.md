---
title: "Remember Me"
---

[2-factor authentication (2FA)](/components/2fa/how-2fa-works/) is great for ensuring users logging into your site are the legitimate account owners.

But it’s a pain in the proverbial to use, sometimes. It just adds friction.

Now, with Shield Security, you can make it easier by using the "Remember Me" option. You still get prompted for your 2FA codes, but not every single time.

2FA "Remember Me" option can be found under the [Users Protection feature](/components/login-protection/login-security-overview/).

<a id="How-to-use-2FA-Remember-Me-option-P1OXK"></a>

## How to use 2FA "Remember Me" option

This option can be enabled under the Shield main sidebar > Configure > Users > Advanced options > **2FA Remember Me**. Simply set the number of days that Shield will "remember" a successful 2FA login (i.e. 7 days).

[![Advanced user settings with 2FA Remember Me set to seven days.](/downloads/0fc948e1f9e633bfed8c.jpg)](/downloads/0fc948e1f9e633bfed8c.jpg)

Access 2FA Remember Me option with example

Once the number is set, the user must select the checkbox at the time they’re confirming their 2FA on the Shield's MFA (OTP) Page. (see the screenshot below)

[![Remember me for 7 days is checked on the login verification screen.](/downloads/b5ff24633830a9667189.jpg)](/downloads/b5ff24633830a9667189.jpg)

Any user that logs in, and selects the option to "remember", will by-pass 2FA for the next 5 days.

We highly recommend that users only check this box for computers and browsers that they “own” i.e. not in public or shared-use computers.

If you want to disable this feature, set the value to zero, 0.

**Important**: The "Remember Me" feature is currently based on IP address. If you use this option from one ISP IP address, it'll remember that IP and you won't be prompted for 2FA for that IP. But, if your IP changes, you will be prompted.

For more information on the "Remember Me" option, [read the article here](https://getshieldsecurity.com/blog/two-factor-auth-remember-me/). 

> **Note**: ShieldPRO is required for this option. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
