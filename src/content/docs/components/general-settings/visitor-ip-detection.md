---
title: "Visitor IP detection"
---

Shield uses IP addresses to tell visitors apart. If it reads the wrong address, it can block the wrong visitors.

The **IP Source** setting tells Shield where your web server puts each visitor's IP address, which varies between hosts. By default, Shield tries to find the right one automatically. It can fail or pick the wrong one, so use the steps below to check it.

## Choose the IP source

1. Open your site the way your visitors do. If it's behind a proxy such as Cloudflare, don't connect straight to the server, for example through an entry in your computer's hosts file. Otherwise, you could choose a source that's wrong for everyone else.
2. Find your public IP address at [What Is My IP Address?](https://getshieldsecurity.com/my-ip/).
3. Go to **Shield → Configure → Shield → General** and open the **IP Source** list. The address each source holds for your current visit is shown in brackets.
4. Select the source that shows your IP address:
   - If `REMOTE_ADDR` shows it, choose that, even if other sources show it too.
   - If only another source shows it, read [Sites behind a proxy or firewall service](#sites-behind-a-proxy-or-firewall-service) before you save.
   - If no source shows it, see [what to do when no source shows your address](/guides/troubleshooting/troubleshoot-ip-source-changes/#check-the-new-source).
5. Select **Save changes**.

[![The IP Source setting under Configure, Shield, General, with REMOTE_ADDR selected and its IP address in brackets.](/downloads/c1b453b4e9751a21b615.jpg)](/downloads/c1b453b4e9751a21b615.jpg)

To confirm your choice, repeat the comparison on a different connection, such as mobile data. The same source should now show that connection's address.

Shield checks the source again about once a month and can replace your choice. If that happens, see [Troubleshoot IP source changes](/guides/troubleshooting/troubleshoot-ip-source-changes/).

## Sites behind a proxy or firewall service

If your site runs behind a service such as Cloudflare or the Sucuri Website Firewall, visitor requests reach your site through that service's servers. `REMOTE_ADDR` then usually shows the service's IP address, not your visitor's. Shield can treat many different visitors as the same visitor, and real visitors can end up blocked.

If `REMOTE_ADDR` shows your own IP address while you're connected through the service, choose `REMOTE_ADDR`. Your host is already restoring the real visitor IP.

**Warning:** Every source except `REMOTE_ADDR` is read from a request header, and visitors can send false headers. Someone who fakes their address could avoid a block or get another address blocked. Before you rely on one of these sources, ask your host to confirm that:

- your proxy sets the header itself, replacing anything the visitor sent
- visitors can't bypass the proxy and connect straight to your server

If they can't confirm both, ask them to restore the real visitor IP to `REMOTE_ADDR` instead, accepting it only from your proxy's servers.

If they confirm both, select the source that holds the real visitor IP:

- Cloudflare: `HTTP_CF_CONNECTING_IP`
- Sucuri Website Firewall: `HTTP_X_SUCURI_CLIENTIP`
- Any other service: ask the service or your host which header holds the visitor's IP address

Check that the IP address in brackets matches your own, then save your changes.

## If the source you need isn't listed

The list only includes sources where Shield finds a valid IP address on your current visit. If the source for your service is missing, first make sure you're not connecting straight to the server (step 1 above). If it's still not listed, the header may be missing or hold something Shield can't read as an IP address. Ask your host to check it.

If the missing source is the one you already saved, don't save changes under **Configure → Shield → General** until it's listed again, or you'll replace it.

## Ask Shield to check again

You can ask Shield to find the source instead of choosing it yourself. Connect the way your visitors do, as in step 1 above, because the result applies to the whole site. The check can save a source other than `REMOTE_ADDR`, so read [the warning about false headers](#sites-behind-a-proxy-or-firewall-service) first.

Go to [**Configure → Debug Info**](/components/tools/open-debug-info/), select the **Actions and Info** icon in the top right, then **Force Check of Visitor IP Source**. Shield looks for the source that holds your current IP address. If it finds one, it saves that source in place of your current choice and shows its name. If no message appears, it hasn't found one and your current choice stays.
