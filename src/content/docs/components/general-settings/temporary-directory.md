---
title: "Temporary directory"
---

Shield needs a directory on your web host's disk to store some temporary working data that shouldn't be stored in the database.

Normally, Shield finds a location by itself. It tries to create a `shield` directory within `/wp-content/`, then tries other locations such as `/wp-content/uploads/`.

However, some web hosts restrict the ability to read and write to disk in these locations. They may also use PHP's `open_basedir` directive, which limits the directories PHP can use and can prevent Shield from finding a location.

In these cases, the **Temp Dir** option tells Shield which directory to use.

<a id="When-To-Use-This-Option-gO58U"></a>

## When To Use This Option

**Only use this option** if Shield can't create or use its temporary directory. You may see:

- a warning in the **Temp Dir** help that Shield "currently can't locate a temporary directory" (to open it, select the arrow icon beside the option in step 2 below)
- a message that plugin and theme files can't be scanned because Shield couldn't create a temporary folder
- PHP warnings that mention Shield and a directory it can't access, such as:

`Warning: is_dir(): open_basedir restriction in effect. File(/tmp) is not within the allowed path(s): (/usr/share/php:/usr/share/pear) in /httpdocs/wp-content/plugins/wp-simple-firewall/vendor/fernleafsystems/wordpress-services/src/Core/Fs.php`

The paths after "allowed path(s)" are the only locations PHP can use on that site. Yours will differ.

## Set the temporary directory

1. Choose an existing directory that WordPress can write to. If you're not sure which one to use, or your hosting uses `open_basedir`, ask your host for the full path to a location that Shield can use.
2. Go to **Shield → Configure → Shield → Advanced options** and find **Temp Dir**.

    [![Shield advanced options highlight the preferred temporary directory field.](/downloads/eb289d3dc4abb8e788e4.jpg)](/downloads/eb289d3dc4abb8e788e4.jpg)

3. Enter the full path to the directory, such as `/home/example/temp-files`, not a relative path. If the directory is inside your WordPress installation, its path starts with your `ABSPATH`, the full path to that installation. If Shield hasn't found a directory, the **Temp Dir** help shows your `ABSPATH`.
4. Select **Save changes**. Shield creates its own directory inside the one you enter.

## Check that Shield can use it

Open [**Configure → Debug Info**](/components/tools/open-debug-info/) and find **Write TMP/Cache DIR**. It should show **Yes**, followed by a path inside the directory you entered.

If it shows **No**, Shield can't use that directory. It doesn't try other locations while **Temp Dir** has a value. Check the path and its write permissions with your host, or clear the field and save to let Shield search by itself again.
