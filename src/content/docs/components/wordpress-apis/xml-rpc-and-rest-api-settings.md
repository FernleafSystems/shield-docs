---
title: "XML-RPC and REST API settings"
---

Open **Configure → Attacks → XML-RPC and REST API**. The two switches work independently. Note your current settings before changing them.

[![Attacks settings show XML-RPC and anonymous REST API restrictions with namespace exclusions.](/downloads/d6905f8bdcdff45e03f0.jpg)](/downloads/d6905f8bdcdff45e03f0.jpg)

This screenshot shows an example list. Check your own before making changes.

<a id="The-WordPress-API--XML-RPC-options-explanations-IhKgh"></a>
<a id="the-wordpress-xml-rpc--rest-api-options-explanations"></a>

## Choose which access to restrict

<a id="Option-Disable-XML-RPC-YtEDS"></a>
<a id="option-disable-xml-rpc"></a>

### Block XML-RPC

Turn **Disable XML-RPC** on to block WordPress XML-RPC methods. This helps prevent automated login attempts through XML-RPC, but can stop apps and services that rely on it from connecting. Turn the switch off to remove this Shield restriction.

Test the same operation with an authorised XML-RPC client before and after you select **Save changes**, using a connection and request path with no Shield exemptions. If a required integration stops working after the change, restore the previous setting, save and test again.

<a id="Option-Disable-Anonymous-Rest-API-fVmix"></a>
<a id="option-disable-anonymous-rest-api"></a>

### Restrict anonymous REST requests

Turn **Anonymous Rest API** on to block signed-out REST requests, except to namespaces in the exclusions list. This can break plugins that use the REST API for visitors. Authenticated requests aren't affected. Turn the switch off to remove the restriction.

<a id="Option-Rest-API-Exclusions--u6g-W"></a>
<a id="optionrest-api-exclusions"></a>
<a id="check-rest-api-exclusions"></a>

### Rest API Exclusions

Enter one namespace per line. Each exclusion covers the whole namespace. Shield matches the first part of the REST route exactly. For `/wp-json/contact-form-7/v1/…`, enter `contact-form-7` without the version or the rest of the URL.

If a plugin needs anonymous access, ask its developer which namespace to allow.

Test a visitor action, such as submitting a form, while signed out. Check an authenticated client too. Repeat both tests after you select **Save changes**. If a test that passed before the change now fails, restore the previous settings and retest.
