import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

interface MediaFixtureState {
  playCount: number;
  pauseCount: number;
  currentTime: number;
  duration: number;
  paused: boolean;
  ended: boolean;
  hidden: boolean;
  frameIds: Set<number>;
}

declare global {
  interface Window {
    __videoTest: MediaFixtureState;
  }
}

async function openFixture(page: Page, options: { saveData?: boolean; rejectPlayback?: boolean } = {}) {
  await page.addInitScript(({ saveData, rejectPlayback }) => {
    const state: MediaFixtureState = {
      playCount: 0, pauseCount: 0, currentTime: 0, duration: 2,
      paused: true, ended: false, hidden: false, frameIds: new Set(),
    };
    window.__videoTest = state;
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => state.hidden });
    if (saveData) {
      Object.defineProperty(navigator, 'connection', {
        configurable: true,
        value: { saveData: true, addEventListener() {}, removeEventListener() {} },
      });
    }
    const mediaProperties = ['currentTime', 'duration', 'paused', 'ended'] as const;
    for (const property of mediaProperties) {
      Object.defineProperty(HTMLMediaElement.prototype, property, {
        configurable: true,
        get: () => state[property],
        set: (value: number | boolean) => Object.assign(state, { [property]: value }),
      });
    }
    HTMLMediaElement.prototype.play = function () {
      state.playCount += 1;
      if (rejectPlayback) return Promise.reject(new DOMException('Autoplay blocked', 'NotAllowedError'));
      state.paused = false;
      this.dispatchEvent(new Event('playing'));
      return Promise.resolve();
    };
    HTMLMediaElement.prototype.pause = function () {
      state.pauseCount += 1;
      state.paused = true;
    };
    const requestFrame = window.requestAnimationFrame.bind(window);
    const cancelFrame = window.cancelAnimationFrame.bind(window);
    window.requestAnimationFrame = (callback) => {
      const id = requestFrame((time) => {
        state.frameIds.delete(id);
        callback(time);
      });
      state.frameIds.add(id);
      return id;
    };
    window.cancelAnimationFrame = (id) => {
      state.frameIds.delete(id);
      cancelFrame(id);
    };
  }, options);
  await page.goto('/tests/fixtures/video.html');
  await expect(page.locator('.hero-video-layer')).toBeVisible();
}

async function expectState(page: Page, state: string) {
  await expect(page.locator('.hero-video-layer')).toHaveAttribute('data-playback-state', state);
}

async function setVisibility(page: Page, hidden: boolean) {
  await page.evaluate((nextHidden) => {
    window.__videoTest.hidden = nextHidden;
    document.dispatchEvent(new Event('visibilitychange'));
  }, hidden);
}

test.describe('manual Aethera video lifecycle', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('StrictMode has one RAF; fades, restarts after 100ms and cleans up pending work', async ({ page }) => {
    await page.clock.install();
    await page.clock.pauseAt(new Date(Date.now() + 1_000));
    await openFixture(page);
    await expectState(page, 'playing');
    expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(1);
    expect(await page.evaluate(() => window.__videoTest.frameIds.size)).toBe(1);
    await expect(page.locator('video')).not.toHaveAttribute('loop');
    await expect(page.locator('video')).not.toHaveAttribute('autoplay');

    for (const time of [0.25, 1.75]) {
      await page.evaluate((value) => { window.__videoTest.currentTime = value; }, time);
      await page.clock.runFor(20);
      await expect(page.locator('video')).toHaveCSS('opacity', '0.5');
    }

    for (let cycle = 1; cycle <= 4; cycle += 1) {
      await page.evaluate(() => {
        Object.assign(window.__videoTest, { currentTime: 2, paused: true, ended: true });
        // Even duplicate ended events cannot queue duplicate restart timers.
        document.querySelector('video')?.dispatchEvent(new Event('ended'));
        document.querySelector('video')?.dispatchEvent(new Event('ended'));
      });
      await expect(page.locator('video')).toHaveCSS('opacity', '0');
      await page.clock.runFor(99);
      expect(await page.evaluate(() => window.__videoTest.currentTime)).toBe(2);
      expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(cycle);
      await page.clock.runFor(1);
      expect(await page.evaluate(() => window.__videoTest.currentTime)).toBe(0);
      expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(cycle + 1);
      expect(await page.evaluate(() => window.__videoTest.frameIds.size)).toBe(1);
      await page.evaluate(() => { window.__videoTest.ended = false; });
    }

    await page.evaluate(() => {
      Object.assign(window.__videoTest, { currentTime: 2, paused: true, ended: true });
      document.querySelector('video')?.dispatchEvent(new Event('ended'));
      window.dispatchEvent(new Event('test:unmount'));
    });
    await page.clock.runFor(200);
    await expect(page.locator('video')).toHaveCount(0);
    expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(5);
    expect(await page.evaluate(() => window.__videoTest.frameIds.size)).toBe(0);
  });

  test('pauses hidden/offscreen playback and resumes only when eligible', async ({ page }) => {
    await openFixture(page);
    await expectState(page, 'playing');
    await setVisibility(page, true);
    await expectState(page, 'suspended');
    expect(await page.evaluate(() => window.__videoTest.paused)).toBe(true);
    expect(await page.evaluate(() => window.__videoTest.frameIds.size)).toBe(0);
    await setVisibility(page, false);
    await expectState(page, 'playing');
    expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(2);
    await page.evaluate(() => window.scrollTo(0, innerHeight * 2));
    await expectState(page, 'suspended');
    expect(await page.evaluate(() => window.__videoTest.frameIds.size)).toBe(0);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expectState(page, 'playing');
    expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(3);
  });

  test('an explicit pause survives visibility changes and viewport re-entry', async ({ page }) => {
    await openFixture(page);
    await expectState(page, 'playing');
    await page.getByRole('button', { name: 'Pause background video' }).click();
    await expectState(page, 'paused');
    await setVisibility(page, true);
    await setVisibility(page, false);
    await page.evaluate(() => window.scrollTo(0, innerHeight * 2));
    await page.waitForTimeout(100);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(100);
    await expectState(page, 'paused');
    expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(1);
    expect(await page.evaluate(() => window.__videoTest.frameIds.size)).toBe(0);
    await page.getByRole('button', { name: 'Play background video' }).click();
    await expectState(page, 'playing');
    expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(2);
  });

  test('rejected autoplay falls back without retries or unhandled promises', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    await openFixture(page, { rejectPlayback: true });
    await expectState(page, 'unavailable');
    await setVisibility(page, true);
    await setVisibility(page, false);
    await page.waitForTimeout(150);
    expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(1);
    expect(await page.evaluate(() => window.__videoTest.frameIds.size)).toBe(0);
    await expect(page.locator('video')).toHaveCSS('opacity', '0');
    await expect(page.getByRole('status')).toContainText('Background film unavailable');
    expect(pageErrors).toEqual([]);
  });

  for (const failure of ['error', 'invalid metadata'] as const) {
    test(`${failure} gives a stable fallback with no automatic retry`, async ({ page }) => {
      await openFixture(page);
      await expectState(page, 'playing');
      await page.evaluate((kind) => {
        if (kind === 'invalid metadata') window.__videoTest.duration = Number.NaN;
        document.querySelector('video')?.dispatchEvent(new Event(kind === 'error' ? 'error' : 'loadedmetadata'));
      }, failure);
      await expectState(page, 'unavailable');
      await setVisibility(page, true);
      await setVisibility(page, false);
      await page.waitForTimeout(150);
      expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(1);
      expect(await page.evaluate(() => window.__videoTest.frameIds.size)).toBe(0);
      await expect(page.locator('video')).toHaveCSS('opacity', '0');
    });
  }

  for (const preference of ['reduced motion', 'save data'] as const) {
    test(`${preference} omits the video source and makes no media request`, async ({ page }) => {
      const mediaRequests: string[] = [];
      page.on('request', (request) => {
        if (request.url().includes('hero-fixture.mp4')) mediaRequests.push(request.url());
      });
      if (preference === 'reduced motion') await page.emulateMedia({ reducedMotion: 'reduce' });
      await openFixture(page, { saveData: preference === 'save data' });
      await expectState(page, 'disabled');
      await expect(page.locator('video')).not.toHaveAttribute('src');
      expect(await page.evaluate(() => window.__videoTest.playCount)).toBe(0);
      expect(await page.evaluate(() => window.__videoTest.frameIds.size)).toBe(0);
      expect(mediaRequests).toEqual([]);
    });
  }
});
