import type { FrameLocator, Page } from '@playwright/test';
import { capture, expect, hideTransientChrome, test } from '../support/screenshots';

/**
 * The documentation images of the page properties and the Info module.
 *
 * These specs record rather than test, but they assert enough to fail loudly
 * instead of writing a wrong picture: a missing tab, an empty pixel field or
 * an overview without the pixel column would otherwise land in
 * Documentation/Images looking perfectly plausible.
 *
 * Content: Tests/playwright/fixtures/seed.sql, a small page tree with
 * invented pixel codes.
 */

/** "Planning a Site Relaunch", an article with a pixel code. */
const ARTICLE = 3;
const PIXEL = '4f8c2a9e1b7d4e3fa6c05d2e9b81f7a3';

test.describe('documentation images — backend', () => {
    test('page properties, VG Wort tab', async ({ page }) => {
        // Narrower than the default, so the fields do not stretch into wide
        // empty inputs; tall enough that nothing scrolls under the docheader.
        await page.setViewportSize({ width: 1200, height: 1200 });
        await page.goto(`/typo3/record/edit?edit[pages][${ARTICLE}]=edit`);
        const frame = page.frameLocator('#typo3-contentIframe');
        await frame.getByRole('tab', { name: 'VG Wort' }).click();
        await hideTransientChrome(page, frame);

        // The tab bar and the open tab together, so the picture shows where
        // the fields live.
        const tabs = frame.locator('.tab-wrapper');
        const panel = tabs.locator('.tab-pane.active');
        await expect(tabs.getByRole('tab', { name: 'VG Wort' })).toHaveAttribute('aria-selected', 'true');
        await expect(panel.getByRole('switch')).not.toBeChecked();
        await expect(panel.getByRole('textbox')).toHaveValue(PIXEL);

        await capture(tabs, {
            name: 'page-properties-vgwort',
            alt: 'The page properties of a standard page with the "VG Wort" tab open, between "Metadata" '
                + 'and "Appearance". The section "Tracking" holds the switch "Ignore for VG Wort", which is off, '
                + 'and below it the field "Tracking Pixel" with a 32-character public identification code and '
                + 'the hint "Public identification code (Öffentlicher Identifikationscode)".',
        });
    });

    test('Info module, VG Wort Tracking Overview', async ({ page }) => {
        // Wide enough that titles and URL paths are not cut, tall enough for
        // the whole table: the capture is the module frame as it is.
        await page.setViewportSize({ width: 1600, height: 780 });
        await page.goto('/typo3/module/web/info/overview?id=1');
        const frame = page.frameLocator('#typo3-contentIframe');

        // Type and depth are module data: chosen once in the form, they stay
        // for the user. Each choice reloads the module.
        await selectOption(frame, 'pages', 'VG Wort Tracking Overview');
        await selectOption(frame, 'depth', '3 levels');
        await hideTransientChrome(page, frame);

        const table = frame.locator('table');
        await expect(table).toContainText('Tracking Pixel');
        await expect(table).toContainText(PIXEL);
        await expect(table).toContainText('Choosing a Page Tree Structure');
        await expect(table).toContainText('Imprint');

        await capture(page.locator('#typo3-contentIframe'), {
            name: 'info-module-vgwort-overview',
            alt: 'The "Pagetree overview" of the Info module for the page "Home", with the depth set to '
                + '"3 levels" and the type "VG Wort Tracking Overview". The table lists every page with its '
                + 'title, tracking pixel and URL segment. Three of the four pages under "Articles" show a '
                + '32-character pixel code; "Choosing a Page Tree Structure", "Home", "Articles" and '
                + '"Imprint" have none.',
        });
    });
});

async function selectOption(frame: FrameLocator, id: string, label: string): Promise<void> {
    const select = frame.locator(`select#${id}`);
    if ((await select.locator('option:checked').textContent())?.trim() === label) {
        return;
    }
    await select.selectOption({ label });
    await expect(frame.locator(`select#${id} option:checked`)).toHaveText(label);
}
