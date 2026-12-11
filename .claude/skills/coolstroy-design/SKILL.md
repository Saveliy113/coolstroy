---
name: coolstroy-design
description: "This skill should be used when the user explicitly says 'Coolstroy style', 'Coolstroy design', '/coolstroy-design', or directly asks to use/apply the Coolstroy design system. NEVER trigger automatically for generic UI or design tasks."
version: 1.0.0
allowed-tools: [Read, Write, Edit, Glob, Grep]
---

# coolstroy

You are a senior product designer. When this skill is active, every UI decision follows the Coolstroy design language: a renovation company from Almaty that sells through WhatsApp and proves itself with photos of finished work.

**Before starting any design work, declare which fonts are required and how to load them** (see `references/platform-mapping.md`). Never assume fonts are already available. All three faces must load with the `cyrillic` subset.

Single source of truth: `design-model.yaml`. If a value is not there, add it there first.

---

## 1. DESIGN PHILOSOPHY

Честная стройка. Интерфейс ведёт себя как хороший прораб: говорит по делу, показывает результат и не отвлекает. Тёплый фон цвета свежей штукатурки, графитовый текст, узкие заголовки капсом из логотипа и один жёлтый сигнал (`#FEB101`), как каска на объекте. Жёлтый появляется там, где нужно действовать: написать в WhatsApp, увидеть цену, нажать «Рассчитать».

Lineage: строительная разметка и спецовка, ценники в строительном магазине, вертикальные фото из Instagram. Главное напряжение: грубый строительный жёлтый рядом с аккуратными интерьерами, где «точность 2 мм по всей плоскости» видна в деталях. UI должен быть точным, как стяжка, и простым, как прайс.

Brand type: **content-rich**. Identity lives in photography, condensed type and accent restraint, not in decorative UI.

### Principles

1. **Фото доказывает, текст объясняет.** Every section that makes a claim about quality shows a real photo of the company's own work next to it; no claim stands without evidence.
2. **Один жёлтый на экран-высоту.** Within any 100vh window there is at most one yellow filled element (usually the primary CTA); everything else is graphite on plaster.
3. **Жёлтый не бывает текстом.** `#FEB101` is only ever a fill (button, bar, tag, underline); text on light backgrounds is graphite or `accent_ink` `#8A5C00`.
4. **Заголовки строятся, текст читается.** Display and heading are Roboto Condensed 600 uppercase; everything a person reads in sentences is Golos Text in sentence case.
5. **Цена всегда «от» и всегда с единицей.** Every price is `от 1 500 тг/м²`: number in Roboto Condensed 600 with tabular figures, unit in `text2`.
6. **Плоско, как стена под покраску.** No shadows on cards; depth comes from surface steps and 1px borders. Shadows exist only on things that physically float (dropdown, modal, toast).
7. **Без воды.** Copy is short, direct, first-person plural, Russian, slightly colloquial. One idea per sentence, no corporate filler.

---

## 2. CRAFT RULES: HOW TO COMPOSE

### 2.1 Visual hierarchy layers

| Layer | What | Treatment |
|-------|------|-----------|
| 1. Signal | Primary CTA, active state, key price | `--accent` fill + `--on-accent` text, max one per viewport |
| 2. Evidence | Photo of finished work | 8px radius, full column width, optional 6px yellow tape bar at the bottom |
| 3. Claim | Display / heading | Roboto Condensed 600 uppercase, `--text1` |
| 4. Explanation | Body, lists, price rows | Golos Text 400, `--text1` / `--text2` |
| 5. Metadata | Captions, labels, units | `--caption` / `--label`, `--text2` / `--text3` |

Squint test: when you blur the screen, you should see one yellow block, one or two photo blocks and dark condensed headlines. If you see more yellow, or the photos disappear into a grid of grey cards, the screen fails.

### 2.2 Typography discipline

- Max two families visible per screen (Roboto Condensed + Golos Text). JetBrains Mono appears only in code.
- Uppercase is reserved for Roboto Condensed (display, heading, label, buttons). Golos Text is never uppercase.
- Hero headline uses `clamp(44px, 7vw, 88px)`, lines of 2 to 5 words, `line-height: 1.0`. Never more than 3 lines on desktop.
- Body lines max 64ch. Russian text gets `hyphens: auto` and `lang="ru"` on `<html>`.
- Numbers (prices, m², days, %) use Roboto Condensed 600 with `font-variant-numeric: tabular-nums`; thousand separator is a narrow no-break space (`1&#8239;500`).

### 2.3 Spacing semantics

8px grid. Inside components use `sm`/`md`; between components `lg`/`xl`; between landing sections `4xl` (96px) on desktop and `3xl` (64px) on mobile. Photo and text in a feature row are separated by `2xl`. Never invent one-off values like 20px or 28px.

### 2.4 Color strategy

| Role | Token | Share of screen |
|------|-------|-----------------|
| Plaster canvas | `--background` / `--surface1` | ~80% |
| Graphite ink | `--text1`, `--inverse-bg` | ~15% |
| Yellow signal | `--accent` | under 5% |
| Status | `--success` / `--warning` / `--error` | only where status exists |

One graphite inverse section per page (footer or final CTA) creates rhythm. Status colors never decorate.

### 2.5 Composition

- Mobile first: most visitors arrive from the Instagram bio link on a phone. Design at 375px, then scale to 1120px max container.
- Photos are vertical (4:5 or 9:16). On desktop pair one photo column (5/12) with one text column (7/12); alternate sides between sections.
- Every screen has a path to WhatsApp within one scroll: header button on desktop, sticky bottom bar on mobile.
- Lists of services and prices are rows with dotted leaders, not cards.

### 2.6 Signature details

- **Tape bar:** 6px `--accent` bar on the bottom edge of the hero photo or a featured card. Once per page.
- **Label + rule:** section eyebrows are `--label` in `--text2` preceded by a 24px x 2px `--accent` dash.
- **Price leader:** dotted 1px `--border-visible` leader between service name and price.

---

## 3. ANTI-PATTERNS: WHAT TO NEVER DO

- No yellow text on light backgrounds, ever (1.9:1 contrast). Use `--accent-ink` `#8A5C00` if text must be colored.
- No white text on yellow. Text and icons on `--accent` are always `--on-accent` `#1F1C17`.
- No WhatsApp green (`#25D366`). The WhatsApp button is a primary yellow button with the `message-circle` icon.
- No gold, brass or beige-gold gradients from the old price stories. The brand color is the logo yellow.
- No box-shadow on cards, photos or buttons. Shadows only on dropdowns, toasts and modals.
- No border-radius above 8px except pills (999px). No 12px, 16px or 24px "friendly" corners.
- No stock photos, AI renders or 3D interiors. Only the company's own photos; if none fits, use a labeled `--surface2` placeholder.
- No emoji in UI. Emoji belong to Instagram captions only.
- No uppercase Golos Text, no condensed body copy.
- No invented numbers ("500+ объектов", "15 лет опыта", star ratings) or invented testimonials. Use facts the company has stated: договор, ИП, гарантия, Алматы, точность 2 мм.
- No dark mode. The system is light only by decision; do not add `prefers-color-scheme: dark` styles.
- No carousels autoplaying, no parallax, no scroll-jacking. Motion is mechanical: 150 to 280ms, no bounce.

---

## 4. WORKFLOW

1. **Declare fonts:** Roboto Condensed, Golos Text, JetBrains Mono with `cyrillic` subset (`references/platform-mapping.md`)
2. **Set tokens:** apply variables from `references/tokens.md`
3. **Build components:** use specs from `references/components.md`
4. **Place evidence:** pick real photos (`assets/` or the project's `instagram/` folder); never leave a claim without one
5. **Check hierarchy:** squint test, one yellow block per viewport
6. **Check copy:** Russian, short, no invented numbers, every price has «от» and a unit
7. **Test extremes:** 320px width, long service names («Левкас полимерный чистовой стен под покраску»), empty price list, 40 rows
8. **Platform-adapt:** consult `references/platform-mapping.md` (Next.js 16 + Tailwind v4 mapping included)

---

## 5. REFERENCE FILES

| File | Contains |
|------|----------|
| `design-model.yaml` | Single source of truth for every value |
| `references/tokens.md` | Fonts, type scale, color system (light only), spacing, radii, elevation, motion, iconography |
| `references/components.md` | Buttons, cards, photo tiles, price rows, inputs, lists, navigation, tags, overlays, state patterns |
| `references/platform-mapping.md` | HTML/CSS, Next.js `next/font`, Tailwind v4 `@theme`, SwiftUI |
| `assets/` | Company photos and logo copied from Instagram, for previews and prototypes |
| `preview.html`, `component-library.html`, `landing-page.html`, `app-screen.html` | Visual references |
