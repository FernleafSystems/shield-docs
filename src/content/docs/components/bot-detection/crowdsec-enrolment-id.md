---
title: "CrowdSec enrolment ID"
---

The CrowdSec Instance Enroll ID option is in addition to the built-in, automated CrowdSec integration.

**Important**:

-   You don't need to create a CrowdSec account to enable this integration - it's an optional extra.
-   If you want to create this link, you only need 1 CrowdSec account (and associated Enrol ID) if you run multiple WordPress sites

You can link your WordPress site to your CrowdSec console by providing your Enroll ID. To do this, you'll need to login or signup for your free [CrowdSec console here](https://app.crowdsec.net/).

On the **Engines** page in the CrowdSec Console, find the enrollment command. Copy only your enrollment key from that command. Do not copy the whole command.

In the Shield main sidebar menu, go to Configure > Attacks > Advanced options. Paste the key into the **CrowdSec Enroll ID** field.

You can also reset CrowdSec Enrollment if you need to, directly from within the Debug Info page > additional actions menu.

For more information about the Shield's CrowdSec integration and how it works, [read this article here](/components/bot-detection/crowdsec-integration/).
