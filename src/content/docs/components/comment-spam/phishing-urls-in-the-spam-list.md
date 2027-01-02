---
title: "Phishing URLs in the spam list"
---

Wordfence or another security plugin may report that `spamblacklist.txt` contains malware or phishing URLs. Shield keeps its spam list in a file with this name, for its [Human Comments SPAM](/components/comment-spam/human-spam-filters/) scanner. The file lists words, phrases and parts of web addresses often found in spam comments. Because of those entries, another scanner may flag Shield's own copy even when nothing is wrong with it.

The name alone doesn't prove that the file is Shield's. Shield keeps its copy in its cache folder, so check where the flagged file is:

1. Go to **Shield → Configure → Debug Info**.
2. Under **Shield Security Info** (**Shield Security PRO Info** on ShieldPRO), look in **Summary** for **Current Cache Directory Path**. This is normally the `wp-content/shield` folder.
3. Check whether the warning shows `spamblacklist.txt` directly inside this folder, not in a subfolder.

- **The location matches** — This is likely to be Shield's file, but the location doesn't prove that its contents are unchanged. Send the file's path and a link to [Antivirus warnings about the spam list](/components/comment-spam/antivirus-warnings-about-the-spam-list/) to your host or the other security plugin's support team, and ask them to check the contents. The page explains what the file is and how to check it. Leave the warning open until they confirm the file is safe, then dismiss it for this file only.
- **The location doesn't match, or neither your host nor the other plugin's support team can confirm that the file is safe** — Don't ignore the warning or delete the file. Follow [Assess suspected malware](/guides/scan-results/assess-suspected-malware/).
