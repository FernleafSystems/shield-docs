---
title: "Edit the 2FA email"
---

Before you try customising 2FA email content, we highly recommend you to [read this guidelines here first](/guides/templates/prepare-a-custom-template/).

**Please also note** that this is a [Premium feature only](https://getshieldsecurity.com/). 

In this example, email content we're going to customise is " **Two-Factor Authentication Code**".

## Step 1: Create directory in your theme

Go to your File Manager (i.e. FileZilla) and create "shield\_templates" directory within your theme. And then, inside this directory, create a directory "email".

## Step 2: Copy the file to the "email" directory

Locate "lp\_2fa\_email\_code.twig" file - /wp-content/plugins/wp-simple-firewall/templates/twig/email/lp\_2fa\_email\_code.twig.

And then, copy this file (do not delete or move it) to the new "email" directory you created within your theme (step 1).

The original email template content is:

[![Two-factor email template with placeholders for the verification code, login details and optional link](/downloads/843e8c350e40e3bc6919.png)](/downloads/843e8c350e40e3bc6919.png)

## Step 3: Customise 2FA email content

For example, we want simple text to appear to our users, something like:

_Hi !_

  

_This is your 2FA login verification code: xxxx_

_Thank you for being our customer._

_Stay safe!_

To do this, click to edit the "lp\_2fa\_email\_code.twig" file and change the content to:

[![Custom two-factor email template with a verification code placeholder and a closing message.](/downloads/2a8801dfac354f56e9cf.png)](/downloads/2a8801dfac354f56e9cf.png)

Your users will get [2FA login email](/components/2fa/set-up-email-verification/) with your custom content.

**Note**: If you want to customise company or plugin name, you can do that by using [White Label for Shield Security](/components/tools/set-up-white-labelling/).
