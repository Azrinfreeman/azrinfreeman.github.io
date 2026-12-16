> Superseded by [kampung-glass-redesign.md](kampung-glass-redesign.md) (2026-12-16).

# Portfolio redesign: type, colour, copy, layout and motion

Goal: remove the "AI-made" look (Fraunces + DM Sans, cream/peach blobs, pill chrome, templated copy) and add restrained, purposeful motion. Every real fact, URL, rate and disclosure stays as it is.

Status: **planned, not started.** Work on a branch (`redesign/de-slop`), not `main`.

## Decisions (confirmed 2026-12-02)

| Area | Decision |
| --- | --- |
| Palette | Petrol teal on cool paper; slate dark mode |
| Type | Archivo (semi-expanded, headings) + IBM Plex Sans (body/UI) + IBM Plex Mono (code only) |
| Motion | Restrained: one hero entrance + responsive feedback on controls. No scroll-triggered reveals, tilt, spotlight or count-up numbers |
| Personal | A real photo of Azrin (to be supplied) in a new About/contact band |

## Review of the previous plan (what changed and why)

The audit in the earlier plan checked out against the code: both `avoid-ai-design-ignore` comments (`index.html:32`, `HeroShowreel.tsx:44`), the Fraunces/DM Sans load, the hero blobs, the `rotate(1.25deg)` reel, `999px` pills, 20–26px radii, 8 of 12 titles in `Name — Descriptor` form, and the category counts (mobile 4, backend 1, edtech 3, tools 4). These corrections apply:

1. **Banned word in the planned copy.** "I work directly with *founders*…" matches `/founder/` in `BANNED_PATTERNS` (`scripts/sync-github.mjs:73`). That copy has been replaced.
2. **Cobalt-on-grey was too generic.** It avoided the second-order AI tells but landed on the plainest corporate default. Petrol teal (hue 184°) stays clear of emerald (SD8) and violet (C1) and gives the site a recognisable colour.
3. **Dialog exit animation could not run.** `App.tsx` unmounts `<ProjectModal>` as soon as `selectedProject` is `null`, so a CSS exit transition never plays. The modal needs a short `closing` state before unmount.
4. **The headline crossfade would shift the layout.** The three audience headlines differ in length. Stack them in one grid cell so the block keeps the height of the tallest, then crossfade, with no reflow and no CLS.
5. **Removing title descriptors loses information.** "Hujan" or "Appointly" alone says nothing. Show the descriptor as a separate one-line tagline under the title instead of an em-dash suffix.
6. **The projects layout must survive filtering and the planned Games category** (`docs/plans/independent-games.md`). Four fixed sub-sections break when a filter leaves one item. The layout now follows a rule (see Layout).
7. **Smaller copy fixes.** "built to ship" and "Start a conversation" are filler, and both have been rewritten. Keep the voice first person and specific.
8. **Additions.** Self-hosted fonts, first-visit theme from `prefers-color-scheme`, a `theme-color` meta, a photo band and a visual checkpoint after stage 1.

## 1. Design tokens

### Colour (verified WCAG 2.x contrast)

| Role | Token | Light | Dark | Contrast |
| --- | --- | --- | --- | --- |
| Canvas | `--bg-canvas` | `#F3F5F5` | `#12191B` | — |
| Surface | `--bg-surface` | `#FFFFFF` | `#1A2326` | — |
| Recessed/tint | `--bg-elevated` | `#E7EDED` | `#222D31` | — |
| Hairline | `--border-subtle` | `#D2DCDC` | `#2D3B3F` | decorative |
| Control outline | `--border-control` | `#6A7B7C` | `#788E92` | 4.05 / 4.64 (≥3:1) |
| Text | `--text-primary` | `#121A1B` | `#E8F0F0` | 16.14 / 15.38 |
| Supporting text | `--text-secondary` | `#465557` | `#A2B4B6` | 7.11 / 8.25 (6.55 on elevated) |
| Accent fill | `--accent-fill` | `#0E5A60` | `#5DBEC3` | — |
| Accent hover | `--accent-hover` | `#0A474C` | `#7FCDD1` | — |
| On accent | `--accent-on` | `#FFFFFF` | `#08191B` | 7.92 / 8.26 |
| Links, focus | `--accent-text` | `#0B5258` | `#80D0D4` | 8.12 / 10.07 |
| Status OK | `--status-ok-*` | `#1B5330` on `#E3F2E8` | `#A7E3BC` on `#193224` | 7.79 / 9.43 |
| Status error | `--status-error-*` | `#8C2318` on `#FCE8E6` | `#F9BEB8` on `#3F1D1B` | 7.52 / 9.33 |

- Roughly 65% canvas, 25% surface, 10% accent. The accent marks only primary actions, active tabs, links and focus.
- Delete `--hero-peach/pink/lavender`, `.hero-section::before` and the warm `--shadow-reel`. Use a 1px hairline plus a neutral shadow on the reel instead.
- Status OK stays green with a text label, so it never relies on hue alone next to the teal.
- `public/favicon.svg` → `#0E5A60` / `#FFFFFF`. Add `<meta name="theme-color">` for both schemes.

### Type

- **Archivo** variable (`wdth` ~112, `wght` 600–700) for `h1–h3`, prices and the wordmark. Tracking `-0.02em`, sentence case and solid ink: no italic or colour-accented words.
- **IBM Plex Sans** 400/500/600 for body text, labels and controls. Use `tabular-nums` for RM/USD.
- **IBM Plex Mono** 400/500 only for HTTP routes, JSON and release tags, at 14px or larger.
- Self-host with Fontsource (variable packages where available) instead of Google Fonts. That removes the third-party request and the `preconnect`s. Preload only the heading font. Confirm the exact package names at install time.
- Remove the `T2` and `SD5` ignore comments. Change `AudiencePreset.headline` in `src/types.ts` to a plain `string`.

### Shape and spacing

- Radius: 6px controls/inputs/buttons, 10px panels, media and dialog. No `999px` except the theme switch thumb.
- Containers: `.page-width` 78rem (hero, projects), `.page-width-narrow` 68rem (playground, services, process). Estimator stays a full-bleed tinted band.
- No dashed dividers and no tilt.

### Motion tokens

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--dur-fast: 140ms; --dur-base: 220ms; --dur-slow: 520ms;
```

Under `prefers-reduced-motion: reduce`, all motion becomes an opacity fade of 150ms or less, and the hero entrance is skipped.

## 2. Copy

Rules: first person, concrete nouns (frameworks, stores, payment flows), no `Name — Descriptor` titles, no mid-sentence em dashes, sentence case everywhere, and no "clean", "showcase", "seamless" or "tactile visual reinforcement". Check every change against `BANNED_PATTERNS`.

| Surface | Now | New |
| --- | --- | --- |
| Hero H1 (client) | Mobile apps and *backend* APIs | Flutter apps and Laravel APIs, from first build to store release |
| Hero sub (client) | I build Flutter apps, Laravel APIs and custom web or desktop tools. | I build mobile apps, Stripe billing and desktop tools for small businesses, and fix Play Store and App Store releases that got stuck. |
| Audience tabs | Browse by interest · Business / Freelance Client · PhD / EdTech Researcher · Hiring Manager | (no label) Clients · Researchers · Hiring |
| Project titles | `Hopboard — Encrypted Wi-Fi Clipboard` | Title `Hopboard`, tagline `Encrypted clipboard between PC and phone over Wi-Fi` (same pattern for all 8) |
| Problem fields | 5× "X usually forces/locks you behind Y" | Varied, first person, says why it was built (e.g. Hopboard: "I wanted to send links and OTPs between my PC and phone without a cloud account.") |
| BetterNotes solution | multi-window desktop windows | separate movable note windows on Windows |
| Projects H2 | Selected work | Projects and demos |
| Modal H3 | Engineering highlights | How it works |
| Theme switch | Cocoa | Dark mode |
| Process steps | Written Scope & Fixed Quote / … | Agree on scope and price · First working build · Walkthrough before final payment · Source code and handover |
| Contact H2 | Get in touch | Tell me what you're building |
| `<title>` | Azrin Amran — Software Developer \| … | Azrin Amran, software developer: Flutter, Laravel and Unity |
| Education | `… — UTeM (2018–2022)` | `…, UTeM, 2018–2022` |

Files: `src/data/portfolio.ts`, `src/data/overrides.ts` (merged at runtime, so no sync is needed), `index.html` meta.

## 3. Layout

```text
Header   wordmark · flat nav links with active underline · Dark mode switch · Estimate (primary)
Hero     5fr: audience tabs → H1 → sub → 3 facts → CTA pair
         7fr: straight reel stage (10px radius, no tilt or blobs) + reel tabs under it
Projects filter tabs with counts (All · Mobile · Backend · EdTech · Tools · Games later)
         rule: items with poster/video → media grid (first item spans 2 cols on lg when ≥3 media items)
               items without media → compact ledger rows (icon 40px, title, tagline, links)
         commercial work band (IKTISASS, Hanana Academy) only under "All"
Playground (narrow) step bar: 1 Sign in · 2 Book slot · 3 Checkout · 4 Webhook; request | response
Services   (narrow) ruled rate sheet, right-aligned tabular RM/USD
Estimator  full-bleed tint, form 1.15fr | sticky quote 0.85fr
Process    (narrow) ruled steps 0.9fr | stack 2×2 1.1fr
About      NEW: photo (4:5, 10px radius) + 3-line bio + location/timezone + relocation note
Footer     WhatsApp · Email · Copy · GitHub · LinkedIn · education line
```

- The ledger fixes BetterNotes (an 80px icon stretched into 16:9) and the text-only Hujan/Appointly cards.
- Playground webhook log: columns (type, id, session) instead of `·`-joined strings.
- About band photo: `public/media/azrin.webp` (1200px+ source, exported at about 800×1000 WebP with explicit `width`/`height`). Until the file is supplied, the band renders without the image.

## 4. Motion (restrained)

| # | Where | What | Values |
| --- | --- | --- | --- |
| 1 | Hero, first load only | H1 → sub/CTAs → reel stage, staggered | H1 `translateY(14px)→0` + fade 460ms; text +70ms; reel `clip-path: inset(0 0 10% 0 round 10px)→inset(0 round 10px)` + `scale(.985→1)` 520ms at +110ms. Never blocks input. |
| 2 | Audience and reel tabs | Sliding active underline; headline crossfade | indicator `transform` 240ms `--ease-in-out` (measured offset/width); headlines stacked in one grid cell, opacity 200ms |
| 3 | Project dialog | Enter and exit | `@starting-style` from `opacity:0; scale(.97) translateY(8px)`, 220ms; backdrop fade 200ms; exit mirrors at 160ms via a `closing` state that unmounts on `transitionend` (fallback timeout 250ms); gallery swaps fade 180ms |
| 4 | Playground | Each response visibly lands, even a repeated 409 | key the response by request count; `opacity .45→1`, `translateY(4px)→0`, 200ms; step done states fade 180ms |
| 5 | Estimator / footer | Price settles; brief expands; copy confirms | price `opacity .55→1` + `translateY(3px)` 180ms (no ticker); `<details>` via `grid-template-rows 0fr→1fr` 220ms; "Copied" label swap 160ms |
| 6 | Global controls | Press and hover feedback | `:active { scale(.97) }` 140ms; media zoom `scale(1.025)` inside the frame 280ms and border tint, only in `@media (hover:hover) and (pointer:fine)`; theme thumb slide 200ms. Remove the `translateY(-4px)` card lift. |

Rejected: scroll-triggered fade-ups (M1), number tickers (M5), cursor spotlight/tilt (K10), floating blobs, bouncy nav. Opt-in extras for later, not in this plan: View Transitions card→dialog morph, playground request "flight".

No new animation dependency. Everything uses CSS plus small React state.

## 5. Stages

- [ ] **1. Tokens, fonts and shell.** Add Fontsource packages; rewrite `src/index.css` (tokens, radii, containers, motion tokens, reduced-motion); update the `index.html` font/meta/theme script (default from `prefers-color-scheme` when nothing is stored); `favicon.svg`; `DESIGN.md`. **Checkpoint:** screenshots of the current layout in both themes at 1440 and 375 for your approval before layout work.
- [ ] **2. Copy and types.** `headline: string`; rewrite `portfolio.ts` and `overrides.ts`; add taglines.
- [ ] **3. Header and hero.** `Navbar.tsx`, `HeroShowreel.tsx` (5/7 grid, tabs with indicator, stacked headlines, entrance motion; remove the ignore comment).
- [ ] **4. Projects and dialog.** `ProjectShowcase.tsx` (media grid and ledger rule, commercial band), `ProjectCardVisual.tsx`, `ProjectModal.tsx` + `App.tsx` closing state, `LiveProjectDemo.tsx`.
- [ ] **5. Remaining sections and About.** `BackendPlayground.tsx` (step bar, keyed response, log columns), `StripeSandbox.tsx`, `ServicesSection.tsx`, `ScopeEstimator.tsx`, `ProcessAndStack.tsx`, new `AboutBand.tsx`, `ContactFooter.tsx`.
- [ ] **6. Verify** (below), then open a PR.

## 6. Verification (expected results)

- [ ] `npm run build` exits 0.
- [ ] `detect.mjs index.html src/` (avoid-ai-design) reports 0 findings, and `grep -rn "avoid-ai-design-ignore" index.html src` prints nothing.
- [ ] Running the 6 `BANNED_PATTERNS` regexes over `src/data/*.ts` and `index.html` finds no matches. Run `grep -n "—" src/data/*.ts index.html` and confirm no title or sentence uses an em dash.
- [ ] Rendered check at 1440/768/375px in light and dark: no horizontal scroll; hero height is stable when switching audience; ledger and grid look right under every filter, including Backend (1 item).
- [ ] Keyboard: visible focus everywhere; dialog traps focus, Esc closes with the exit animation, and focus returns to the card.
- [ ] `prefers-reduced-motion: reduce`: no hero entrance, only fades of 150ms or less.
- [ ] Playground: the 4-step flow works, and a repeated booking shows a 409 with a visible response pulse.
- [ ] Lighthouse: CLS < 0.05; no third-party font requests.
