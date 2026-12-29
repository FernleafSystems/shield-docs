---
title: "OTP timeout"
---

Shield Security's [2FA timeout](/components/login-protection/authentication-portal/) defaults to 5 minutes. This means that a user must supply their 2FA code(s) within this time or they'll need to start again (re-login).

So, when you login, you must provide your authentication code(s) to complete the login process. If you don't, you can't do anything until the login expires - which defaults to 5 minutes.

Some email providers can be a bit slow at times with their email delivery, and 5 minutes isn't long enough. To provide a bit more time, you can use a filter to extend the timeout to as many minutes as you need.

You can add this filter to your _functions.php_ or anywhere you feel most appropriate.

<a id="How-to-extend-2FA-OTP-timeout-HLW8l"></a>

## How to extend 2FA (OTP) timeout

To do this, please follow these steps (example, adding filter to your Twenty Twenty theme _functions.php_ file):

1.  Log into your FTP space for this website (we use Filezilla)
2.  Browse to your active theme folder ./wp-content/themes/your-active-theme
3.  Locate _functions.php_ file.

4.  Right click on this file and select to View/Edit  
      
    
    [![FTP client showing View/Edit for the Twenty Twenty theme’s functions file](/downloads/8787e5b5a0f66af36499.png)](/downloads/8787e5b5a0f66af36499.png)
    
5.  Open this file and add filter (these lines):  
    [https://gist.github.com/paulgoodchild/870d8b6805662b0de6c75ed1966385ae](https://gist.github.com/paulgoodchild/870d8b6805662b0de6c75ed1966385ae)
6.  Change timeout from 5 to i.e. 10 minutes:  
      
    
    [![Highlighted WordPress filter setting the login verification timeout to ten minutes](/downloads/622e93d676f2a221b857.png)](/downloads/622e93d676f2a221b857.png)
    
7.  Click to save file changes

2FA timeout will be extended from 5 to 10 minutes.

> **Note**: ShieldPRO is required for this feature. To find out what the extra ShieldPRO features are and how to purchase, please [follow this link here](/start-here/shieldpro/compare-shieldpro-features/).
