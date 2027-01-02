---
title: "Run Shield as a must-use plugin"
---

To prevent accidental deactivation of Shield, run it as a must-use (MU) plugin.

> **Note**: This feature requires ShieldPRO. [Compare ShieldPRO features](/start-here/shieldpro/compare-shieldpro-features/).

To turn on MU Mode, go to **Configure → Shield → Advanced options**, turn on **Run In MU Mode** and select **Save changes**.

[![Run In MU Mode is enabled under Shield advanced options.](/downloads/d5c30a57c0732b6367e0.jpg)](/downloads/d5c30a57c0732b6367e0.jpg)

After saving, check that **Run In MU Mode** is still on. Shield turns it off again if it can't create a file in the WordPress `mu-plugins` folder, or can't confirm that your site still loads. If this happens, ask your web host to check that WordPress can write to that folder and that your site can send requests to itself. For help with the second check, see [Fix failed loopback requests](/guides/scan-results/fix-failed-loopback-requests/). Once that's fixed, turn on **Run In MU Mode** again and save.

While MU Mode is on, you can't deactivate Shield from the WordPress dashboard. On the **Plugins** page, **Disable MU To Deactivate** replaces Shield's **Deactivate** link. It opens the **Must-Use** list, shown in the screenshot below, but you can't turn off MU Mode there. Shield's description in that list says to use General settings, but the option is under **Advanced options**.

[![Shield Security PRO appears under the Must-Use filter in the WordPress plugins list.](/downloads/dc2ef0bd4c4610992e44.jpg)](/downloads/dc2ef0bd4c4610992e44.jpg)

To turn off MU Mode, go to **Configure → Shield → Advanced options**, turn off **Run In MU Mode** and select **Save changes**.

You can then deactivate Shield from the **Plugins** page:

[![Installed Plugins highlighting the Deactivate link for Shield Security PRO.](/downloads/05c1b7cd47589d6ea114.jpg)](/downloads/05c1b7cd47589d6ea114.jpg)
