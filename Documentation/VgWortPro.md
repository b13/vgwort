# VG Wort Pro

This extension gives you the field and puts the pixel on the page. Everything
around it stays manual: where the pixels come from, which ones are still free,
which text a pixel belongs to, who wrote it, and the report to VG Wort itself.
For a handful of texts that is fine. It stops being fine at a few hundred pages
and more than one author.

[VG Wort Pro](https://b13.com/products/vg-wort-pro-for-typo3?utm_source=readme&utm_medium=referral&utm_campaign=vgwort)
is a separate, commercial extension that does that part. It builds on this one,
so the pixels you entered and the site set you configured stay as they are.

## What Stays Manual Here, What Pro Takes Over

| Task | VG Wort (free) | VG Wort Pro |
|---|---|---|
| Pixel field on pages, pixel in the frontend | ✓ | ✓ |
| Exclude pages, custom page types, Info module overview | ✓ | ✓ |
| Where pixels come from | Spreadsheet next to the backend | Pixel pool: import from CSV or order through the API |
| Which pixels are still free | You keep track | Pro keeps track and warns before you run out |
| Same pixel on two pages | Not noticed | Checked before reporting |
| Authors and VG Wort card numbers | Outside TYPO3 | Author records, validated against VG Wort |
| Text and its length | Copied from the page by hand | Extracted from the page as it is delivered |
| Report to VG Wort | In the T.O.M. portal, by hand | Built and sent over METIS from the backend |
| What VG Wort already has | Compared by hand | Read back and matched to your pages |
| One text across several pages | Same pixel in several fields, kept in step by hand | One bundle with reading order, extract and URL list |

## Why the Checks Matter

**A report cannot be corrected** once it is sent. Pro checks before sending:
the same pixel on two pages, a page that does not actually deliver its pixel, a
text that changed since it was prepared, a language missing a part, a METIS
limit exceeded.

The [VG Wort Pro documentation](https://b13.com/products/vg-wort-pro-for-typo3/documentation?utm_source=readme&utm_medium=referral&utm_campaign=vgwort)
walks through setup, the pixel pool, authors, extraction, reporting, and every
check.
