---
title: "Path traversal protection"
---

Path traversal, also called directory traversal, is an attack that tries to reach files and directories outside the folder an application is meant to use. It is also known as the `../` (dot dot slash) attack, directory climbing, and backtracking. In a file path, each `../` means "go up one folder".

Shield's **Directory Traversals** firewall rule blocks requests that show signs of this attack, and it's on by default.

An application is vulnerable if it uses a value from a web request to build a file path without checking it properly. An attacker can then change that value to point to a different file.

Attackers typically use this to read files that the web server can access, such as configuration files, logs or backups. These may contain passwords, access tokens or other information that helps with a further attack. In some cases, an attacker may also be able to write to files and take control of the server.

An example in PHP that is vulnerable to path traversal:

~~~
// Get the filename from the web address
$file = $_GET['file'];

// Unsafe: show the contents of whichever file was requested
echo file_get_contents('directory/' . $file);
~~~

An attacker could make the following request to try to read the `/etc/passwd` system file:

~~~
http://example.com/?file=../../../../etc/passwd
~~~

If there are enough `../` steps to reach the top of the filesystem and the web server can read the file, the page shows its contents. On Linux servers, `/etc/passwd` contains a list of user accounts.

<a id="How-to-block-Directory--Paths-Traversal-attacks-jdgFs"></a>

<a id="how-to-block-directory--paths-traversal-attacks"></a>

## How to block path traversal attacks

To check that Shield's rule is on, go to **Shield → Configure → Attacks → Firewall rules**. If **Directory Traversals** is off, turn it on and select **Save changes**.

[![The Directory Traversals switch is enabled under Attacks and Firewall rules.](/downloads/dc8e46f08ce26293837f.jpg)](/downloads/dc8e46f08ce26293837f.jpg)

The rule checks URL variables and submitted form fields for patterns such as `../` and `etc/passwd`. Some fields and pages are excluded to avoid blocking normal WordPress activity.

The rule doesn't repair vulnerable code, so keep WordPress, your plugins and your themes up to date.

**Important**: Legitimate requests rarely contain `../` or system file paths, but the rule can block a form that submits code snippets or file paths. If it blocks a request you trust, leave the rule on, so that it still protects the rest of your site, and [follow the steps to investigate the block and add an exception if needed](/components/firewall/understand-a-blocked-request/#How-to-stop-Shield-Firewall-block-CfdW_).

To learn more about Shield's Firewall, [read the firewall overview](/components/firewall/firewall-overview/).
