# @fargone/uis

One React component library, three design systems:

| System | Entry | What it is |
| --- | --- | --- |
| **Rite** | `@fargone/uis/rite` | 179 dense, terminal-precise components: layout, inputs, overlays, dates, charts, scheduling, editors. |
| **Botanical** | `@fargone/uis/botanical` | 40 brutalist botanical components with runtime theming from images. |
| **Skein** | `@fargone/uis/skein` | 16 social-app components: Lucide-only icons, generated palettes that always pass WCAG AA. |

Plus a docs site with a system toggle, and a showcase of 51 prebuilt blocks and 5 full-page templates.

## Install

```bash
npm install @fargone/uis react react-dom
```

```tsx
import '@fargone/uis/style.css';                                  // one stylesheet for all three
import { RiteRoot, Button } from '@fargone/uis/rite';
import { ThemeProvider, BrutalCard } from '@fargone/uis/botanical';
import { SkeinProvider, Post } from '@fargone/uis/skein';

// or whole systems as namespaces
import { Rite, Botanical, Skein } from '@fargone/uis';
```

Each system has its own entry point, so names like `Button` never collide and you only bundle
what you import.

### Scopes

Each system styles a subtree marked with `data-ui="…"`, which brings in its fonts and palette. Use
its root component:

```tsx
<RiteRoot dark={false}>…</RiteRoot>                          // rite (also the :root default)
<ThemeProvider colours={{ primary: '#2b7a3d' }}>…</ThemeProvider>  // botanical
<SkeinProvider theme="system">…</SkeinProvider>                // skein
```

The three can sit side by side on one page. Dark mode for rite (and the shared Tailwind `dark:`
variant) is class-based: add `.dark` to `<html>` or to any ancestor. Botanical and Skein take a
`theme` prop.

### Fonts

The stylesheet references, but does not load, these Google Fonts:

- Rite: Archivo, IBM Plex Mono, EB Garamond
- Botanical: Space Grotesk, Space Mono, Cinzel
- Skein: Bricolage Grotesque, Figtree

See `index.html` for a single `<link>` that loads all of them.

### Botanical paper texture

The gradient paper texture is a 4 MB image, so it ships as a separate file instead of being inlined
into the CSS:

```tsx
import gradient from '@fargone/uis/botanical/gradient.webp';
<ThemeProvider gradient={gradient}>…</ThemeProvider>
```

## Develop

```bash
npm install
npm run dev        # docs + showcase site on http://localhost:5173
npm run typecheck
npm run build:lib  # dist/: ESM + CJS per system, d.ts, uis.css
npm run build:site # static docs site → site-dist/
```

| Path | Contents |
| --- | --- |
| `src/rite`, `src/botanical`, `src/skein` | the library, one folder per system |
| `src/styles.css` | shared Tailwind v4 build + per-system CSS |
| `site/` | docs and showcase app |
| `site/registry/*` | docs entries per system (demo, usage, props) |
| `site/blocks/*` | prebuilt showcase blocks for Botanical and Skein (rite's live in `site/rite/examples`) |
| `site/systems.tsx` | wires each system's entries, blocks, templates and root together |

### Site routes

- `/docs/:system/:component?` — the toggle switches systems and keeps you on the same component
  when the other system has one.
- `/showcase/:system?` — blocks, filterable by system and group; preview, view code, copy.
- `/templates/:id` — full-page templates (`vesper`, `meridian`, `ledger`, `bio-landing`,
  `bio-dashboard`).

## Changes from the original packages

- **rite** (`@fargone/rite`): components are unchanged. Fonts now come from `--ui-font-*`
  variables, and dark mode is class-based rather than following `prefers-color-scheme`. Adds
  `RiteRoot`.
- **botanical-ui**: `ThemeProvider` now writes its variables to its own wrapper element, not to
  `<html>`, and takes `theme`, `defaultTheme`, `gradient`, `className` and `style`.
  `CommandPalette` can be controlled with `isOpen` / `onOpenChange`. `Decorations` is exported.
  Global `body` and scrollbar styles were removed.
- **Skein UI**: ported from a static HTML/CSS page to React components. `Icon` takes a lucide-react
  component (`icon={Repeat2}`) instead of a name string, so it stays tree-shakeable.

## Origins

This package replaces the separate `fargonesh/rite` and `fargonesh/botanical-ui` repositories (their
history stays on GitHub) and the static `Skein UI.html` page, kept as `reference/skein-ui.html`.
