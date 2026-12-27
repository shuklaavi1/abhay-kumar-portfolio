import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.use({ reducedMotion: 'reduce' });

for (const width of [280, 320, 360, 375, 390, 414, 768, 1024, 1440]) {
  test(`homepage is readable without overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Beyond the forest, life takes root.');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const id of ['home', 'about', 'journey', 'fieldwork', 'research', 'gallery', 'contact']) {
      const section = page.locator(`#${id}`);
      await section.scrollIntoViewIfNeeded();
      const box = await section.boundingBox();
      expect(box?.width).toBeLessThanOrEqual(width);
    }
    const clipped = await page.locator('h1,h2,h3').evaluateAll(nodes => nodes.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.textContent));
    expect(clipped).toEqual([]);
    expect(errors).toEqual([]);
    if ([320, 390, 1440].includes(width)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `docs/screenshots/home-${width}.png`, fullPage: true });
      await page.screenshot({ path: `docs/screenshots/hero-${width}.png` });
      if (width === 390) {
        await page.getByRole('link', { name: 'Explore my work', exact: true }).click();
        await page.screenshot({ path: 'docs/screenshots/readability-fieldwork-mobile.png' });
      }
    }
  });
}

test('mobile navigation supports keyboard, Escape, anchor selection and focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.locator('button[aria-controls="mobile-navigation"]');
  await menu.focus();
  await menu.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  const navigation = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(navigation.getByRole('link', { name: 'Home', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(navigation).not.toBeVisible();
  await menu.click();
  await navigation.getByRole('link', { name: 'Journey', exact: true }).click();
  await expect(navigation).not.toBeVisible();
  await expect(page.locator('#journey')).toBeFocused();
  await expect(page).toHaveURL(/#journey$/);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
});

test('short landscape and 200% reflow retain headings and usable controls', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 375 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole('link', { name: 'Explore my work' })).toBeVisible();
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page.locator('#contact')).toBeFocused();
  // 1440px desktop at 200% browser zoom has a 720 CSS px layout viewport.
  await page.setViewportSize({ width: 720, height: 450 });
  await page.evaluate(() => { document.documentElement.style.zoom = '2'; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole('heading', { level: 1 })).toBeAttached();
});

test('field foundation cards align and hero lines breathe on phones', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const firstLine = await page.locator('.hero-heading-first').boundingBox();
  const secondLine = await page.locator('#hero-heading em').boundingBox();
  expect(firstLine && secondLine && secondLine.y - (firstLine.y + firstLine.height)).toBeGreaterThan(4);
  const cards = page.locator('.foundation-card');
  await expect(cards).toHaveCount(4);
  const mobileBoxes = await cards.evaluateAll(elements => elements.map(element => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  }));
  expect(mobileBoxes.every(box => Math.abs(box.x - mobileBoxes[0].x) < 1 && Math.abs(box.width - mobileBoxes[0].width) < 1)).toBe(true);
  expect(mobileBoxes.every((box, index) => index === 0 || box.y >= mobileBoxes[index - 1].y + mobileBoxes[index - 1].height)).toBe(true);
  await page.setViewportSize({ width: 1024, height: 900 });
  const desktopBoxes = await cards.evaluateAll(elements => elements.map(element => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  }));
  expect(Math.abs(desktopBoxes[0].y - desktopBoxes[1].y)).toBeLessThan(1);
  expect(Math.abs(desktopBoxes[0].height - desktopBoxes[1].height)).toBeLessThan(1);
});

test('all anchors resolve; no private contacts or unapproved numerical claims render', async ({ page }) => {
  await page.goto('/');
  const broken = await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute('href')!).filter(href => href === '#' || !document.getElementById(href.slice(1))));
  expect(broken).toEqual([]);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'Book a consultation' }).first()).toHaveAttribute('href', /^https:\/\/wa\.me\/916386417839\?text=/);
  await expect(page.locator('a[href="tel:+916386417839"]')).toHaveCount(2);
  await expect(page.locator('a[href^="mailto:"], a[href$=".pdf"]')).toHaveCount(0);
  expect(await page.locator('body').innerText()).not.toMatch(/2,000|2,300|300 hectares|300 ha|confirmed sighting/i);
  expect(await page.locator('body').innerText()).not.toMatch(/additional experience from the CV|dates were not supplied|milestones within 2023 overlap|portrait placeholder|development preview|photographs pending|case study preview/i);
  await expect(page.locator('#qila')).toHaveCount(0);
  await expect(page.locator('#gallery')).toHaveCount(1);
  await expect(page.locator('a[href="https://doi.org/10.1007/s10344-025-02022-2"]')).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
});

test('supplied photos, story video and WhatsApp enquiry are usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('img', { name: 'Portrait of Abhay Kumar' })).toBeVisible();
  await expect(page.getByRole('img', { name: /before image/ })).toBeVisible();
  await page.getByRole('button', { name: 'Next field image' }).click();
  await expect(page.getByText('2 / 5')).toBeVisible();
  await expect(page.getByTitle('View our story')).toHaveAttribute('src', /autoplay=1&mute=1/);
  await expect(page.getByRole('button', { name: 'Unmute video' })).toBeVisible();
  const href = await page.getByRole('link', { name: 'Book a consultation' }).last().getAttribute('href');
  expect(new URL(href!).searchParams.get('text')).toContain('book a consultation');
});

test('mobile footer gives a readable, touch-sized closing contact action', async ({ page }) => {
  for (const width of [280, 320, 390, 768]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const footer = page.locator('footer');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.getByRole('link', { name: '+91 63864 17839' })).toBeVisible();
    const button = footer.getByRole('link', { name: 'Book a consultation' });
    const box = await button.boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('desktop and mobile automated accessibility checks pass', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    // YouTube owns the embedded document; audit our DOM and check the frame title separately.
    await expect(page.locator('.story-frame iframe')).toHaveAttribute('title', 'View our story');
    const result = await new AxeBuilder({ page }).exclude('.story-frame iframe').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations).toEqual([]);
  }
});

test('media/network failure does not hide copy or actions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.route('**/*.mp4', route => route.abort());
  await page.route('**/*.{webp,avif,jpg,png}', route => route.abort());
  await page.goto('/');
  await expect(page.locator('.hero-video-layer')).toHaveCSS('background-image', 'none');
  await expect(page.locator('.hero-video-layer')).toHaveAttribute('data-playback-state', 'unavailable');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Explore my work' }).click();
  await expect(page).toHaveURL(/#fieldwork$/);
});
