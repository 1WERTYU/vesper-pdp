# Handoff: VESPER FIELDCRAFT — M1 Cranial Mesh System (PDP)

## Overview
This handoff covers a single-page product detail page (PDP) for **VESPER FIELDCRAFT**, a fictional outdoor-luxury brand selling a satirical premium "cranial mesh system" — a hand-loomed titanium bug net. The page is designed as a long-scroll editorial product page: hero with image stage + buy box, press strip, feature grid, anatomy diagram, comparison table, reviews, founder story, heirloom program banner, and footer. It includes a slide-in cart drawer with upsells and a toast confirmation.

The design also supports four wholesale **brand vibe** swaps (Outdoor / Tactical / Luxury / Sci-fi) that retheme palette + typography via a `data-vibe` attribute on `<body>` — see "Theming" below.

## About the Design Files
The files bundled here (`index.html`, `app.jsx`, `tweaks-panel.jsx`, `media/`) are **design references created in HTML/JSX prototyping** — they show intended look, content, layout, and interaction behavior. They are **not** production code to ship as-is.

The task is to **recreate this design in the target codebase's existing environment** (Next.js, Remix, SvelteKit, Astro, Shopify Hydrogen, etc.) using its established patterns: real component library, real router, real state/cart store, real CMS, real product/inventory backend. If no codebase exists yet, pick the most appropriate framework for an e-commerce PDP (Shopify Hydrogen or Next.js + a headless commerce backend are sensible defaults) and implement there.

The inline React-via-Babel setup in `index.html` is purely a prototyping convenience — do not carry it forward.

## Fidelity
**High-fidelity.** Colors, typography, spacing, type sizes, and interactions are intended to be implemented as-shown. Copy is final-ish (editable by the brand team but written to ship). Imagery is provided as PNG placeholders in `media/` — replace with final art directed photography at the same crops.

## Tech in the prototype (for reference, not to copy)
- React 18 via UMD + Babel standalone
- A small `useTweaks` hook + `<TweaksPanel>` (in `tweaks-panel.jsx`) — design-tool affordance only, **omit from production**
- No router, no real cart persistence, no real product API

---

## Page Structure (top to bottom)

### 1. Announcement bar (sticky-optional)
- Full-width black bar, `--ink` background, `--bg` text.
- Three columns: left static `VESPER LOT 014 / 22`, center rotating message (4.2s interval through 4 strings — see `ANNCS` in `app.jsx`), right static `EST. 2018`.
- Typography: JetBrains Mono 11px, uppercase, 0.08em tracking, 8px vertical padding.

### 2. Top nav (sticky)
- Sticky to top, `--bg` background, 0.5px bottom border `--line`.
- Three-column grid: links (left), centered wordmark (`brand` from active vibe), right links + bag count.
- Wordmark uses Archivo Narrow 700 / 0.08em / uppercase at 16px in default vibe; in Luxury vibe it switches to Fraunces italic 500 at 20px.
- Bag count rendered as `Bag [N]` with N in mono.

### 3. Hero — two-column PDP
Grid: `1.05fr .95fr`, 40px gap, `max-width: 1440px`, 24px side padding, 40px top / 64px bottom padding.

**Left — image stage**
- Square-ish stage `aspect-ratio: 1/1.05`, `--paper` background, 0.5px `--line` border.
- Active hero image fills via `object-fit: cover` (`media/hero-front.png` etc.).
- Bottom-right overlay gradient tinted by the active colorway hex at 22% via `color-mix(in oklab, ...)`, `mix-blend-mode: multiply`. This subtly recolors the hero per swatch selection.
- Four corner labels (mono 10px, uppercase, 0.1em tracking, `mix-blend-mode: difference` over photo): top-left `VES·M1·{code} / FIG.N`, top-right `f/8 — 1/250 — ISO 200`, bottom-left `SCALE 1:1 — APPROX 280 G`, bottom-right `● REC` in `--accent`.
- Below stage: 4 square thumbnails in a flex row, 8px gap. Active thumbnail has `outline: 1.5px solid --ink, offset -1px`. Each thumb shows its image with a `FIG.N` label.

**Right — buy box (`.pdp`)**
- Vertical flex, 18px gap.
- Crumb (mono 10px uppercase): `Shop / Cranial Mesh / M1`
- H1: "M1 Cranial<br/>Mesh System" — Archivo Narrow 700, 54px, line-height 0.96, letter-spacing -0.005em. Luxury vibe → Fraunces 400 italic, 62px, -0.02em.
- Sub: 15.5px, max-width 48ch, `--ink-2`.
- Price row (0.5px top + bottom border `--line`, 14px vertical padding): `$1,200` in Archivo Narrow 28px 600 with strike `$1,380` next to it at 18px `--muted`. After-pay note in mono 11px: `or 4 × $300 with field-credit`.
- 4-cell spec grid (Mass / Mesh / Filter / Battery), each cell has a mono 9.5px uppercase label and an Archivo Narrow 16px 600 value, separated by 0.5px vertical `--line` dividers.
- Colorway picker: 4 swatches (`Talus Ash`, `Cirque Moss`, `Larch Rust`, `Obsidian`). Each is a button with 18px round dot in the swatch hex and uppercase mono name. Active swatch has `border-color: --ink` + 1px inset shadow.
- Size picker: 5 sizes (XS–XL), inline-block buttons. XL is disabled and rendered struck-through `--muted`.
- CTA row: primary "Add to Bag" button (`--ink` bg, `--bg` text, 18px padding, Archivo Narrow 700 uppercase 0.08em, 13px) with price right-justified inside; secondary "♡ Registry" with transparent bg and 0.5px ink border.
- Meta line: in-stock pill (green dot + label), ships note, carbon-neutral note — all mono 10.5px uppercase.

### 4. Press strip
Background `--paper`, 28px vertical padding. Grid: label + 6 press logos. Logos are typographic (no images): rotating between mono small-caps, italic Fraunces, serif Fraunces — see `Press` component in `app.jsx` for the exact list & class assignments.

### 5. § 02 Features
Section header pattern (used in §02–§06):
- Two columns at top: left is eyebrow (mono 10.5px uppercase `--muted`) + H2 (Archivo Narrow 700, 44px, line-height 1); right-aligned deck paragraph at 15.5px `--ink-2`.
- 48px gap between header and content; 48px gap between content blocks.

Content: 4×3 grid of 12 feature cells. Each cell is min-height 200px, 24px / 22px padding, with `— NN / 12` index in mono at top, H3 18px 600 title, body paragraph at 13.5px `--ink-2`, and a mono 9.5px tag pinned to bottom (`margin-top: auto`). Cells bordered via 0.5px `--line` grid lines.

### 6. § 03 Anatomy
Two-column 1:1 grid. Left: square figure showing `media/anatomy.png` with `object-fit: cover`. Right: numbered callouts table. Each row: `01–08` mono index in `--accent`, name + description in two lines, mono tag right-aligned. Separated by 0.5px `--line` borders.

### 7. § 04 Comparison
Wide HTML table. Column headers: blank, "VESPER M1" (`.ours`, has `--paper` bg + bold), then three competitor columns. Rows compare 9 attributes (see `COMPARE` in `app.jsx`). Body cells: 14px / 16px padding, 0.5px `--line` row borders. The "ours" column has `--paper` background to highlight.

### 8. § 05 Reviews
Top summary row: huge `4.96` rating in Archivo Narrow 700, 88px (left); right-aligned 5-star row in `--accent` + sub-line.

Reviews grid: 3 columns × 2 rows, 6 review cards. Each card: stars in mono `--accent`, title H4 16px 600, body 13.5px `--ink-2`, byline pinned bottom in mono uppercase 10.5px with a green-bordered "Verified" badge.

### 9. § 06 Founder
Two-column grid `0.85fr 1.15fr`, 56px gap.
- Left: portrait card with `media/founder.png` and bottom-left caption (mono 10px uppercase) overlay.
- Right: body copy with a large pull-quote between paragraphs (Archivo Narrow 600, 30px, 0.5px top/bottom `--line` borders, 24px vertical padding) and a Fraunces italic signature line below.

### 10. § 07 Heirloom Banner
Full-bleed dark band: `--ink` background, `--bg` text, 80px vertical padding. Two-column grid `1fr 1fr`, 48px gap, aligned to baseline. Left: eyebrow + H2 ("One canopy.<br/>Three lifetimes." — Archivo Narrow 700, 64px, line-height 0.95). Right: two paragraphs + 3-item mono strip with 0.5px top border at 18% opacity white.

### 11. Footer
Four-column grid `1.4fr 1fr 1fr 1fr`, 48px gap, 0.5px bottom border `--line`. First column: large wordmark (Archivo Narrow 700, 34px, 0.04em tracking, uppercase) + tagline. Next three: "Shop", "Program", "Stockists" link lists. Bottom row: three small mono 10.5px notes (copyright, lot id, links).

---

## Interactions & Behavior

### Cart drawer (right side)
- Triggered by **Add to Bag** CTA, **Bag [N]** nav button, or "Open bag drawer" tweak.
- 440px wide (or 100vw on small screens), full-height, slides in from right via `transform: translateX(102% → 0)`, 0.35s `cubic-bezier(.2,.7,.2,1)`.
- Scrim behind: `rgba(0,0,0,0.34)`, 0.25s opacity fade. Clicking scrim closes drawer.
- Drawer head: "Bag — Lot 014" title, "Close ✕" button (mono 11px uppercase).
- Body lists items: 88px square thumbnail (uses `media/hero-front.png` tinted by the item's chosen colorway via `mix-blend-mode: multiply`), name, variant line `{colorName} · Size {SIZE} · {code}`, qty stepper (− N +), and unit-price total.
- Below items: "Frequently fitted with" upsell row of 3 add-ons (H13 cartridge pack $84, Pelican-spec travel case $188, Loom Service free). Add toggles to Remove.
- Foot (only when items exist): subtotal, estimated tax (6%), shipping note, total, "Reserve from Lot 014" CTA.
- Empty state: centered "Bag is empty. / Loom is quiet." in mono.

### Add-to-bag flow
- Tap Add → if matching `{color.id, size}` already in bag, increment qty; else append new item at $1,200.
- Show toast "Reserved from Lot 014" at bottom-center for 1.8s.
- Open drawer immediately on first add.

### Color/size selection
- Selecting a swatch updates: hero gradient tint, hero label code (`VES·M1·{code}`), buy-box display name + code.
- Selecting a size updates highlighted size button. XL is permanently disabled (out-of-stock simulation).

### Hero view switcher
- 4 thumbnails (front / profile / top-down / detail). Click swaps the main stage image.

### Announcement bar
- Rotates through 4 messages on a 4200ms interval.

### Toast
- Fixed bottom-center, 12px / 20px padding, dark pill, mono 11px uppercase, 0.25s fade + 20px translate.

---

## Theming — "Brand Vibe" Variants

The page supports 4 vibes selected by `<body data-vibe="...">`. Each is a wholesale palette + type swap implemented as CSS-variable overrides. **In production, lift these to your design-token system** (CSS vars, Tailwind config theme, Linaria themes — whatever your codebase uses) and expose vibe selection via theme provider, not the dev tweaks panel.

### `data-vibe="outdoor"` (default)
- `--bg: #efece5` (warm off-white)
- `--paper: #f7f5ef`
- `--ink: #1a1b17`
- `--ink-2: #3a3b35`
- `--muted: #767368`
- `--line: #d6d2c6`
- `--line-2: #c3bfb1`
- `--accent: #b04f1f` (rust)
- Serif: Archivo / Display: Archivo Narrow / Mono: JetBrains Mono

### `data-vibe="tactical"`
- `--bg: #1d1f1c`
- `--paper: #262824`
- `--ink: #e7e6df`
- `--ink-2: #bcbcb3`
- `--muted: #7e8079`
- `--line: #33352f`
- `--line-2: #454841`
- `--accent: #d2c14a` (acid yellow)
- Fonts unchanged

### `data-vibe="luxury"`
- `--bg: #ece7df`
- `--paper: #f5f1e9`
- `--ink: #191614`
- `--ink-2: #3a342c`
- `--muted: #86796a`
- `--line: #d5cdbf`
- `--line-2: #b9b0a0`
- `--accent: #161412` (ink-on-ink)
- Serif: Fraunces / Display: Fraunces / Mono: unchanged
- H1, H2, primary CTA all become Fraunces italic 400; CTA fills with `--accent` (near-black) and uses sentence-case serif label.

### `data-vibe="scifi"`
- `--bg: #0a0d10`
- `--paper: #10141a`
- `--ink: #e9eef2`
- `--ink-2: #a8b3bc`
- `--muted: #6a7882`
- `--line: #1c232b`
- `--line-2: #2a323b`
- `--accent: #6ce0ff` (cyan)
- Serif + Display: Space Grotesk / Mono: JetBrains Mono

Each vibe also has a brand label override (see `VIBES` map in `app.jsx`):
- outdoor / tactical → `VESPER FIELDCRAFT`
- luxury → `Vesper`
- scifi → `VESPER//OS`

---

## Design Tokens

### Type stacks (Google Fonts)
```
Archivo:        400, 500, 600, 700, 800
Archivo Narrow: 400, 500, 600, 700
JetBrains Mono: 400, 500, 600
Fraunces:       400, 500, 600        (Luxury vibe)
Space Grotesk:  400, 500, 600, 700   (Sci-fi vibe)
```

### Type scale (default vibe)
| Use | Family | Weight | Size | Other |
|---|---|---|---|---|
| H1 hero | Archivo Narrow | 700 | 54px | lh 0.96, ls -0.005em |
| H2 section | Archivo Narrow | 700 | 44px | lh 1, ls -0.005em |
| H2 heirloom | Archivo Narrow | 700 | 64px | lh 0.95, ls -0.01em |
| Pull quote | Archivo Narrow | 600 | 30px | lh 1.15 |
| Footer mark | Archivo Narrow | 700 | 34px | ls 0.04em, uppercase |
| H3 feature | Archivo Narrow | 600 | 18px | lh 1.1 |
| H4 review | Archivo Narrow | 600 | 16px | — |
| Price | Archivo Narrow | 600 | 28px | tabular-nums |
| Body | Archivo | 400 | 15px | lh 1.45 |
| Sub/deck | Archivo | 400 | 15.5px | — |
| Callout body | Archivo | 400 | 14px | — |
| Feature body | Archivo | 400 | 13.5px | lh 1.5 |
| Eyebrow | JetBrains Mono | 500 | 10.5px | uppercase, ls 0.12em |
| Label/tag | JetBrains Mono | 500 | 9.5–11px | uppercase, ls 0.06–0.1em |
| CTA primary | Archivo Narrow | 700 | 13px | uppercase, ls 0.08em |

Use `font-variant-numeric: tabular-nums` (`.num` class) for all prices, sizes, durations, ratings.

### Spacing
- Section vertical padding: 80px
- Section side padding (max-width 1440px): 24px
- Hero side padding: 24px (top 40, bottom 64)
- Section header → content gap: 48px
- Card padding: 22–24px
- Inter-element gap inside `.pdp`: 18px
- Spec-grid cell padding: 12px 0
- Swatch padding: 8px 12px 8px 8px

### Borders & dividers
- All thin dividers: `0.5px solid var(--line)`. (Use 1px in environments that can't subpixel.)
- Heavier accent: `0.5px solid var(--line-2)`.
- Corner radius: **none** — every element is square. Do not introduce border-radius.
- Selected/active outline: `1.5px solid var(--ink)` with `outline-offset: -1px`, OR `inset 0 0 0 1px var(--ink)` on swatch buttons.

### Shadows
None. The design is matte/print-flat. Do not add shadows.

### Selection
```
::selection { background: var(--ink); color: var(--bg); }
```

---

## State Management
Minimal — model in whatever the codebase uses (Zustand, Redux Toolkit, React Context, Pinia, etc.):

| State | Type | Source |
|---|---|---|
| `vibe` | enum: outdoor / tactical / luxury / scifi | Theme provider (or admin/marketing toggle) |
| `selectedColor` | one of 4 colorways | PDP local |
| `selectedSize` | one of XS/S/M/L (XL OOS) | PDP local |
| `heroView` | one of 4 | PDP local |
| `cartItems` | `[{ name, color, size, qty, unitPrice }]` | Cart store, persist to localStorage / backend |
| `cartAddons` | `[{ id, name, price, sub }]` | Cart store |
| `cartOpen` | boolean | Cart store |
| `toast` | string \| null | Ephemeral |
| `announcementIndex` | number | Local interval timer |

Derived: `cartCount` (sum of qty), `subtotal`, `tax` (6% rounded), `total`.

## Content / Data
All static content is colocated in `app.jsx` as plain JS arrays. In production, source from:
- Product data (price, colors, sizes, specs, copy) → headless commerce / CMS
- Features, anatomy, comparison rows, reviews → CMS
- Announcement messages → CMS or simple JSON
- Press logos → typographic, can stay in code or move to CMS

Exact source-of-truth arrays in the prototype: `COLORWAYS`, `SIZES`, `FEATURES` (12), `ANATOMY` (8), `COMPARE` (9 rows), `REVIEWS` (6), `ANNCS` (4), `ADDONS` (3), `VIBES` (4).

## Assets
All PNGs in `media/` are **stand-in renders** (matte black mesh-helmet hero shots, anatomy exploded view, founder portrait). Replace with directed photography:
- `media/hero-front.png` — three-quarter front, neutral seamless
- `media/hero-profile.png` — left profile
- `media/hero-topdown.png` — top-down canopy
- `media/hero-detail.png` — magnetic seam detail macro
- `media/anatomy.png` — exploded subsystem diagram
- `media/founder.png` — Annika Vesper at the loom (4:5 portrait, warm tungsten)

## Responsive Behavior
Single breakpoint at `max-width: 1100px`:
- Hero, anatomy, founder, heirloom: collapse to single column
- Section header: stack eyebrow/H2 over deck (left-align the deck)
- Feature grid: 4 cols → 2 cols
- Review grid: 3 cols → 1 col
- Press grid: 6 cols → 2 cols
- Footer: 4 cols → 2 cols
- H1 scales 54 → 42px

Below ~700px is not designed for; mobile design needs a separate pass before shipping.

## Things to Drop / Don't Carry Forward
- `tweaks-panel.jsx` and the `<TweaksPanel>` block in `app.jsx` — these are design-time controls only.
- The inline React-via-Babel script tags in `index.html`.
- The `TWEAK_DEFAULTS` constant and `useTweaks` hook.
- The "vibe" `data-vibe` attribute should be set by the real theme provider; either commit to one vibe for launch or wire it to a real admin/brand control.

## Files in This Handoff
- `README.md` — this document
- `index.html` — prototype shell (CSS, fonts, mount point)
- `app.jsx` — all React components + data
- `tweaks-panel.jsx` — dev-only tweaks UI (omit from prod)
- `media/` — placeholder imagery
