# Kampung glass redesign

Status: **implemented locally, not shipped** (2026-12-16). Slices 1 (Foundation), 2 (Shell), 3 (Bookends), 4 (Work grid), 5 (Background), 6 (Process & testimonials) and 7 (Motion) implemented locally, not committed. Lighthouse mobile after slice 7: 77–78, CLS 0. Slice 6 notes: the step copy in `PROCESS_STEPS` replaces the drafts below; `TESTIMONIALS` is empty, so Kind words is hidden in builds and shows `TESTIMONIAL_DRAFTS` in `npm run dev` only. Slice 3 notes: About and Contact are now separate sections (`PlayableAbout`, `PlayableContact`); Lighthouse mobile 77 before, 78 after, CLS 0. Slice 2 notes: the section map reuses `useSectionNav` (no new scroll-spy hook); tints are applied by `useSectionTint` via `body[data-tint]`; only the wau and ketupat motifs exist so far, the rest are drawn in the slice that uses them. This file is the authoritative copy.

## Outcome

**Problem.** The production homepage (`PlayableHero`) looks flat. It uses a dark-foliage and rice-paper palette, 4px corners and solid Radix panels. The owner wants the layout and design language of the reference video (`References/new_reference.mp4`, 77 s, someone else's portfolio) with colours that are engaging, rounded corners and liquid-glass surfaces. The kampung theme stays.

**What the reference does** (from frames sampled every 2 s; read in full):

| # | Reference pattern | Timestamp |
|---|---|---|
| R1 | Dark, warm gradient bookends (intro and contact) with a faint cultural pattern texture | 0–8 s, 66–77 s |
| R2 | Each section has its own pastel background tint (blush, cream, mint, off-white), crossfading as you scroll | 10–60 s |
| R3 | A fixed top bar: display wordmark, small uppercase tracked nav, round accessibility button | throughout |
| R4 | A sticky left "On this page" card with numbered sections (01–07) and a filled pill for the active one | 10–60 s |
| R5 | Cultural motifs used as UI: a beaded frame on the portrait, a tape-measure stats ruler, cowrie-shell timeline nodes on a braided rope, cowrie connectors in the process flow, cowrie separators in a marquee | 12–50 s |
| R6 | Large rounded white cards with soft shadows. Work cards show a device mockup, a mono category line and an underlined title | 16–22 s |
| R7 | Service tiles flood to deep maroon from the cursor point on hover | 40–46 s |
| R8 | A contextual cursor: a dotted ring plus dot that grows into "GO" or "OPEN" over cards and links | throughout |
| R9 | A floating bottom-right dock: a "Back to top" pill plus a round motif medallion | throughout |
| R10 | Scroll reveals: text fades in from blur | throughout |
| R11 | Pill buttons in the contact section, with a cream primary and translucent secondaries | 66–77 s |
| R12 | A testimonial carousel shown as stacked paper | 60–64 s |

**Acceptance criteria**

1. The homepage uses the new layout shell (R3, R4, R9), section tints (R2) and dusk bookends (R1) in both light and dark mode. *(decided by owner: "change the layout and colours")*
2. Corners are rounded throughout from radius tokens. Nothing interactive keeps a 4px corner. *(decided)*
3. The header, the section map, the dock, filter chips, contact buttons and dialog chrome use liquid glass. Body-copy cards stay opaque so text stays readable. *(decided: "anywhere relevant"; which surfaces are relevant is proposed)*
4. The kampung identity carries the R5 role. Kampung motifs replace the Kenyan ones; nothing is copied from the reference artwork. *(decided)*
5. Every text and background pair passes WCAG AA, including text on glass over the busiest backdrop. Reduced motion and reduced transparency are honoured. *(inferred: existing site guarantees)*
6. `npm run build` passes, and the production `/` route still has no Three.js in its bundle. *(inferred: current production constraint)*

## Approach

### Palette: "Senja Kampung" (kampung at dusk)

Every colour is named after something in a kampung, so the theme stays tied to place rather than being a generic accent. Values are starting points; the contrast check in the Verification section can adjust them.

| Token | Name | Value | Role |
|---|---|---|---|
| `--manggis-900` | Mangosteen rind | `#2b0f2e` | Bookend base, ink on tints, dark-mode surface |
| `--manggis-700` | | `#5a1a4f` | Active TOC pill text, hover flood (R7) |
| `--senja-500` | Sunset ember | `#e2552d` | Bookend gradient glow, focus ring on dark |
| `--pelita-400` | Oil-lamp gold | `#f5b53d` | Primary CTA fill on dark, "now" badges, glow |
| `--kunyit-300` | Turmeric | `#ffd75e` | The stats ruler (R5) and highlights |
| `--pandan-600` | Pandan leaf | `#1f7a55` | Process and stack accents, the "how I build" panel |
| `--bunga-raya-500` | Hibiscus | `#d63a6a` | Links, the active TOC marker, the medallion badge |
| `--santan-50` | Coconut cream | `#fbf5e9` | Base page and card fill |

Section tints (light / dark):

| Section | Tint (light) | Tint (dark) |
|---|---|---|
| Hero and Contact (bookends) | radial `--senja-500` → `--manggis-900` | same, at lower brightness |
| Selected work `#projects` | santan `#fbf5e9` | `#241a22` |
| Backend lab | pandan mist `#dff3e8` | `#13261e` |
| How I build `#process` | warm santan `#f7efe0` | `#241d19` |
| Experience `#experience` | kunyit cream `#fff3d6` | `#2a2114` |
| About `#about` | bunga raya blush `#fbe1ea` | `#2c1620` |
| Kind words `#testimonials` | pandan mist `#dff3e8` | `#13261e` |

### Kampung motifs in the R5 role

| Reference motif | Kampung replacement | Where |
|---|---|---|
| Kenyan zigzag texture | Songket diamond lattice as an SVG pattern at about 6% opacity | Bookends |
| Beaded portrait frame | Woven ketupat (palm-leaf) ring around the portrait | About |
| Tape-measure stats | A bamboo ruler (*pembaris buluh*) in turmeric, with stat ticks | About |
| Cowrie nodes on a braided rope | Ketupat nodes on an ijuk (coconut-fibre) rope | Experience timeline & How I build process flow |
| Cowrie marquee separators | Awan larat (carved cloud scroll) glyphs | Stack marquee |
| Cowrie medallion in the dock | Wau (kite) medallion, reusing the geometry in `src/scene/wau.ts` as a 2D SVG | Dock |

Each motif is drawn once as an inline SVG component in a new `src/components/motifs/` folder. No raster images, and no artwork is lifted from the reference.

### Type

- Headings and UI use **Plus Jakarta Sans Variable** (`@fontsource-variable/plus-jakarta-sans`). It is a Nusantara-designed, rounded geometric sans, close to the reference's friendly bold headings.
- Meta labels (dates, "WEB APP · UNITY", step numbers) keep **IBM Plex Mono**, already installed.
- The wordmark uses **Fraunces** soft italic, self-hosted. It stands in for the reference's decorative wordmark.
- IBM Plex Sans is removed once no rule uses it.

### Liquid glass

- One utility, `.glass`, in `src/styles/glass.css`, with `--glass-tint` and `--glass-blur` variables.
- **Fill:** translucent tint, `backdrop-filter: blur(18px) saturate(160%)`.
- **Light:** a 1px inner highlight border (`inset 0 1px 0 rgb(255 255 255 / .55)`) plus a top-left specular gradient.
- **Depth:** a soft long shadow.
- **Fallbacks:**
  - `@supports not (backdrop-filter: blur(1px))` swaps to an opaque fill.
  - `@media (prefers-reduced-transparency: reduce)` does the same.
  - Dark mode lowers the highlight and raises the tint opacity.
- **Applied to:** the header bar, the TOC card, the dock, filter chips, contact pills, `ProjectModal` chrome and the hero's featured-story controls.
- **Not applied to:** project cards, timeline entries and prose. Those use opaque `--santan-50` cards with a soft shadow (R6) for readability.
- The Chromium-only SVG displacement "refraction" filter is left out. It costs performance and only works in one engine.

### Shape and radius

- Tokens: `--r-sm: 10px`, `--r-md: 16px`, `--r-lg: 24px`, `--r-xl: 32px`, `--r-pill: 999px`.
- Radix `Theme` radius becomes `"large"`, and `panelBackground` becomes `"translucent"`.
- Buttons and chips use the pill radius, cards `--r-lg`, and media inside cards `--r-md`.

### Layout shell (R3, R4, R9)

- **Header:** full-width glass bar. Fraunces wordmark on the left. Uppercase tracked nav on the right (Work · Process · Experience · About · Résumé · Contact). The theme toggle becomes a round glass icon button.
- **Section map:** a `SectionMap` card, sticky on the left at ≥1100px. It lists 01 Featured, 02 Selected work, 03 Backend lab, 04 How I build, 05 Experience, 06 About, 07 Kind words, 08 Contact. The active item gets a hibiscus-tinted pill.
  - It reuses the IntersectionObserver scroll-spy logic in `DocsShell`, extracted into a `useScrollSpy` hook.
  - Below 1100px it collapses into a horizontally scrolling glass chip strip under the header.
- **Section tints:** each section sets `data-tint`. A `useSectionTint` hook writes the active tint to a `--page-tint` variable on `<body>`, which has `transition: background-color 600ms`. There is no transition under reduced motion.
- **Dock:** a fixed bottom-right `BackToTop`, made of a glass "Back to top" pill plus the wau medallion. It appears after one viewport of scroll.
- **Content width:** stays 1200px. With the section map, content gets `margin-inline-start: 260px` at ≥1100px.

### Section-by-section

- **Hero** (`PlayableHero.tsx:205`, `playableHero.css`): dusk bookend with the songket texture. The statement headline follows R1 (bold lead clause, lighter tail). `YardHorizon` stays as the silhouette along the bottom, recoloured to manggis. The featured-story stage becomes a `--r-xl` card with glass controls.
- **Selected work** (`PlayableCatalogue.tsx:236`, `playableCatalogue.css`):
  - The default view changes from ruled rows to a two-column card grid (R6). Each card has a poster or device frame on top, a mono category line, an underlined title and the tagline.
  - The archive view keeps ruled rows inside one rounded card, because a grid of 60+ items scans worse.
  - Filters become glass pill chips.
- **Backend lab** (`BackendPlayground`): pandan tint. Panels get `--r-lg`, and the event-flow arrows get ketupat connectors (R5).
- **How I build** (`#process`, new `HowIBuild` component + `PROCESS_STEPS` in `src/data/portfolio.ts`): warm santan tint, horizontal 4-step flow linked by ketupat connectors (R5), stacking vertically on mobile. Plain, direct copy grounded in Azrin's actual workflow:
  1. **01 · Scope the real problem** — "Before opening Unity or writing a migration, I want to know who's using it, what's broken today, and what actually needs to ship in v1. Half the bugs I've avoided were caught in a 20-minute chat."
  2. **02 · Prototype early, test on real devices** — "I get a rough build running fast—on an actual Android phone, a school Chromebook, or a staging API—so we're looking at something clickable instead of guessing from slides."
  3. **03 · Build clean, wire the boring parts** — "Auth, Stripe webhooks, offline caching, signed APKs, database indexes—the unglamorous stuff is what keeps an app alive after launch. I write it so the next dev doesn't hate me."
  4. **04 · Ship, hand over, stay reachable** — "Whether it's Play Store release keys, a Laravel deploy on cPanel, or a short handover doc for your team, I leave it running and don't disappear the day after invoice."
- **Experience** (`PlayableBackground.tsx:22`): rope timeline (R5). Each role gets a ketupat node with a mono date range and a "NOW" badge, then the title and company, then bullets in a right column, matching the three-column rhythm at 24–34 s. It is a single column on mobile.
- **About** (`PlayableBackground.tsx:76`): blush tint, the portrait in a ketupat ring, the bamboo stats ruler, and a "Worked across" strip like the industries row at 18 s.
- **Skills/stack** (inside PlayableBackground): tiles with the R7 hover flood (manggis, radial from the pointer via a CSS `--x`/`--y` set on `pointermove`), plus a stack marquee separated by awan larat glyphs. Under reduced motion the marquee is static.
- **Kind words** (`#testimonials`, new `TestimonialsStack` component + `TESTIMONIALS` in `src/data/portfolio.ts`): pandan mist tint, R12 stacked-paper carousel (`--santan-50` rounded cards with soft rotated back layers, glass prev/next pills, keyboard arrow support, static card swap under reduced motion). Starter drafts grounded in Azrin's three real work contexts—**must be approved or swapped with real quotes & names before shipping to `main`**:
  1. *"Azrin didn't just hand over a Unity build and call it a day. When our test tablets lagged on the Malay voice-over scenes, he stripped it down, made it work offline, and got the APK ready before the school term started."* — `[Name · Role, Hanana Academy]`
  2. *"We already had a Laravel web system and needed a mobile app without rebuilding everything from scratch. He wired the REST API cleanly, handled the admin roles properly, and actually flagged edge cases we hadn't thought of."* — `[Name · Project Lead, IKTISASS]`
  3. *"Most devs we talked to either knew Unity or knew backend, not both. Azrin built the 3D lab activities and the PHP progress tracking together, which saved us weeks of back-and-forth."* — `[Name · Client / Researcher, Techies Inc]`
- **Contact** (`PlayableContact`): the dusk bookend again. Headline in the R11 shape: **"If you wanna talk business, let's talk."** (bold lead clause, lighter/accented tail). Pelita-gold primary pill and glass secondary pills.

### Motion and interaction (R8, R10)

- **Scroll reveals:** `[data-reveal]` elements start at `opacity:0; filter:blur(8px); translate: 0 12px`. A single shared IntersectionObserver adds `.is-in`. All of it is inside `prefers-reduced-motion: no-preference`, so content is visible without JS or motion.
- **Contextual cursor:** a `KampungCursor` component, active only under `(pointer: fine)` with motion allowed.
  - It draws a dotted ring plus dot, and grows to show "LIHAT"/"VIEW" over `[data-cursor="view"]` cards and "BUKA"/"OPEN" over external links.
  - The native cursor stays (no `cursor:none`), so there is no accessibility regression.
  - It ships in the last slice and can be dropped without affecting anything else.

### Delivery slices (each ships on its own)

1. **Foundation:** tokens, fonts, `.glass`, radius tokens, the Radix `SiteTheme` change, and recolouring the existing sections to the new palette without changing layout. Also update `DESIGN.md`.
2. **Shell:** the glass header, `SectionMap` and `useScrollSpy`, section tints, the dock with the wau medallion, and the `motifs/` SVGs.
3. **Bookends:** the hero and contact dusk treatment, songket texture, "If you wanna talk business, let's talk." headline, and pill CTAs.
4. **Work grid:** the catalogue card grid and glass filter chips.
5. **Background:** the rope timeline, the ketupat portrait, the bamboo ruler, skill tiles with the flood hover, and the marquee.
6. **Process & testimonials:** `PROCESS_STEPS` and `TESTIMONIALS` in `src/data/portfolio.ts`, the `HowIBuild` ketupat-linked flow (R5), and the `TestimonialsStack` stacked-paper carousel (R12).
7. **Motion:** scroll reveals and the contextual cursor.

## Decisions

| Question | Choice | Who / when | Evidence | Would flip if |
|---|---|---|---|---|
| Reverse DESIGN.md's anti-slop bans (glass, pills, gradient chrome, entrance keyframes)? | Yes. Rewrite those rules into scoped rules: glass only on chrome, gradients only on bookends, reveals only under no-preference | Owner, 2026-12-16 (the request asks for exactly these) | `DESIGN.md:35` bans all four | — |
| Keep "no hover scale"? | Keep. The R7 flood replaces scale | Proposed | The reference uses a fill, not a scale | Owner asks for scale |
| Pages in scope | Production `/` only for now. Pages with their own tokens (`/hire/`, the dev-only 3D menu sheet, `?view=classic`) stay unchanged | Owner, 2026-12-16 | `playableHire.css`, `kampungMenu.css` and `DocsShell` each define their own tokens | Owner asks to restyle `/hire/` in a follow-up pass |
| Add testimonials (R12) and a "How I build" process section (R5)? | Yes. Add both with grounded, human copy drafted from Azrin's real projects; testimonials carry placeholder attributions until real names/approvals are filled in | Owner, 2026-12-16 | `portfolio.ts` gains `PROCESS_STEPS` and `TESTIMONIALS` | Owner edits the draft copy or swaps in real client messages |
| Contact headline | "If you wanna talk business, let's talk." | Owner, 2026-12-16 | Matches R11's two-clause headline shape | — |
| Display font | Plus Jakarta Sans plus Fraunces wordmark | Proposed | Both are on Fontsource, self-hostable, and keep the no-Google-Fonts rule | Owner prefers another face |
| Dark mode | Keep the toggle. Every tint has a night variant | Inferred | `useTheme.ts` persists a choice | — |

**Unverified assumptions**

- AA contrast for `--bunga-raya-500` text on `#fbe1ea` is not checked yet. If it fails, the text colour darkens to `--manggis-700`.
- `backdrop-filter` cost over the hero video on low-end Android is not measured. Slice 3 includes a check.

## Boundaries

- The Three.js kampung scenes (`src/scene/*`) are not touched. They stay dev-only, and their paper-sheet styling stays as is.
- No copy rewrite on existing project descriptions or experience entries. New copy is limited to section headings, the contact headline, the 4 "How I build" steps, and the 3 starter testimonials.
- Testimonial attributions remain placeholders until Azrin replaces them with real names and approved quotes (or removes any slot he doesn't want live).
- No new runtime dependencies besides the two font packages: no animation library, cursor library or Tailwind.

## Verification

| Criterion | Check | Establishes |
|---|---|---|
| 1, 2 | `npm run dev`. Scroll `/` in light and dark mode at 1440px and 390px. Tints crossfade per section, the section map highlights the right item, no corner is under 10px, and nothing scrolls horizontally | Local behaviour |
| 3 | DevTools → Rendering → emulate `prefers-reduced-transparency: reduce`: glass surfaces become opaque. In Firefox with `layout.css.backdrop-filter.enabled=false`: the fallback is opaque | Fallbacks |
| 5 | Run axe DevTools on `/` in both themes: 0 contrast violations. Read header and chip text with the hero video playing behind them. With reduced motion emulated: no reveal, marquee or cursor animation, and all content visible on load | Accessibility |
| 6 | `npm run build`, then check that `dist/assets/*.js` for `/` has no `three` chunk loaded eagerly (the `rollup-plugin-visualizer` report or a `grep -l "WebGLRenderer"` on the entry chunk) | Production bundle |
| Perf | Lighthouse mobile on `npm run preview:candidate` before and after slice 3. Performance score drops by no more than 5 points, and CLS stays under 0.1 | Glass and bookend cost |
| Copy | Before merging Slice 6 to `main`, confirm all testimonial names/quotes are real and approved (no `[Name · Role]` placeholders shipped publicly) | Authenticity |
| Done | Each slice is merged to `main` and checked live on the GitHub Pages URL | Live |

## Docs

`DESIGN.md` is rewritten in slice 1: palette, type, the anti-slop rules (see Decisions) and the "Playable homepage" section, which is already out of date because it calls `?view=playable` a dev route. `docs/plans/portfolio-redesign.md` is marked superseded.

## Recovery

All changes are CSS and components with no data migration. Each slice is a separate PR, so reverting one PR restores the previous look.
