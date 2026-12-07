# Frontend Output

## Automatic Output

With the site set active, the pixel is printed through `page.1`, so it ends up
directly after the opening `<body>` tag:

```html
<img src="https://vg08.met.vgwort.de/na/<code>" width="1" height="1" alt="" role="presentation" style="display:none" loading="eager"/>
```

Nothing is printed when the page has no code or is marked **Ignore for VG
Wort**. The code is escaped before it is written into the attribute.

The image is hidden, has an empty `alt` and `role="presentation"`, so screen
readers skip it. `loading="eager"` makes sure the browser fetches it even
though it is not visible—a pixel that is never requested is never counted.

## Alternative: Fluid Partial

To decide yourself where the pixel goes, use the partial `VgwortTracking`
instead of the automatic output.

First remove `page.1`, or the pixel appears twice:

```typoscript
page.1 >
```

Add the extension's partials to the `FLUIDTEMPLATE` object that renders your
pages—not to `lib.contentElement`, which renders content elements. The path
below assumes `page.10` is that object:

```typoscript
page.10.partialRootPaths.5 = EXT:vgwort/Resources/Private/Partials
```

Then render the partial in the page template, where the page record is
available as `data`:

```html
<f:render
  partial="VgwortTracking"
  arguments="{vgwort_pixel: data.tx_vgwort_pixel, vgwort_ignore: data.tx_vgwort_ignore, vgwort_domain: site.settings.vgwort.domain}"/>
```

| Argument | Required | Purpose |
|---|---|---|
| `vgwort_pixel` | yes | The pixel code. Nothing is printed without it |
| `vgwort_ignore` | no | Pass the ignore flag so excluded pages print nothing |
| `vgwort_domain` | no | The server subdomain. Falls back to `vg08` |

The `site` variable exists only if your page template uses the
`SiteProcessor` data processor. Without it, leave out `vgwort_domain`—or pass
the subdomain another way—and the partial uses `vg08`.

