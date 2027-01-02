---
title: "IP addresses and brute force protection"
---

IP blocking helps against brute force login attacks, but it isn't enough on its own.

Shield's [automatic IP blocking](/components/ip-blocking/automatic-ip-blocking/) blocks an address after repeated offenses, such as failed logins. This works against an attacker who keeps using the same address. A distributed attack uses many addresses, sometimes thousands, so each one may make too few attempts to be blocked.

Keep IP blocking on, and use these protections with it:

-   **[Login cooldown](/components/login-protection/login-cooldown/)** allows at most one login attempt every few seconds across all the login forms it covers, however many addresses are used. This slows password guessing. Everyone shares the cooldown, so during an attack it can also refuse genuine logins.
-   **[Bot checks on login](/components/login-protection/bot-checks-on-login/)** refuse login attempts from visitors that Shield identifies as bots.
-   **[Two-factor authentication (2FA)](/components/2fa/)** asks for a second proof of identity when a user logs in, so a guessed password alone isn't enough. It protects only accounts that use it, and it [doesn't apply to XML-RPC logins](/components/wordpress-apis/xml-rpc-account-rules/), which some apps use to connect to WordPress. The login cooldown and bot checks do apply to XML-RPC logins, if they're on for the WordPress login form.

## Check your login protection

The login cooldown and bot checks are on by default for the standard WordPress login form. To check them, go to **Configure > Login > Bot protection on forms**:

1.  Make sure **Login Cooldown Period** is above 0. The default is 5 seconds.
2.  Under **Protected Forms**, make sure **Login** is selected.
3.  Under **User Forms Bot Detection**, keep **WordPress** selected. This applies both protections to WordPress's own forms. If another plugin provides your login form and is listed, select it too (ShieldPRO only).
4.  If you changed anything, click **Save changes**.

If your login form comes from a theme or a plugin that isn't listed, [check whether Shield covers it](/components/login-protection/custom-login-forms/).
