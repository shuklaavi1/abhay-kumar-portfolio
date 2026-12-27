import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

// Production lab measurements. These are not real-user Core Web Vitals.
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = { measuredAt: new Date().toISOString(), browser: browser.version(), productionUrl: 'http://127.0.0.1:4173', lab: {}, video: {} };
await mkdir('docs/screenshots', { recursive: true });
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1_600_000 / 8, uploadThroughput: 750_000 / 8, connectionType: 'cellular4g' });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    window.__lab = { lcp: null, cls: 0, interactionDurations: [] };
    new PerformanceObserver(list => { for (const entry of list.getEntries()) window.__lab.lcp = entry.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(list => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__lab.cls += entry.value; }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver(list => { for (const entry of list.getEntries()) if (entry.interactionId) window.__lab.interactionDurations.push(entry.duration); }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(report.productionUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Journey', exact: true }).click();
  await page.waitForTimeout(300);
  report.lab = { ...await page.evaluate(() => window.__lab), errors, viewport: '390 × 844', network: '1.6 Mbps down / 750 Kbps up / 150ms latency', cpuSlowdown: 4, reducedMotion: true, note: 'Single cold browser-context sample. Event timing is a lab interaction proxy, not field INP. Decorative video omitted by reduced-motion preference.' };
  await context.close();

  const live = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  const requests = [];
  live.on('requestfailed', request => { if (request.url().includes('.mp4')) requests.push(request.failure()?.errorText); });
  await live.goto(report.productionUrl);
  try { await live.waitForFunction(() => { const video = document.querySelector('video'); return video?.readyState >= 2 && video.currentTime > 0.6; }, null, { timeout: 20_000 }); }
  catch { /* Record the observed failure, do not substitute footage. */ }
  report.video = await live.locator('video').evaluate(video => ({ source: video.currentSrc || video.src, readyState: video.readyState, duration: Number.isFinite(video.duration) ? video.duration : null, currentTime: video.currentTime, paused: video.paused, mediaError: video.error?.message ?? null, top: getComputedStyle(video).top, opacity: getComputedStyle(video).opacity }));
  report.video.networkFailures = requests;
  await live.screenshot({ path: 'docs/screenshots/hero-live-desktop.png' });
  await live.setViewportSize({ width: 390, height: 844 });
  await live.waitForTimeout(600);
  await live.screenshot({ path: 'docs/screenshots/hero-live-mobile.png' });

  const reference = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await reference.goto('http://127.0.0.1:5173/references/aethera-hero.html');
  await reference.evaluate(() => document.fonts.ready);
  await reference.waitForTimeout(1000);
  await reference.screenshot({ path: 'docs/screenshots/aethera-reference.png' });
  await writeFile('docs/browser-audit.json', JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
} finally { await browser.close(); }
