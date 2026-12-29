---
title: Check system requirements
description: Compare your site's PHP, WordPress and MySQL versions with the minimums for your Shield release.
---

Check the requirements for the version of Shield you want to install, especially if Shield has warned you about an upcoming change.

## Minimum versions

| Shield release | PHP | WordPress | MySQL |
| --- | --- | --- | --- |
| 23.0 (planned) | 8.2 | 5.9 | 5.6 |
| 20.1 to 22.x | 7.4 | 5.7 | 5.6 |

These are compatibility minimums. For example, a site running PHP 7.4 meets the PHP requirement for Shield 22.x but will need a PHP upgrade for 23.0.

## Check your site

If Shield is already installed, [open Debug Info](/components/tools/open-debug-info/) to find your versions. Otherwise, ask your hosting provider for the PHP and database versions in use on the site.

If PHP is too old, ask your host how to test an upgrade before changing the live site. After installing Shield, [open the Setup Guide](/start-here/basics/open-the-guided-setup-wizard/).
