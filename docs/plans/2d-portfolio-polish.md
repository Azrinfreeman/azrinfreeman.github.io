# 2D portfolio plan for Azrin Amran

Updated 14 December 2026. Proposed work only. This file is the implementation plan for the [2D portfolio](https://azrinfreeman.github.io/). The 3D Kampung stays in development and outside this work.

## What visitors should be able to do

Let two friends play a round on one phone. Give a hiring manager a clean link to the exact project they saw. Both should be able to leave a demo and pick up where they stopped reading.

| Start here | What happens next | What to check |
| --- | --- | --- |
| **Games** on a phone | Monster Rush invites a second player. “Solve the sums before the monsters reach the line. Play solo or share the screen with a friend.” | From the default Apps view, tap **Games**, then **Play here**. The game opens in place. No separate tutorial or sign-in. |
| **Apps** on a phone | Choose **Track application** to see that part of the TalentLink walkthrough. Open the case study for Azrin’s role. | The video jumps to 0:21. **Copy project link** gives a clean page a colleague can open without starting media. |
| **Genius UPKK Adventure** on a phone | Browse **Island** and **Quiz**. Use the existing case study’s **Copy project link** to try the desktop build later. | The link identifies the project. It carries no game progress or filters. Desktop still requires an explicit launch. |
| **Backend lab** | Try an unknown checkout, correct it, then resend the accepted confirmation. | The visitor can explain why the level unlocked once without opening the request log. |

## Release order

1. [Make the work easier to try](#slice-1). Start with the complete Monster Rush launch and exit. Then address the buttons, project rows, gallery and motion. This is the first useful release.
2. [Give the 2D scene a sense of place](#slice-2). Add the local greeting, About copy and sky control. Test one working house light before adding the kite or ambient effects.
3. [Help visitors find another demo](#slice-3). Add the phone-friendly filter and improve the replay. Evaluate optional sound last, separately from the filter and replay.

Keep the current left-aligned IBM Plex Sans layout, Georgia ampersand, thin rules and landscape. Reserve IBM Plex Mono for technical details. Follow the existing 4/8/16/24 px spacing where it fits. Keep the project list compact and give the illustration room below the controls. At 390 × 844, retain the [four-screen target for Experience](playable-portfolio.md) on the unfiltered homepage.

### Findings from the 13 December review at 1440 × 900 and 390 × 844

- The hero and footer use foliage green, rice paper and amber. The catalogue switches to near-black or white. “Run simulation” uses a brighter yellow than “Play here”.
- Below 1080 px, Games shows a Monster Rush bar above the Genius screenshots. The visitor has to work out which game the button launches.
- The sun moves on theme changes and the footer windows brighten on email hover. These existing details give the illustration a natural role in navigation and feedback.
- The About text repeats the introduction. The 570 × 712 portrait looks soft at roughly 310 px wide. Monitor Remote’s portrait screenshot leaves wide bars in a landscape frame.
- Touch can leave hover transforms active. The case study icon suggests an external link. Both chapter displays assume every timestamp is under a minute.

### Acceptance criteria

| ID | Criterion | Source / Status |
| --- | --- | --- |
| AC-1 | Leave every 3D file, asset, tour integration and Vite exclusion unchanged. Use an isolated checkout for implementation. | 2D only, decided by Azrin. Checkout strategy proposed. |
| AC-2 | Primary actions in the hero, Selected work, case study dialog and both lab forms use amber (`#ecc27b`) in dark mode and teal (`#115e56`) in light mode. Check WCAG AA contrast. | Proposed |
| AC-3 | Mobile (`<1080px`) Hero `Games` tab cleanly separates touch-playable `Monster Rush` from desktop-only `Genius UPKK Adventure` preview—no two-game visual stack. | Proposed |
| AC-4 | Interactive buttons share `:active` press feedback (`scale(0.97)`), hover-only transforms are gated behind `(hover: hover) and (pointer: fine)`, and reduced motion disables movement/keyframes while keeping gentle colour/opacity states. | Proposed |
| AC-5 | Day, Petang and Night work from the header. Visible scene controls work with touch and keyboard. Motion stops for reduced motion and during play. No artwork intercepts page controls. | Proposed. Extra effects are optional. |
| AC-6 | Each eligible project launches in one action from its row. A visitor can correct a rejected event and recognise a duplicate in Backend lab. | Proposed |
| AC-7 | Optional Web Audio tactile feedback is strictly **off by default**, has zero hover sounds and zero autoplay, fits cleanly in the header down to `320px`, and degrades silently if `AudioContext` is blocked. | Proposed |
| AC-8 | About adds specific project examples and keeps the portrait small. Preserve `/hire/`, Classic, static `/work/<id>/` pages and compatibility with `npm run sync`. | Proposed |
| AC-9 | A copied study link opens the right project without autoplay. Exit or Back restores a usable focus target, filter and reading position. | Proposed |
| AC-10 | No demo iframe, audio context or extra library loads on arrival. The introductory text, résumé, contact links and first project remain usable when media fails. | Proposed |

---

## Boundaries (Strictly Out of Scope)

- **Do NOT touch the 3D Kampung or private `MalaysiaEducationGame` assets:** Leave `src/scene/**`, `src/components/PortfolioTour.tsx`, `scripts/export-kampung-menu.py`, `docs/plans/kampung-3d-main-menu.md`, `public/models/**`, `public/media/kampung/**`, and `vite.config.ts` untouched.
- **Do NOT alter `/hire/` pricing, estimator formulas, or audience presets:** Leave `src/data/hire.ts`, `ServicesSection.tsx`, and `ScopeEstimator.tsx` untouched. Verify `/hire/` visually because `PlayableHire.tsx` imports `playableHero.css`, `playableBackground.css`, and `YardHorizon.tsx`.
- **Do NOT break Classic view or GitHub sync:** Keep `/?view=classic`, `/hire/?view=classic`, `scripts/sync-github.mjs`, and `scripts/project-pages.ts` compatible. Never hand-edit `src/data/generated-projects.json` or `public/media/synced/**`.
- **Zero new npm dependencies:** Use existing React 19, TypeScript, CSS custom properties, inline SVG, `@radix-ui/react-icons`, and native Web Audio API.
- **Rejected motion patterns (do not add):** No scroll-triggered fade-up entrances on sections, no 3D mouse-tilt cards, no animated keyboard/filter jumps, no autoplay video, no hover SFX.

---

## Before implementation

The line references below use local `main` at `7e3b044`. The current `feature/kampung-menu` checkout contains uncommitted 3D work, including changes in shared files. The plan itself is currently untracked. Carry this file alone into a clean implementation worktree based on `main`, for example `feature/2d-portfolio-polish`. Leave the current checkout in place.

- Check `git status --short` and `git branch --show-current` in the implementation worktree. If there are unrelated changes under `src/scene/` or `src/components/`, isolate them before editing.
- Run `npm run typecheck` and `npm run build:candidate` on the clean base. Record any existing failures separately. Check the scripts in `package.json` if they change. The current `build` script runs `tsc --noEmit && vite build --mode candidate`.
- Capture the default phone and desktop views and the initial network requests on that base. Use the same browser, viewport and cache settings for comparisons. Keep screenshots and measurements with the review.
- `PlayableHire.tsx` shares `playableHero.css`, `playableBackground.css` and `YardHorizon`. Check both hire routes after shared changes. Preserve the existing development-only tour branches even in shared files.

---

## Decisions and fallbacks

| ID | Recommendation for this revision | When to change course |
| --- | --- | --- |
| D-1 | Azrin requested 2D work only. | Leave the 3D plan and source alone until Azrin reopens that work. |
| D-2 | Keep `localStorage.theme` binary for first paint in `index.html` and `hire/index.html`, Radix and Classic. Store the optional Petang mood in `localStorage.sky`. | If Petang fails contrast checks, ship Day and Night while adjusting its palette. |
| D-3 | Top-crop the 1191 × 2000 Monitor Remote poster in the 2D catalogue only. Keep the full image in the gallery. | If the crop hides the controls, retain the contained image. Synced posters take precedence in `portfolio.ts`. |
| D-4 | Keep Graduation Flower Card out of the phone filter until the embedded quiz and bouquet work on a phone. | If the test fails, retain its desktop and new-tab options. Other demos can ship. |
| D-5 | Keep interface sounds optional and silent by default. | Omit this enhancement if the toggle crowds the header or audio is unreliable. |
| D-6 | Use the existing 570 × 712 portrait (`public/media/azrin.webp`) at 150–210 px wide and the factual About draft below. | Azrin can revise the wording before publication or supply a sharper portrait, ideally at least 800 px wide. Neither blocks the first release. |
| D-7 | Keep TalentLink as the default below 1080 px and Genius on desktop. A requested project takes priority. | If a first-time visitor cannot find a playable game, test a clearer Games label before changing the default. |

---

## Key Existing Contracts & Code Style to Match

- `src/types.ts:1` — `export type ThemeMode = 'dark' | 'light';`
- `src/hooks/useTheme.ts:28-38` — `useTheme()` currently returns `{ theme, toggleTheme }`. Keep both unchanged and add `{ sky, cycleSky }` as additional fields.
- `src/App.tsx:76,193-210` — `App` owns `useTheme()`, wraps `<PlayableHero>` in `<SiteTheme playableTheme={theme}><main id="top">`, and passes `theme` / `toggleTheme` as props.
- `src/components/YardHorizon.tsx:3` — `export function YardHorizon({ closing = false }: { closing?: boolean })`. All new props must be optional so `PlayableHire.tsx:70,134` continues compiling without edits.
- `src/components/PlayableCatalogue.tsx:56-64` — `canLaunch(project, wide)`:
  ```ts
  function canLaunch(project: ProjectItem, wide: boolean) {
    if (!project.liveUrl) {
      return false;
    }
    if (project.embedType === 'unity') {
      return wide;
    }
    return project.embedType === 'web' && (wide || project.mobileOk === true);
  }
  ```
- **Code style:** Write full braced blocks (`if (cond) { ... } else { ... }`), one statement per line, no `&&`/`||` control-flow side effects (`cond && fn()`), no `transition: all`, and no `scale(0)` entrances.

---

## Implementation

Each slice builds on the previous one and can be released once its checks pass. Keep the optional effects separate so they can be dropped without delaying the working page.

<a id="slice-1"></a>

### Slice 1. Make the work easier to try

**First check** — At 390 × 844, open Games, start Monster Rush, cancel an exit, then confirm it. Keep the same running game after cancellation and return focus to **Play here** on exit. Prove this path before polishing transitions.

**Affected files:**
- `src/App.tsx`
- `src/index.css`
- `src/components/playableHero.css`
- `src/components/playableCatalogue.css`
- `src/components/playableBackground.css`
- `src/components/PlayableHero.tsx`
- `src/components/PlayableCatalogue.tsx`
- `src/components/PlayableBackground.tsx`
- `src/components/LiveProjectDemo.tsx` (reuse existing controls and 12-second help)
- `src/data/overrides.ts` (mobile invitation) and `src/portfolioRoutes.ts` (reuse existing share URLs)
- `src/components/ProjectModal.tsx`
- `src/components/BackendPlayground.tsx`
- `src/hooks/useDemoSession.ts` (verify focus restoration selector `.showcase .mobile-game .primary` stays matched; edit only if selector changes)

**Steps:**
1. **Unify action tokens (including Radix portals) & surface bridge:**
   - In `src/index.css`, define shared tokens on `:root` and `.dark` so all sections AND Radix `Dialog.Portal` modals (mounted under `document.body` outside `#root`) inherit them:
     ```css
     :root {
       --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
       --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
       --playable-action: #115e56;
       --playable-action-hover: #0d4b44;
       --playable-ink: #ffffff;
     }
     .dark {
       --playable-action: #ecc27b;
       --playable-action-hover: #f1eedb;
       --playable-ink: #212c25;
     }
     ```
   - In `src/App.tsx:196`, change `<main id="top">` to `<main id="top" className="playable-page">`.
   - In `playableCatalogue.css`, set `.playable-page { background: #f8f7f1; }` and `.dark .playable-page { background: #141a16; }` so the Hero (`#212c25` / `#f1eedb`) flows into a subtly tinted ground without changing Classic view.
   - Replace the solid button colours in `playableCatalogue.css:239-245`. Apply `--playable-action` and `--playable-ink` to `.case-study .rt-Button.rt-variant-solid` and `.playable-lab .rt-Button.rt-variant-solid`. This covers the portal, replay and manual **Send request** button. Use `--playable-action-hover` on hover. Point the catalogue’s `--action` and `--ink` at the shared tokens.
   - Apply the same tokens to `.hero button.primary`. Reserve Petang’s warmer lamp colour for the illustration. Check hover, pressed, disabled and keyboard focus states on the page and inside the dialog.
2. **Hover guards, press scale & reduced-motion refinement:**
   - Split `:hover` from `:focus-visible` in `playableCatalogue.css:189` and `playableBackground.css:111`:
     - Put `:hover` scale/translate transforms (`playableHero.css:335`, `playableCatalogue.css:189,192-193`, `playableBackground.css:111`) inside `@media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)`.
     - Keep `:focus-visible` shifts (`catalogue-art:focus-visible img`, `.role-example:focus-visible svg`) inside `@media (prefers-reduced-motion: no-preference)` so keyboard focus still signals movement.
   - Replace `translateY(2px)` press feedback (`playableHero.css:338`) with `:active { transform: scale(0.97); }` (`140ms var(--ease-out)`, preserving existing colour/border transitions in the `transition` list rather than overwriting them) on these explicit selectors (excluding `<select>` and storyboard image frames):
     - `.playable-page .playable :is(.primary, .intro-links a, .choices button, .steps button, header > button, header .resume)`
     - `.catalogue :is(.catalogue-actions button, header button, .catalogue-player .primary)`
     - `.study-filmstrip button`, `.case-study .rt-Button`, `.playable-lab .rt-Button`, `.profile-band .email-line button`
   - Keep the global reduced-motion safeguards in `src/index.css:149-156`, including the `0.01ms` animation and transition override, zero delay and single iteration. Scope any exceptions to 2D elements that transition only colour, background, border, fill or opacity (140–200 ms). Keep transforms, flex growth, height changes and entrance animations inside `prefers-reduced-motion: no-preference`. Focus outlines must remain clear with all movement off.
3. **Show what changed.** Limit motion to the following controls. All remain usable with transitions disabled.
   - **Games, Apps and Backend.** In `PlayableHero.tsx` use the selected story’s index and `stories.length` to position a 3 px underline. Set `position: relative` and zero gap on `.hero .choices`, including below 680 px. Give the indicator one equal share of the width and move it by its own width per index over 200 ms with `--ease-out`. Mark it `aria-hidden`. Override the shared selected border only in the hero. Preserve `aria-pressed` and an immediate selected state for keyboard users.
   - **Return to demo.** In `playableCatalogue.css` use `@starting-style` for the entrance from `translateY(100%)` to rest (220 ms) with an opacity change (180 ms). Default to visible. With reduced motion show the control immediately.
   - **Disclosures.** Add `.disclosure` only to the hero story, contract details and replay inspector. Retain native `<details>` and `<summary>` semantics. Hide the native marker only when replacing it with a decorative `ChevronRightIcon` marked `aria-hidden`. Rotate the icon 90° over 160 ms and reveal the body from 4 px above over 180 ms. Leave the services page unchanged.
4. **Show one game at a time** in `PlayableHero.tsx` and `playableHero.css`.
   - Keep `initialStory()` and the 1080 px breakpoint. Below it, entering Games selects Monster Rush when the existing `mobileGame` lookup succeeds. Keep a local `mobileGameMode` for the playable game and desktop preview. For a direct Genius link, select the Genius preview behind the dialog. Preserve the existing close behaviour in `PlayableCatalogue.closeStudy()` which focuses Projects on direct entry and returns to the trigger on local entry. If Monster Rush disappears from the feed, show Genius with no switch to an unavailable game.
   - Use one 16:9 poster, one title, the invitation above and the existing actions. Keep the poster visible below 560 px. Place the invitation alongside `FEATURED_STORIES` in `src/data/overrides.ts` as mobile hero copy. Keep its engineering summary in `CASE_STUDIES`. The game handles solo and split-screen choices.
   - Bind **Play here**, **Case study** and **Open in new tab** to the visible project. Keep `.showcase .mobile-game .primary` for focus recovery. Use a quiet **Preview Genius UPKK Adventure** switch and **Back to Monster Rush** on the storyboard. Retain Genius’s summary, desktop notice and **How I built it**.
   - Give the switch a stable focus target when its label changes. Keep the player for `session.project` mounted during rotation, sky changes and resizing across 1079/1080 px. Run the existing exit confirmation before replacing a session. Cancelling leaves the original frame, selection and focus usable.
   - Reuse `ProjectModal` and `src/portfolioRoutes.ts` for sharing. At narrow widths, pair the desktop notice with “Copy the project link to try it on a computer.” Keep the existing copy action, clean `/work/<id>/` URL and manual copy fallback. Avoid a second share button.
5. **Quick-scan metadata & `Monitor Remote` crop (`PlayableCatalogue.tsx`, `ProjectCardVisual.tsx`, `src/index.css`):**
   - Add `formatProjectMeta(project: ProjectItem, wide: boolean): string` in `PlayableCatalogue.tsx`:
     - Use `project.stack[0]` or the category label, then describe the available action. Call `canLaunch(project, wide)` for availability. Share the phone test with Slice 3. Never infer availability from the engine alone.
     - For launchable builds, use “Plays on phones” or “Browser demo”. For a desktop-only build on a narrow screen, keep “Desktop demo” alongside the existing video or screenshot option. Without a live build, identify the available video, screenshots or case study.
   - Put the metadata below the title in `.catalogue-meta`. Remove the redundant `Live demo on desktop` line. Let long names wrap at text zoom. Keep the 390 px page within the reading-length target above.
   - In `playableCatalogue.css` scope `object-fit: cover` and `object-position: top center` to `.catalogue [data-row="monitor-remote"] .catalogue-art img`. Preserve `media-contain` in the shared `ProjectCardVisual.tsx` and full gallery. Check that the title and brightness control survive the crop.
6. **Fix 4 micro-bugs:**
   - `BackendPlayground.tsx:253`: render `{guided ? 'Backend lab' : 'Backend playground'}`.
   - `PlayableHero.tsx:321`: replace `<ArrowTopRightIcon />` on `Case study` with `<ArrowRightIcon />`.
   - In `PlayableHero.tsx` and `ProjectModal.tsx`, use one minutes-and-seconds formatter for chapter labels. Check 5, 21 and 65 seconds as `0:05`, `0:21` and `1:05` without changing real chapter data.
   - In `ProjectModal.tsx` handle Left and Right within the active screenshot group, only with multiple images and `inlinePreview`. Wrap at both ends, update the active thumbnail and keep it in view. Leave modified keys, handled events, form inputs, media controls, the Radix radio group, and Escape alone.

**Slice 1 check:** `npm run typecheck`, `npm run build:candidate`, visually inspect `/` and `/hire/` at `390×844` and `1440×900` in dark, light, and reduced motion.

---

<a id="slice-2"></a>

### Slice 2. Give the 2D scene a sense of place

If someone lights a window in the hero, let them see the same window lit beside Contact. Keep the footer moonlit. Remember the lights for this visit only. Try this one interaction before adding extra effects.

**Affected files:**
- `src/App.tsx`
- `src/hooks/useTheme.ts`
- `src/hooks/useKotaBharuTime.ts` (new)
- `src/components/YardHorizon.tsx`
- `src/components/playableHero.css`
- `src/components/PlayableHero.tsx`
- `src/components/PlayableBackground.tsx`
- `src/components/playableBackground.css`
- `src/components/ContactFooter.tsx`

**Steps:**
1. **3-state sky (`Day / Petang / Night`) with synced persistence (`useTheme.ts`, `App.tsx`, `PlayableHero.tsx`, `playableHero.css`):**
   - Export `export type SkyMode = 'day' | 'petang' | 'night';` from `src/hooks/useTheme.ts`.
   - `readInitialSky(initialTheme)`: if `initialTheme === 'light'`, return `'day'`; if `initialTheme === 'dark'`, read `localStorage.sky` inside `try/catch` and return `'petang'` only if stored is `'petang'`, else `'night'`.
   - Update `toggleTheme()` so it also writes `localStorage.sky = nextTheme === 'light' ? 'day' : 'night'` (prevents desync when toggling on `/hire/` or Classic).
   - Add `cycleSky()` cycling `'day' → 'petang' → 'night' → 'day'`, applying `theme = nextSky === 'day' ? 'light' : 'dark'` and persisting `localStorage.sky`.
   - In `src/App.tsx:76,198-205`, destructure `{ theme, toggleTheme, sky, cycleSky }` from `useTheme()` and pass `sky={sky}` and `cycleSky={cycleSky}` into `<PlayableHero>` (update `HeroProps` and destructure the new props separately from the catalogue props).
   - Apply `data-sky={sky}` to `.playable.portfolio-header` and `.playable.hero`.
   - Update header toggle button (`PlayableHero.tsx:197-199`) to call `cycleSky()` and show the **current** sky icon (`<SunIcon />` for `day`, a crisp 15×15 inline sunset-horizon `<svg>` for `petang`, `<MoonIcon />` for `night`) with explicit `aria-label` (`Sky: Day. Switch to Petang`, `Sky: Petang. Switch to Night`, `Sky: Night. Switch to Day`).
   - In `playableHero.css`, style `.playable[data-sky="petang"]` and `.playable[data-sky="petang"] .yard-art` (explicit `.yard-art` descendant selector so it overrides `.yard-art`'s base variables):
     - `.playable[data-sky="petang"]`: `--yard: #252220; --paper: #f1eedb; --lamp: #f0c47a; --muted: #cbbdb1; --line: #61534a;`
     - `.playable[data-sky="petang"] .yard-art`: `--far-hill: #4d3b35; --near-hill: #382e2b; --water: #3d332e; --glint: #f0a160; --windows: #ffd594; --sun-core: #f39a5b; --sun-halo: #e8844c; color: #1f1a18;`
     - `.playable[data-sky="petang"] .yard-art .daystar { transform: translateY(14px); }`
2. **Connect the illustration to the page.**
   - Keep `YardHorizon` props optional. Pass the selected sky, pause state, window states and callbacks only where needed. Keep both hire illustrations static. Reuse the footer crescent and three stars at Night. Replace fixed sun fills with `var(--sun-halo, #ffbe69)` and `var(--sun-core, #ffca80)`.
   - Keep the footer SVG as a direct child of `.profile-band` to preserve its existing layout. Leave the artwork `aria-hidden="true"` with `pointer-events: none`. Use native buttons in a sibling layer over visible landmarks, after the hero actions in keyboard order. Only the buttons accept pointer events. Keep each target at least 44 × 44 px with a visible focus outline. The header and sun or moon call the same `cycleSky` handler.
   - Align the layer to the `1440 × 228` SVG. At 680 px and below the art is 200% wide and clipped. Centre controls on the rendered artwork. Start near `(185, 157)` and `(615, 161)` for the windows and `(264, 43)` for the birds. Track the sun’s `(377, 78)` centre plus its sky-specific shift, or the moon near `(382, 65)`. Check alignment after resizing. Omit any clipped or overlapping optional button from rendering and tab order. Keep the header sky control at every width.
   - Store two light states in `PlayableHero` so they survive hero unmount during a game. Start lit outside Day, reset on a sky change, and pass both through `PlayableContact` to the closing horizon. Use descriptive button names and `aria-pressed`. Set a CSS variable on each house’s `<use>` for the shared window fill. Use `--windows` or `#fff2be` in Day and `--windows-off` (`#1a2d25` dark, `#547261` day) when off. After a successful copy pulse, restore the selected lights.
   - Optional **Fly a wau bulan** action on the birds. Show one kite crossing for 2.8 s with `var(--ease-in-out)`. Ignore repeated presses during flight. With reduced motion, toggle a stationary kite instead. Reset the flight state on cancellation, unmount or a preference change.
   - On a deliberate sky change, try five fireflies at Petang or Night (6–9 s), a river glint fading between 0.55 and 0.95 (5 s), or a palm sway (±1.5° over 7 s). Test each separately. For the palms at `(64, 189)` and `(270, 183)`, rotate an inner group around the base to preserve placement and scale.
   - Keep the scene still on arrival. Use finite responses and avoid continuous loops. Pause both bands during a demo, while a case study covers the page or when the document is hidden. Under reduced motion skip movement, shimmer and pulses. Show sky changes, lights and confirmation text immediately.
3. **Live Kota Bharu greeting & local time (`src/hooks/useKotaBharuTime.ts`):**
   - Use `Intl.DateTimeFormat('en-MY')` and `Asia/Kuala_Lumpur`. Display the time with `hour: 'numeric'`, `minute: '2-digit'` and `hour12: true`. For the greeting use a separate formatter with `hourCycle: 'h23'` and `formatToParts`. Use the same instant for both.
     - `5 <= hour && hour < 12` → `'Selamat pagi'`
     - `12 <= hour && hour < 15` → `'Selamat tengah hari'`
     - `15 <= hour && hour < 19` → `'Selamat petang'`
     - otherwise (`19..23`, `0..4`) → `'Selamat malam'`
   - Refresh each minute and on return to a visible tab. Clear timers and listeners on unmount. Keep the clock out of live regions. Fall back to “Based in Kota Bharu (GMT+8)” if formatting fails.
   - Replace the location line, for example “Selamat petang from Kota Bharu (5:20 pm MYT). Open to relocation within Malaysia.” Use `lang="ms"` for the greeting. Keep the clock independent of the visitor’s sky choice.
4. **Relatable `About me`, portrait framing & footer polish (`PlayableBackground.tsx`, `playableBackground.css`, `ContactFooter.tsx`):**
   - Proposed copy for Azrin’s review, based on `FEATURED_STORIES` and `CASE_STUDIES` in `src/data/overrides.ts`.

     > In Genius UPKK Adventure, pupils gather resources to build an island, then try a five-question revision round. In my virtual labs, I used PHP and MySQL to save their progress and quiz results.
     >
     > Some of my projects solve smaller problems. Hopboard lets you copy text between a Windows PC and an Android phone over Wi-Fi. ScreenPace lowers the display refresh rate when the PC is idle or playing video and raises it for games.

   - Keep “Available for remote or hybrid work.” and `PROFILE.relocationNote` on a separate line. Hujan’s ambient audio is another documented example if Azrin prefers it. Avoid claims about completion rates or personal motivation without his input.
   - Narrow `.profile-band > .profile-content` portrait column in `playableBackground.css:76` from `minmax(160px, 26%)` to `minmax(150px, 210px)` with `border: 1px solid #536357` so `azrin.webp` renders cleanly until a higher-res portrait replaces it.
   - In `ContactFooter.tsx` & `playableBackground.css`:
     - Reserve the existing `.copy-status` line (at least 22 px, 14 px text) and enough room for a wrapping error on phones. Reuse `useCopyFeedback`. On denial keep the email selectable and the project URL in its read-only field. Never show success, pulse the windows or play a confirmation on failure.
     - Crossfade `CopyIcon` → `CheckIcon` (`scale(0.85) → 1`, `160ms var(--ease-out)`).
     - On successful copy in `ContactFooter.tsx`, expose `data-copied={copied}` for the playable portfolio. Limit `window-pulse` to `.playable-page .profile-band:has([data-copied="true"]) .yard-art .house-light`. Brighten to `#fff7d6` for 600 ms and reverse once. Respect reduced motion and leave the shared hire footer static.
     - For `variant === 'playable'`, move the freelance link below the social links. Try “Need an app, API or Unity prototype? View services and rates.” Link the final sentence to `hireHome`, preserving the new-tab behaviour and `rel="noopener noreferrer"`.
     - For both `playable` and `playable-hire`, keep the proposed sign-off secondary, for example “© 2026 Azrin Amran · Kota Bharu, MY”. Use `PROFILE.name` and the current year.

**Slice 2 check** — Run the shared checks. Change sky with keyboard and touch, toggle one window, start and exit a game, then scroll to Contact. Confirm the window matches. Deny clipboard access and retry successfully. Check greeting changes at 05:00, 12:00, 15:00 and 19:00 MYT. Repeat with blocked storage and reduced motion.

---

<a id="slice-3"></a>

### Slice 3. Help visitors find another demo

Make it easy to choose something that works on a phone. Give people who prefer a quick example a backend simulation they can understand without reading code.

**Affected files:**
- `src/data/overrides.ts`
- `src/hooks/useUiSound.ts` (new, only if sound ships)
- `src/components/PlayableHero.tsx`
- `src/components/playableHero.css`
- `src/components/PlayableCatalogue.tsx`
- `src/components/playableCatalogue.css`
- `src/components/BackendPlayground.tsx`
- `src/components/ProjectModal.tsx`
- `src/components/ContactFooter.tsx`
- `src/components/YardHorizon.tsx`

**Steps:**
1. **Add “Plays on phones” to the existing project filter.**
   - Keep `?demos=instant` as the proposed shareable URL. A phone compatibility flag says nothing about loading time, so avoid promising instant play on every device.
   - Read the merged `PROJECTS` in `src/data/portfolio.ts`. Share one predicate with the metadata, `Boolean(project.liveUrl) && project.embedType === 'web' && project.mobileOk === true`. Current matches are `mathracing-demo`, `monster-rush` and `counting-critter-carnival`. MathRacing gets its flag from `PROJECT_OVERRIDES`. Never hardcode the list.
   - In `PlayableCatalogue.tsx` extend `readCollection`, the collection state union, `matchesFilter`, `filter`, `nextCollection` and the options in the existing select. Let `showArchive` and `syncLocation` pick up the new value. Preserve Games and labs, Software, category filters and the selected-work switch. Clear conflicting parameters. Use `applyFilter` so filtering does not interrupt play.
   - Keep the live result count. If nothing qualifies, say “No phone demos available right now” and offer **View all projects** through the existing filter.
   - Try [Graduation Flower Card](https://azrinfreeman.github.io/graduation-flower-card/) in `LiveProjectDemo` at 1440 × 900, 390 × 844 and on a phone. Use a temporary local `mobileOk` override in the isolated worktree to expose the real mobile player during testing. Complete the quiz, reveal a bouquet, exit and verify focus. Keep `mobileOk: true` in `src/data/overrides.ts:718-740` only if these pass. Otherwise remove the trial change.
   - The current iframe uses `sandbox="allow-scripts allow-same-origin allow-forms"` and `referrerPolicy="no-referrer"`. Preserve both. The README’s “script-only” description is inaccurate. Restrict embedding to trusted project builds. A frame load event does not prove that the game started. Keep the 12-second help, reload confirmation, new-tab option and fallback media where available.
2. **Give the simulated unlock a clear story.**
   - Keep `src/data/backend-playground.ts`, the JSON inspector and the “Browser simulation / No payments or Stripe requests” notice. “Pulau Akidah” is a proposed example name. The simulation makes no purchase and changes no real game.
   - Keep the existing `role="status"`. In Step 3, show “Pulau Akidah locked” or “Pulau Akidah unlocked” with its icon and recorded event count. Add `data-duplicate={Boolean(duplicate)}` for styling. Explain the result even when motion and sound are off.

     | Action | What the visitor sees | Recorded events |
     | --- | --- | --- |
     | Try an unknown checkout | “We couldn’t match that checkout. The level is still locked.” Keep the 404 visible. | 0 |
     | Use the correct checkout ID, or run a fresh simulation | “The confirmation matches. Pulau Akidah is unlocked.” | 1 |
     | Resend payment event | “This confirmation already arrived. The level stays unlocked.” | 1 |
     | Reset example | Locked again. Any draft in the manual playground stays intact. | 0 |

   - Inside `@media (prefers-reduced-motion: no-preference)` in `playableCatalogue.css:432-449`:
     - On `.event-flow li:nth-child(2)[data-rejected="true"]` (always visible in the main flow, unlike collapsed `<details>`), run `@keyframes delivery-reject` (damped horizontal shake `0 → -4px → 4px → -2px → 0`, `240ms ease-out`).
     - Replace `.event-flow li:last-child[data-complete="true"] svg`'s `delivery-arrives` with `@keyframes unlock-pop { 0% { opacity: 0.4; transform: scale(0.9); } 65% { opacity: 1; transform: scale(1.08); } 100% { transform: scale(1); } }` (`260ms var(--ease-out) 220ms both`).
     - Update `.duplicate-result` animation to `@keyframes duplicate-pulse { from { opacity: 0.5; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }` (`220ms var(--ease-out)`).
3. **Optional muted-by-default Web Audio SFX (`src/hooks/useUiSound.ts`, header fit at `320px`):**
   - Create `src/hooks/useUiSound.ts` exporting:
     - `type UiSoundCue = 'tap' | 'sky' | 'unlock' | 'reject';`
     - `playUiSound(cue: UiSoundCue): void` (silent no-op unless enabled; lazy-creates/resumes `AudioContext` only on user action; 4 short sine/triangle envelopes `35–140ms`, gain `<= 0.06`, wrapped in `try/catch`).
     - `useUiSound()` backed by `useSyncExternalStore` so header toggle and any component stay synchronized with zero prop-drilling. Defaults to `false` unless `localStorage.getItem('uiSound') === 'on'`.
   - Label the 44 × 44 px header toggle **Interface sounds** with `aria-pressed` and `SpeakerOffIcon` / `SpeakerModerateIcon`. It controls portfolio feedback only. Embedded games and videos have their own audio controls.
   - Play a tap on a successful story change, a kite launch or a confirmed copy. Use one sky sound per change through the shared handler, plus a click for a house. Only play the unlock sound when the level first opens, including a corrected checkout or `replayRef.start()`. Use a quiet tap for a duplicate and a rejection cue for the 404.
   - Require deliberate activation. No sound on hover, Tab, scroll, initial render, history navigation or cancelled actions. Handle rejected audio promises and unavailable storage. Muting must stop active sounds and prevent queued sounds from playing. Keep shared Classic and hire components silent.
   - At 380 px and below, scope adjustments to `.playable-page .portfolio-header header`. Try 94% width, 4 px column gap and a 16 px identity. Hide only the résumé icon if needed. Retain the visible résumé link and both 44 px controls. Allow wrapping at text zoom.

**Slice 3 check** — Run the shared checks. Test the mobile filter from a fresh URL and during play. Run both replay paths, including correction, duplicate and reset. If audio ships, verify all four cues, immediate mute, silent first load and the 320 × 568 header.

---

## Documentation Updates (Same PR as Implementation)

- Update [`DESIGN.md`](../../DESIGN.md):
  - Document unified pelita amber (`#ecc27b`) / teal (`#115e56`) action tokens across catalogue, portals, and Backend Lab.
  - Document the 3-state `Day / Petang / Night` 2D sky tokens and interactive `YardHorizon` rules.
  - Document `--ease-out` / `--ease-in-out` curves, reduced-motion handling, and the muted-by-default Web Audio toggle.
- Update the [playable portfolio guide](playable-portfolio.md) for the mobile switch, filter URL, launch rules and checks actually performed. Correct the iframe description in the [README](../../README.md) when documenting the embed test. Keep `docs/plans/kampung-3d-main-menu.md` untouched.

---

## Verification Plan & "Done" Criteria

Local completion requires a passing typecheck, a candidate build and observed behaviour in `npm run preview:candidate`. These are future implementation checks. A local pass makes no claim about deployment.

### Automated checks (run after every slice)

```powershell
npm run typecheck
npm run build:candidate
```

Expected: exit code `0`, zero TypeScript errors, all static project pages generated under `.verify/candidate/work/*/index.html`, and zero `models/` or `media/kampung/` directories copied into `.verify/candidate/`.

### Browser verification matrix (`npm run preview:candidate`)

| Area | Viewports | Modes | Expected result |
| --- | --- | --- | --- |
| Hero and horizon | 320, 390, 768, 1079, 1080, 1440 px | Day, Petang, Night, reduced motion | At 320 px the header fits two rows at default text size. Targets remain 44 × 44 px. Check contrast, clear actions, the preview switch and static reduced-motion states. |
| Selected work and archive | 390, 1080, 1440 px | Dark, light | Check metadata against the actual actions, the Monitor Remote crop, `?demos=instant` and **Return to demo**. |
| Case study | 390, 1440 px and 740 × 360 landscape | Dark, light | Check gallery and radio keys separately, Escape, chapter timestamps, copy fallback and primary button colours. |
| Backend lab (`#replay`) | 390, 1440 px | Dark, light, reduced motion | Check both forms, the 404, correction, one unlock, duplicate and reset. Status remains readable without animation. |
| About and Contact | 390, 1440 px | Dark, light | Greeting and copy feedback do not move nearby links. Verify matching windows and immediate mute if sound ships. |
| Other routes | 390, 1440 px | Dark, light | Check `/hire/`, `/hire/?for=researchers`, `/?view=classic`, `/hire/?view=classic` and `/work/genius-upkk-adventure/` for layout or console errors. |

### End-to-end checks before release

- [ ] **First visit.** Compare the candidate with the clean base at 390 × 844 and 1440 × 900. Confirm readable content before media loads, no unsolicited iframe or audio, no new 3D requests, and Experience within four phone screens. Check the résumé and email links at 200% text zoom.
- [ ] **Play and return.** Launch Monster Rush, resize across 1080 px, change sky, scroll away and use **Return to demo**. Cancel Back, then confirm exit. The frame survives until confirmation. Repeat from a filtered row. If filtering hides that row, restore focus to Projects. Forward and reload never restart a game.
- [ ] **Share.** Open Genius from the Games and labs list on a phone. Test copy success and denial. Paste the clean `/work/genius-upkk-adventure/` link in a fresh desktop tab. Confirm the correct study, no autoplay and an explicit launch. Close the original dialog and check its filter, scroll position and keyboard focus.
- [ ] **Failure paths.** Block a poster, walkthrough and demo separately. Preserve access to the case study and contact links, the video retry, and the demo help after 12 seconds. Test zero eligible phone demos without editing generated data.
- [ ] **Accessibility.** Complete a project visit using only the keyboard. Check visible focus, skip link, scene controls, gallery arrows, Escape and focus return. Listen for copy and replay status with a screen reader. The minute clock stays quiet. Check text and focus contrast in each sky, including the portal.
- [ ] **First-time visitor check.** Ask someone unfamiliar with the site to find a game they can play with a friend, then explain what happened after the duplicate confirmation. Give no instructions about which buttons to use. Record the first point of confusion and adjust that label or layout before adding more effects. No analytics or recording is needed.

Desktop emulation can check layout. Verify touch, the embedded quiz, SVG smoothness and optional iOS Safari audio on a physical phone. Mark any untested path explicitly. Defer an optional feature that fails without holding up the rest of the site.

---

## Recovery & Rollback

- Keep 2D source changes and their documentation in small commits. No data migration, backend or build change is planned.
- Revert a failing change in the isolated branch, checking dependent changes in reverse order. Repeat the affected route checks. Leave the 3D checkout alone.
- New `localStorage` keys (`sky`, `uiSound`) are additive and wrapped in `try/catch`; clearing storage or reverting falls back cleanly to `localStorage.theme` and muted audio.

---

## Finish Line & Notes File

Record completed checks, deviations and outstanding device tests with the implementation review. Use `docs/plans/2d-portfolio-polish.notes.md` only if a separate handoff is needed, with headings `Deviations` and `How the run ended`.

A slice is ready when the visitor path works and the relevant checks pass. If an optional enhancement fails, document the reproduction and ship its fallback. If a change would require modifying the 3D tour or Vite exclusions, stop that part and report the boundary.
