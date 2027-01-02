---
title: "Registration spam"
---

Fake accounts can be used to post spam links on your site, and are often registered with invalid or disposable email addresses. Shield's **email validation** tests the email address of each new registration and lets you choose what happens when an address fails.

This feature requires [ShieldPRO](/start-here/shieldpro/compare-shieldpro-features/). It's off by default.

<a id="SPAM-User-Registrations-options-explanations-SCQBn"></a>

## SPAM User Registrations options explanations

When email validation is on with any checks selected, your site sends correctly structured email addresses to our [WPHashes](/components/general-settings/outbound-connections/) service for testing. This happens when an account is created or updated, even if its email address hasn't changed.

Go to **Shield → Configure → Login → Sign-up checks**. Set both of these options, then click **Save changes**:

-   **Validate Email Addresses** - what Shield does when an address fails
-   **Email Validation Checks** - what Shield tests

No checks are selected by default, and without any, Shield doesn't test anything.

If you're not sure what to choose, start with **Log Only** and all 5 checks. Then look for **Invalid User Email Registration** entries in your [WP Activity Log](/components/logs/review-site-activity/), and choose a stricter response only if genuine users aren't failing the checks. If they are, each entry names a test that failed, so you can turn off that check. `nondisposable` means the **Disposable Email Service** check failed.

[![Sign-up checks with Validate Email Addresses set to Increment Offense Counter and all 5 Email Validation Checks selected.](/downloads/4ff0d8225cf16520fe62.jpg)](/downloads/4ff0d8225cf16520fe62.jpg)

Sign-up checks in Shield 22.4.5. The values shown are examples, not the defaults.

<a id="Validate-Email-Addresses-option--gPMax"></a>
<a id="validate-email-addressesoption"></a>

### Validate Email Addresses option

Choose how Shield responds when an address fails a selected check:

-   <a id="Example-4-Disabled-QU_7h"></a><a id="example-4-disabled"></a>**Disabled**
    
    The default. Shield doesn't test email addresses.
    
-   **Log Only**
    
    Shield records the failure in the Activity Log. The registration continues and there is no offense.
    
-   **Increment Offense Counter**
    
    Shield records the failure and adds 1 offense to the visitor's IP address. The registration continues. Once an IP address reaches your [offense limit](/components/ip-blocking/offence-limit/), it is blocked from registering and accessing the site.
    
-   **Immediate Block and Kill**
    
    Shield records the failure, stops the registration and blocks the IP address straight away. A genuine user whose address fails a check is blocked too. If genuine users are being blocked, [unblock their IP addresses](/components/ip-blocking/investigate-ip-rules/#How-to-remove-your-IP-from-the-blocklistblacklist-lrJOd) and switch to **Increment Offense Counter**, which lets them register.
    

**Important**: These checks also run when someone updates an existing account or an administrator adds a user. With **Immediate Block and Kill**, an address that fails can block the IP address of the person making the change, including an administrator. If you get locked out, [see who can help you get back in](/guides/regain-access/check-who-can-restore-access/). [Whitelisted IP addresses](/components/ip-blocking/scope-of-ip-exceptions/) aren't checked.

<a id="Email-Validation-Checks-option-SOal7"></a>

### Email Validation Checks option

When you change this list, Shield always includes **Email Address Syntax**. You can select the other checks in any combination.

-   **Email Address Syntax**
    
    Is the address structured correctly? WordPress already checks this, so failures are unlikely.

-   **Domain Is Registered**
    
    Is the domain name, the part after the @ sign, registered? A genuine user is unlikely to register with a domain that doesn't exist.
    
-   **Domain Resolve To IP**

    Does the domain have an IP address? Most do, but a domain used only for email may not.
    
-   **Domain MX**
    
    Does the domain have MX records? These DNS records say which servers receive email for the domain. Most domains that receive email have them, but [they aren't strictly required](https://www.rfc-editor.org/rfc/rfc5321#section-5.1), so a genuine address can occasionally fail.
    
-   **Disposable Email Service**
    
    Does the address belong to a known temporary email service? These addresses are often used for fake accounts.
    

Testing may cause a small delay during registration. If WPHashes doesn't respond, Shield skips every check except syntax and the registration continues.

There is no way to definitively test all email addresses. Some spam addresses will pass, and passing doesn't prove that the mailbox exists or the user is genuine.

## Examples

Even when Shield lets a registration continue, WordPress or another plugin may still stop it for its own reasons.

<a id="Example-1-Log-Only-RnZAd"></a>

### Example 1: Log Only

-   Validate Email Addresses: Log Only
-   Email Validation Checks: Email Address Syntax, Disposable Email Service

Someone registers with an address from a disposable email service that Shield recognises.

Shield lets the registration continue and adds no offense. The Activity Log shows **Invalid User Email Registration** with a test that failed, here `nondisposable`.

<a id="Example-2-Increment-Offense-Counter-J77XC"></a>

### Example 2: Increment Offense Counter

-   Validate Email Addresses: Increment Offense Counter
-   Email Validation Checks: Email Address Syntax, Domain Is Registered

Someone registers with an address whose domain isn't registered.

Shield lets the registration continue and adds 1 offense to their IP address. The Activity Log records the invalid email address and the offense. The IP address appears in [IP Rules](/components/ip-blocking/investigate-ip-rules/), but it isn't blocked until it reaches your offense limit.

<a id="Example-3-Immediate-Block-and-Kill-u5S8P"></a>
<a id="example-3immediate-block-and-kill"></a>

### Example 3: Immediate Block and Kill

With the same checks and address as Example 2, but **Immediate Block and Kill** selected, Shield stops the registration. The visitor sees: "Attempted user registration with invalid email address has been blocked."

Their IP address is blocked immediately.

## Further reading

-   [Improvements to spam user email detection](https://getshieldsecurity.com/blog/improvements-spam-email-detection/)
-   [Block WordPress SPAM user registrations](https://getshieldsecurity.com/blog/block-wordpress-spam-user-registrations/)
-   [Prevent spam user registration in WordPress](https://getshieldsecurity.com/blog/stop-spam-registrations-wordpress/)
