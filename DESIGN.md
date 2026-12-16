# Design system

Implemented with **Radix UI Themes (`@radix-ui/themes`)** and **`@radix-ui/react-icons`**, documented in `docs/plans/radix-themes-revamp.md`.

## Homepage look: Senja Kampung

The production homepage (`/`, `PlayableHero`) uses the "kampung at dusk" look from
[the glass redesign plan](docs/plans/kampung-glass-redesign.md). It is implemented in
`src/styles/senja.css` and `src/styles/glass.css`, scoped to `html[data-look="senja"]`,
which `PlayableHero` sets while mounted. `/hire/`, `?view=classic` and the Kampung
viewer keep the teal and sage system described under "Theme & Colour".

- **Palette:** mangosteen `#2b0f2e`, sunset ember `#e2552d`, oil-lamp gold `#f5b53d`,
  turmeric `#ffd75e`, pandan `#1f7a55`, hibiscus `#d63a6a`, coconut cream `#fbf5e9`.
  The action colour is deep hibiscus `#a91f4c` in daylight and oil-lamp gold at dusk.
- **Radix:** crimson accent by day, amber at dusk, mauve gray, `radius="large"`,
  translucent panels, with surface and accent overrides in `senja.css`.
- **Type:** Plus Jakarta Sans Variable for UI and headings, Fraunces italic for the
  wordmark and headline ampersand, IBM Plex Mono for code. Self-hosted.
- **Shape:** `--r-sm` 10px, `--r-md` 16px, `--r-lg` 24px, `--r-xl` 32px, `--r-pill`.
  Buttons and chips are pills, media is 16px or more.
- **Glass:** use the `.glass` class on chrome only (header, menus, chips, docks, dialog
  controls). Prose and project content stay on opaque surfaces. It turns opaque without
  `backdrop-filter` or under `prefers-reduced-transparency`.
- **Shell** (`src/styles/shell.css`): glass header, a sticky "On this page" map from
  1100 px (`SectionMap`), header nav as scrolling chips below 1080 px, per-section page
  tints on `<body>`, and a wau back-to-top dock that hides while a demo is open.
- **Bookends** (`src/styles/bookends.css`): the hero and contact section are dusk
  gradients with a faint songket lattice in both themes. Keep the lightest gradient stop
  dark enough for `#f5b53d` text to reach 4.5:1.
- **Projects** (`src/styles/cards.css`): selected work is opaque 24px-radius cards, with
  the first one full width and the rest in two columns from 700 px. The archive keeps
  ruled rows inside one card. Filters are glass pill chips. This replaces the selected
  work row layout described under "Playable homepage".
- **Process and Kind words** (`process.css`): How I build is four steps joined by the ijuk rope, vertical on mobile. Kind words is a stacked-paper carousel that renders only when `TESTIMONIALS` has approved quotes; drafts appear in dev only.
- **Motion** (`motion.css`): elements that start below the screen fade in from a blur once (`useScrollReveal`); `KampungCursor` adds a dotted ring with LIHAT/BUKA labels for mouse users. Both are off under reduced motion, and the native cursor stays.
- **Background** (`src/styles/background.css`): experience hangs on an ijuk rope with
  ketupat nodes, three columns where there is room. Skills are tiles that flood from the
  pointer on hover, followed by a tool marquee with a pause button (static under reduced
  motion). About has a woven portrait ring and a bamboo ruler whose stats are computed
  from the portfolio data. This replaces the experience and closing-portrait layout
  described under "Playable homepage".
- **Gradients** belong to the hero and contact bookends. **Scroll reveals** run only
  under `prefers-reduced-motion: no-preference`. No hover scale on cards.

## Theme & Colour

Used by `/hire/` and `?view=classic`. Configured in `src/components/SiteTheme.tsx`:

```tsx
<Theme
  accentColor="teal"
  grayColor="sage"
  radius="medium"
  scaling="100%"
  panelBackground="solid"
>
```

- `accentColor="teal"` and `grayColor="sage"` use the built-in Radix Colors scales for light and dark appearances (`panelBackground="solid"` avoids translucent/frosted panels).
- `appearance` is omitted so `<Theme>` inherits `.dark` / `.light` from `<html>` automatically.
- Semantic status badges (`green` / `red`) always pair colour with explicit HTTP status text.

## Type

Configured on `.radix-themes` in `src/index.css`:

- **IBM Plex Sans Variable** (`--default-font-family` and `--heading-font-family`) for body copy, headings, labels, and controls. `tabular-nums` is applied on RM/USD rates and estimator outputs.
- **IBM Plex Mono** (`--code-font-family`) for HTTP routes, JSON payloads, and webhook logs.
- Self-hosted via Fontsource; no third-party font requests.

## Layout & Components

- **Docs Shell (`src/components/DocsShell.tsx`):** `56px` sticky top bar, `240px` sticky left sidebar (`md+`) with scroll-spy (`ScrollArea` + `Button`) collapsing to a Radix `Dialog` menu on mobile, and a `Container size="4"` content column.
- **Stock Radix Primitives & Components:** `Box`, `Flex`, `Grid`, `Section`, `Container`, `Separator`, `Card`, `Inset`, `AspectRatio`, `Tabs`, `SegmentedControl`, `Select`, `RadioCards`, `TextArea`, `DataList`, `Table`, `Callout`, `Dialog`, `Avatar`, `Badge`, `Code`, `Button`, `IconButton`, and `Link`.
- **Anti-slop rules:** No Tailwind utility clutter and no hover scale transforms on cards. Outside the Senja homepage look: no glassmorphism, no pill buttons, no gradient chrome and no decorative entrance keyframes.

## Dark / Light Mode Persistence

`index.html` and `hire/index.html` set `.dark` or `.light` and `colorScheme` on `<html>` from `localStorage.theme` when present, otherwise from `prefers-color-scheme`. Both entry points share `src/hooks/useTheme.ts`, keeping theme preference and `<meta name="theme-color">` synchronized across `/` and `/hire/`.

## Local Kampung viewer

The review layout keeps the 3D scene between two solid control bars. The bars
use IBM Plex Sans, dark foliage green (`#212c25`), warm off-white text
(`#f1eedb`), muted borders (`#687361`), and a pelita amber selection
(`#ecc27b`). Controls have 4 px corners and at least 44 px height. On narrow
screens the five camera stops wrap into two rows and the still/3D switch
floats over the yard. Sign boards are lettered in code with IBM Plex Sans on
pale timber. Frame and triangle counts appear only with `&stats` in the URL. Day, Petang and Night
share the same controls and framing. Pale blue daylight, copper evening
light and warm pelita against a blue-grey night sky give each preset a
distinct look. See the
local review plan.

The portfolio menu uses the same viewer palette. The desktop layout puts
the name and ruled section list beside the yard. On narrow screens the
scene sits above the main section buttons and the résumé and Classic View
links stay with the name. Landmark labels use the pelita amber as a
border. The content drawer inherits the Radix portfolio theme.

## Playable homepage

Production serves `PlayableHero` at `/` (`/?view=playable` in development). Colours,
type and radii come from the Senja look above; the foliage, teal and Plex Sans values
mentioned below now apply only to `/hire/`. The layout notes still hold.
Use an 8 px spacing rhythm, 44 px targets and a single expandable stage
beside the introduction. The landscape marks the transition to the Radix
catalogue. See the [playable portfolio plan](docs/plans/playable-portfolio.md).

The opening headline pairs a Georgia ampersand with IBM Plex Sans. The
ampersand connects the two roles and picks up the colour of the sun.
The [village illustration](src/components/YardHorizon.tsx) uses separate
SVG layers. Allow 640 ms for sunrise or sunset and 240 ms for scene
selection. Reduced motion skips both transitions. Reserve the bottom of
the hero for the landscape so it stays clear of the project actions.

Selected work pairs one large image with three supporting entries at
1000 px and above. Narrow screens use one column. The full archive uses
ruled rows and 164 px thumbnails on desktop. Phones use a single filter
menu. Keep the archive switch beside the title and the active player
above the results so changing filters preserves gameplay.

Case studies keep the title and close control visible as the content
scrolls. The engineering shortcut and chapter buttons use the existing
Radix accent, amber at dusk and teal in daylight. The replay diagram shows checkout, deliveries and access
in reading order. Below 761 px it stacks vertically. Text explains the
outcome even when motion is disabled.

The playable experience section uses the catalogue’s 1200 px measure,
IBM Plex Sans and thin rules. Work history takes the wider column. Skills
and education follow the roles at 850 px and below. The closing portrait
and contact section uses foliage green with rice-paper text and an amber
email link in both themes. In the optional tour, amber connects the
focused menu item to its landmark. Lighting changes stay inside the yard.

The timeline follows the backend replay. Use one continuous rule, a
date above each employer and a public project thumbnail below the role.
Keep private contract details in a separate disclosure. The closing
landscape stays moonlit in both themes. Its windows brighten on email
hover or keyboard focus. Keep the landscape below the links on both pages.

The preview keeps one header for section navigation and returning to the
tour. It uses a single row from 1080 px and two rows below that width.
Keep section targets clear of the header. During a demo or at heights
up to 500 px, let the header scroll away to leave room for the content.
Mark the current section with an accent underline and `aria-current`.
Allow 180 ms for the underline and 260 ms for the inline player to
appear. Skip both animations for reduced motion. Keep Exit fullscreen
available above the game even when the rest of the toolbar is hidden.

The freelance preview uses the same header, typography, palette and yard
illustration. A client or researcher chooses a work sample before the
ruled services list. Keep rates aligned on the right on wide screens.
The estimate sits beside the form from 1080 px. Below that width, a
price link under the scope choices jumps to the full estimate.

Case studies use a 960 px reading width with 24 px gutters, reduced to
16 px on phones. Keep the project name visible above the media. Use
Plex Sans for scene labels and Plex Mono for the image count. Mark the
selected thumbnail with a heavier label and an accent rule. Only the
large image moves when switching scenes. Respect reduced motion.
In the replay, pair a rejected checkout with red text and its HTTP
status. The lock and saved event count show whether access changed.
On landscape screens up to 520 px tall, reserve 120 px for the dialog
edges, title and spacing. Fit the media into the remaining height so
video controls and the top of the picture can be seen together.

### 2D polish tokens & interactions

- **Shared action tokens (`src/index.css`):** `:root` defines `--playable-action: #115e56`, `--playable-action-hover: #0d4b44`, and `--playable-ink: #ffffff`; `.dark` defines `--playable-action: #ecc27b`, `--playable-action-hover: #f1eedb`, and `--playable-ink: #212c25`. Hero primary buttons, catalogue actions, `Case study` dialog portals, and both Backend Lab forms inherit these tokens. `.playable-page` tints the main ground (`#f8f7f1` light / `#141a16` dark) to bridge the hero and footer.
- **3-state 2D sky (`Day / Petang / Night`):** `localStorage.theme` remains binary (`light` / `dark`) for Radix, Classic, and `/hire/`, while `localStorage.sky` stores `'day' | 'petang' | 'night'`. `.playable[data-sky="petang"]` uses `#252220` ground, `#f0c47a` accent, copper sun fills, and warm hills. Hero `<YardHorizon />` sits beneath a sibling `.yard-controls` layer (`z-index: 2`, clipped/overlapping optional targets omitted from render and tab order) letting visitors cycle sky, toggle per-house lights synced to the closing horizon, or fly a *wau bulan* once.
- **Motion & reduced motion:** Shared curves `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` and `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` drive press feedback (`:active { transform: scale(0.97) }`), the sliding hero tab rail, `@starting-style` on `Return to demo`, `.disclosure` open reveals, and finite horizon responses triggered only on deliberate sky changes (paused during active demos, open case studies, or hidden tabs). Hover-only transforms require `@media (hover: hover) and (pointer: fine)`. Under `prefers-reduced-motion: reduce`, movement and keyframes are suppressed while gentle colour/opacity transitions (`160 ms ease`) remain on 2D controls.
- **Optional Web Audio (`src/hooks/useUiSound.ts`):** Muted by default (`localStorage.uiSound` = `'on' | 'off'`), toggled from the header **Interface sounds** control (`44 × 44 px`), and synthesized without external audio files or hover triggers.

### Social preview cards

- **Template & palette (`scripts/render-og-cards.mjs`):** `1200×630` share cards for `/` and `/hire/` use the Night Kampung palette (`#212c25` ground, `#f1eedb` ink, `#ecc27b` pelita amber CTA), self-hosted `IBM Plex Sans Variable` + `IBM Plex Mono` + Georgia italic `&`, Azrin's portrait medallion, a miniature stage or scope card, and the `YardHorizon` silhouette.
- **WhatsApp & cache budget:** Regenerate cards locally via `npm run og:render`. Outputs are capped at `<= 250 KB` (`og-card-v2.png` and `og-card-hire-v2.png`) and synced identically to legacy filenames (`og-card.png`, `og-card-hire.png`) so WhatsApp and social unfurlers refresh without stale caches.
