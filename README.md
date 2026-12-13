# Azrin Amran — Developer Portfolio (`azrinfreeman.github.io`)

## Live links

| Page | URL |
|---|---|
| Portfolio (default, for interviewers) | https://azrinfreeman.github.io/ |
| Portfolio filtered to EdTech, Unity & AR | https://azrinfreeman.github.io/?category=edtech#projects |
| Portfolio filtered to Games | https://azrinfreeman.github.io/?category=games#projects |
| Hire me (clients) | https://azrinfreeman.github.io/hire/ |
| Hire me (education researchers) | https://azrinfreeman.github.io/hire/?for=researchers |

Interactive software engineering portfolio, with a separate freelance page, built with **React, TypeScript, Vite, and Radix UI Themes**, automatically synced with public GitHub repositories tagged with `portfolio`.

## Two pages, one build

The site is a Vite multi-page app with two entry points:

- **`/` (index.html → `src/main.tsx`):** the interviewer-facing portfolio. Projects, playground, experience and education, technical stack, about and contact. No services, rates or estimator UI; the only freelance touchpoint is a quiet footer link to `/hire/`.
- **`/hire/` (hire/index.html → `src/hire-main.tsx`):** the freelance and researchers page, marked `<meta name="robots" content="noindex, follow">` so Google searches surface the portfolio while WhatsApp and LinkedIn link previews still work. Services, starting rates, the scope estimator and the working process live here. `/hire/?for=researchers` opens the Researchers tab with the Unity / AR / EdTech estimator pre-selected.

Freelance data (audience presets, services, estimator options, workflow steps) lives in `src/data/portfolio.ts`'s sibling `src/data/hire.ts` so the portfolio bundle never imports pricing code. Shared identity data lives in `src/data/profile.ts`.

## How Automatic GitHub Sync Works

1. **Publish any public repo to the portfolio:**
   - On GitHub, open the repository's **About** settings (gear icon) and add the topic **`portfolio`**.
   - Optional category topics (auto-detected from language/topics if omitted):
     - `portfolio-mobile`
     - `portfolio-backend`
     - `portfolio-edtech`
     - `portfolio-games`
     - `portfolio-tools`
   - Optional hero showreel topic:
     - `portfolio-featured` (pins the project to the interactive top demo reel).

2. **Automatic extraction (`scripts/sync-github.mjs`):**
   - Pulls repo description, primary language, topics, latest GitHub Release tag & link, and `README.md` summary bullets.
   - Automatically discovers posters, screenshots, and MP4/WebM demo videos linked in `README.md` (or inside `docs/`, `media/`, `teaser/`, `trailer/`, `output/`, `screenshots/`) and optimizes them with `ffmpeg` into `.webp` posters and fast-start H.264 `.mp4` videos.
   - Optional per-repo `portfolio.json`: place a `portfolio.json` in any repo root if you want custom `title`, `tagline`, `category`, `problem`, `solution`, `highlights`, or `disclosureNote`.
   - Curated overrides for flagship projects live in [`src/data/overrides.ts`](src/data/overrides.ts).
   - Set `liveUrl` to a deployed HTTPS build in `portfolio.json`, or set the GitHub Website field for a standard link. Add `embedType` (`web`, `flutter`, `unity`, or `playground`) to enable the on-demand preview and `mobileOk: false` for desktop-first builds. Embedded demos run inside an iframe with `sandbox="allow-scripts allow-same-origin allow-forms"` and `referrerPolicy="no-referrer"`, so restrict `embedType` to trusted project builds and verify them inside the preview before enabling. Apps that use sign-in or browser storage can open directly in a new tab via `liveUrl`.

3. **Automatic deployment triggers (`.github/workflows/deploy.yml`):**
   - **Daily schedule:** Runs every day at **03:00 AM Malaysia Time** (`19:00 UTC`).
   - **Manual trigger:** Click **Actions → Deploy Portfolio to GitHub Pages → Run workflow** anytime on GitHub.
   - **Push to `main`:** Builds and deploys automatically on every push.

## Local Development

```bash
npm install
npm run sync      # Fetch latest portfolio-tagged repos & media from GitHub
npm run dev       # Start local dev server
npm run build     # Typecheck + production build into dist/
npm run preview   # Preview production build locally
```

### Redesign preview and release

With `npm run dev` running, append `/?view=playable` to the Vite address for the portfolio or `/hire/?view=playable` for freelance services. Add `&for=researchers` to the freelance link for the education view. Use `/?view=classic` for the Classic homepage. The local tour requires private assets. Keep this development server on localhost.

To test the production defaults and project links locally, run these commands in order.

```bash
npm run build:candidate
npm run preview:candidate
```

The candidate writes to `.verify/candidate/`. Open `/`, `/hire/`, `/hire/?for=researchers` or `/work/genius-upkk-adventure/` on the preview server. Append `?view=classic` to either main page to compare layouts. Rebuild after editing a project so its static sharing page matches the app.

`npm run build`, which the Pages workflow runs, builds the redesign into `dist/`. Neither build includes the 3D viewer, private models, yard posters or sync cache. The candidate commands do not publish anything. To roll back after a release, remove `--mode candidate` from the `build` script in `package.json` and push.

Edit `FEATURED_STORIES` and `CASE_STUDIES` in [overrides.ts](src/data/overrides.ts) to change featured projects, video chapter times and case study summaries. Use an existing project ID and verify chapter times against the video. See the [preview guide](docs/plans/playable-portfolio.md) for demo controls, rates and testing notes.

## Backend playground

Open **Playground** from the navigation. Send the sample sign-in request, book the sample appointment twice to see a `409`, then create a Checkout session and replay its completion webhook twice to see duplicate handling. **Reset session** restores the initial state. The playground uses a browser-only simulator. Edit the sample payloads and simulated API behavior in [`src/data/backend-playground.ts`](src/data/backend-playground.ts).

### Stripe sandbox

The optional [Cloudflare Worker](worker/stripe-checkout.mjs) creates and checks Stripe test Checkout sessions for one recurring sandbox price. It handles no production subscriptions. The Stripe section appears only when the portfolio build receives the Worker URL.

1. In a Stripe sandbox, create a recurring demo Price and a restricted test key with permission to write and read Checkout Sessions.
2. Deploy `worker/wrangler.jsonc` from the authenticated Cloudflare account with Wrangler 4.36 or later. In the Worker, set `STRIPE_TEST_KEY` as a secret and `STRIPE_TEST_PRICE_ID` to the sandbox Price ID. Keep the key out of the portfolio's build environment.
3. In the portfolio repository's Actions variables, set `STRIPE_DEMO_WORKER` to the Worker's HTTPS origin and run the Pages workflow. For a local build, the equivalent Vite variable is `VITE_STRIPE_DEMO_WORKER`. The Worker permits the origin configured in `PORTFOLIO_ORIGIN`.
