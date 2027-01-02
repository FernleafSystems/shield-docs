---
title: "Fix a stalled setup wizard"
---

Shield's setup wizard is now called the [Setup Guide](/start-here/basics/open-the-guided-setup-wizard/). When you save or skip a step, it moves on to the next one that still needs a decision. If it doesn't, the step may be waiting for something from you, or the request to save it may have failed.

You can select another step in the list on the left, except **What you've set up**, and come back to the stuck one later.

If your wizard has a **Next** button, you're using an older version of Shield. Update Shield, then select **Configure → Setup Guide** in its sidebar.

## Check what the step is waiting for

| Step | What you see | What to do |
| --- | --- | --- |
| **Where should reports go?** | **Save report email** is greyed out. | Enter a valid email address or select **Use the site admin email**. You can't skip this step. |
| **Activate your Pro licence** | Shield says there doesn't appear to be an active license. | If you use the free version, select **Skip this step**. If you've bought ShieldPRO, [check why Shield can't find your license](/start-here/shieldpro/activate-a-license/#if-shield-cant-find-your-license). |
| **Choose a protection level** | The button says **Choose a level to apply** and is greyed out. | Select a level to compare it with your settings, then apply it. To change nothing, select **Keep my current settings**. |
| **Turn on two-factor login** | **Check your email** | Open the link in the newest email, using a browser where you're logged in to the site as an administrator. The guide then opens again with this step done. Links last 24 hours. If yours has expired or hasn't arrived, select **Send it again**. |
| **Turn on two-factor login** | **The test email wasn't sent** | [Fix your site's email](/components/2fa/test-email-delivery/#fix-your-sites-email), then select **Send it again**. To carry on without it, select **Skip this step**. |
| **What you've set up** | The step is greyed out. | Save or skip every other step first. |

## If the step still won't save or skip

If a **Request Failed** message gives a reason, act on that first. A failed save can show this message with no reason, and a failed skip may show no message at all.

1. If the step is faded, the guide is still working and ignores clicks. If it hasn't finished after a minute, go to step 2.
2. Reload the page. Log in or enter your Security Admin PIN if asked, then select **Configure → Setup Guide** and try the step again. Steps you've already saved or skipped are kept, but you'll need to re-enter anything you hadn't saved.
3. If it fails again, follow the steps to [check the background requests](/guides/troubleshooting/diagnose-a-blank-admin-page/#check-the-background-requests). Where they tell you to reload the page, select the step's save or skip button instead. If no request appears, look for red errors in the browser's **Console** tab. Then change the **Network** filter to **JS**, reload the page and look for files that failed to load.
4. If the results point to another plugin or you can't tell what's wrong, [find the cause on a staging copy](/guides/troubleshooting/diagnose-a-blank-admin-page/#find-the-cause). There, you turn off other plugins one at a time. Try the same step after each change.

The problem is fixed when the guide moves on and the step shows **Done** or **Skipped**. The **Activate your Pro licence** step disappears once your license is active.

If it's still stuck, [prepare a support request](/start-here/getting-help/prepare-a-support-request/). Include the step's name, the time, any message and the request's status. Remove private details, and don't send the request's full contents.

## If you see "$oWizard.steps is not a function"

Update Shield, then use the Setup Guide instead. The wizard in Shield 16.0 and earlier could stop with this error in the browser console when you selected **Next**:

~~~
?page=icwp-wpsf-hack_protect&shield_action=wizard&wizard=ufc:254 Uncaught TypeError: $oWizard.steps is not a function at renderNextAuto (?page=icwp-wpsf-hack_protect&shield_action=wizard&wizard=ufc:254) at HTMLButtonElement.renderNext (?page=icwp-wpsf-hack_protect&shield_action=wizard&wizard=ufc:235) at HTMLDocument.dispatch (jquery.js?ver=1.12.4:3) at HTMLDocument.r.handle (jquery.js?ver=1.12.4:3)
~~~

<a id="-What-does-this-mean-pm7LQ"></a>

## What does this mean?

A JavaScript file that the old wizard needed wasn't available on the page.
