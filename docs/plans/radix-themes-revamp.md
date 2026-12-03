# Radix UI Themes Revamp

Goal: Rebuild the user interface and layout of both `/` and `/hire/` using **Radix UI Themes (`@radix-ui/themes`)** as both the visual/layout reference (`radix-ui.com/themes/docs/overview/getting-started`) and the component library, removing Tailwind CSS and custom-styled UI chrome while keeping 100% of existing copy, data pipelines, deep links, SEO markup, and bundle isolation.

Status: **Implemented. Production build and browser smoke checks passed on both routes.**

## Confirmed Decisions

| Area | Decision |
| --- | --- |
| Package stack | `@radix-ui/themes` (`3.3.0`) + `@radix-ui/react-icons` (`1.3.2`); removed `tailwindcss`, `@tailwindcss/vite`, `lucide-react`, `@fontsource-variable/archivo` |
| Page shell | `DocsShell`: `56px` sticky top bar + `240px` sticky left sidebar on `md+` (`1px` right hairline, scroll-spy) collapsing to a Radix `Dialog` menu below `md`, paired with `Container size="4"` |
| Theme provider | `<Theme accentColor="teal" grayColor="sage" radius="medium" scaling="100%" panelBackground="solid">` in `SiteTheme.tsx`; `appearance` omitted so `.dark`/`.light` on `<html>` drives Radix tokens directly |
| Typography | Self-hosted `IBM Plex Sans Variable` mapped to `--default-font-family` and `--heading-font-family`, plus `IBM Plex Mono` mapped to `--code-font-family` |
| Custom CSS budget | Minimal `src/index.css` only for font imports/token mapping, smooth scroll, skip link, media fit, fullscreen iframe rules, `tabular-nums`, and reduced-motion safeguards |

## Architecture & Component Mapping

### Shared Shell & Theme
- `src/components/SiteTheme.tsx` — Root `<Theme>` configuration shared by `App.tsx` and `HireApp.tsx`.
- `src/components/DocsShell.tsx` — Sticky header (`Avatar`, `Link`, `Button`, `IconButton`, mobile `Dialog`), desktop sidebar (`ScrollArea`, `Button`), `IntersectionObserver` scroll-spy, and main `Container` (replaces `Navbar.tsx` and `UnderlineTabs.tsx`).
- `src/components/ContactFooter.tsx` — Portfolio/hire footer using `Box`, `Container`, `Grid`, `DataList`, `Button`, `Link`, and `Separator`.
- `src/hooks/useTheme.ts`, `index.html`, `hire/index.html` — Toggle `.dark`/`.light` + `colorScheme` on `<html>` and sync `<meta name="theme-color">` from `--color-background`.

### Portfolio Page (`/`)
- `src/App.tsx` — `DocsShell` wrapper, category `?category=` query sync, section `Separator`s, and controlled `ProjectModal`.
- `src/components/HeroShowreel.tsx` — `Section`, `Heading`, `Text`, `Button` CTAs, `Tabs` reel switcher, `Card` + `Inset` + `AspectRatio` 16:9 media stage.
- `src/components/ProjectShowcase.tsx` & `src/components/ProjectCardVisual.tsx` — `Tabs` category filter with counts, responsive `Grid` of `Card` + `Inset` media cards, `Avatar` ledger list for text-first repos, and commercial highlights `Grid`.
- `src/components/ProjectModal.tsx` & `src/components/LiveProjectDemo.tsx` — Controlled `Dialog`, `SegmentedControl` media/viewport switchers, `AspectRatio`, `Callout` notes, and desktop-guarded sandboxed demo `Card`.
- `src/components/BackendPlayground.tsx` & `src/components/StripeSandbox.tsx` — Step `Badge`s, `Select`, `Code`, `Callout`, `TextArea`, `ScrollArea` JSON output, `Table` webhook log, and Stripe test Checkout trigger.
- `src/components/ExperienceSection.tsx`, `src/components/TechnicalStack.tsx`, `src/components/AboutBand.tsx` — Ruled `Grid` sections, stack `Card`s + `Callout`, and `4:5` `AspectRatio` portrait + `DataList`.

### Freelance Page (`/hire/`)
- `src/HireApp.tsx` — `DocsShell` wrapper, `?for=researchers` deep-link handling, `hire.ts` isolation preserved.
- `src/components/HireHero.tsx` — Audience `Tabs` (`Clients` / `Researchers`), `Heading`, bullets, and CTA `Button`s.
- `src/components/ServicesSection.tsx` — `SegmentedControl` (`RM`/`USD`) and ruled service rows with `tabular-nums` rates.
- `src/components/ScopeEstimator.tsx` — `Select`, `RadioCards` (tier & design readiness), `Callout`, `TextArea`, sticky `Card` summary with `DataList`, brief toggle, and WhatsApp/Email/Copy actions.
- `src/components/FreelanceWorkflow.tsx` — Numbered `Badge` step list and scope `Callout`.

## Verification Checklist

- [x] `npm install` / `package.json` clean without `--legacy-peer-deps` and without Tailwind/Lucide/Archivo.
- [x] `npm run typecheck` exits `0`.
- [x] `npm run build` exits `0` and produces `dist/index.html` and `dist/hire/index.html`.
- [x] Bundle isolation: `/` entry JS chunks contain no `src/data/hire.ts` estimator/rates strings, while `/hire/` chunks include them.
- [x] Source audit: zero leftover Tailwind utility patterns in `src/` and zero `BANNED_PATTERNS` matches in `src/data/*.ts`, `index.html`, and `hire/index.html`.
- [x] Built HTML smoke check: `dist/index.html` and `dist/hire/index.html` link valid bundled assets, theme boot script, and `<meta name="theme-color">`.
- [x] Checked both routes using the production preview at 1440px, 1024px, and 320px. The theme toggle changed the rendered colors and neither route had horizontal page overflow in either theme.
- [x] Verified the EdTech filter and researcher audience deep links, mobile navigation focus, and focus restoration after closing project details from the showreel and project list.
- [x] Completed the mock playground flow from sign-in through appointment booking, checkout, and webhook replay. Verified the pre-sign-in rejection, duplicate booking conflict, and webhook deduplication.
- [x] On the hire page, checked that service selection updates the estimator, currency changes are shared, and the brief preview opens after changing tiers.
- [x] Checked all four live demos in the local production preview. The Graduation Flower Card rendered at the phone preview width. In desktop Edge, Evergreen opened its first activity, Virtual Biology Lab opened its objectives screen, and FunMath responded to “JOM MULA” with a screen transition. FunMath showed the desktop fallback at 320px. The checks covered startup and initial interaction.
- [x] Completed the deployed Stripe sandbox flow using the documented test card and fictional contact details. Hosted Checkout returned to the portfolio and the page displayed “Stripe confirmed the test payment.” The local preview had no Stripe worker configured.
