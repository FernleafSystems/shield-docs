---
title: "Antivirus warnings about the spam list"
---

`spamblacklist.txt` is a list of words, phrases and web addresses commonly found in comment spam. The Shield Security plugin for WordPress normally stores it at `wp-content/shield/spamblacklist.txt`.

It is used by Shield's [Human SPAM filter](/components/comment-spam/human-spam-filters/) to identify a comment as likely being spam. Shield downloads the list from `blacklist.txt` in this GitHub project:\
[https://github.com/splorp/wordpress-comment-blocklist](https://github.com/splorp/wordpress-comment-blocklist)

If your web hosting provider or antivirus software is blocking this file or identifying it as malware or spam, send your host this page and the full path of the flagged file. The name and location don't prove that it's safe.

**For the host:** Shield Base64-encodes each entry on its own line, then normally compresses the whole file with raw DEFLATE. The file is left uncompressed if PHP's `gzdeflate` function was unavailable when Shield saved it. If the file is compressed, decompress it and check that nothing follows the compressed data (anything added there wouldn't appear in the decoded list). In both cases, verify the contents by decoding every line and comparing the entries with `blacklist.txt`. Shield's copy may be older than the current list, so some entries may differ, but any that can't be explained need investigating. Once you've confirmed the contents, you can allow this one file.

If the contents can't be confirmed, leave the host's or antivirus tool's warning open and follow [Assess suspected malware](/guides/scan-results/assess-suspected-malware/).
