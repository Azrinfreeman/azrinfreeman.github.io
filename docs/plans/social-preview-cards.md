# Social Link-Preview Card Redesign Plan (`og:image`)

> **Authoritative plan path:** `docs/plans/social-preview-cards.md` (branch `feature/social-preview-cards` off `origin/main`).

---

## Outcome

### Triggering Problem
When pasting `https://azrinfreeman.github.io/` into WhatsApp, Discord, LinkedIn, or chat job applications (evidence: user screenshot, 2026-12-14), platforms rendered the legacy `public/media/og-card.png` (`1200×630`, `152,553 B`, created in commit `c22b74b` for the old dark-slate docs layout):
- Visually disconnected from the 2D Kampung playable portfolio (`#212c25` foliage green, `#f1eedb` rice paper, `#ecc27b` pelita amber, layered `YardHorizon.tsx` village skyline).
- Displayed `public/media/azrin.webp` (`570×712`) as a large raw rectangle against a flat dark background, amplifying portrait softness and reading like a static ID badge rather than an interactive portfolio.
- Similarly, `/hire/` rendered `public/media/og-card-hire.png` (`1200×630`, `44,869 B`), pairing plain text with a large teal `A` circle.

### Platform Constraint
Social and chat unfurlers (WhatsApp, LinkedIn, X/Twitter, Discord, Telegram, Slack, iMessage) display `og:image` / `twitter:image` as a **static raster image**. They do not execute HTML/JS or support clickable controls inside the preview image itself, freeze or reject animated GIFs, and WhatsApp silently drops `og:image` thumbnails above ~300 KB.

### Acceptance Criteria
- [x] `public/media/og-card-v2.png` (and matching `public/media/og-card.png`) renders at exact `1200×630 px`, `<= 250,000 B`, with self-hosted `IBM Plex Sans Variable` + `IBM Plex Mono` + Georgia italic `&`, zero clipped text at `320 px` preview width, and zero overlapping elements.
- [x] `public/media/og-card-hire-v2.png` (and matching `public/media/og-card-hire.png`) renders at exact `1200×630 px`, `<= 250,000 B`, in the same Kampung design system with a miniature scope-estimator card visual.
- [x] `index.html`, `hire/index.html`, and `scripts/project-pages.ts` reference the new versioned PNG URLs with accurate `og:image:width`, `og:image:height`, and `og:image:alt` tags (including adding fallback dimension/alt tags on `/work/<id>/` pages).
- [x] `npm run og:render` reproducibly regenerates all cards locally using zero new npm dependencies (headless Microsoft Edge/Chromium + Python Pillow) and exits non-zero with an actionable error if prerequisites are missing.
- [x] `npm run typecheck` and `npm run build:candidate` exit `0` with all 3D Kampung exclusions intact (`.verify/candidate/models` and `.verify/candidate/media/kampung` absent).

---

## Approach

### Slice 1 — Zero-Dependency OG Renderer & Main `/` Share Card
- `scripts/render-og-cards.mjs` embeds local font `.woff2` files from `node_modules/@fontsource*` plus `public/media/azrin.webp` and `public/media/posters/genius-upkk-world.webp` as base64 data URIs and reuses the `YardHorizon.tsx` SVG horizon geometry.
- Renders each card at `1200×630` with `--force-device-scale-factor=2` in headless Microsoft Edge/Chromium, downsamples via Python Pillow Lanczos (`1200×630`), enforces `<= 250,000 B` (quantizing only if lossless PNG exceeds budget), writes `-v2.png`, and copies identically to the legacy filename.
- `package.json` adds `"og:render": "node scripts/render-og-cards.mjs"`.
- `index.html` and `scripts/project-pages.ts` point to `/media/og-card-v2.png` and add updated `og:image:alt` / dimensions.

### Slice 2 — Matching `/hire/` Share Card & Documentation
- Extends `scripts/render-og-cards.mjs` with the `hire` card (`public/media/og-card-hire-v2.png` + `public/media/og-card-hire.png`) matching the Night Kampung template and displaying a miniature scope-estimator card aligned with `src/data/hire.ts`.
- `hire/index.html` updates `og:image`, `twitter:image`, and `og:image:alt` to `/media/og-card-hire-v2.png`.
- `DESIGN.md` documents the social preview card palette, byte budget, and regeneration command in the same PR.

---

## Decisions

| # | Question | Choice | Who Decided & When | Measured Evidence & Rationale | Flips if |
|---|---|---|---|---|---|
| **D1** | Main `/` card visual direction | **Option A — Playable Kampung Stage (Night)** | Azrin, 2026-12-14 | Matches `#212c25` Hero ground + `YardHorizon.tsx`, keeps `azrin.webp` (`570×712`) crisp as a circular medallion, and puts `genius-upkk-world.webp` gameplay front and center. | Azrin provides a higher-res portrait and wants a portrait-first card (Option B). |
| **D2** | Static PNG vs animated GIF | **Static `1200×630` PNG (`<= 250 KB`)** | Accepted default, 2026-12-14 | Social scrapers freeze/ignore animated `og:image` GIFs; WhatsApp drops thumbnails over ~300 KB. | A manual standalone GIF/MP4 attachment is requested separately. |
| **D3** | Social scraper cache busting | **Versioned filenames (`og-card-v2.png`, `og-card-hire-v2.png`) + identical overwrite of legacy `og-card*.png`** | Accepted default, 2026-12-14 | Touches 3 metadata call sites (`index.html`, `hire/index.html`, `scripts/project-pages.ts`) and forces fresh unfurling without breaking stale `/media/og-card.png` references. | Manual URL-debugger purges are preferred without extra PNG files. |
| **D4** | Local generator vs CI browser install | **Local `npm run og:render`, commit static PNGs** | Accepted default, 2026-12-14 | `.github/workflows/deploy.yml` installs Node 22 + `ffmpeg` only; committing PNGs avoids adding ~300 MB Chromium setup to daily deploys. | Per-project cards later become dynamically rendered in CI. |
| **D5** | Include `/hire/` share card in same PR | **Yes (Slice 2)** | Azrin, 2026-12-14 | Reuses the same renderer and brings `/hire/` in line with the Kampung Hero visual system. | Only `/` link preview changes are desired. |

---

## Boundaries

- `feature/kampung-menu`, `src/scene/**`, `src/components/PortfolioTour.tsx`, `public/models/**`, `public/media/kampung/**`, `docs/plans/kampung-3d-main-menu.md`, and `vite.config.ts` remain untouched.
- `.github/workflows/deploy.yml`, `package-lock.json`, and `public/media/synced/**` remain untouched.

---

## Recovery & Rollback

- Purely additive static assets (`public/media/og-card*-v2.png`), updated static copies, a dev-only script (`scripts/render-og-cards.mjs`), and HTML `<meta>` updates; rollback is a clean `git revert`.
