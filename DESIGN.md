# Design System

> Companion to [README.md](README.md) (overview & run), [PRODUCT.md](PRODUCT.md) (vision & tracks), [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) (layout & entry points), and [ARCHITECTURE.md](ARCHITECTURE.md) (system design & ADRs).

## Entry Points & Surfaces
- Main course portal: [index.html](index.html)
- Mock exam UI: [exam/index.html](exam/index.html)
- Track sandboxes: per-track `index.html` and `style.css` (for example [Playwright/index.html](Playwright/index.html), [Playwright/style.css](Playwright/style.css), and [Tech-Builder/style.css](Tech-Builder/style.css))
- Shared syntax highlighting: [shared/editor-highlight.js](shared/editor-highlight.js)

## Design Direction
Dark-theme developer sandbox — code-first, minimal chrome, per-track accent color for quick visual identification.

## Colors
Source: per-track `style.css` + `index.html` CSS custom properties (not perfectly unified across tracks)
- Background: `--bg-primary: #0a0d14` / `#080b11`, `--bg-secondary`
- Border: `--border-color: rgba(255,255,255,0.08)`
- Text: `--text-primary: #f3f4f6`, `--text-secondary: #9ca3af`, `--text-muted: #788296` (WCAG AA >= 4.5:1 across sidebar `#121824`, editor `#0b0f17`, gutter `#080c12`, and terminal `#07090e`); portal footer `#7c8594`
- Button text contrast: white `#ffffff` on darker blue/purple/red fills (`.btn-playwright` `#2563eb` / hover `#1d4ed8`, `.btn-api` `#7c3aed` / hover `#6d28d9`, `.btn-security` `#dc2626` / hover `#b91c1c`, track `.btn-primary` `#2563eb` / hover `#1d4ed8`, and exam `.btn` `#2563eb` / `.btn-danger` `#dc2626`), white on dark slate `.btn-cli` (`#64748b`); dark ink `#0a0d14` on other bright accent fills (including `Tech-Builder` sky `.btn-primary` `#0ea5e9` / hover `#38bdf8`); lightened hover fills (`#f472b6`, `#e879f9`) where darkening would drop below 4.5:1 against `#0a0d14`
- Status/badge text on dark tinted surfaces: `.level-advanced` `#f87171`, active `.lesson-item.active .lesson-item-meta` `#60a5fa`, Capstone `.tag-rose` `#fb7185` / `.tag-blue` `#60a5fa`; light-card certificate accent text/border `#b45309` on `#ffffff`
- Accent palette: `--accent-blue #3b82f6`, `--accent-emerald #10b981`, `--accent-amber/orange`, `--accent-rose/red`, `--accent-fuchsia #d946ef`, plus violet/gold/teal/indigo/pink/cyan/lime variants used per-track for identity
- `Tech-Builder/style.css` (added 2026-08-29): `--accent-blue: #0ea5e9` (sky) is this track's own identity color, overriding the shared name's default value locally within that track's own stylesheet — each track's `--accent-*` set is self-contained, not globally shared, so reusing the variable name with a different hex per track is the existing convention, not a conflict

## Typography
- UI: Inter (`--font-sans`, Google Fonts)
- Code blocks: Fira Code (`--font-mono`)

## Components
- Border-radius: 3px–9999px (pill badges/buttons), cards 8-16px
- Shadows: soft dark drop-shadow on cards (`0 20px 40px -15px rgba(0,0,0,0.6)`), glow-style accent shadow (`0 0 12px rgba(accent,0.4)`) on interactive elements
- Gradients: sparse — progress bars, headline text-fill only
- Same structural conventions repeat per track, accent color is the per-track differentiator
- Code editor syntax-highlight tokens (`shared/editor-highlight.js`, added 2026-07-31 — same across all tracks, not accent-colored per track): `.tok-comment` (`var(--text-muted)`, italic), `.tok-string` (`#f59e0b`), `.tok-number` (`#c084fc`), `.tok-keyword` (`#60a5fa`, semibold)

## Avoid
- Introducing a UI framework/build step — the site is intentionally vanilla HTML/CSS/JS
- Light theme — dark-only across all tracks
- Fully unifying accent colors across tracks — per-track color is the intended visual cue, not an inconsistency to fix

---
Sourced from [Playwright/style.css](Playwright/style.css), [Tech-Builder/style.css](Tech-Builder/style.css), [shared/editor-highlight.js](shared/editor-highlight.js), and [index.html](index.html) as of 2026-07-18 (updated through 2026-08-29).
