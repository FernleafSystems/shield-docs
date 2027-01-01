---
title: "Remove a login cooldown"
---

If you see **Cooldown in effect**, stop submitting the form. The message shows how many seconds were left before your latest attempt. That attempt restarts the timer. Wait at least one minute, then try once.

The default cooldown is five seconds, but your site may use a longer one. Protected login, registration and password recovery forms share the same timer, so another user's submission can restart it too. If the message keeps returning, contact the site administrator. If no administrator can sign in, [check the other causes of a lockout](/guides/regain-access/regain-access-to-your-site/).

## If you're an administrator with an active session

1. Under **Configure → Login → Bot protection on forms**, check [Login Cooldown Period](/components/login-protection/login-cooldown/). Ask the user to wait that many seconds before trying again.
2. If you need to pause the cooldown for a test, record the current value. Setting it to **0** and selecting **Save changes** disables the cooldown for everyone.
3. Restore the previous value and save as soon as the test ends, even if it failed. Check that sign-in works after the full interval.
