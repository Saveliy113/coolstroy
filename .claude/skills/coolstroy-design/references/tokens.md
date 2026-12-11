# coolstroy: Tokens

## 0. PRIMITIVES

Raw scales derived from the brand. Semantic tokens reference them; components never use primitives directly.

### Color Ramps

**Neutral** (warm: fresh plaster to graphite)

| Step | Hex | Use |
|------|-----|-----|
| 50 | `#FAF8F4` | Page background |
| 100 | `#F3EFE8` | Cards, light surfaces |
| 200 | `#E7E1D6` | Borders, dividers, grouped backgrounds |
| 300 | `#D6CEC0` | Input borders, strong dividers, inset wells |
| 400 | `#ADA493` | Disabled text, decorative icons |
| 500 | `#857C6C` | Placeholders, timestamps |
| 600 | `#6B6458` | Secondary text |
| 700 | `#4F4A41` | Text on inverse hover |
| 800 | `#36322C` | Inverse surface raised |
| 900 | `#2A2621` | Inverse surface 2 |
| 950 | `#1F1C17` | Primary text, inverse background, text on yellow |

**Brand** (logo yellow, sampled from `avatar.jpg`: rgb 254, 177, 1)

| Step | Hex |
|------|-----|
| 50 | `#FFF8E6` |
| 100 | `#FFEDBF` |
| 200 | `#FFDD85` |
| 300 | `#FFCB47` |
| 400 | `#FFBD1F` |
| 500 | `#FEB101`: primary accent |
| 600 | `#E59F00`: hover |
| 700 | `#B87C00` |
| 800 | `#8A5C00`: accent ink (the only colored text) |
| 900 | `#5C3D00` |
| 950 | `#3D2800` |

**Status Colors**

| Color | 50 (bg tint) | 500 (dot, icon, border) | 900 (text on tint) |
|-------|-------------|-----------------|-----------------|
| Red | `#FDEEEC` | `#D64535` | `#6E1F17` |
| Green | `#ECF7F0` | `#2F9E5B` | `#134D2B` |
| Amber | `#FFF1E6` | `#E0701A` | `#6B3208` |

Amber is deliberately pushed to orange so a warning never reads as the brand yellow.

### Spacing Primitives

`0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96`

### Radii Primitives

`0, 4, 8, 999`

---

## 1. TYPOGRAPHY

### Font Stack

| Role | Font | Fallback | Weight | Use |
|------|------|----------|--------|-----|
| **Display** | `"Roboto Condensed"` | `'Arial Narrow', 'Helvetica Neue', Arial, sans-serif` | 600 (500, 700) | Headlines, buttons, labels, prices |
| **Body / UI** | `"Golos Text"` | `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` | 400 (500, 600) | Body text, descriptions, form text |
| **Mono / Code** | `"JetBrains Mono"` | `ui-monospace, 'SF Mono', Menlo, monospace` | 400 | Code only |

### Mono Font Rules

**`mono_for_code`: true** · **`mono_for_metrics`: false**

Coolstroy is a consumer brand: prices, areas and dates must feel like a price tag in a hardware store, not like a terminal. Numbers use Roboto Condensed 600 with tabular figures. Mono appears only in technical documentation or code snippets, never in customer UI.

- **`mono_for_code: true`:** code blocks, file paths, shell commands use JetBrains Mono.
- **`mono_for_metrics: false`:** prices (`от 1 500 тг/м²`), areas (`64 м²`), dates and counts use Roboto Condensed 600, `font-variant-numeric: tabular-nums`.

**Why these fonts.** Roboto Condensed is the face of the COOLSTROY wordmark: narrow, upright caps that read like stencilled site lettering and fit long Russian words into one line. Golos Text is a Russian-designed grotesque with first-class Cyrillic; it is calm and legible at 14 to 16px on cheap phone screens, which is where the audience reads. The logo tagline uses Roboto Slab, but a slab is not adopted in UI: it competes with the condensed caps and adds a third voice.

### Type Scale

| Token | Size | Line Height | Letter Spacing | Weight | Use |
|-------|------|-------------|----------------|--------|-----|
| `--display` | 56px (hero: `clamp(44px, 7vw, 88px)`) | 1.0 | 0 | 600, uppercase, Roboto Condensed | Hero headline, big numbers |
| `--heading` | 36px | 1.05 | 0 | 600, uppercase, Roboto Condensed | Section headings |
| `--subheading` | 20px | 1.3 | -0.005em | 600, Golos Text | Card titles, service names |
| `--body` | 16px | 1.55 | 0 | 400, Golos Text | Body text |
| `--body-sm` | 14px | 1.5 | 0 | 400, Golos Text | Secondary text, list rows |
| `--caption` | 13px | 1.4 | 0 | 400, Golos Text | Units, footnotes, timestamps |
| `--label` | 13px | 1.2 | 0.06em | 500, uppercase, Roboto Condensed | Eyebrows, tags, table headers |

On mobile (under 640px) `--heading` drops to 28px and `--display` to 40px.

### Typographic Rules

- Uppercase only in Roboto Condensed. Golos Text is always sentence case.
- Headline line length: 2 to 5 words per line. Break manually with `<br>` on desktop if the rag is ugly.
- Prices: `от` in body weight `--text2`, number in Roboto Condensed 600 `--text1`, unit in `--caption` `--text2`. Example: от **1 500** тг/м².
- Thousands separator: narrow no-break space U+202F. Currency is `тг`, area is `м²`, linear meter is `п.м.`
- Quotes are «ёлочки». Use «ё» where it is correct.
- `lang="ru"` and `hyphens: auto` on body text; never hyphenate headings.

---

## 2. COLOR SYSTEM (Semantic Tokens)

### Primary Mode (Light: the only mode)

| Token | Primitive | Hex | Role |
|-------|-----------|-----|------|
| `--background` | `{neutral.50}` | `#FAF8F4` | Page background |
| `--bg` | | `var(--background)` | Shorthand alias for `--background` |
| `--surface1` | `{neutral.100}` | `#F3EFE8` | Cards, price lists |
| `--surface2` | `{neutral.200}` | `#E7E1D6` | Selected rows, grouped backgrounds, photo placeholders |
| `--surface3` | `{neutral.300}` | `#D6CEC0` | Inset wells, track of progress bars |
| `--border` | `{neutral.200}` | `#E7E1D6` | Subtle dividers, card edges |
| `--border-visible` | `{neutral.300}` | `#D6CEC0` | Inputs, price leaders, active controls |
| `--text1` | `{neutral.950}` | `#1F1C17` | Headings, body (16.0:1) |
| `--text2` | `{neutral.600}` | `#6B6458` | Secondary text, units (5.5:1) |
| `--text3` | `{neutral.500}` | `#857C6C` | Placeholders, timestamps (3.9:1, large or non-essential only) |
| `--text4` | `{neutral.400}` | `#ADA493` | Disabled text |
| `--accent` | `{brand.500}` | `#FEB101` | Fills only: primary CTA, tape bar, selected tag |
| `--accent-hover` | `{brand.600}` | `#E59F00` | Hover / pressed fill |
| `--accent-ink` | `{brand.800}` | `#8A5C00` | Colored text: inline links, highlighted figure (5.5:1) |
| `--on-accent` | `{neutral.950}` | `#1F1C17` | Text and icons on yellow (9.3:1) |
| `--accent-subtle` | `{brand.50}` | `#FFF8E6` | Tinted background for a highlighted note or focus ring |
| `--inverse-bg` | `{neutral.950}` | `#1F1C17` | Graphite section (footer, final CTA) |
| `--inverse-text` | `{neutral.50}` | `#FAF8F4` | Text on graphite |
| `--success` | `{green.500}` | `#2F9E5B` | Done stages, confirmed |
| `--warning` | `{amber.500}` | `#E0701A` | Needs attention, price on request |
| `--error` | `{red.500}` | `#D64535` | Form errors, destructive |

### Secondary Mode

Not provided. Coolstroy is light-only by the brand owner's decision (2026-12-10). Do not generate dark tokens or `prefers-color-scheme: dark` rules. Graphite inverse sections (`--inverse-bg`) cover the need for contrast moments.

### Accent & Status Tints

| Token | Light | Usage |
|-------|-------|-------|
| `--accent-subtle` | `#FFF8E6` | Highlighted note background, focus ring |
| `--success-bg` | `#ECF7F0` | Success badge / alert background (text `#134D2B`) |
| `--warning-bg` | `#FFF1E6` | Warning badge / alert background (text `#6B3208`) |
| `--error-bg` | `#FDEEEC` | Error badge / alert background (text `#6E1F17`) |

### Color Usage Rules

- One yellow fill per viewport height. A second yellow is allowed only for the selected state of a control the user is touching.
- Yellow is never text and never a thin 1px line (it disappears on plaster). Minimum yellow element: 2px rule or 6px bar.
- Status text on a tint uses the 900 step, never the 500 step (500 on 50 fails AA).
- Graphite inverse: max one section per page.

---

## 3. SPACING

### Scale (8px base)

| Token | Value | Use |
|-------|-------|-----|
| `--space-2xs` | 2px | Optical adjustments only |
| `--space-xs` | 4px | Icon-to-label gap, price to unit gap |
| `--space-sm` | 8px | Tag padding, tight stacks |
| `--space-md` | 16px | Standard padding, list row padding, mobile gutter |
| `--space-lg` | 24px | Card padding, gap between cards |
| `--space-xl` | 32px | Desktop gutter, heading to content |
| `--space-2xl` | 48px | Photo to text in a feature row |
| `--space-3xl` | 64px | Section padding on mobile |
| `--space-4xl` | 96px | Section padding on desktop |

---

## 4. BORDERS & RADII

### Radii Scale (Semantic to Primitive)

| Token | Value | Primitive | Use |
|-------|-------|-----------|-----|
| `--radius-element` | 4px | `{radii[1]}` | Checkboxes, small chips |
| `--radius-control` | 4px | `{radii[1]}` | Buttons, inputs, selects |
| `--radius-component` | 8px | `{radii[2]}` | Cards, photos, panels |
| `--radius-container` | 8px | `{radii[2]}` | Modals, sheets (top corners only on sheets), popovers |
| `--radius-pill` | 999px | `{radii[3]}` | Service tags, status badges |

### Border Treatment

| Element | Border |
|---------|--------|
| Cards / Surfaces | `1px solid var(--border)` on `--surface1` |
| Buttons | Primary none; secondary `1.5px solid var(--text1)` |
| Inputs | `1.5px solid var(--border-visible)`, focus `var(--text1)` |
| Tags / Chips | `1px solid var(--border-visible)` |
| Modals / Sheets | none (shadow level 3 does the separation) |

Corner philosophy: sharp-ish, like cut drywall. 4px on what you press, 8px on what you look at. Nothing in between, nothing larger except pills.

---

## 5. ELEVATION & SHADOWS

| Level | Light Mode | Use |
|-------|-----------|-----|
| **0** | None | Everything inline: cards, photos, buttons |
| **1** | None (surface step + 1px border) | Cards, price lists |
| **2** | `0 8px 24px rgba(31, 28, 23, 0.12)` | Dropdowns, popovers, toasts, sticky mobile CTA bar |
| **3** | `0 24px 64px rgba(31, 28, 23, 0.20)` | Modals, bottom sheets |

Strategy: **flat**. A shadow means "this floats above the page". If it does not float, it has no shadow.

---

## 6. MOTION & INTERACTION

### Personality

Mechanical. Like a well-adjusted door: it moves the right distance and stops. No bounce, no spring, no overshoot.

### Timing

| Type | Duration | Easing | Use |
|------|----------|--------|-----|
| **Micro** | 150ms | `cubic-bezier(0.2, 0, 0, 1)` | Button hover, toggle, color change |
| **Standard** | 200ms | `cubic-bezier(0.2, 0, 0, 1)` | Accordion, tab switch, dropdown |
| **Emphasis** | 280ms | `cubic-bezier(0.2, 0, 0, 1)` | Sheet, modal, mobile menu |

Respect `prefers-reduced-motion: reduce` by setting all durations to 0ms.

### Interaction States

| State | Treatment |
|-------|-----------|
| Hover (primary) | Fill `--accent` to `--accent-hover` |
| Hover (secondary) | Graphite fill, plaster text |
| Hover (row, card) | Background to `--surface2` |
| Pressed | `translateY(1px)` |
| Focus visible | `outline: 2px solid var(--text1); outline-offset: 2px` |
| Disabled | `--surface2` fill, `--text4` text, no pointer |

---

## 7. ICONOGRAPHY

> **Fallback disclosure.** Icons come from Lucide, a freely-licensed kit chosen as the closest fit. Coolstroy has no proprietary icon set; its Instagram uses emoji, which are not allowed in UI.

### Observed style (the brand's actual icons)

| Attribute | Value |
|-----------|-------|
| Description | No icon set. Captions use emoji (🔑 🔥 🏠 ☎️); highlight covers are plain text tiles |
| Stroke weight | medium |
| Corner treatment | soft |
| Fill style | outline |
| Form language | geometric |
| Visual density | minimal |

### Fallback kit (what the preview actually renders)

- **Kit:** Lucide
- **Weight / variant:** regular (2px stroke)
- **Match score:** medium
- **Why this kit:** plain, tool-like 2px outline that does not fight photos or condensed caps; has the construction glyphs (`hammer`, `ruler`, `paint-roller`, `drill`, `plug-zap`, `layers`). Tabler was second, but its 1.5px stroke disappears next to 600-weight headings.
- **CDN:** `https://unpkg.com/lucide-static@0.469.0/font/lucide.css`
- **Usage:** `<i class="icon icon-paint-roller"></i>`; in React use `lucide-react`

### Sizes

| Context | Size |
|---------|------|
| Inline with body text | 16px |
| Buttons | 18px |
| Navigation, service list | 24px |

### Color rule

Icons are `--text1` or `--text2`. On a yellow fill they are `--on-accent`. Never yellow icons on plaster.

### Don't

- No emoji as icons, no filled or duotone icons, no mixing kits.
- Never claim these are the brand's real icons: they are a best-match fallback.
