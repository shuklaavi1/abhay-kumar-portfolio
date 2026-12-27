import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const throttled = !process.argv.includes('--unthrottled');
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  if (throttled) {
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750, connectionType: 'cellular4g' });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  await page.addInitScript(() => {
    window.__liveAudit = { lcp: null, cls: 0, cycles: 0, restarts: [], endedAt: null };
    new PerformanceObserver(list => { for (const entry of list.getEntries()) window.__liveAudit.lcp = entry.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(list => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__liveAudit.cls += entry.value; }).observe({ type: 'layout-shift', buffered: true });
    document.addEventListener('ended', () => { window.__liveAudit.cycles++; window.__liveAudit.endedAt = performance.now(); }, true);
    document.addEventListener('playing', () => { if (window.__liveAudit.endedAt !== null) { window.__liveAudit.restarts.push(performance.now() - window.__liveAudit.endedAt); window.__liveAudit.endedAt = null; } }, true);
  });
  const errors = [];
  const mediaResponses = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.url().includes('.mp4')) mediaResponses.push({ status: response.status(), headers: response.headers() }); });
  await page.goto('http://127.0.0.1:4173/');
  let complete = true;
  try { await page.waitForFunction(() => window.__liveAudit.restarts.length >= 3, null, { timeout: 60_000 }); }
  catch { complete = false; }
  const video = await page.locator('video').evaluate(video => ({ currentTime: video.currentTime, duration: video.duration, readyState: video.readyState, paused: video.paused, ended: video.ended, error: video.error?.message ?? null, buffered: Array.from({ length: video.buffered.length }, (_, i) => [video.buffered.start(i), video.buffered.end(i)]), visibility: document.visibilityState, state: video.parentElement.dataset.playbackState }));
  const result = { ...await page.evaluate(() => window.__liveAudit), complete, video, mediaResponses, errors, throttled, measuredAt: new Date().toISOString(), note: 'Actual supplied remote video; Chrome mobile emulation. Throttled run uses 1.6 Mbps/150ms network and 4x CPU. Restart delays include event/render scheduling. Lab metrics, not real-user measurements.' };
  await writeFile(throttled ? 'docs/live-video-audit.json' : 'docs/live-video-unthrottled.json', JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result, null, 2));
} finally { await browser.close(); }
