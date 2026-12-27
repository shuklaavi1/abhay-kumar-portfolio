# Acceptance report

Checked 26 December 2026. **Local implementation complete; public launch remains blocked by assets, evidence and owner approvals.** No deployment or live booking availability is claimed.

## Readability follow-up

The owner's subsequent request prioritizes clearer text and mobile usability. Secondary copy now uses `#4d5149`; the original grey is retained for large display emphasis. Main copy is 17px on desktop and 16px on phones, with captions/labels at least 14px and dates at 15px. Section labels, timeline dots, dividers and active navigation are more distinct. A white backing preserves hero-description contrast over changing video frames.

Navigation stays visible while scrolling, with anchor offsets and a scrollable mobile menu. Narrow tablet layouts stack earlier, and the comparison preview has enough height for larger labels. An explicit width fixes aspect-ratio/min-height overflow. Removing the redundant unlayered paragraph-margin reset restores Tailwind spacing utilities. Existing responsive, interaction and accessibility checks are rerun for these changes; updated screenshots include `readability-fieldwork-mobile.png` and `readability-comparison-mobile.png`. Earlier performance measurements below predate this typography revision.

## Executed checks

| Check | Actual result |
| --- | --- |
| Package installation | Completed; lockfile retained. Node 24.18.0 / npm 11.16.0. |
| `npm run typecheck` | Pass, strict TypeScript. |
| `npm run lint` | Pass, zero lint warnings. |
| `npm test` | **35/35 pass**: video opacity boundaries/invalid values and WhatsApp validation/encoding/consent. |
| `npm run build` | Pass, Vite 7.3.8 production output. |
| `npm run preview` | Production site served successfully on local port 4173. |
| `npm run test:e2e` | **28/28 pass** in installed Google Chrome using Playwright. |
| Browser accessibility | Axe WCAG 2 A/AA and 2.1 AA rules: zero violations at 390px and 1440px. |
| Main-page runtime | No JavaScript page errors in responsive tests or production lab sample. |
| Public artifact scan | No CV, private contact file, test fixture, draft area figure or four-division draft claim in `dist/`. No source maps. |
| Design reference | Copy is byte-for-byte identical to supplied HTML; original file unchanged. |

Install-time notices: ESLint 9 is now marked unsupported upstream, and npm noted the esbuild postinstall allow-scripts setting. The installed toolchain completed lint and production build successfully; these did not indicate broken behavior. Playwright's terminal emitted a harmless FORCE_COLOR/NO_COLOR environment warning. A future toolchain maintenance pass should migrate ESLint when its plugin compatibility is confirmed.

## MASTER.md acceptance matrix

| Requirement | Evidence and result |
| --- | --- |
| Aethera hero fidelity | Actual reference and implementation screenshots compared: Instrument Serif regular/italic, Inter, white canvas, grey emphasis, 96px desktop heading, 300px desktop video top, white fade, black pill CTA and specified rise delays. Text changes cause natural line-height/CTA-position differences. |
| Manual video loop | 21 opacity unit cases plus browser lifecycle checks. Four deterministic cycles verify exact 100ms timer, duplicate-ended protection, one RAF under StrictMode and cleanup on unmount. No native loop/autoplay attribute. Actual source playback verified separately. |
| Playback fallbacks | Browser tests cover rejected play promise, media error, invalid metadata, reduced motion and data saving. Sources are absent when preferences prohibit playback. Manual pause survives hidden/offscreen transitions. Headline/action remain usable with blocked media. |
| Mobile widths | 320, 360, 375, 390, 414, 768, 1024 and 1440 CSS px: no page overflow or clipped headings; all requested sections present. Desktop/mobile screenshots captured. |
| Short landscape / zoom / resizing | 667×375 layout and menu tested. 720px reflow plus CSS 200% zoom tested without overflow. Desktop resize switches navigation. This is an approximation; actual browser UI zoom and physical-device behavior still require review. |
| Mobile navigation | Enter/touch-compatible button, focus into disclosure, Escape returns focus, destination receives focus, selection closes menu, desktop resizing works. All anchors resolve. |
| Timeline | Semantic ordered list, readable dates and left-aligned nodes. Undated experiences separate; 2023 overlap explained. Reduced-motion screenshots show visible content. |
| Comparison slider | Native range at 0/50/100, arrows/Home/End, real mouse drag and Chromium touch drag pass. Vertical page scroll works. Complete approved pair required; image failures show labeled fallback. Tests use synthetic diagrams, not field evidence. |
| Claims and species | No unapproved area/return/sighting claims render. Target and observation data use separate types and approval filters. Draft figures are not combined. Latest owner corrections retained in editable data. |
| Publication | One real DOI and complete metadata verified through publisher-deposited Crossref record. Coauthor order preserved. Publisher access returned HTTP 503 in source review; successful destination loading remains a launch recheck. |
| Gallery | Complete approved records only, category filtering, native modal, keyboard previous/next/Escape, focus containment and restoration, rapid reopen and broken-image handling pass. Default live data is empty. |
| WhatsApp | Exact message, international-digit validation and encoded URL pass unit tests. Missing/unapproved config creates no live WhatsApp link. Actual chat navigation on a real approved account is **not tested**, because public contact consent is absent. Nothing auto-sends. |
| Missing configuration | Honest unavailable status and working anchor to contact; no exposed number, dummy link or fake booking confirmation. |
| Accessibility | Automated checks plus keyboard interaction tests, visible focus rules, semantic headings/labels, reduced motion and touch-sized controls. Physical screen-reader testing and exhaustive manual contrast review are not claimed. |
| Production and SEO | Build succeeds; local assets resolve; staging noindex and robots exclusion retained. Domain/canonical/sitemap/social image and approved Person JSON-LD deferred until real domain/assets are supplied. |

The browser run found and fixed a lightbox Tab-boundary issue and a queued native-close event that could cancel rapid keyboard reopening. The mobile-menu test was corrected to follow the same toggle after its label changed from Menu to Close. All affected scenarios passed in the final full suite.

## Performance and media

`docs/browser-audit.json` contains the actual production audit. Chrome 159.0.8154.113, 390×844 mobile emulation, 4× CPU slowdown, 1.6 Mbps download / 750 Kbps upload / 150ms latency, fresh browser context:

- Reduced-motion LCP: **964ms**.
- Reduced-motion CLS: **0.0846**.
- Sampled interaction-event duration: **72ms maximum**. This is a lab proxy, **not field INP**.
- No page errors in this sample.
- Exact supplied video loaded and played: 14.042s duration, readyState 3, no media error or failed media request. Computed desktop top is 300px. Public-use permission is still unconfirmed.

Normal-motion mobile run (`docs/live-video-audit.json`): **LCP 5,024ms**, **CLS 0.0046**. The LCP target of 2.5s was **not met** with the supplied remote footage on this profile. No completed video cycle was observed within the 60-second window; throttled playback completion is therefore unverified. The stable page remained usable and reported no JavaScript errors. Deterministic loop behavior passed the automated suite, but those tests do not prove network delivery performance.

The unthrottled real-media follow-up (`docs/live-video-unthrottled.json`) completed **three full loops**, with observed restart-event delays of **114.9 / 114.5 / 114.1ms** (the code timer is 100ms, with normal playback scheduling overhead). Final state was playing, fully buffered, with no media or JavaScript errors. That run recorded LCP 1,064ms and CLS 0. The server reports **30,377,184 bytes** for the 14.042s clip: about 30.4 MB. Sustained transfer at the throttled profile cannot keep up with that bitrate, explaining the observed buffering limitation. The source URL has not been substituted.

These are individual local lab observations, not guaranteed real-world scores. The reduced-motion run intentionally does not fetch video. The exact required video was retained; a network-optimized approved rendition/poster and delivery review are recommended before public launch. No full device/browser compatibility claim is made.

## Screenshots

- `screenshots/aethera-reference.png`: supplied HTML at 1440×900.
- `screenshots/hero-live-desktop.png`: actual implemented hero with supplied video.
- `screenshots/hero-live-mobile.png`: actual mobile hero with supplied video.
- `screenshots/hero-1440.png` / `hero-390.png`: static reduced-motion hero.
- `screenshots/home-1440.png` / `home-390.png`: complete homepage at desktop/mobile widths.

Visual review found clean section flow, natural stacking and clear placeholders. No genuine portrait or paired project photography was available to assess final image crops.

## Remaining release blockers

1. Authentic approved portrait, dated Qila photo pair, gallery/wildlife photographs and credits.
2. Public hero-video permission and approved poster, project documentation, restoration dates, team contribution and claim approvals.
3. Current-role/biography/institutional reference approval; permission for private consultancy and public business contact use.
4. Actual iOS Safari, Android Chrome, screen-reader and approved WhatsApp-client tests; publisher availability recheck.
5. Final domain and social image, launch metadata, removal of development placeholders/noindex after approval, and explicit deployment approval.

No ecological data, achievements, dates, photographs, prices or testimonials were fabricated to fill these gaps.
