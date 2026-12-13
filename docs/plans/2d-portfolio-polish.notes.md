# 2D Portfolio Polish — Implementation Notes

Branch: `feature/2d-portfolio-polish` (worktree off `main` at `7e3b044`). Original `feature/kampung-menu` checkout and all 3D Kampung files (`src/scene/**`, `src/components/PortfolioTour.tsx`, `scripts/export-kampung-menu.py`, `docs/plans/kampung-3d-main-menu.md`, `vite.config.ts`) remain completely untouched.

## Deviations

- **Plan said:** Measure `.hero .intro` bounding box when omitting clipped or overlapping optional landmark buttons in `YardHorizon`.
  **Code required:** `.playable .intro` carries `padding-bottom: 64px` (`playableHero.css`), which caused the padded container rect to touch the birds button at `1440×900` even though `68px` of clear air sat below `.intro-links`.
  **Taken:** Measured `introRef.current?.querySelector('.intro-links')?.getBoundingClientRect()` (with `introRef` fallback) so `Fly a wau bulan` stays reachable on desktop while still hiding any landmark that overlaps actual controls or clips off-screen.
- **Plan said:** Check `Graduation Flower Card` (`https://azrinfreeman.github.io/graduation-flower-card/`) in `LiveProjectDemo` at `1440×900`, `390×844`, and on a physical phone before keeping `mobileOk: true` in `src/data/overrides.ts`.
  **Taken:** Verified inside `LiveProjectDemo`'s sandboxed iframe (`sandbox="allow-scripts allow-same-origin allow-forms"`) at both `390×844` and `1440×900` (completing Question 1 and Question 2 to the reveal screen, exiting via `Exit demo`, and confirming focus returned to `Try here`). Kept `mobileOk: true` in `src/data/overrides.ts`; physical phone touch/audio verification remains open.

## How the run ended

Completed Slices 1, 2, and 3 on `feature/2d-portfolio-polish`.

- **Verified:**
  - `npm run typecheck` (`tsc --noEmit`) and `npm run build:candidate` passed cleanly (`models/` and `media/kampung/` absent from `.verify/candidate/`).
  - Baseline capture at `1440×900` and `390×844` confirmed zero initial iframes/3D requests and `Experience` at `3.47` viewport heights (`3.49` after Slice 1 mobile changes, within the 4-screen target).
  - Browser verification covered: `320×568` header (clean 2-row layout, `44×44 px` controls), `390×844` mobile `Games` (`Monster Rush` launch, cancelled exit keeping frame mounted, confirmed exit restoring focus to `Play here`), `1440×900` `Day / Petang / Night` skies, synced hero-to-footer house lights, live Kota Bharu greeting, `?demos=instant` (**Plays on phones** returning 4 eligible projects), `Graduation Flower Card` sandboxed quiz flow, `Backend lab` (`404` rejection, corrected `Pulau Akidah unlocked`, duplicate confirmation, reset), `/work/genius-upkk-adventure/` `ArrowLeft`/`ArrowRight` gallery keys, muted-by-default **Interface sounds** toggle (`localStorage.uiSound`), and regression checks on `/hire/`, `/hire/?for=researchers`, `/?view=classic`, and `/hire/?view=classic`.
- **Remaining physical-device / external checks:**
  - Physical phone testing for touch ergonomics, iOS Safari Web Audio unlock, `Graduation Flower Card` touch playback, and real-device SVG smoothness.
  - Optional sharper replacement portrait for `public/media/azrin.webp` (`>= 800 px` wide) and Azrin's final sign-off on the drafted `About me` wording.
  - Post-commit review fixes applied after `ee71470`: gated `useUiSound` scheduling on running `AudioContext` state + cleaned up `GainNode` envelopes on mute, kept Contact footer windows moonlit until explicit Hero house toggles, reset `ambienceKey` on Hero demo start, moved `ProjectModal` filmstrip `scrollIntoView` out of the state updater and guarded off-screen gallery arrows, and qualified `playable-portfolio.md` for desktop/emulated verification on `Graduation Flower Card`.
