---
title: "Require email 2FA for custom roles"
---

If you want to add custom user role(s) to [enforce 2FA by email](/components/2fa/enforce-email-2fa/) using Shield, this is how you can do that:

[https://gist.github.com/paulgoodchild/c39c1ee72bfdcdbd705362cdcc140757](https://gist.github.com/paulgoodchild/c39c1ee72bfdcdbd705362cdcc140757)

The most common place people put this code is in their _functions.php_ file in their theme, but you can put it anywhere as long as it's executed _early_.

**Important**: After using this WordPress filter the user interface selection options wont change. This programmatically updates the underlying options that are enabled, and you will see no visible indicators on the UI of this.

If you'd like to offer [2FA/MFA](https://getshieldsecurity.com/blog/security-multi-two-factor-authentication-wordpress/) to your customers and clients in your frontend website or customer area, you can use a shortcode. For more details on this, [read this article here](/components/2fa/embed-2fa-controls/).
