# Page Fields

## The VG Wort Tab

The extension adds a **VG Wort** tab to the page properties, with two fields:

| Field | Label | Purpose |
|---|---|---|
| `tx_vgwort_pixel` | Tracking Pixel | The public identification code of the counting pixel (*Öffentlicher Identifikationscode*) |
| `tx_vgwort_ignore` | Ignore for VG Wort | Excludes the page: no pixel is printed, and the pixel field is hidden |

![The page properties of a standard page with the "VG Wort" tab open, between "Metadata" and "Appearance". The section "Tracking" holds the switch "Ignore for VG Wort", which is off, and below it the field "Tracking Pixel" with a 32-character public identification code and the hint "Public identification code (Öffentlicher Identifikationscode)".](Images/page-properties-vgwort.png)

Both fields are not translatable: a translated page uses the pixel and the
ignore flag of its default-language page.

## Excluding Pages

Use **Ignore for VG Wort** for pages that are not texts in VG Wort's sense:
imprint, privacy policy, contact forms. Once a page is ignored, the pixel field
disappears from the form, but a code already entered keeps its value. The
extension does not print it as long as the page is ignored, so switching the
flag off again brings the same pixel back.

## Custom Page Types

The tab appears only on **standard pages** (doktype 1). If your articles,
news or guides use their own page types, add them in your sitepackage's
`ext_localconf.php`:

```php
$GLOBALS['TYPO3_CONF_VARS']['EXTENSIONS']['vgwort']['contentDoktypes'][] = 116;
```

Your sitepackage must require `b13/vgwort` in its `composer.json`. That makes
TYPO3 load this extension first, so the default list exists before you add to
it.

## Overview in the Info Module

The extension adds a view called **VG Wort Tracking Overview** to the page tree
overview of the *Info* module. It lists the pages below the selected page with
their title, pixel code and URL path—useful to see which pages still lack a
pixel, or to find a code that was entered twice. The module comes from the
system extension `typo3/cms-info`, which the extension suggests but does not
require.

![The "Pagetree overview" of the Info module for the page "Home", with the depth set to "3 levels" and the type "VG Wort Tracking Overview". The table lists every page with its title, tracking pixel and URL segment. Three of the four pages under "Articles" show a 32-character pixel code; "Choosing a Page Tree Structure", "Home", "Articles" and "Imprint" have none.](Images/info-module-vgwort-overview.png)

The overview shows what is in the database. Whether a pixel was ever reported
to VG Wort, or is assigned to two pages at once, is not something this
extension knows—that is part of what [VG Wort Pro](VgWortPro.md) adds.
