import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/tests/fixtures/evidence.html');
});

test('comparison has coherent 0/50/100 endpoints and native keyboard operation', async ({ page }) => {
  const region = page.getByRole('region', { name: 'Approved comparison fixture', exact: true });
  const range = region.getByRole('slider', { name: 'Before and after comparison' });
  await expect(range).toHaveValue('50');
  await expect(region.locator('.comparison-before')).toHaveCSS('clip-path', 'inset(0px 50% 0px 0px)');
  await region.getByRole('button', { name: 'Show before', exact: true }).click();
  await expect(range).toHaveValue('100');
  await expect(range).toHaveAttribute('aria-valuetext', '100% Before, 0% After');
  await expect(region.locator('.comparison-before')).toHaveCSS('clip-path', 'inset(0px 0% 0px 0px)');
  await region.getByRole('button', { name: 'Show after', exact: true }).click();
  await expect(range).toHaveValue('0');
  await expect(region.locator('.comparison-before')).toHaveCSS('clip-path', 'inset(0px 100% 0px 0px)');
  await range.focus();
  await page.keyboard.press('ArrowRight');
  await expect(range).toHaveValue('1');
  await page.keyboard.press('End');
  await expect(range).toHaveValue('100');
  await page.keyboard.press('ArrowLeft');
  await expect(range).toHaveValue('99');
  await page.keyboard.press('Home');
  await expect(range).toHaveValue('0');
});

test('comparison accepts a real mouse drag and preserves image source information', async ({ page }) => {
  const region = page.getByRole('region', { name: 'Approved comparison fixture', exact: true });
  const range = region.getByRole('slider');
  await range.scrollIntoViewIfNeeded();
  const box = await range.boundingBox();
  expect(box).not.toBeNull();
  if (!box) throw new Error('Comparison range must be visible.');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2, { steps: 12 });
  await page.mouse.up();
  const value = Number(await range.inputValue());
  expect(value).toBeGreaterThan(70);
  expect(value).toBeLessThan(90);
  await expect(region.getByText('Credit: Automated test fixture', { exact: false })).toHaveCount(2);
  await expect(region.getByText('Synthetic diagrams share framing', { exact: false })).toBeVisible();
});

test('comparison with unapproved or failed images remains an explicitly labeled preview', async ({ page }) => {
  const unapproved = page.getByRole('region', { name: 'Unapproved comparison fixture' });
  await expect(unapproved.getByRole('img')).toHaveCount(0);
  await expect(unapproved.getByText('Preview only', { exact: true })).toBeVisible();
  await expect(unapproved.getByRole('slider')).toHaveAttribute('aria-valuetext', /preview only/);
  const failed = page.getByRole('region', { name: 'Failed comparison fixture' });
  await failed.scrollIntoViewIfNeeded();
  await expect(failed.getByRole('status')).toContainText('could not be loaded');
  await expect(failed.getByRole('img')).toHaveCount(0);
  await failed.getByRole('button', { name: 'Show after', exact: true }).click();
  await expect(failed.getByRole('slider')).toHaveValue('0');
});

test('gallery filters complete approved records and has an honest empty state', async ({ page }) => {
  const gallery = page.getByRole('region', { name: 'Gallery fixture', exact: true });
  await expect(gallery.getByRole('button', { name: /^Open photograph:/ })).toHaveCount(4);
  await expect(page.getByText('Unapproved flora fixture')).toHaveCount(0);
  await expect(page.getByText('Missing credit fixture')).toHaveCount(0);
  await expect(gallery.getByRole('button', { name: 'Flora', exact: true })).toHaveCount(0);
  await gallery.getByRole('button', { name: 'Wildlife', exact: true }).click();
  await expect(gallery.getByRole('button', { name: 'Wildlife', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(gallery.getByRole('button', { name: /^Open photograph:/ })).toHaveCount(1);
  await expect(gallery.getByRole('button', { name: 'Open photograph: Synthetic wildlife fixture' })).toBeVisible();
  await gallery.getByRole('button', { name: 'All', exact: true }).click();
  await expect(gallery.getByRole('button', { name: /^Open photograph:/ })).toHaveCount(4);
  const empty = page.getByRole('region', { name: 'Empty gallery fixture' });
  await expect(empty.getByText('Photographs pending')).toBeVisible();
  await expect(empty.getByRole('button')).toHaveCount(0);
});

test('gallery dialog supports keyboard navigation, Escape and focus return', async ({ page }) => {
  const gallery = page.getByRole('region', { name: 'Gallery fixture', exact: true });
  const opener = gallery.getByRole('button', { name: 'Open photograph: Synthetic grassland fixture' });
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close photograph' })).toBeFocused();
  await expect(dialog).toHaveAccessibleName('Synthetic grassland fixture');
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('button', { name: 'Next photograph' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Close photograph' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(dialog).toHaveAccessibleName('Synthetic wildlife fixture');
  await dialog.getByRole('button', { name: 'Next photograph' }).click();
  await expect(dialog).toHaveAccessibleName('Synthetic training fixture');
  await dialog.getByRole('button', { name: 'Previous photograph' }).click();
  await expect(dialog).toHaveAccessibleName('Synthetic wildlife fixture');
  await page.keyboard.press('ArrowLeft');
  await expect(dialog).toHaveAccessibleName('Synthetic grassland fixture');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
  await opener.press('Enter');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Close photograph' }).click();
  await expect(opener).toBeFocused();
});

test('gallery image failure preserves the caption and operable dialog', async ({ page }) => {
  const gallery = page.getByRole('region', { name: 'Gallery fixture', exact: true });
  const opener = gallery.getByRole('button', { name: 'Open photograph: Unavailable image fixture' });
  await opener.scrollIntoViewIfNeeded();
  await expect(opener).toContainText('Photograph unavailable');
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('status')).toContainText('could not be loaded');
  await expect(dialog).toHaveAccessibleName('Unavailable image fixture');
  await dialog.getByRole('button', { name: 'Next photograph' }).click();
  await expect(dialog).toHaveAccessibleName('Synthetic grassland fixture');
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
});

test.describe('touch comparison', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('native range responds to touch drag and permits vertical page scroll', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'CDP touch gesture test is specific to Chromium; other browser coverage is reported separately.');
    const range = page.getByRole('region', { name: 'Approved comparison fixture', exact: true }).getByRole('slider');
    await range.scrollIntoViewIfNeeded();
    const box = await range.boundingBox();
    if (!box) throw new Error('Comparison range must be visible.');
    expect(box.height).toBeGreaterThanOrEqual(44);
    const cdp = await page.context().newCDPSession(page);
    const startX = box.x + box.width / 2;
    const startY = box.y + box.height / 2;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: startX, y: startY }] });
    for (let step = 1; step <= 10; step += 1) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: startX + box.width * 0.03 * step, y: startY }] });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    expect(Number(await range.inputValue())).toBeGreaterThan(70);

    const scrollBefore = await page.evaluate(() => window.scrollY);
    const currentBox = await range.boundingBox();
    if (!currentBox) throw new Error('Comparison range must remain visible.');
    const verticalX = currentBox.x + currentBox.width / 2;
    const verticalY = currentBox.y + currentBox.height / 2;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: verticalX, y: verticalY }] });
    for (let step = 1; step <= 10; step += 1) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: verticalX, y: verticalY - 15 * step }] });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(scrollBefore + 30);
    await cdp.detach();
  });
});
