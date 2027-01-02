---
title: Custom rule recipes
description: Work through examples for login restrictions, admin sessions, uploads and preventing IP blocks.
---

A [custom rule](/components/custom-rules/create-a-custom-rule/) tells Shield what to do when a request matches the conditions you choose. Custom rules need ShieldPRO. A new rule takes effect as soon as you save it and can lock you out, so test it on a staging site first and check [how to regain access](/guides/regain-access/check-who-can-restore-access/) before you start.

## Logins and admin sessions

- [Restrict logins by country](/guides/rule-recipes/restrict-logins-by-country/) stops signed-out visitors opening the login page unless they're in the country you allow.
- [Rotate admin session tokens](/guides/rule-recipes/rotate-admin-session-tokens/) replaces administrators' login cookies about every two hours, which can shorten the time a stolen cookie is useful. Administrators sometimes have to log in again when this happens.
- [Set an admin idle timeout](/guides/rule-recipes/set-an-admin-idle-timeout/) signs administrators out after 1 hour without activity.

## File access and IP blocks

- [Restrict access to uploads](/guides/rule-recipes/restrict-access-to-uploads/) explains what to ask your host to do about directory listings and private files. The optional rule only replaces your site's usual response at the uploads directory address with your own message. It doesn't hide listings or protect files.
- [Prevent IP blocks for signed-in users](/guides/rule-recipes/prevent-ip-blocks-for-signed-in-users/) lets signed-in administrators, and optionally Editors, skip [automatic IP blocks](/components/ip-blocking/automatic-ip-blocking/) caused by repeated offences. Use it only while you find and fix the cause of the offences, then turn it off.
