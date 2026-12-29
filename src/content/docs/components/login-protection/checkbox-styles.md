---
title: "Checkbox styles"
---

> **Note**: This help article is a general guide for the checkbox you may use outside of Shield. The GASP (Bot Protection) checkbox option is no longer available in the latest version of the Shield Security plugin. It has been completely removed and replaced with the [silentCAPTCHA AntiBot system](https://getshieldsecurity.com/blog/silentcaptcha-wordpress/).

The checkbox on the login page that reads "I'm a human" has its own styles applied to it to fit in with the standard WordPress login page styles.

But not everyone uses this standard page styling, so some of you may want to adjust it to suit.

Since the checkbox is _dynamically generated_ some of the properties are also dynamic, but it's still possible to adjust the styles.  To do this, you need to add your custom styles to your theme (how you do this depends on your theme - consult your developer or theme provider).

Add the following to your CSS/custom styles to remove all borders, create a white background and make the text inside **red**.

~~~
p[class*="icwpImHuman_"] {
background-color: white;
border: 0 none;
padding: 0;
  color: red;
}
~~~

You can change your styles to however you need it to look... this is just an example of what you can do and how to do it.
