# Noir Luxury Flagship (`obsidian-flagship`)

> A dark haute-horology official-website specification fusing deep velvet onyx voids, warm ivory silk typography, champagne-gold 1px borders, and calm ceremonial pacing.

---

## 1. Visual Philosophy

- **Controlled Nocturnal Drama**: Light arrives only from an understated overhead radial champagne-gold spotlight (`rgba(201, 169, 110, 0.14)`), never neon cyberpunk washes or saturated color blobs.
- **Hairline Gilt Framing**: Use crisp `1px` champagne-gold translucent strokes (`rgba(201, 169, 110, 0.22)`) and `2px` sharp architectural corners to frame editions, calibre specs, and private salons.
- **Ceremonial Breathing Room**: Keep copy terse and measured. Whitespace—rendered in dark onyx—carries as much authority as gold highlights.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Velvet Onyx Canvas | `--color-bg` | `#0A0A0B` | Full-bleed primary backdrop behind spotlight |
| Smoked Graphite | `--color-surface` | `#141416` | Interactive calibre showcase card, salon booking band |
| Elevated Charcoal | `--color-surface-elevated` | `#1C1C20` | Selected edition card, active salon tab |
| Ivory Silk Ink | `--color-text` | `#F5F2EB` | Display serif headings, navigation, technical readings |
| Warm Taupe Muted | `--color-text-muted` | `#A69F92` | Craft essays, movement descriptions, salon hours |
| Champagne Gold | `--color-accent` | `#C9A96E` | Eyebrow tracking labels, active selection borders, gold CTAs |
| Gilt Hairline | `--color-border` | `rgba(201, 169, 110, 0.22)` | Framing lines, section dividers, specification rules |

**Contrast Rule**: Ivory Silk (`#F5F2EB`) over Velvet Onyx (`#0A0A0B`) hits `> 16:1` contrast. When using Champagne Gold (`#C9A96E`) as a solid button background, pair strictly with `#0A0A0B` obsidian text (`> 8.5:1`).

---

## 3. Typography Hierarchy

- **Font Stack**: `Playfair Display` (and CJK Songti serif) for monumental brand headings; `Inter` for quiet body notes; `JetBrains Mono` for calibre reference numbers, power reserve figures, and frequency (`28,800 vph`).
- **Wordmark Tracking**: `0.26em` uppercase letter-spacing on header nameplate (`ATELIER VANCE · GENÈVE`).
- **Hero Display (`--text-hero`)**: `clamp(2.5rem, 5.5vw, 4.75rem)`, weight `500`, tracking `-0.02em`, line-height `1.04`.

---

## 4. Layout & Spacing Rhythm

- **Centered Ceremonial Spotlight**: Header height `68px` with thin gold hairline bottom border, leading into an atmospheric hero headline + interactive edition selector + mechanical calibre SVG dial stage.
- **Architectural Sharp Corners**: Strict `2px–4px` corner radius (`--radius-frame`). Never use rounded `24px` bubble cards or neon SaaS pills.

---

## 5. Component Anatomy

- **Interactive Edition & Movement Selector**: Three crisp `1px` framed edition buttons (`Rose Gold & Onyx`, `Grade 5 Titanium`, `Platinum Lunar`) updating the live SVG tourbillon movement dial palette, reference code, and mechanical metrics.
- **3-Chapter Savoir-Faire Grid**: Asymmetric hairline-divided trio (`01 Hand-Beveled Bridges`, `02 Free-Sprung Balance`, `03 Acoustic Chime Case`) highlighting heirloom finishing.
- **Private Salon Reservation Strip**: City tabs (`Geneva`, `Tokyo`, `Shanghai`) with instant appointment state toggle framed in gilt hairlines.

---

## 6. Motion & Micro-Interactions

- **Weighted Luxury Pacing**: Use `--ease-luxury: cubic-bezier(0.22, 1, 0.36, 1)` over `380ms` for edition transitions and subtle gold border illumination.
- **Restrained Dial Motion**: Keep SVG balance wheels crisp and static or slow-ticking strictly within `prefers-reduced-motion: no-preference`.

---

## 7. Page Section Blueprint

1. **Maison Header**: Spaced uppercase nameplate, 3 navigation anchors, and gilt-bordered `Private Salon` CTA.
2. **Spotlight Hero & Calibre Stage**: Centered headline, 3 selectable case editions, and detailed interactive mechanical calibre dial SVG.
3. **Savoir-Faire 3-Column Hairline Grid**: Numbered heirloom craftsmanship specifications.
4. **Private Salon Booking Band & Maison Colophon**: City directory with interactive appointment confirmation.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** bright neon cyan/purple gaming glows, glitch effects, or bouncy SaaS animations.
- **NO** rounded `9999px` candy pill buttons or heavy soft grey box shadows.
- **NO** emojis, countdown urgency clocks, or discount pricing tables.
- **NO** low-contrast dark gold text (`#7A6338`) over black surfaces.
