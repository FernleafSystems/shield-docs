---
title: "Roll back Shield"
---

If you need to revert Shield back to the previous version, for any reason, please follow these steps:

1.  In the current Shield version you have installed on your site, go to the Dashboard section > configuration > Plugin Defaults and [disable Self AutoUpdate option](/components/general-settings/shield-automatic-updates/).
    
    This will ensure that you stay on the reverted version and that Shield won't automatically update to the current active one.
    
2.  Go to your site > Plugins page > deactivate and delete Shield.
    
    When you delete Shield, all your previously saved settings will be saved in a database. Also, it'll keep your Pro license active on this site normally.
    
3.  Go to the wordpress.org repository and download the Shield version .zip file (version you want to revert to) and save a file on your computer.
    
    Link to download this .zip file is:
    
    [https://wordpress.org/plugins/wp-simple-firewall/advanced/](https://wordpress.org/plugins/wp-simple-firewall/advanced/)
    
    (scroll down > Previous Versions > select the desired version > download)
    
    **Example**
    
    [![The WordPress plugin directory offers a previous version selector and Download button.](/downloads/bf3ccfa92af23717125f.jpg)](/downloads/bf3ccfa92af23717125f.jpg)
    
4.  Go to your site > Plugins page > Add New > Upload Plugin > browse to the .zip file your downloaded on your computer (step #3).
    
    **Example**
    
    [![The WordPress Upload Plugin form shows a previous Shield ZIP selected for installation.](/downloads/faac21ac4d687181d0cc.jpg)](/downloads/faac21ac4d687181d0cc.jpg)
    
5.  Click "Install Now" > Activate
