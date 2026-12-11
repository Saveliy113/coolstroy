# coolstroy: Platform Mapping

Light mode only. Do not emit dark-mode blocks.

## 1. HTML / CSS / WEB

### Font Loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@500;600;700&family=Golos+Text:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://unpkg.com/lucide-static@0.469.0/font/lucide.css">
```

Google Fonts serves the Cyrillic subset automatically via `unicode-range`.

### CSS Custom Properties

```css
:root {
  color-scheme: light;

  /* Colors */
  --background: #FAF8F4;
  --bg: var(--background);
  --surface1: #F3EFE8;
  --surface2: #E7E1D6;
  --surface3: #D6CEC0;
  --border: #E7E1D6;
  --border-visible: #D6CEC0;
  --text1: #1F1C17;
  --text2: #6B6458;
  --text3: #857C6C;
  --text4: #ADA493;
  --accent: #FEB101;
  --accent-hover: #E59F00;
  --accent-ink: #8A5C00;
  --on-accent: #1F1C17;
  --accent-subtle: #FFF8E6;
  --inverse-bg: #1F1C17;
  --inverse-text: #FAF8F4;
  --success: #2F9E5B;
  --success-bg: #ECF7F0;
  --success-ink: #134D2B;
  --warning: #E0701A;
  --warning-bg: #FFF1E6;
  --warning-ink: #6B3208;
  --error: #D64535;
  --error-bg: #FDEEEC;
  --error-ink: #6E1F17;

  /* Fonts */
  --font-display: "Roboto Condensed", "Arial Narrow", "Helvetica Neue", Arial, sans-serif;
  --font-body: "Golos Text", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace;

  /* Type Scale */
  --text-display: 56px;
  --text-display-hero: clamp(44px, 7vw, 88px);
  --text-heading: 36px;
  --text-subheading: 20px;
  --text-body: 16px;
  --text-body-sm: 14px;
  --text-caption: 13px;
  --text-label: 13px;

  /* Spacing */
  --space-2xs: 2px;
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;
  --space-4xl: 96px;

  /* Radii */
  --radius-element: 4px;
  --radius-control: 4px;
  --radius-component: 8px;
  --radius-container: 8px;
  --radius-pill: 999px;
  /* template aliases */
  --radius-cards: 8px;
  --radius-buttons: 4px;
  --radius-buttons-sm: 4px;
  --radius-inputs: 4px;
  --radius-tags: 999px;
  --radius-modals: 8px;

  /* Motion */
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --ease-fast: var(--ease);
  --ease-medium: var(--ease);
  --ease-slow: var(--ease);
  --duration-fast: 150ms;
  --duration-medium: 200ms;
  --duration-slow: 280ms;

  /* Shadows: only for floating layers */
  --shadow-1: none;
  --shadow-2: 0 8px 24px rgba(31, 28, 23, 0.12);
  --shadow-3: 0 24px 64px rgba(31, 28, 23, 0.20);
}

@media (max-width: 639px) {
  :root { --text-display: 40px; --text-heading: 28px; }
}

@media (prefers-reduced-motion: reduce) {
  :root { --duration-fast: 0ms; --duration-medium: 0ms; --duration-slow: 0ms; }
}

body {
  background: var(--background);
  color: var(--text1);
  font: 400 var(--text-body)/1.55 var(--font-body);
  -webkit-font-smoothing: antialiased;
}

.display, h1 { font: 600 var(--text-display)/1.0 var(--font-display); text-transform: uppercase; }
h2 { font: 600 var(--text-heading)/1.05 var(--font-display); text-transform: uppercase; }
.label { font: 500 var(--text-label)/1.2 var(--font-display); letter-spacing: 0.06em; text-transform: uppercase; }
.price { font-family: var(--font-display); font-weight: 600; font-variant-numeric: tabular-nums; }
```

### Secondary Mode

Not provided (light-only brand).

---

## 2. NEXT.JS 16 + TAILWIND v4 (this project's stack)

### Fonts with `next/font/google` (`src/app/layout.tsx`)

```tsx
import type { Metadata } from "next";
import { Roboto_Condensed, Golos_Text, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Roboto_Condensed({
  variable: "--font-roboto-condensed",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
});

const body = Golos_Text({
  variable: "--font-golos-text",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Coolstroy: ремонт квартир и домов в Алматы",
  description: "Ремонт под ключ в Алматы. Договор, ИП, гарантия.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}>
      <body className="min-h-full bg-background text-text-1 font-body">{children}</body>
    </html>
  );
}
```

next/font exposes the families as `--font-roboto-condensed`, `--font-golos-text`, `--font-jetbrains-mono` on `<html>`. Map them to the semantic `--font-display/body/mono` names in `@theme` (different names avoid a circular `var()`), and drop the `--font-*` lines from `:root`.

### `src/app/globals.css` (Tailwind v4, CSS-first config)

```css
@import "tailwindcss";

:root {
  /* paste the Colors block from section 1 here (no fonts) */
}

@theme inline {
  --color-background: var(--background);
  --color-surface-1: var(--surface1);
  --color-surface-2: var(--surface2);
  --color-surface-3: var(--surface3);
  --color-border: var(--border);
  --color-border-visible: var(--border-visible);
  --color-text-1: var(--text1);
  --color-text-2: var(--text2);
  --color-text-3: var(--text3);
  --color-text-4: var(--text4);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-ink: var(--accent-ink);
  --color-on-accent: var(--on-accent);
  --color-accent-subtle: var(--accent-subtle);
  --color-inverse: var(--inverse-bg);
  --color-inverse-text: var(--inverse-text);
  --color-success: var(--success);
  --color-success-bg: var(--success-bg);
  --color-success-ink: var(--success-ink);
  --color-warning: var(--warning);
  --color-warning-bg: var(--warning-bg);
  --color-warning-ink: var(--warning-ink);
  --color-error: var(--error);
  --color-error-bg: var(--error-bg);
  --color-error-ink: var(--error-ink);

  --font-display: var(--font-roboto-condensed), "Arial Narrow", Arial, sans-serif;
  --font-body: var(--font-golos-text), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), ui-monospace, monospace;

  --text-display: 56px;
  --text-display--line-height: 1;
  --text-heading: 36px;
  --text-heading--line-height: 1.05;
  --text-subheading: 20px;
  --text-subheading--line-height: 1.3;
  --text-body: 16px;
  --text-body--line-height: 1.55;
  --text-body-sm: 14px;
  --text-body-sm--line-height: 1.5;
  --text-caption: 13px;
  --text-caption--line-height: 1.4;
  --text-label: 13px;
  --text-label--line-height: 1.2;
  --text-label--letter-spacing: 0.06em;

  --spacing-2xs: 2px;
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  --spacing-3xl: 64px;
  --spacing-4xl: 96px;

  --radius-element: 4px;
  --radius-control: 4px;
  --radius-component: 8px;
  --radius-container: 8px;
  --radius-pill: 999px;

  --shadow-float: 0 8px 24px rgba(31, 28, 23, 0.12);
  --shadow-modal: 0 24px 64px rgba(31, 28, 23, 0.20);

  --ease-mech: cubic-bezier(0.2, 0, 0, 1);
}
```

Named spacing gives utilities like `p-md`, `gap-lg`, `py-4xl`; numeric utilities (`w-6`) keep working off the default `--spacing` base. Containers: `max-w-[1120px] mx-auto px-md sm:px-xl`.

Remove the default `@media (prefers-color-scheme: dark)` block that `create-next-app` adds.

### Usage examples

```tsx
// Primary / WhatsApp button
<a href="https://wa.me/77719810051" className="inline-flex h-12 items-center gap-sm rounded-control bg-accent px-lg font-display text-[15px] font-semibold uppercase tracking-[0.04em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px">
  <MessageCircle size={18} /> Написать в WhatsApp
</a>

// Section heading with eyebrow
<p className="flex items-center gap-sm font-display text-label uppercase text-text-2 before:h-0.5 before:w-6 before:bg-accent">Полы</p>
<h2 className="font-display text-heading font-semibold uppercase">Наливной пол с точностью 2 мм</h2>

// Price row
<div className="flex items-baseline border-b border-border py-3">
  <span>Наливной пол</span>
  <span className="mx-sm mb-1.5 flex-1 border-b border-dotted border-border-visible" />
  <span className="text-body-sm text-text-2">от&nbsp;</span>
  <span className="font-display text-lg font-semibold tabular-nums">1&#8239;500</span>
  <span className="ml-xs text-caption text-text-2">тг/м²</span>
</div>
```

Icons: `npm i lucide-react`, size 16/18/24, `strokeWidth={2}` (default).

---

## 3. SWIFTUI / iOS

Not a primary platform. If needed:

```swift
import SwiftUI

extension Color {
    static let csBackground  = Color(hex: 0xFAF8F4)
    static let csSurface1    = Color(hex: 0xF3EFE8)
    static let csSurface2    = Color(hex: 0xE7E1D6)
    static let csSurface3    = Color(hex: 0xD6CEC0)
    static let csText1       = Color(hex: 0x1F1C17)
    static let csText2       = Color(hex: 0x6B6458)
    static let csText3       = Color(hex: 0x857C6C)
    static let csText4       = Color(hex: 0xADA493)
    static let csAccent      = Color(hex: 0xFEB101)
    static let csAccentHover = Color(hex: 0xE59F00)
    static let csAccentInk   = Color(hex: 0x8A5C00)
    static let csSuccess     = Color(hex: 0x2F9E5B)
    static let csWarning     = Color(hex: 0xE0701A)
    static let csError       = Color(hex: 0xD64535)

    init(hex: UInt32) {
        self.init(.sRGB,
                  red: Double((hex >> 16) & 0xFF) / 255,
                  green: Double((hex >> 8) & 0xFF) / 255,
                  blue: Double(hex & 0xFF) / 255,
                  opacity: 1)
    }
}

extension Font {
    // Bundle RobotoCondensed-SemiBold.ttf and GolosText-Regular/Medium/SemiBold.ttf, register in Info.plist
    static func csDisplay(_ size: CGFloat = 40) -> Font { .custom("RobotoCondensed-SemiBold", size: size) }
    static func csBody(_ size: CGFloat = 16) -> Font { .custom("GolosText-Regular", size: size) }
    static func csBodyStrong(_ size: CGFloat = 16) -> Font { .custom("GolosText-SemiBold", size: size) }
}

enum CSRadius {
    static let control: CGFloat = 4
    static let component: CGFloat = 8
}
// Use RoundedRectangle(cornerRadius: CSRadius.component, style: .continuous)
// Force light appearance: .preferredColorScheme(.light)
```
