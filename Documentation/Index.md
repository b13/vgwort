# VG Wort for TYPO3

VG Wort pays authors, and publishers who declare their share, for texts that are
read online. What it counts are accesses to a counting pixel embedded in the
page. This extension adds a field for that pixel to TYPO3 pages and renders it
in the frontend.

That is all it does, on purpose. Where the pixels come from, which text a pixel
belongs to, and the report to VG Wort stay with you—or with
[VG Wort Pro](VgWortPro.md), which builds on this extension.

## Compatibility

TYPO3 v13.4 LTS and v14, PHP 8.2+.

Release notes live in the [changelog](../CHANGELOG.md).

## Contents

| Chapter | What It Covers |
|---|---|
| [Installation](Installation.md) | Package, site set, server domain, smoke test |
| [Page Fields](PageFields.md) | The VG Wort tab, excluding pages, custom page types, the overview in the Info module |
| [Frontend Output](FrontendOutput.md) | The automatic output and the Fluid partial as an alternative |
| [Privacy and Consent](Privacy.md) | What VG Wort says about cookies and consent, and why gating the pixel has a price |
| [VG Wort Pro](VgWortPro.md) | What stays manual here and what the commercial extension takes over |

## Where to Start

**Setting it up for the first time?** Read [Installation](Installation.md). The
step people miss is the site set: without it, the fields stay hidden and no
pixel is printed.

**The pixel shows up twice, or not at all?** Read
[Frontend Output](FrontendOutput.md).

**Asked to put the pixel behind the consent banner?** Read
[Privacy and Consent](Privacy.md) first.
