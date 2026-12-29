---
title: "Backup IP addresses"
---

<a id="What-is-the-purpose-of-this-page-wjqj-"></a>

## What is the purpose of this page?

Our backup servers can send a lot of requests to your site in order to process and complete a full site backup. These requests can trigger firewalls and simple rules on the web hosting platform and trigger an IP Block.

If you want your sites to be backed up by [ShieldBACKUPS](/components/shieldbackups/shieldbackups-overview/), these IP addresses should be whitelisted so that they never encounter a block and can process backups quickly and successfully.

<a id="Understanding-IP-Jurisdications-d33g3"></a>

## Understanding IP Jurisdications

Due to compliance and privacy regulations, some businesses require that data is processed within a specific region. E.g. GDPR requirements effectively prohibits data processing outside of the EU.

For this reason we provide servers and storage in 2 primary regions. Inside the EU, and outside the EU. When more are required, they can be added.

Expanding upon these 2 regions, we currently support 3 primary jurisdictions

1.  **United Kingdom \[U.K.\]** - these servers are based in the UK and will process sites with a UK jurisdiction, but will also process sites within the E.U.
2.  **European Union \[E.U.\]** \- these servers are based in the E.U. and will process backups within the EU and the UK.
3.  **United States & Other \[U.S.\]** - these servers are based in the U.S. and will process all backups for sites not within the U.K./E.U.

U.K adheres to EU GDPR regulations, so the U.K. is essentially a subset of the EU. We provide UK so that clients with strict UK requirements can do so, but for most purposes, UK can be regarded as EU.

There is the option to strictly assign any site to any given jurisdiction. This will however potentially limit backup processing as the available servers will be naturally limited. Please contact us if you need strict jurisdictional assignment.

Please note, regardless of strictness, only UK/EU servers will process sites with UK/EU jurisdictions, and only US servers will process sites outside of the UK/EU.

<a id="IP-Addresses-To-Whitelist-LEJnU"></a>

### IP Addresses To Whitelist

<a id="ShieldBACKUPS-IPv4-NCCyE"></a>

### ShieldBACKUPS IPv4

-   \[**UK**\] 134.122.111.242 (**new**)
    
      
    
-   \[**EU**\] 159.89.12.179 (**new**)
    
      
    
-   \[**US**\] 157.245.85.9 (**new**)
-   \[**US**\] 159.89.235.171 (**new**)
-   \[**US**\] 161.35.119.42 (**new**)
-   \[**US**\] 138.197.226.226 (**new**)
-   \[**US**\] 142.93.7.138 (**new**)

  

Normally the above IP address are sufficient, but if you're dealing with an server/application that uses IPv6 addresses, please also use:

<a id="ShieldBACKUPS-IPv6-XXBju"></a>

### ShieldBACKUPS IPv6

-   \[**UK**\] 2a03:b0c0:1:e0::4330:d001 (**new**)

  

-   \[**EU**\] 2a03:b0c0:3:f0::7eac:d000 (**new**)

  

-   \[**US**\] 2604:a880:400:d1:0:1:7d3:8001 (**new**)
-   \[**US**\] 2604:a880:400:d1:0:1:802:2001 (**new**)
-   \[**US**\] 2604:a880:400:d1:0:1:b41:d001 (**new**)
