# Documentation images

The screenshots in `Documentation/Images/` are recorded, not taken by hand:

```bash
ddev start
ddev playwright test -c playwright.screenshots.config.ts
```

`ddev start` sets up a TYPO3 v14 instance under `Build/ddev/` with EXT:vgwort
from this checkout and the system extension `typo3/cms-info`, enables the site
set `b13/vgwort` and imports the seed from `Tests/playwright/fixtures/seed.sql`:
a home page, an "Articles" section with four articles (three with an invented
pixel code, one without) and an imprint that is ignored for VG Wort. The
Playwright run then writes each image as one PNG plus a `<name>.alt.txt`
holding its alt text. Both are committed. A run takes about 10 seconds once the
instance is up.

The DDEV setup exists for this alone. Unit and functional tests run without it,
as in `.github/workflows/tests.yml`.

## What is recorded

| File | Shows | Used in |
|---|---|---|
| `page-properties-vgwort` | The tab bar of the page properties with the "VG Wort" tab open: "Ignore for VG Wort" off, a code in "Tracking Pixel" | `PageFields.md`, The VG Wort Tab |
| `info-module-vgwort-overview` | The module frame of Info > Pagetree overview with the type "VG Wort Tracking Overview", three levels deep from the home page | `PageFields.md`, Overview in the Info Module |

This table is the register of what the run owns. The run writes exactly these
files and never clears the directory, so an image added to
`Documentation/Images/` by hand survives every run. List such an image here
too, with a note where it came from, so the next person knows which files a
rerun overwrites. Give it an `.alt.txt` as well.

| File | Shows | Where it came from |
|---|---|---|
| *(none at the moment)* | | |

## Rules the captures follow

**Placeholders only.** The seed is invented content on an empty instance, and
the pixel codes are random hex strings, not codes issued by VG Wort. Nothing
from a real installation goes into these images.

**An alt text per image, written with the image.** The alt text lives in the
spec, next to the capture, and is written to the `.alt.txt` in the same step.
The documentation repeats it in the Markdown image.

**Elements, not viewports, at 2×.** A viewport capture brings the backend top
bar with the installation name and the logged-in user. The page properties
image captures the tab bar with the open tab; the Info module image captures
the module frame, without the page tree and the top bar.

**No dark corners.** Where a captured element has rounded corners, an element
capture fills the area outside the curve with whatever is behind it, such as
the purple of the backend shell. `Tests/playwright/support/transparent-corners.ts`
makes that area transparent, so the images sit cleanly on a white page.

**Byte-identical between runs.** Fixed seed, transitions switched off, the
element has to render identically for a while before the shutter opens. If a
rerun changes a file, the backend changed.

**Nothing left behind.** The Info module remembers the chosen type and depth
for the user; the next `ddev start` imports the seed again, and the instance
holds nothing else.

## When to regenerate

After a change to the fields, their labels or the Info module view, and after a
TYPO3 major upgrade. Regenerate, look at the images, commit them, then tag.

Renaming a file means fixing its references in `Documentation/` as well; a
site that imports the documentation keys images by file name, so a renamed
image is a new image there.
