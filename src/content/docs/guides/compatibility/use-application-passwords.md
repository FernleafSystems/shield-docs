---
title: "Use application passwords"
---

Application passwords let an app or service connect to your WordPress site without your login password. They work with the WordPress REST API and XML-RPC, but can't be used to log in on the WordPress login page.

The application gets the permissions of the WordPress user you create the password for. An administrator's application password gives it full admin rights, so use an account with the lowest role that the application needs.

## Create an application password

Your site needs to use HTTPS. Without it, WordPress normally shows a message instead of the fields below.

If your application connects through XML-RPC, check that Shield's [**Disable XML-RPC**](/components/wordpress-apis/xml-rpc-and-rest-api-settings/#Option-Disable-XML-RPC-YtEDS) setting is off. When on, it blocks XML-RPC requests, even with a valid application password.

1. Log in as the user the application will connect as and go to **Users → Profile**, or just **Profile** if you don't see **Users**. Administrators can also edit another user from **Users → All Users**.
2. Find the **Application Passwords** section:

   [![WordPress profile with the new application password name field and Add New Application Password button](/downloads/8a8f8936454e48638c68.png)](/downloads/8a8f8936454e48638c68.png)

3. In **New Application Password Name**, enter a name that identifies the application. Create a separate password for each application, so you can revoke one without affecting the others.
4. Select **Add Application Password**. Older WordPress versions call this **Add New Application Password**, as shown above.
5. Copy the password straight away, as WordPress won't show it again. Enter it in the application with the user's WordPress username.

## Revoke an application password

If you stop using an application, or its password may have been exposed, go back to the same **Application Passwords** section and select **Revoke** next to its name.

## How Shield treats application passwords

Shield supports application passwords.

- **Two-factor authentication** doesn't apply, so Shield doesn't ask the application for a second step.
- **[Anonymous Rest API](/components/wordpress-apis/xml-rpc-and-rest-api-settings/#Option-Disable-Anonymous-Rest-API-fVmix)**, when on, blocks signed-out REST API requests, but not those that use a valid application password.
- **Failed attempts** count as [offenses](/components/ip-blocking/offence-limit/), so an application that keeps using a wrong or revoked password can get its IP address blocked.

In Shield, open **Investigate → [WP Activity Log](/components/logs/review-site-activity/)** to see when application passwords are created, used or entered incorrectly. Look for **APP Password Created**, **User Login By App Password** or **Incorrect APP Password**.

For more about their security risks and how Shield was adapted for them, read [this blog post on WordPress application passwords](https://onedollarplugin.com/blog/wordpress-application-passwords/).
