# Design system

Decisions from `docs/plans/portfolio-redesign.md`, implemented in `src/index.css`.

## Colour

Petrol teal on cool paper (light) / slate (dark). Tokens live on `:root` and `.dark`.

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Canvas | `--bg-canvas` | `#F3F5F5` | `#12191B` |
| Surface | `--bg-surface` | `#FFFFFF` | `#1A2326` |
| Recessed/tint | `--bg-elevated` | `#E7EDED` | `#222D31` |
| Hairline | `--border-subtle` | `#D2DCDC` | `#2D3B3F` |
| Control outline | `--border-control` | `#6A7B7C` | `#788E92` |
| Text | `--text-primary` | `#121A1B` | `#E8F0F0` |
| Supporting text | `--text-secondary` | `#465557` | `#A2B4B6` |
| Accent fill | `--accent-fill` | `#0E5A60` | `#5DBEC3` |
| Accent hover | `--accent-hover` | `#0A474C` | `#7FCDD1` |
| On accent | `--accent-on` | `#FFFFFF` | `#08191B` |
| Links / focus | `--accent-text` | `#0B5258` | `#80D0D4` |

All pairs pass WCAG AA (verified in the plan). The accent marks primary actions, active tabs, links and focus only — roughly 10% of any view.

Status colours keep a text label so state never relies on hue alone next to the teal.

## Type

- **Archivo Variable** (`wdth.css`, `font-stretch: 112%`, weight 650) for `h1–h3`, prices and the wordmark. Self-hosted via Fontsource.
- **IBM Plex Sans Variable** (400–600) for body, labels and controls. `tabular-nums` for RM/USD amounts.
- **IBM Plex Mono** (400/500) for code surfaces only, 14px or larger.

No Google Fonts requests; only the fonts bundled with the site load.

## Shape

- 6px (`--radius-control`) for controls, inputs and buttons.
- 10px (`--radius-panel`) for panels, media and dialogs.
- `999px` only on the theme-switch thumb.
- No dashed dividers, no tilted elements.

## Motion

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--dur-fast: 140ms; --dur-base: 220ms; --dur-slow: 520ms;
```

Motion is feedback: control press (`scale(0.97)`), hover tints, and short fades. No card lift, no scroll-triggered reveals, no tilt or spotlight. `prefers-reduced-motion: reduce` collapses everything to near-instant.

## Theme

`index.html` and `hire/index.html` set `.dark` from `localStorage.theme` when present, otherwise from `prefers-color-scheme`. First visit follows the OS. Both pages share the same init script and `src/hooks/useTheme.ts`, so the toggle persists across navigation between `/` and `/hire/`.
