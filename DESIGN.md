# Design system

Implemented with **Radix UI Themes (`@radix-ui/themes`)** and **`@radix-ui/react-icons`**, documented in `docs/plans/radix-themes-revamp.md`.

## Theme & Colour

Configured once in `src/components/SiteTheme.tsx`:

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
- **Anti-slop rules:** No Tailwind utility clutter, no glassmorphism, no pill buttons everywhere, no gradient chrome, no hover scale transforms on cards/images, and no decorative entrance keyframes.

## Dark / Light Mode Persistence

`index.html` and `hire/index.html` set `.dark` or `.light` and `colorScheme` on `<html>` from `localStorage.theme` when present, otherwise from `prefers-color-scheme`. Both entry points share `src/hooks/useTheme.ts`, keeping theme preference and `<meta name="theme-color">` synchronized across `/` and `/hire/`.
