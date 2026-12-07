# VG Wort Tracking for TYPO3

> 📖 **Full documentation and changelog:**
> [b13.com/typo3-extensions/vgwort/documentation](https://b13.com/typo3-extensions/vgwort/documentation?utm_source=readme&utm_medium=referral&utm_campaign=vgwort)

Adds a VG Wort counting pixel field to TYPO3 pages and renders the pixel in the
frontend.

This is the **basic extension**: it handles the pixel and nothing around it.
For a pixel pool, author records, text extraction and reporting over METIS, see
[**VG Wort Pro**](https://b13.com/products/vg-wort-pro-for-typo3?utm_source=readme&utm_medium=referral&utm_campaign=vgwort), which
builds on it.

> **New to VG Wort?** [VG Wort and TYPO3—what you need to know as a publisher](https://b13.com/knowledge/vg-wort-and-typo3-what-you-need-to-know-as-a-publisher?utm_source=readme&utm_medium=referral&utm_campaign=vgwort)
> explains what the pixel counts, why it matters, and how the free extension
> and VG Wort Pro fit together.

## Compatibility

TYPO3 v13.4 LTS and v14, PHP 8.2+. Both majors are covered by the test suite on
every change.

Release notes live in [CHANGELOG.md](CHANGELOG.md).

## Installation

```bash
composer require b13/vgwort
vendor/bin/typo3 extension:setup -e vgwort
```

Add the site set `b13/vgwort` as a dependency of your sitepackage's set (or
select **Add VG Wort Tracking** in the site configuration):

```yaml
dependencies:
  - b13/vgwort
```

**Without the site set the VG Wort fields stay hidden and no pixel is printed.**
With it, the page properties of standard pages get a **VG Wort** tab, and the
pixel is printed right after the opening `<body>` tag on every page that has
one.

The pixel URL uses the VG Wort server subdomain from your pixel order
(`vg01`–`vg09`, default `vg08`). Set it in the site settings:

```yaml
vgwort:
  domain: 'vg05'
```

Smoke test: enter a pixel code on the **VG Wort** tab of a page, save, and look
for `<img src="https://vg08.met.vgwort.de/na/…"` right after `<body>` in the
page source.

## Privacy and Consent

Do not put the pixel behind a consent banner without checking whether you have
to: a pixel that only renders after "accept" counts a fraction of the accesses.
VG Wort states that its counting processes no personal data and needs no
consent under § 25 (1) TDDDG. The documentation quotes the source and lists
what you need for your privacy policy—see
[Privacy and Consent](Documentation/Privacy.md).

## Documentation

Read it [on b13.com](https://b13.com/typo3-extensions/vgwort/documentation?utm_source=readme&utm_medium=referral&utm_campaign=vgwort) with changelog,
or start at [Documentation/Index.md](Documentation/Index.md) in this repository.

| Chapter | What It Covers |
|---|---|
| [Installation](Documentation/Installation.md) | Package, site set, server domain, smoke test |
| [Page Fields](Documentation/PageFields.md) | The VG Wort tab, excluding pages, custom page types, Info module |
| [Frontend Output](Documentation/FrontendOutput.md) | Automatic output and the Fluid partial |
| [Privacy and Consent](Documentation/Privacy.md) | VG Wort's position on cookies and consent |
| [VG Wort Pro](Documentation/VgWortPro.md) | What stays manual here and what Pro takes over |

## Issues and Contributions

Bug reports and pull requests are welcome on
[GitHub](https://github.com/b13/vgwort/issues). Please include your TYPO3 and
extension version.

## Security

Please report security issues to [security@b13.com](mailto:security@b13.com),
not to the public issue tracker. See [SECURITY.md](SECURITY.md) for the
reporting process and what to expect.

## License

Like TYPO3 Core, `EXT:vgwort` is licensed under **GPL-2.0-or-later**—see
[LICENSE](LICENSE).

## Credits

VG Wort was created by David Steeb and is maintained by
[b13 GmbH](https://b13.com/?utm_source=readme&utm_medium=referral&utm_campaign=vgwort), Stuttgart, Germany.

[Read the VG Wort documentation on b13.com](https://b13.com/typo3-extensions/vgwort/documentation?utm_source=readme&utm_medium=referral&utm_campaign=vgwort) or
[find more TYPO3 extensions we have developed](https://b13.com/typo3-extensions?utm_source=readme&utm_medium=referral&utm_campaign=vgwort)
that help us deliver value in client projects. As part of our work, we focus on
testing and best practices to ensure long-term performance, reliability, and
results in all our code.
