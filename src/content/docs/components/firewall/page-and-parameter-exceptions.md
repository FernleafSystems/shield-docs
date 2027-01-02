---
title: "Page and parameter exceptions"
---

**Whitelist Parameters** tells the [firewall](/components/firewall/firewall-overview/) to skip its checks on the fields you name, on the paths you choose. It doesn't turn the firewall off for a whole page.

Use it only when the firewall blocks a legitimate request, such as a form from another plugin. The firewall won't check anything sent in an excluded field, whoever sends it.

Find it under **Configure → Attacks → Advanced options**.

[![Advanced options under Attacks highlight the firewall Whitelist Parameters field.](/downloads/f3a4ed969c9692c50da4.jpg)](/downloads/f3a4ed969c9692c50da4.jpg)

<a id="Whitelist-Parameter-option-explanations-XxWpr"></a>

<a id="whitelist-parameter-option-explanations"></a>

<a id="Option-Whitelist-Parameters-ZtPpv"></a>

<a id="option-whitelist-parameters"></a>

## How to write an entry

Enter one path per line, followed by its parameters (field names). Separate each item with a comma:

```
path, parameter, parameter
```

-   **Path**: matches anywhere in the request path, with matching case. `edit.php` also matches `/wp-admin/edit.php`. Leave out the domain and anything from the `?` onwards.
-   **Parameters**: each name must match in full, but case doesn't matter. Include at least one. Shield removes a line that has only a path when you save.
-   <a id="How-to-use--asterisks-ni7wa"></a><a id="how-to-use--asterisks"></a>**All pages**: use `*` on its own as the path. Name the affected path instead wherever you can. `*` doesn't work as a wildcard within a path or parameter name.

If you enter the same path on more than one line, Shield combines those lines when you save.

| Entry | What the firewall skips |
| --- | --- |
| `edit.php, featured` | The `featured` parameter on any path containing `edit.php` |
| `admin.php, url, param01, password` | The `url`, `param01` and `password` parameters on any path containing `admin.php` |
| `*, url, param, title` | The `url`, `param` and `title` parameters on every page |

You can't whitelist IP addresses here. Use the [IP Rules table](/components/ip-blocking/investigate-ip-rules/) instead.

## Add an exception

1. Find the **Firewall Block** event under **Investigate → WP Activity Log**. The message names the parameter. Select the icon in the **Meta** column to see the request path. [Confirm that the request was legitimate](/components/firewall/review-firewall-log-entries/).
2. Add the entry on a new line, keep any existing entries and select **Save changes**.
3. Repeat the original action. If it works, keep the entry.
4. If it's still blocked, check the log for a new **Firewall Block** event:
   - **It names a different parameter.** Confirm that one in the same way and add it to the line.
   - **It names the same parameter.** Check the path and spelling in your entry, then try again. If the entry is correct but doesn't help, remove only the parameters you added, save and contact Shield support.
   - **There's no new event.** Keep the entry. [Check whether the sender's IP address is blocked](/components/ip-blocking/investigate-ip-rules/), which earlier firewall blocks can cause. If it is, clear the block and try again. If it isn't, [check what else may have stopped the request](/components/firewall/understand-a-blocked-request/).

The examples below show how to read a log message. You need the parameter, not the rule pattern. Both were blocked by [**Aggressive Rules**](/components/firewall/request-filtering-options/#Option-Aggressive-Scan-jnY3T), a stricter set of checks that older versions called **Aggressive Scan**.

<a id="Example-1-Evujk"></a>

### Example #1

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "#(\`|&lt;|>|\[|\]|{|}|?)#". The offending request parameter was "&lt;?xml\_version" with a value of "abcdxxxxxxxxxxx".

The parameter is `<?xml_version`. Don't add an exception for it. The name looks like the start of an XML document, not a normal form field, and Shield 22.6 can't match an entry containing `<`. Leave the request blocked unless you can trace it to a service you use. In that case, ask the service's provider or Shield support for help.

<a id="Example-2-AlxgF"></a>

### Example #2

Request blocked by firewall rule: Aggressive Scan. Rule pattern detected: "`https://testsite.com/`". The offending request parameter was "redirect" with a value of "abcdxxxxxxxx".

The parameter is `redirect`. Check whether the form or action that was blocked should send a `redirect` field, and which page it should lead to. Leave an unexpected redirect blocked.

If **Meta** shows the path `/checkout/` and you confirm that the form there was blocked by mistake, limit the exception to paths containing `/checkout/`:

```
/checkout/, redirect
```

Turning off **Aggressive Rules** under **Configure → Attacks → Firewall rules** would also stop the block, but it removes all of its checks across your site.
