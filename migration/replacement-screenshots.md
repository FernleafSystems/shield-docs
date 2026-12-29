# Screenshot replacements and omissions

Use this checklist when updating the help articles. Paths start at the documentation repository root. Image numbers count illustrations in the original article, including those still present. A linked thumbnail and its download count as one placement. The pilot section uses the earlier source order because the curated articles have different layouts.

The main list covers 270 omitted placements and one link-only reference in 116 articles. These represent 258 distinct originals. Shared entries point to each other so a single reviewed capture can serve more than one article.

## Capture priorities

- **P1** (56) for tasks where seeing the location of a control, a file or a result would help most. Capture that step first.
- **P2** (47) for useful examples. Check the current interface and capture only if the illustration clarifies the text.
- **Context** (64) for illustrative notices and examples. Keep the text alone unless readers need a visual.
- **Release history** (92) and **Retired** (12) for historical material. Leave these out. A current screen could misrepresent the older workflow.

Use a clean demonstration site with dummy data for every new capture. Show only the relevant control or result. Review the full capture and any linked download before adding it. Give each image concise alt text and check the rendered article.

## Current instructions

### #120 Use the unblock file

`src/content/docs/guides/regain-access/use-the-unblock-file.md`

Show the text file in its folder and a one-entry example using documentation-only data.

- **P1** · Image 2 — Text file in the plugin folder.
- **P1** · Image 3 — Editing a file in the file manager.
- **P1** · Image 4 — Example entry in the text file.
- **P1** · Image 5 — Block list updated from a file.

### #122 Login bots

`src/content/docs/components/bot-detection/login-bots.md`

- **Context** · Image 2 — Failed login events in the activity log.
- **Context** · Image 3 — Invalid attempts recorded after blocking.
- **P2** · Image 4 — Visitor block page with an unblock option.
- **Context** · Image 5 — Automatic block recorded in the log.

### #123 Probing bots

`src/content/docs/components/bot-detection/probing-bots.md`

- **Context** · Image 2 — Bot requests in the activity log.
- **Context** · Image 3 — Invalid requests in the activity log.

### #125 Visitor self-unblocking

`src/content/docs/components/ip-blocking/visitor-self-unblocking.md`

- **P2** · Image 2 — Visitor access dialog.
- **P2** · Image 3 — Email option on the access page.
- **P2** · Image 4 — Email link on the access screen.
- **P2** · Image 5 — Unblock action in a sample message.

### #127 Block an IP manually

`src/content/docs/components/ip-blocking/block-an-ip-manually.md`

- **P1** · Image 1 — Adding a block rule. Shared with #212 image 8.
- **P1** · Image 2 — Finding an automatic block in IP Rules. Shared with #212 image 7.

### #130 Plugin badge

`src/content/docs/components/general-settings/plugin-badge.md`

- **P2** · Image 1 — Plugin badge setting.

### #131 Set up white labelling

`src/content/docs/components/tools/set-up-white-labelling.md`

- **P2** · Image 1 — White Label controls and custom links. Shared with #216 image 1.

### #132 Persistent Security Admins

`src/content/docs/components/security-admin/persistent-security-admins.md`

- **P2** · Image 1 — Security settings for notifications.

### #138 Protect a contact form

`src/content/docs/components/integrations/protect-a-contact-form.md`

- **P2** · Image 4 — Filtering activity events.
- **P2** · Image 5 — Bot classification and local reputation. Shared with #849 image 5.
- **P2** · Image 6 — Human classification and local reputation. Shared with #849 image 6.

### #142 Let users manage email 2FA

`src/content/docs/components/2fa/let-users-manage-email-2fa.md`

- **P2** · Image 3 — Email verification option on the login security page.

### #145 Registration spam

`src/content/docs/components/users-and-sessions/registration-spam.md`

- **P2** · Image 2 — Registration event with an automatic block.

### #147 Login notifications

`src/content/docs/components/users-and-sessions/login-notifications.md`

- **Context** · Image 2 — Sample login notification.
- **Context** · Image 4 — Sample administrator login alert.

### #151 Edit the 2FA email

`src/content/docs/guides/templates/edit-the-2fa-email.md`

Show the relative locations of the original and copied templates with a dummy theme.

- **P1** · Image 1 — Theme folder for a custom template.
- **P1** · Image 2 — Original login email template in the plugin.
- **P1** · Image 3 — Copied template in the theme folder.

### #156 SureSend

`src/content/docs/components/integrations/suresend.md`

- **Context** · Image 2 — Layout of the login email.

### #164 First steps after upgrading to Pro

`src/content/docs/start-here/shieldpro/first-steps-after-upgrading-to-pro.md`

- **P2** · Image 1 — Licence check and diagnostic controls.

### #174 Request an invoice without VAT

`src/content/docs/guides/billing/request-an-invoice-without-vat.md`

- **P2** · Image 1 — Layout of the form.

### #175 Download an invoice

`src/content/docs/guides/billing/download-an-invoice.md`

- **P1** · Image 1 — View action in the history list.
- **P1** · Image 2 — Update and download controls.

### #206 Mouse Trap

`src/content/docs/components/bot-detection/mouse-trap.md`

- **Context** · Image 2 — Bot events in the activity log.

### #207 Offence limit

`src/content/docs/components/ip-blocking/offence-limit.md`

- **Context** · Image 2 — IP below the offence limit in IP Rules.

### #210 Block expiry

`src/content/docs/components/ip-blocking/block-expiry.md`

- **Context** · Image 2 — Time remaining on an automatic block.

### #212 Investigate IP rules

`src/content/docs/components/ip-blocking/investigate-ip-rules.md`

Show how to distinguish the block states in the table and where to open the action for one entry.

- **P2** · Image 1 — IP Rules table with block and bypass entries.
- **P2** · Image 2 — Visitor analysis dialog.
- **P1** · Image 3 — Filtering manually blocked entries.
- **P1** · Image 4 — A blocked entry in IP Rules.
- **P1** · Image 5 — Blocked entries with expiry times. Shared with #471 image 4.
- **P1** · Image 6 — Local reputation reset control. Shared with #424 image 4, #435 image 4.
- **P1** · Image 7 — Finding an automatic block in IP Rules. Shared with #127 image 2.
- **P1** · Image 8 — Adding a block rule. Shared with #127 image 1.
- **P1** · Image 9 — Filtering bypass rules.
- **P1** · Image 10 — Adding a bypass rule.
- **P1** · Image 11 — Bypass action in the visitor dialog.
- **P2** · Image 12 — Bypass warning in IP Rules.

### #216 White label options

`src/content/docs/components/tools/white-label-options.md`

- **P2** · Image 1 — White Label controls and custom links. Shared with #131 image 1.
- **P2** · Image 7 — Sample verification email with custom branding.
- **P1** · Image 8 — Administrator login message with custom branding.
- **P1** · Image 17 — Custom access restriction page.

### #226 File Locker

`src/content/docs/components/scans/file-locker.md`

- **P1** · Image 3 — Comparing theme file changes and restoring the original. Shared with #452 image 27.
- **Context** · Image 4 — File change alert for a theme.

### #232 Security summary

`src/content/docs/components/reports/security-summary.md`

- **P2** · Image 1 — Security summary in email notification settings.

### #238 Review site activity

`src/content/docs/components/logs/review-site-activity.md`

- **P2** · Image 1 — Limit events in the activity log.
- **P2** · Image 2 — Visitor score in a log entry.
- **P2** · Image 3 — Filtering failed login events.
- **P1** · Image 4 — Search help panel.
- **P1** · Image 5 — Searching the activity log for a match.

### #241 Activity logging overview

`src/content/docs/components/logs/activity-logging-overview.md`

- **Context** · Image 1 — Automatic scan results in the activity log.
- **Context** · Image 2 — Activity log navigation on the dashboard.

### #247 Set up email verification

`src/content/docs/components/2fa/set-up-email-verification.md`

- **Context** · Image 2 — Email verification notice and action. Shared with #328 image 1.
- **Context** · Image 3 — Layout of the verification message. Shared with #328 image 2.

### #254 Understand a blocked request

`src/content/docs/components/firewall/understand-a-blocked-request.md`

- **Context** · Image 1 — Firewall block notice with the matched rule.
- **P1** · Image 2 — Firewall event showing the matched rule.

### #255 Review firewall log entries

`src/content/docs/components/firewall/review-firewall-log-entries.md`

- **P1** · Image 1 — Finding the relevant firewall entry.

### #264 Review HTTP requests

`src/content/docs/components/logs/review-http-requests.md`

- **P2** · Image 1 — Blocked and successful requests.
- **P2** · Image 2 — Visitor analysis from the request log.
- **P1** · Image 3 — Filters in the request log search help.
- **P1** · Image 4 — Filtered login requests.
- **P1** · Image 5 — Related requests to the login page.
- **P2** · Image 6 — Block status in the request log.

### #273 User protection overview

`src/content/docs/components/users-and-sessions/user-protection-overview.md`

- **P1** · Image 2 — Session filters and table controls.

### #298 Reset Shield settings

`src/content/docs/guides/installation/reset-shield-settings.md`

- **P1** · Image 1 — Reset file in the file manager.
- **P1** · Image 2 — Plugin settings removal option.
- **P2** · Image 3 — Licence check button.

### #316 Hide the login page

`src/content/docs/components/login-protection/hide-the-login-page.md`

- **P1** · Image 1 — Custom login page setting and confirmation.

### #318 Behaviour of hidden login pages

`src/content/docs/components/login-protection/behaviour-of-hidden-login-pages.md`

- **P2** · Image 1 — Login page in a browser.
- **Context** · Image 2 — Failed hidden login requests in the activity log.

### #319 Enable Google Authenticator

`src/content/docs/components/2fa/enable-google-authenticator.md`

- **P1** · Image 1 — Profile setup area for authentication.
- **P1** · Image 2 — Registration status and removal control.

### #320 Remove Google Authenticator

`src/content/docs/components/2fa/remove-google-authenticator.md`

- **P1** · Image 1 — Removing a registration from the profile.

### #328 Test email delivery

`src/content/docs/components/2fa/test-email-delivery.md`

- **Context** · Image 1 — Email verification notice and action. Shared with #247 image 2.
- **Context** · Image 2 — Layout of the verification message. Shared with #247 image 3.

### #329 OTP timeout

`src/content/docs/components/2fa/otp-timeout.md`

- **P1** · Image 1 — Theme file in the directory list.

### #333 Request filtering options

`src/content/docs/components/firewall/request-filtering-options.md`

- **Context** · Image 2 — Firewall alert showing the matched rule.

### #341 Diagnose a blank admin page

`src/content/docs/guides/troubleshooting/diagnose-a-blank-admin-page.md`

Show which request to select and where to find its response in the browser network panel.

- **P1** · Image 2 — Request status in the browser network panel.
- **P1** · Image 3 — Response tab for a scan request.

### #360 Register a YubiKey

`src/content/docs/components/2fa/register-a-yubikey.md`

- **Context** · Image 1 — Additional login verification prompt.

### #361 Check scheduled update jobs

`src/content/docs/guides/installation/check-scheduled-update-jobs.md`

- **P2** · Image 1 — Test events in Debug Info.

### #365 Download traffic logs and IP lists

`src/content/docs/components/logs/download-traffic-logs-and-ip-lists.md`

- **P1** · Image 2 — Download menu in IP Rules.

### #371 Find your way around the dashboard

`src/content/docs/start-here/basics/find-your-way-around-the-dashboard.md`

- **P2** · Image 1 — Dashboard tools and reports.

### #373 Define IP ranges

`src/content/docs/components/ip-blocking/define-ip-ranges.md`

- **P2** · Image 1 — Adding a block list entry.

### #385 Recover a forgotten Security Admin PIN

`src/content/docs/guides/regain-access/recover-a-forgotten-security-admin-pin.md`

- **Context** · Image 3 — Confirmation link in the Security Admin message.

### #387 Access timeout

`src/content/docs/components/security-admin/access-timeout.md`

- **Context** · Image 4 — Security Admin message layout.

### #388 Plugin visibility

`src/content/docs/components/security-admin/plugin-visibility.md`

- **Context** · Image 1 — Restricted access page.

### #389 Shield settings

`src/content/docs/components/general-settings/shield-settings.md`

- **P2** · Image 1 — General configuration tab.

### #391 Visitor IP detection

`src/content/docs/components/general-settings/visitor-ip-detection.md`

- **P1** · Image 2 — Visitor detection check in Debug Info.

### #420 Traffic rate limiting

`src/content/docs/components/firewall/traffic-rate-limiting.md`

- **Context** · Image 2 — Request limit notice.
- **Context** · Image 3 — Request limit block in the activity log.
- **Context** · Image 4 — Related limit events in the log.

### #424 Minimum bot score

`src/content/docs/components/bot-detection/minimum-bot-score.md`

- **Context** · Image 2 — Human classification in the overview.
- **Context** · Image 3 — Bot classification in the overview.
- **P1** · Image 4 — Local reputation reset control. Shared with #212 image 6, #435 image 4.

### #427 silentCAPTCHA for comments

`src/content/docs/components/comment-spam/silentcaptcha-for-comments.md`

- **Context** · Image 2 — Failed spam check in the activity log.

### #429 Embed 2FA controls

`src/content/docs/components/2fa/embed-2fa-controls.md`

- **P2** · Image 1 — Profile registration options.
- **P2** · Image 2 — Additional authentication panel.

### #431 High reputation bypass

`src/content/docs/components/bot-detection/high-reputation-bypass.md`

- **Context** · Image 2 — Visitor reputation classified as human.
- **Context** · Image 3 — Temporary reputation status in IP Rules.

### #434 Manage active sessions

`src/content/docs/components/users-and-sessions/manage-active-sessions.md`

- **P1** · Image 1 — Filtering and managing active sessions.
- **P2** · Image 2 — Session history and visitor analysis.

### #435 Resolve a failed bot check

`src/content/docs/guides/troubleshooting/resolve-a-failed-bot-check.md`

- **Context** · Image 2 — Failed score check in the activity log.
- **Context** · Image 3 — Bot reputation overview.
- **P1** · Image 4 — Local reputation reset control. Shared with #424 image 4, #212 image 6.

### #437 ShieldNET

`src/content/docs/components/general-settings/shieldnet.md`

Show where the reputation score appears in the panel and how its colour relates to the written example.

- **Context** · Image 1 — Reputation score in the analysis panel.
- **Context** · Image 2 — Details view for the selected visitor.
- **Context** · Image 3 — Reputation and probability on the bot tab.

### #452 Guide to all scans

`src/content/docs/components/scans/guide-to-all-scans.md`

Show the review actions beside a harmless sample change. The written instructions still describe the available actions.

- **P2** · Image 10 — Security summary and custom alert choices. Shared with #875 image 2.
- **P2** · Image 13 — File review and download options.
- **P1** · Image 27 — Comparing theme file changes and restoring the original. Shared with #226 image 3.
- **Context** · Image 28 — File issues in a sample alert.
- **Context** · Image 29 — Scan events in the activity log.
- **Context** · Image 30 — Successful scan in the activity log.
- **Context** · Image 31 — Scan event in the activity log.
- **Context** · Image 32 — Searching the log for plugin events.

### #455 Hidden login redirects

`src/content/docs/components/login-protection/hidden-login-redirects.md`

- **P2** · Image 2 — Custom login path and handling of the previous address.

### #456 User configuration pages

`src/content/docs/components/2fa/user-configuration-pages.md`

- **P2** · Image 2 — Verification settings on the profile page.
- **P2** · Image 3 — Login security options in the admin area.

### #471 CrowdSec integration

`src/content/docs/components/bot-detection/crowdsec-integration.md`

- **Context** · Image 2 — Access restriction notice and expiry.
- **Context** · Image 3 — Connection events in the activity log.
- **P1** · Image 4 — Blocked entries with expiry times. Shared with #212 image 5.
- **Context** · Image 5 — Source of a block in the analysis panel.

### #474 CrowdSec enrolment ID

`src/content/docs/components/bot-detection/crowdsec-enrolment-id.md`

Show how to reach the Engines page and the integration setting in Shield. Verify the View action and its event list on a demonstration account before capturing them.

- **P1** · Image 1 — Integration setup screen.
- **P1** · Image 2 — Integration option under advanced settings.
- **P1** · Image 3 — Reset action in Debug Info.
- **P1** · Image 4 — View action for alerts.
- **P1** · Image 5 — Alert events table.

### #741 Fake crawlers and empty user agents

`src/content/docs/components/bot-detection/fake-crawlers-and-empty-user-agents.md`

- **Context** · Image 2 — Example activity events.

### #755 Change reporting

`src/content/docs/components/reports/change-reporting.md`

- **Context** · Image 2 — Plugin updates in the change report.
- **Context** · Image 3 — Theme and database changes in the report.

### #759 Live traffic

`src/content/docs/components/logs/live-traffic.md`

- **P2** · Image 2 — Request logs in the actions menu.

### #762 Comment cooldown

`src/content/docs/components/comment-spam/comment-cooldown.md`

- **Context** · Image 3 — Comment list in WordPress.

### #765 Email auto-login links

`src/content/docs/components/2fa/email-auto-login-links.md`

- **Context** · Image 2 — Login verification email layout.

### #769 Site Lockdown

`src/content/docs/components/tools/site-lockdown.md`

- **P1** · Image 1 — Confirmation and bypass option.
- **Context** · Image 2 — Visitor notice with contact instructions.
- **P1** · Image 3 — Warning that the feature is active.

### #778 Session locking

`src/content/docs/components/users-and-sessions/session-locking.md`

- **P1** · Image 2 — Browser network panel alongside the login page.
- **Context** · Image 3 — Session events in the activity log.

### #781 Rules builder reference

`src/content/docs/components/custom-rules/rules-builder-reference.md`

- **Context** · Image 7 — Custom message in the browser.

### #788 Alert options

`src/content/docs/components/reports/alert-options.md`

- **Context** · Image 2 — Example firewall notification.
- **Context** · Image 3 — Plugin event notice.
- **Context** · Image 5 — Scan alert for vulnerable plugins.
- **Context** · Image 6 — Hidden plugin alert.
- **Context** · Image 7 — Theme file change alert and review action.
- **Context** · Image 10 — Scan results link in a theme change alert.

### #813 Migrate from Wordfence

`src/content/docs/guides/installation/migrate-from-wordfence.md`

- **P1** · Image 1 — Licence status and check button.

### #849 WooCommerce protection

`src/content/docs/components/integrations/woocommerce-protection.md`

- **Context** · Image 3 — Successful checks in the activity log.
- **Context** · Image 4 — Failed check and visitor score in the log.
- **P2** · Image 5 — Bot classification and local reputation. Shared with #138 image 5.
- **P2** · Image 6 — Human classification and local reputation. Shared with #138 image 6.

### #855 Language and locale

`src/content/docs/components/general-settings/language-and-locale.md`

- **P2** · Image 2 — Shield entries in the WordPress menu.

### #867 Detect cloaked plugins

`src/content/docs/components/scans/detect-cloaked-plugins.md`

- **Context** · Image 1 — Plugin alert and review link.
- **Context** · Image 3 — Affected plugins in the activity log.

### #872 Dashboard placement

`src/content/docs/components/general-settings/dashboard-placement.md`

- **P2** · Image 1 — Dashboard notice settings. Shared with #871 image 1.
- **P2** · Image 5 — Shield dashboard in the WordPress tools menu.

## Version-specific articles

### #4 ShieldPRO 11.1

`src/content/docs/guides/upgrades/v11-1.md`

- **Release history** · Image 7 — Temporary block notice with recovery action.
- **Release history** · Image 10 — Scanner exclusions for cached files.

### #157 ShieldPRO 9.0

`src/content/docs/guides/upgrades/v9-0.md`

- **Release history** · Image 4 — WordPress file review menu.
- **Release history** · Image 5 — File change detection setting.
- **Release history** · Image 6 — Synchronisation options for form protection.

### #159 ShieldPRO 9.2

`src/content/docs/guides/upgrades/v9-2.md`

- **Release history** · Image 2 — Temporary block notice with an email option.
- **Release history** · Image 3 — File change detection in the file list.

### #160 ShieldPRO 10.0

`src/content/docs/guides/upgrades/v10-0.md`

- **Release history** · Image 2 — General status in the analysis panel.

### #161 ShieldPRO 10.1

`src/content/docs/guides/upgrades/v10-1.md`

- **Release history** · Image 1 — Previous overview tab.
- **Release history** · Image 11 — Block and bypass actions in the analysis panel.

### #162 ShieldPRO 10.2

`src/content/docs/guides/upgrades/v10-2.md`

- **Release history** · Image 1 — Login requests in the traffic log.
- **Release history** · Image 2 — Blocked status in the traffic log.
- **Release history** · Image 3 — Request status in the traffic log.
- **Release history** · Image 6 — Login event in the audit trail.

### #163 ShieldPRO 11.0

`src/content/docs/guides/upgrades/v11-0.md`

- **Release history** · Image 1 and its empty download link — Bot scores and visitor actions.
- **Release history** · Image 2 — Reputation reset in the analysis panel.
- **Release history** · Image 9 — Download option for the block list.
- **Release history** · Image 10 — Audit trail filters and download action.
- **Release history** · Image 11 — Download option in the traffic log.

### #428 ShieldPRO 11.2

`src/content/docs/guides/upgrades/v11-2.md`

- **Release history** · Image 6 — Security overview filters.
- **Release history** · Image 13 — Profile verification options in the admin area.
- **Release history** · Image 14 — Alternative verification setup area.

### #440 ShieldPRO 11.5

`src/content/docs/guides/upgrades/v11-5.md`

- **Release history** · Image 2 — Missing and modified WordPress files in scan results.
- **Release history** · Image 11 — Automatic and manual blocks in the audit trail.

### #446 ShieldPRO 12.0

`src/content/docs/guides/upgrades/v12-0.md`

- **Release history** · Image 2 — Audit trail file logging option.
- **Release history** · Image 4 — Audit trail search filters.
- **Release history** · Image 7 — Traffic log filters.

### #457 ShieldPRO 14.0

`src/content/docs/guides/upgrades/v14-0.md`

- **Release history** · Image 4 — Login email layout.
- **Release history** · Image 10 — Custom login path setting.

### #459 ShieldPRO 14.1

`src/content/docs/guides/upgrades/v14-1.md`

- **Release history** · Image 5 — Active sessions in the admin area.
- **Release history** · Image 6 — Analysis links in the list.
- **Release history** · Image 7 — Reputation details in the analysis panel.

### #461 ShieldPRO 15.0

`src/content/docs/guides/upgrades/v15-0.md`

- **Release history** · Image 6 and its empty download link — Security overview and session activity.
- **Release history** · Image 9 — Firewall blocking page.
- **Release history** · Image 11 — Failed bot check in the activity log.
- **Release history** · Image 12 — Block status and scores in the analysis panel.
- **Release history** · Image 13 — Reputation and block details from the traffic log.
- **Release history** · Image 15 — General login settings.

### #464 ShieldPRO 15.1

`src/content/docs/guides/upgrades/v15-1.md`

- **Release history** · Image 5 — Visitor detection check.

### #476 ShieldPRO 16.1.0

`src/content/docs/guides/upgrades/v16-1-0.md`

- **Release history** · Image 6 — Warning on the login page.
- **Release history** · Image 8 — Status and reputation in the analysis panel.
- **Release history** · Image 10 — Automatic and manual rules in one table.
- **Release history** · Image 11 — Opening rule details.
- **Release history** · Image 12 — Reset action in the analysis panel.
- **Release history** · Image 13 — Add New control and filters.
- **Release history** · Image 14 — Block and bypass choices for a new rule.
- **Release history** · Image 15 — Adding permanent manual rules.
- **Release history** · Image 16 — Block action in the analysis panel.

### #740 ShieldPRO 17.0

`src/content/docs/guides/upgrades/v17-0.md`

- **Release history** · Image 4 — Current visitor blocked in IP Rules.
- **Release history** · Image 11 — Alert and report options.
- **Release history** · Image 12 — Alert settings in General Settings.
- **Release history** · Image 16 — Manual scan and configuration menu.
- **Release history** · Image 21 — Firewall alert and notification settings.
- **Release history** · Image 26 — General plugin settings and statistics.
- **Release history** · Image 27 — New rule and blocking configuration menu.

### #750 ShieldPRO 18.1

`src/content/docs/guides/upgrades/v18-1.md`

- **Release history** · Image 2 — Warning in IP Rules.

### #753 ShieldPRO 18.2

`src/content/docs/guides/upgrades/v18-2.md`

- **Release history** · Image 3 — Plugin configuration changes in the log.

### #760 ShieldPRO 18.3

`src/content/docs/guides/upgrades/v18-3.md`

- **Release history** · Image 5 — Report email and notification links.
- **Release history** · Image 7 — Traffic log menu.
- **Release history** · Image 8 — Download menu in request logs.
- **Release history** · Image 9 — Scan results on the dashboard.

### #761 ShieldPRO 18.4

`src/content/docs/guides/upgrades/v18-4.md`

- **Release history** · Image 1 — Debug Info menu.

### #771 ShieldPRO 18.5

`src/content/docs/guides/upgrades/v18-5.md`

- **Release history** · Image 1 — Site warning and confirmation option.
- **Release history** · Image 4 — Download action in the rules menu.

### #780 ShieldPRO 19.0

`src/content/docs/guides/upgrades/v19-0.md`

- **Release history** · Image 3 — Searching active sessions.

### #789 ShieldPRO 19.1

`src/content/docs/guides/upgrades/v19-1.md`

- **Release history** · Image 2 — Results display menu.
- **Release history** · Image 3 — Visibility settings for ignored and deleted results.

### #798 ShieldPRO 20.0

`src/content/docs/guides/upgrades/v20-0.md`

- **Release history** · Image 5 — Reports configuration sidebar.
- **Release history** · Image 8 — Automatic configuration and permissions.
- **Release history** · Image 12 — Dashboard configuration tabs.
- **Release history** · Image 13 — Activity log views.
- **Release history** · Image 15 — Report delivery settings.

### #852 ShieldPRO 21.2

`src/content/docs/guides/upgrades/v21-2.md`

- **Release history** · Image 1 — Activity log search help.
- **Release history** · Image 2 — Search result for a blocked connection.
- **Release history** · Image 4 — Download notification and action.
- **Release history** · Image 6 — New rule choices.
- **Release history** · Image 11 — Plugin history in a report.
- **Release history** · Image 12 — Plugin and database changes in a report.
- **Release history** · Image 13 — Table and comment changes in a report.
- **Release history** · Image 14 — Report configuration menu.
- **Release history** · Image 15 — Security dashboard overview.

### #863 ShieldPRO 22.0

`src/content/docs/guides/upgrades/v22-0.md`

- **Release history** · Image 1 — Dashboard tools and configuration.
- **Release history** · Image 5 — Bot score and available actions in the overview.
- **Release history** · Image 6 — Activity and traffic on the dashboard.

### #866 ShieldPRO 22.1

`src/content/docs/guides/upgrades/v22-1.md`

- **Release history** · Image 1 — Dashboard notice.

### #868 ShieldPRO 22.2.0

`src/content/docs/guides/upgrades/v22-2-0.md`

- **Release history** · Image 6 — Older automatic network sync navigation. Shared with #129 and #394.

### #871 ShieldPRO 22.4

`src/content/docs/guides/upgrades/v22-4.md`

- **Release history** · Image 1 — Dashboard notice settings. Shared with #872 image 1.

### #874 ShieldPRO 22.5

`src/content/docs/guides/upgrades/v22-5.md`

- **Release history** · Image 3 — Dashboard action summary.
- **Release history** · Image 6 — Blocked request and recovery button.
- **Release history** · Image 7 — Profile verification setup.
- **Release history** · Image 8 — Network sync management and status.

### #875 ShieldPRO 22.6

`src/content/docs/guides/upgrades/v22-6.md`

- **Release history** · Image 2 — Security summary and custom alert choices. Shared with #452 image 10.

## Discontinued features

### #139 Custom GASP messages

`src/content/docs/guides/discontinued/custom-gasp-messages.md`

- **Retired** · Image 2 — Login verification warning.

### #231 Unrecognised file exclusions

`src/content/docs/guides/discontinued/unrecognised-file-exclusions.md`

- **Retired** · Image 1 — Obsolete file scanner and automatic deletion option.

### #347 Scan Uploads

`src/content/docs/guides/discontinued/scan-uploads.md`

- **Retired** · Image 1 — Previous file manager layout.
- **Retired** · Image 3 — Previous WordPress file scan results.

### #377 Blocked site content

`src/content/docs/guides/discontinued/blocked-site-content.md`

No capture is needed for this retired policy screen.

- **Retired** · Reference 9, empty download link after image 2 — Legacy security policy configuration.

### #379 Installation ID

`src/content/docs/guides/discontinued/installation-id.md`

- **Retired** · Image 1 — Installation settings in the old options panel.

### #390 Google reCAPTCHA and hCaptcha setup

`src/content/docs/guides/discontinued/google-recaptcha-and-hcaptcha-setup.md`

- **Retired** · Image 2 — Registration confirmation screen.
- **Retired** · Image 3 — Form protection settings.

### #393 Locale Override

`src/content/docs/guides/discontinued/locale-override.md`

- **Retired** · Image 1 — Older plugin configuration control.
- **Retired** · Image 2 — General plugin option.

### #406 Update email notices

`src/content/docs/guides/discontinued/update-email-notices.md`

- **Retired** · Image 2 — Example plugin update email.
- **Retired** · Image 3 — Example WordPress update email.

## Curated articles

The five articles below account for 13 source originals. One overlaps the release history of #868 and one is already used on #466. The other 11 remain omitted. #449 had no source illustration.

### #129 Set up automatic network sync

`src/content/docs/guides/import-export/network-sync.md`

1. **Omit** the previous sync navigation shared with #394 and #868.
2. **Duplicate** of the file transfer screen retained on #466. No separate illustration needed.
3. **Omit** the import selection shared with #394. The transfer form covers this step.
4. **P2** Show an overview of the sync setup.
5. **P2** Capture the setup dialog on the demonstration site.
6. **P2** Verify the roles, then show the connection view.
7. **P2** Show the connection step using dummy data.
8. **P2** Show the access choices if they still apply.

### #289 Open the guided setup wizard

`src/content/docs/start-here/basics/open-the-guided-setup-wizard.md`

1. **Context** Keep the written steps unless a current view of the Setup Guide would help.

### #306 Open Debug Info

`src/content/docs/components/tools/open-debug-info.md`

1. **P2** Confirm the current navigation, then show how to reach Debug Info.
2. **Context** Keep the written instructions for this step. No additional capture is needed.

### #394 Copy settings from staging to live

`src/content/docs/guides/import-export/staging-to-live.md`

1. **Omit** the previous sync navigation shared with #129 and #868.
2. **Duplicate** of the transfer screen already retained on #466.
3. **Omit** the import selection shared with #129. The combined transfer form shows the import area.

### #466 Back up settings to a file

`src/content/docs/guides/import-export/back-up-settings.md`

1. **Omit** the separate export tab. Keep the combined file transfer screen.
2. **Omit** the earlier interface. Keep the existing download illustration, shared with image 2 of #129 and #394.
