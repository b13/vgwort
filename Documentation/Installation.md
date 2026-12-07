# Installation

## 1 Install the Package

```bash
composer require b13/vgwort
vendor/bin/typo3 extension:setup -e vgwort
```

`extension:setup` adds two fields to the `pages` table (see
[Page Fields](PageFields.md)). Install Tool → *Analyze Database Structure* does
the same.

## 2 Add the Site Set

Add the site set `b13/vgwort` as a dependency of your sitepackage's set in
`Configuration/Sets/<YourSet>/config.yaml`:

```yaml
name: my-vendor/my-sitepackage
label: My Sitepackage
dependencies:
  - b13/vgwort
```

Alternatively, select **Add VG Wort Tracking** in the *Sets* field of the site
configuration.

The set does two things:

- It **shows the VG Wort fields** in the page properties. The extension hides
  them for every site by default, so a site without the set has no VG Wort tab.
- It **prints the pixel** right after the opening `<body>` tag, through
  `page.1`, on every page that has one. To place it yourself, see
  [Frontend Output](FrontendOutput.md).

## 3 Set the Server Domain

The pixel URL points at a VG Wort server subdomain, `vg01` to `vg09`. Which one
is yours is in the confirmation of your pixel order. The default is `vg08`.

Set it in the site settings, in the *Sites* backend module or in
`config/sites/<identifier>/settings.yaml`:

```yaml
vgwort:
  domain: 'vg05'
```

| Setting | Default | Purpose |
|---|---|---|
| `vgwort.domain` | `vg08` | VG Wort server subdomain used in the pixel URL |

## Smoke Test

Open the page properties of a standard page. There is a **VG Wort** tab with
the field **Tracking Pixel**. Enter the public identification code
(*Öffentlicher Identifikationscode*) of one of your pixels, save, and open the
page in the frontend. Right after `<body>` the source contains:

```html
<img src="https://vg08.met.vgwort.de/na/<your code>" width="1" height="1" alt="" role="presentation" style="display:none" loading="eager"/>
```

No tab: the site set is missing for this site, or the page type is not one the
extension handles—see [Custom Page Types](PageFields.md#custom-page-types).
Tab but no pixel: the page is excluded, or `page.1` was removed—see
[Frontend Output](FrontendOutput.md).
