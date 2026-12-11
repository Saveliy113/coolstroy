# coolstroy: Components

Every component lists its source: **observed** (seen in the brand's Instagram material) or **derived** (not present, reasoned from the principles in `SKILL.md`). All values come from `design-model.yaml`.

## 1. BUTTONS

Source: derived. Principle 2 (one yellow per viewport) and principle 3 (yellow is never text).

### Variants

| Variant | Background | Text | Border | Radius | Height |
|---------|-----------|------|--------|--------|--------|
| Primary | `--accent` `#FEB101` | `--on-accent` `#1F1C17` | none | 4px | 48px |
| Secondary | transparent | `--text1` | `1.5px solid var(--text1)` | 4px | 48px |
| Ghost | transparent | `--text1` | none | 4px | 40px |
| Destructive | `--error` `#D64535` | `#FFFFFF` | none | 4px | 48px |
| On inverse | `--accent` | `--on-accent` | none | 4px | 48px (secondary on graphite: `1.5px solid var(--inverse-text)`, text `--inverse-text`) |

### Specs

| Property | Value |
|----------|-------|
| Height (large) | 48px (56px for hero CTA on mobile, full width) |
| Height (small) | 36px |
| Padding (large) | 0 24px |
| Padding (small) | 0 16px |
| Font | Roboto Condensed 600, 15px (small 13px), uppercase, letter-spacing 0.04em |
| Icon | 18px Lucide, 8px gap, leading |
| Min touch target | 44px |

### States

| State | Change |
|-------|--------|
| **Hover** | Primary `--accent-hover`; secondary fills `--text1` with `--inverse-text`; ghost `--surface1` |
| **Active / Pressed** | `transform: translateY(1px)` |
| **Disabled** | `--surface2` fill, `--text4` text, no border, `cursor: not-allowed` |
| **Focus** | `outline: 2px solid var(--text1); outline-offset: 2px` |
| **Loading** | Label replaced by 18px spinner in `--on-accent`, width locked |

The WhatsApp CTA (observed: every caption sends to WhatsApp) is a primary button with `icon-message-circle` and label «Написать в WhatsApp». Never WhatsApp green.

---

## 2. CARDS / SURFACES

### Standard Card
Source: derived.
- Background: `--surface1`
- Border: `1px solid var(--border)`
- Radius: 8px
- Padding: 24px (16px under 640px)
- Shadow: none

### Featured Card
- Background: `--surface1` + 6px `--accent` tape bar on the bottom edge
- Radius: 8px
- Shadow: none

### Photo Tile
Source: observed (Instagram feed).
- Image `object-fit: cover`, aspect 4:5 (feed) or 9:16 (stories), radius 8px
- Optional caption: `--label` in `--inverse-text` over `linear-gradient(transparent, rgba(31,28,23,0.6))` at the bottom 40%
- Hover (desktop): caption gradient to 0.75, no zoom

### Compact Card
- Radius: 8px
- Padding: 16px
- Same background and border as standard

### Content Layout
- Title: `--subheading`, `--text1`
- Description: `--body-sm`, `--text2`
- Metadata: `--caption`, `--text3`
- Internal spacing between elements: `--space-sm`
- Press state: background `--surface2`

---

## 3. PRICE ROW

Source: observed (price highlight: «Наливной пол от 1500 тг/м²»).

| Part | Treatment |
|------|-----------|
| Name | `--body` `--text1`, wraps freely |
| Leader | `flex: 1; border-bottom: 1px dotted var(--border-visible); margin: 0 8px 6px` |
| «от» | `--body-sm` `--text2` |
| Number | Roboto Condensed 600 18px `--text1`, tabular-nums |
| Unit | `--caption` `--text2` (`тг/м²`, `тг/п.м.`, `тг`) |
| Row padding | 12px 0, divider `1px solid var(--border)` |
| Negotiable | «договорная» in `--body-sm` `--text2` instead of number |

Group header: `--label` with 24px x 2px accent dash before it.

---

## 4. INPUTS

Source: derived.

### Text Field

| Property | Value |
|----------|-------|
| Background | `#FFFFFF` |
| Border | `1.5px solid var(--border-visible)` |
| Height | 48px |
| Padding | 0 16px |
| Radius | 4px |
| Font | Golos Text 400 16px (16px prevents iOS zoom) |
| Placeholder | `--text3` |

### Label
Golos Text 500 14px `--text1`, 8px above the field. Helper text `--caption` `--text2`, 6px below.

### States

| State | Change |
|-------|--------|
| Hover | Border `--text3` |
| Focus | Border `--text1`, `box-shadow: 0 0 0 3px var(--accent-subtle)` plus `0 0 0 4px` `{brand.200}` ring |
| Error | Border `--error`, helper text `{red.900}` with `icon-circle-alert` |
| Success | Border `--success` |
| Disabled | Background `--surface1`, text `--text4` |

### Phone Field
Prefix `+7` in `--text2` inside the field, mask `(777) 123-45-67`. This is the main lead-form field.

### Multiline
Same as text field, min-height 120px, padding 12px 16px, `resize: vertical`.

---

## 5. LISTS / DATA ROWS

### Standard Row

| Property | Value |
|----------|-------|
| Height | min 56px |
| Padding | 12px 16px |
| Leading | 24px Lucide icon in `--text2`, or 40px photo thumb radius 4px |
| Title | `--body` `--text1` |
| Subtitle | `--caption` `--text2` |
| Trailing | price, badge or `icon-chevron-right` `--text3` |
| Divider | `1px solid var(--border)` |

### Interaction States
Hover `--surface1`, selected `--surface2` with 3px `--accent` bar on the left edge, focus outline 2px `--text1` inset.

### Data Row (Label + Value)
Label `--body-sm` `--text2` left, value Roboto Condensed 600 16px `--text1` right, tabular-nums.

---

## 6. NAVIGATION

### Header (desktop)
Height 72px, `--background`, bottom `1px solid var(--border)`, sticky. Left: round logo mark 40px + wordmark COOLSTROY Roboto Condensed 600 22px `--text1`. Center: 3 to 5 links Golos Text 500 15px `--text1`, hover underline 2px `--accent` offset 6px. Right: phone in Roboto Condensed 600 + primary button.

### Header (mobile)
Height 60px: logo mark, wordmark, `icon-menu` 24px. Menu opens as full-height sheet.

### Sticky Mobile CTA Bar
Fixed bottom, `--background`, shadow level 2, padding 12px 16px + safe-area. One full-width primary button «Написать в WhatsApp».

### Tab Bar (app)
Height 64px, `--background`, top border `--border`. Items: 24px icon + `--caption`. Active: `--text1` with 24px x 3px `--accent` bar above icon; inactive `--text3`.

---

## 7. TAGS / CHIPS

| Property | Value |
|----------|-------|
| Height | 32px |
| Padding | 0 12px |
| Background | `--surface1` |
| Border | `1px solid var(--border-visible)` |
| Radius | 999px |
| Font | Golos Text 500 13px `--text1` |

### Selected State
Background `--accent`, border `--accent`, text `--on-accent`, leading `icon-check` 14px.

### Status Variants (badges)
Height 24px, padding 0 10px, `--label`-style but Golos Text 500 12px, 6px dot in the 500 step.

| Status | Background | Text | Dot |
|--------|-----------|------|-----|
| Готово | `--success-bg` | `#134D2B` | `--success` |
| В работе | `--accent-subtle` | `#5C3D00` | `--accent` |
| Ждёт решения | `--warning-bg` | `#6B3208` | `--warning` |
| Проблема | `--error-bg` | `#6E1F17` | `--error` |
| Запланировано | `--surface2` | `--text2` | `--text3` |

One label, one variant, everywhere.

---

## 8. OVERLAYS

### Modal / Dialog
Width 480px max, `--background`, radius 8px, padding 32px, shadow level 3, backdrop `rgba(31,28,23,0.5)`. Title `--heading` at 28px. Actions right-aligned: ghost + primary.

### Bottom Sheet
Mobile only. `--background`, top radius 8px, grabber 36px x 4px `--surface3`, padding 24px 16px + safe-area, shadow level 3.

### Dropdown / Popover
`--background`, `1px solid var(--border)`, radius 8px, shadow level 2, padding 4px. Items 40px, padding 0 12px, radius 4px, hover `--surface1`, checked item has `icon-check` trailing.

### Tooltip
`--inverse-bg`, `--inverse-text`, `--caption`, padding 6px 10px, radius 4px, no arrow, 150ms fade.

### Toast
`--inverse-bg`, `--inverse-text`, radius 8px, padding 12px 16px, shadow level 2, leading status icon in 500 step, bottom center on mobile.

---

## 9. STATE PATTERNS

### Empty State
Centered, 48px Lucide icon `--text3`, `--subheading`, one sentence `--body-sm` `--text2`, secondary button. Copy is direct: «Здесь пока пусто. Добавьте первую работу в смету.»

### Loading
Skeleton blocks in `--surface2` with a 1.2s linear shimmer to `--surface1`. Photos load into a `--surface2` box with the same aspect ratio.

### Error
Inline alert (see 13) with the exact cause and what to do: «Не получилось отправить. Проверьте номер или напишите нам в WhatsApp.»

### Disabled
`--surface2` fill, `--text4` text and icons, no shadow, no hover.

---

## 10. TOGGLE / SWITCH

Track 44 x 24px, radius 999px, off `--surface3`, on `--text1`. Thumb 20px `#FFFFFF`, 2px inset. On state shows no yellow (yellow is for the one CTA). Focus outline 2px `--text1` offset 2px. Disabled: track `--surface2`, thumb `--surface1`.

## 11. CHECKBOX

20px box, radius 4px, border `1.5px solid var(--border-visible)`, background `#FFFFFF`. Checked: fill `--text1`, CSS checkmark in `--inverse-text`. Indeterminate: 8 x 2px bar. Hover border `--text2`. Disabled `--surface2`.

## 12. RADIO

20px circle, border `1.5px solid var(--border-visible)`. Selected: border `--text1` 6px (ring), white center. Option card variant (for «Тип объекта»): full card with `1.5px` border, selected border `--text1` + `--surface1` fill.

## 13. ALERT / BANNER

Padding 16px, radius 8px, left 4px bar in the status 500 step, background status `-bg`, text in status 900 step, leading 20px icon (`circle-check`, `info`, `triangle-alert`, `circle-alert`). Info alert uses `--accent-subtle` with an `--accent` bar.

## 14. SELECT / DROPDOWN TRIGGER

Same box as text field, trailing `icon-chevron-down` 18px `--text2`. Open: border `--text1`, chevron rotated 180deg, dropdown below with 4px gap.

## 15. TEXTAREA

See Inputs: Multiline. Counter `--caption` `--text3` bottom right.

## 16. SLIDER / RANGE

Track 4px `--surface3`, filled part `--text1`, thumb 20px `#FFFFFF` with `2px solid var(--text1)` border. Value label above thumb in Roboto Condensed 600 (e.g. «64 м²»). Used for area in the calculator.

## 17. DATA TABLE

Header: `--label` `--text2`, background `--surface1`, height 40px, bottom `1px solid var(--border-visible)`. Body rows 52px, `--body-sm`, divider `--border`, numeric columns right-aligned Roboto Condensed 600 tabular-nums. Hover `--surface1`, selected `--surface2`.

## 18. TABS

Underline tabs: Roboto Condensed 600 15px uppercase, inactive `--text2`, active `--text1` with 3px `--accent` underline, container bottom `1px solid var(--border)`. Segmented variant: container `--surface1` radius 4px padding 4px, active segment `--background` with `1px solid var(--border-visible)`.

## 19. BREADCRUMB

`--body-sm` `--text2`, separator `icon-chevron-right` 14px `--text4`, current page `--text1`, hover underline.

## 20. AVATAR

Sizes 32 / 40 / 56px, circle, image or initials in Roboto Condensed 600 on `--surface2`. The logo mark (yellow field + white circle) is the company avatar.

## 21. PROGRESS BAR

Height 8px, radius 999px, track `--surface3`, fill `--text1`; the current-stage segment is `--accent`. Label above: stage name `--body-sm` and percent Roboto Condensed 600. `stroke-linecap: round` on ring variants.

## 22. SPINNER

18 / 24 / 32px ring, 2px stroke `--text1` at 20% for the track and 100% for a 90deg arc, 700ms linear rotation.

## 23. SKELETON

`--surface2` blocks, radius matches the real component (4px text lines, 8px cards), shimmer to `--surface1`.

## 24. ACCORDION (FAQ)

Rows separated by `1px solid var(--border)`. Trigger 64px min height, `--subheading` `--text1`, trailing `icon-plus` 20px that rotates 45deg when open. Content `--body` `--text2`, padding 0 0 24px, max 64ch. Transition 200ms.

## 25. STEPPER (quantity)

Source: derived for the estimate calculator. Height 40px, `1.5px solid var(--border-visible)`, radius 4px. Buttons 40px square with `icon-minus` / `icon-plus`, hover `--surface1`. Value Roboto Condensed 600 16px with unit `--caption`.

## 26. STAGE LIST (timeline)

Source: observed (process posts: подготовка, демпферная лента, грунт в 2 слоя, заливка). Vertical list, 24px circle markers: done `--text1` with `icon-check` in `--inverse-text`; current `--accent` fill with `--on-accent` number; upcoming `1.5px solid var(--border-visible)`. Connector 2px `--border-visible`, done segment `--text1`.
