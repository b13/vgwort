# Changelog

All notable changes to `b13/vgwort` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.0] — 2026-12-31

### Deprecated

- **`VgwortSettingsService` is deprecated and will be removed in 2.0.** The extension does not
  use the class itself. It reads the API access, the test mode, and the publisher account, which
  only the Pro extension needs. Code that reads the site settings can use
  `Site::getSettings()`. The class stays in 1.x and behaves as before.

### Documentation

- **Updated screenshots.** The images of the page fields and the Info module show the current
  TYPO3 v14 backend.

## [1.0.4] — 2026-12-08

### Changed

- **Release notes in the TER.** The upload comment of a TER release is now
  taken from the notes of the GitHub release. Before, a release created on
  GitHub showed the message of the tagged commit.

## [1.0.3] — 2026-12-07

### Changed

- **Package links point to b13.com.** The Packagist homepage is the extension page, the
  "Docs" link on Packagist and the manual link in the TER open the documentation on b13.com,
  and the TER entry links the GitHub repository and issue tracker. Publishing a tag now
  updates these TER links as well.

### Documentation

- **The documentation lives in `Documentation/`**, split into chapters: installation, page
  fields, frontend output, privacy and consent, and what VG Wort Pro adds. The README keeps
  installation and a short privacy note, and links the chapters and the documentation on
  b13.com. It now also names `extension:setup`, says that without the site set the fields
  stay hidden, and gives a smoke test. Links to b13.com use the same UTM parameters as the
  other b13 extensions.
- **Screenshots of the page fields and the Info module.** The VG Wort tab of the page
  properties and the VG Wort Tracking Overview are shown in the page fields chapter. The images
  are recorded with Playwright against a TYPO3 v14 instance in DDEV, so they can be
  regenerated after a backend change.

## [1.0.2] — 2026-11-24

### Documentation

- **The Fluid partial example in the README works as written.** It read the page from `record`,
  which only exists in content elements, and pointed at `lib.contentElement`. It now uses `data`
  in the page template, names the `SiteProcessor` the `site` variable needs, and says to remove
  `page.1` so the pixel is not printed twice. The functional test renders the partial the same
  way.

## [1.0.1] — 2026-11-09

### Changed

- **`typo3/cms-frontend` is a declared requirement.** The extension ships TypoScript and a
  Fluid partial for the frontend but only required `typo3/cms-core`. `typo3/cms-info`, which
  provides the overview in the Info module, is suggested.
- **The TCA override reads the content doktypes from `ExtensionConfiguration`.** It kept its
  own copy of the same lookup. The method and its result are unchanged.

### Fixed

- **The Fluid partial `VgwortTracking` renders again.** It called `f:or` with an argument
  that does not exist, so using it threw an exception on TYPO3 v13 and v14 instead of
  printing the pixel.
- **Pages marked "Ignore for VG Wort" no longer print a pixel.** The field is hidden once
  the page is ignored but keeps its value, and `page.1` and the partial rendered it anyway.
  The partial takes an optional `vgwort_ignore` argument; calls without it behave as before.
- **A version that does not match the tag stops the TER upload.** A tag that disagreed with
  `ext_emconf.php` or `composer.json` used to publish a package reporting the wrong version.

### Security

- **The pixel value is escaped in the TypoScript output.** A quote in the field could end the
  `src` attribute and add attributes to the `img` tag. Only backend editors could enter such a
  value. The field also trims whitespace now. The Fluid partial already escaped the value.

### Tests

- **Functional tests render a real frontend page** and check the HTML from `page.1` and from
  the partial, for a pixel, no pixel, an ignored page and a value with quotes. Unit tests
  cover the doktype configuration and the TCA override. CI runs both against TYPO3 v13 and
  v14.

## [1.0.0] — 2026-11-04

### Added

- **Releases are published to the TER** when a version tag is pushed.
- **Tests run on every push and pull request**, against TYPO3 v13 and v14 — the two majors
  the extension declares support for.

### Changed

- **First stable release.** Nothing about how the extension works changes with this
  version. What changes is the promise: the TCA field `tx_vgwort_pixel`, the site set
  `b13/vgwort`, its settings, and the `VgwortTracking` partial are now a public interface
  that will not change within 1.x. The 0.1.x line carried the same code with no such
  commitment, and its version numbers made every new minor a breaking change for anything
  depending on it.

### Removed

- **A cache-hash exception for a query parameter this extension never produces.**
  `vgwort-markers` belongs to VG Wort Pro, which has the middleware and the token that use
  it; this package referenced it nowhere else. Installing both keeps working, because Pro
  declares the exception itself from the version that removes it here—update the two
  together.

### Fixed

- **The version the extension reports is the version you installed.** `ext_emconf.php` said
  `0.1.0` in every release up to and including `0.1.2`, so the extension manager showed the
  same number for three different versions.

### Documentation

- **The package contains the extension and nothing else.** Tests and build configuration are
  excluded from the archive, which previously shipped them to every installation.

## [0.1.2] and earlier

Released before this changelog was kept: the initial release plus two fixes that added
`role="presentation"` to the tracking pixel. See the README for what the extension does and
how to set it up.
