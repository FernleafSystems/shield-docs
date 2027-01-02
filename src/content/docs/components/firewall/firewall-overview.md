---
title: "Firewall overview"
---

Shield's Firewall checks data sent to your WordPress website and blocks requests that match the firewall rules you've turned on. The rules look for patterns often used in attacks, such as attempts to read private files or tamper with database queries.

To see the rules, go to **Shield → Configure → Attacks → Firewall rules**. Three of the five rules are on by default. The other two, **PHP Code** and **Aggressive Rules**, are more likely to block genuine requests. [Read what each rule does](/components/firewall/request-filtering-options/).

[![Firewall rules under Attacks, with Directory Traversals, SQL Queries and Field Truncation on, and PHP Code and Aggressive Rules off](/downloads/69ea09e411610012949d.png)](/downloads/69ea09e411610012949d.png)

<a id="How-does-the-Shields-Firewall-work-SHpO-"></a>
<a id="how-does-the-shields-firewall-work"></a>

## How does Shield's Firewall work?

When a value matches a rule, Shield stops that request and shows a **Request Blocked** page. It records a **Firewall Block** event in the WP Activity Log and counts an offence against the sender's IP address. This leads to an IP block only when the address's offences reach your [offence limit](/components/ip-blocking/offence-limit/). If a genuine request was blocked, [find out why and what to do](/components/firewall/understand-a-blocked-request/).

The Firewall checks data sent in 2 ways:

1.  HTTP GET, which sends values in the web address
2.  HTTP POST, which sends values separately, such as from a form

A request can contain both. The Firewall doesn't check every value. It skips some fields and admin pages by default, along with any [exceptions you add](/components/firewall/page-and-parameter-exceptions/). Requests from [whitelisted IP addresses](/components/ip-blocking/scope-of-ip-exceptions/) aren't checked. The Firewall can only check requests that reach WordPress. See also [what the Firewall can't do](/components/firewall/firewall-limits/).

<a id="What-is-GET-and-POST-and-how-do-they-relate-to-the-firewall-Ss307"></a>

### What is GET and POST, and how do they relate to the firewall?

When you type in a web address or click a link, your browser sends a GET request to ask the site for that page.

Some addresses also send values to the page. For example:

`www.my-web-site.com/my-page/?bit=hello&boot=goodbye`

The question mark separates the page address from the variables, and each `&` separates one variable from the next:

-   Page address: `www.my-web-site.com/my-page/`
-   Variables: `bit=hello` and `boot=goodbye`

In `bit=hello`, `bit` is the variable's name and `hello` is its value. Attackers can send harmful values to try to make code in your website do something it shouldn't. Shield looks for these in the GET variables it checks.

<a id="What-is-POST-and-how-is-it-different-k_bkh"></a>

### What is POST and how is it different?

POST also sends variables and values, but they aren't visible in the address. Most forms use POST, including comment and contact forms.

<a id="Does-the-WordPress-Shield-Security-examine-Cookies-O0m_w"></a>

### Does the WordPress Shield Security examine Cookies?

No, the Firewall doesn't check cookies.

Read more about [how Shield's Firewall works](https://getshieldsecurity.com/blog/shield-security-plugin-part-3-firewall/) on our blog.
