---
title: "Automatic bot blocking"
---

Shield automatically allows legitimate bots and crawlers from services like Google, after [checking that they're genuine](/components/bot-detection/fake-crawlers-and-empty-user-agents/). It also automatically blocks bad bots, based on their behaviour.

Some behaviours add an offense to the bot's IP address. When its offenses reach your [Offense Limit](/components/ip-blocking/offence-limit/), Shield temporarily blocks that IP address. By default, the limit is 10 and a failed login using a username that exists on your site adds 1 offense. A request for a page that doesn't exist is only logged, so it doesn't count towards a block. You can change how Shield responds to these and other [common bot behaviours](/components/bot-detection/common-bot-behaviours/).

A bot can fake its user agent, the text it sends to identify itself, so its behaviour is a more reliable guide. If you still want to block a bot by its user agent, such as one that doesn't honour your robots.txt, you can use ShieldPRO to create a [custom rule that matches the user agent](/components/custom-rules/rules-builder-reference/#Example-2-Browser-UserAgent-as-a-Rule-GYMRp).
