# Abhay Kumar — Conservation Portfolio

A mobile-first React, Vite, TypeScript and Tailwind CSS portfolio, built from `MASTER.md` and the supplied Aethera HTML. This is a **local development preview**, not a publicly launched or institutionally endorsed website.

## Run locally

Requirements: Node.js 22.12+ (Node 24 recommended), npm and Google Chrome for browser QA.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite, normally **http://127.0.0.1:5173/**. Do not open `index.html` with a `file://` URL: the browser cannot compile the TypeScript/React application that way.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
npm run test:e2e
```

`npm run qa` runs all acceptance scripts. Playwright uses installed Google Chrome (`channel: 'chrome'`) and starts/reuses the local dev server. Production output is `dist/`; the Vite preview normally serves it on port 4173. No backend, database, accounts or payment services are needed.

For the reproducible production lab audit, run `npm run preview` and `npm run dev` in separate terminals, then `node scripts/browser-audit.mjs`. Results are saved in `docs/browser-audit.json`. It uses Chrome, 4× CPU slowdown and a specified mobile network profile; measurements are lab samples, not real-user Core Web Vitals.

`node scripts/live-video-audit.mjs` checks the actual supplied video under throttling; add `--unthrottled` for a three-cycle playback check. The supplied 30.4 MB clip buffers on slow connections and exceeded the mobile LCP target in testing; see the QA report before public launch.

## Structure and editing

- `src/content/`: editable profile, milestones, publications, project drafts and gallery records.
- `src/types/content.ts`: evidence/provenance and shared content types.
- `src/components/`: individual homepage sections and accessible interactive components.
- `src/hooks/useManualVideoLoop.ts`: decorative video playback lifecycle and cleanup.
- `src/lib/whatsapp.ts`: consent-gated click-to-chat URL creation.
- `src/styles/fonts.css`: self-hosted Inter and Instrument Serif with swap rendering.
- `src/styles/theme.css`: Aethera tokens, layout, responsive styling and reduced motion.
- `tests/e2e/`: responsive, accessibility, comparison/gallery and media lifecycle checks.
- `tests/fixtures/`: explicit synthetic diagrams and mocked video for development tests only. These are not production field assets and are not emitted by the build.
- `references/aethera-hero.html`: unchanged, read-only design reference. The original Downloads file is preserved.
- `docs/CONTENT-REVIEW.md`: provenance, latest-owner corrections and evidence requirements.
- `docs/QA.md`: actual acceptance results and remaining limitations.

The homepage follows the required sequence: hero, person, journey, restoration, Qila comparison, biodiversity response, research, gallery, consultation. All navigation targets resolve to real sections. The gallery and comparison are functional with approved data; the default preview honestly labels missing photographs.

## Authentic images and evidence

Do not add stock or generated imagery as field evidence. The original CV stays outside this project and must never be copied to `public/`.

1. Obtain permission, accurate captions, credits and generalized locations. Remove sensitive GPS EXIF.
2. Export efficient WebP/AVIF sizes with consistent crops, keeping originals outside `public/`.
3. For the portrait, place the approved image at `public/images/abhay-portrait.webp` and populate `profile.about.portrait` with its dimensions, alt text, credit and provenance. Set its `approvedForPublic` only after approval.
4. For Qila, populate `qilaCaseStudy.comparison` with a genuine same-site pair, dates, seasons, credits and viewpoint/season notes. Approve both images, the pair and the case study. Incomplete/unapproved or failed images produce an explicit neutral preview.
5. Populate `galleryItems` with approved, complete records. Filters and keyboard-accessible lightbox appear automatically; incomplete/unapproved entries stay hidden.
6. Review each claim before publishing. `restorationClaims` stores the latest supplied text as drafts and is intentionally not imported into the UI. The current site renders `restorationFocus`, which contains non-numeric CV-supported copy. Do not combine the reported area figures or turn habitat targets into sightings.

The newest owner text supersedes older details in MASTER: **contributed**, **Betla Range**, **Iseilema**, and **Saranda / Saraikela / Garhwa North / Garhwa South**. Project dates, measured outcomes and team attribution have not been invented.

## Consultation configuration

Copy `.env.example` to `.env.local` only after Abhay expressly approves public business contact use and consultation scope. Never add the CV's private contact details without that permission.

```dotenv
VITE_WHATSAPP_NUMBER=
VITE_PUBLIC_CONTACT_APPROVED=false
```

Once approved, enter international digits only (including the country code, without `+` or spaces), set approval to `true`, and restart/rebuild. `VITE_` values become publicly inspectable; this is a consent gate, not a secret store. `.env.local` is ignored by Git. Never commit private contact configuration.

Without approved valid configuration, navigation leads to an honest “Consultation enquiries not yet open” status. With it, buttons open WhatsApp with the exact editable message from `consultation.defaultMessage`. The visitor must send it; the site sends nothing automatically and never confirms a booking. No prices, checkout, calendar, personal-data forms or trackers are present.

## GitHub and live deployment

The local project is ready to build, but has not been pushed or deployed. Keep the GitHub repository **private**: the source tree includes internal draft claims, while the built website only renders approved content. Original photos, the project brief, reference HTML, review notes and screenshots are excluded by `.gitignore`. `.env.local` is also excluded.

1. Run `npm run qa` and review the website, including the public phone number, current role, supplied media and consultation wording.
2. Create an **empty private** GitHub repository. Do not initialize it with a README or `.gitignore` because this project already has them.
3. From this directory, run `git remote add origin https://github.com/OWNER/REPOSITORY.git`, then `git push -u origin main` after the local files are committed.
4. In Vercel, import that GitHub repository. Use the **Vite** framework preset, root directory `./`, build command `npm run build`, and output directory `dist`.
5. In Vercel Project Settings → Environment Variables, add `VITE_WHATSAPP_NUMBER` and `VITE_PUBLIC_CONTACT_APPROVED` for Production (and Preview if desired). Set the number to international digits only, without `+` or spaces; set approval to `true`. Redeploy after changing environment variables.
6. Check the live site on an actual phone, test the WhatsApp draft without sending it, verify video and photo loading, and confirm the DOI links. Add a canonical URL and social preview image after the final domain is known.

The site no longer sends `noindex` or blocks crawlers in `robots.txt`. A Vite `VITE_` variable is publicly visible in the built JavaScript, so the WhatsApp number is not secret. Do not publish the original CV or personal address.

Fonts are supplied through Fontsource packages under their included SIL Open Font License. See `docs/licenses/` for copies. No extra animation libraries or generated project photographs are used.
