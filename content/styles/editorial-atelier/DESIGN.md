# Editorial Brand Flagship (`editorial-atelier`)

> A calm architectural official-website standard inspired by print monographs and independent design houses—balancing warm archival paper surfaces, crisp serif display typography, and 1px hairline grids.

---

## 1. Visual Philosophy

- **Print Monograph Over Web App**: Structure pages like curated museum catalogs and quarterly journals. Replace rounded floating boxes and drop-shadow tiles with exposed `1px` architectural hairlines.
- **Tactile Warm Neutrals**: Use warm unbleached paper tones (`#F7F3EC` / `#ECE6DA`) paired with rich espresso ink (`#191715`) instead of sterile `#FFFFFF` / `#000000` extremes.
- **Quiet Brand Authority**: Let generous margins, Roman-numeral chapter markers (`I`, `II`, `III`), and restrained terracotta highlights convey heritage and craft.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Alabaster Paper Canvas | `--color-bg` | `#F7F3EC` | Full-bleed primary editorial background |
| Raw Linen Surface | `--color-surface` | `#ECE6DA` | Alternating dossier bands, artifact staging mats |
| Espresso Ink | `--color-text` | `#191715` | Primary serif titles, index headings, navigation |
| Warm Umber Muted | `--color-text-muted` | `#635B53` | Curatorial essays, provenance notes, dates |
| Architectural Hairline | `--color-border` | `rgba(25, 23, 21, 0.14)` | Cross-hairlines, 1px grid rules, index dividers |
| Terracotta Bronze | `--color-accent` | `#9A4A2B` | Subtle chapter indices, understated underline accents |

**Contrast Rule**: Espresso ink (`#191715`) over Alabaster (`#F7F3EC`) and Raw Linen (`#ECE6DA`) exceeds 12:1 contrast. Keep Terracotta (`#9A4A2B`) limited to short eyebrow markers or crisp underline actions, paired with `#F7F3EC` on solid buttons.

---

## 3. Typography Hierarchy

- **Font Stack**: `Playfair Display` (and Songti/Mincho CJK fallbacks) for ceremonial display headlines and Roman numerals; `Inter` for clean long-form prose; `JetBrains Mono` strictly for archival dimensions and catalog plate numbers.
- **Hero Display (`--text-hero`)**: `clamp(2.5rem, 5.4vw, 4.5rem)`, weight `500`, tracking `-0.025em`, line-height `1.06`.
- **Masthead Wordmark**: Uppercase letterspaced small-caps (`letter-spacing: 0.2em`) anchored between thin top/bottom editorial rules.

---

## 4. Layout & Spacing Rhythm

- **Container & Asymmetric Split**: Max `1180px` centered container divided by `1px` vertical and horizontal rules (`12-column` spread pairing left narrative column with right framed still-life composition).
- **Sharp Architectural Corners**: Use `2px` (`--radius-sharp`) corners strictly—never pill buttons (`9999px`) or `24px` consumer SaaS radii.
- **Chapter Spacing**: Leave generous vertical breathing room (`--space-section: clamp(4.5rem, 8vw, 7rem)`) between editorial bands.

---

## 5. Component Anatomy

- **Issue Masthead**: Top utility strip (`ISSUE N° 14 — KYOTO · COPENHAGEN · MILAN`), centered serif brand nameplate, and quiet single-line navigation links separated by `1px` bottom rule.
- **Roman-Numeral Archive Tabs**: Sharp `1px`-bordered vertical or horizontal index rows prefixed by italic Roman numerals (`I`, `II`, `III`) updating the accompanying artifact dossier.
- **Atelier Directory Switcher**: Clean city tabs (`Kyoto`, `Copenhagen`, `Milan`) switching studio location notes, opening hours, and a sharp-cornered private viewing toggle.

---

## 6. Motion & Micro-Interactions

- **Measured Editorial Transitions**: Use `--ease-editorial: cubic-bezier(0.25, 1, 0.5, 1)` over `320ms` for quiet ink color shifts and tab switches.
- **No Kinetic Bounces**: Never apply spring bounces, 3D hover tilts, or pulsing indicator dots on calm editorial brand pages.

---

## 7. Page Section Blueprint

1. **Print Masthead Header**: Issue metadata strip, centered brand nameplate, 3 crisp section links, and underlined inquiry action.
2. **12-Column Editorial Spread Hero**: Serif headline, manifesto paragraph, sharp primary button, and museum-captioned geometric still-life plate.
3. **Interactive Roman-Numeral Collection Archive (`I` / `II` / `III`)**: Clickable index revealing provenance, materials, dimensions, and edition notes.
4. **Global Atelier Directory & Colophon**: City-based flagship switcher (`Kyoto`, `Copenhagen`, `Milan`) + quiet archival footer.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** pill-shaped gradient buttons, floating chat bubbles, or SaaS pricing tables.
- **NO** `border-radius > 4px` or heavy drop shadows (`box-shadow`) on content frames.
- **NO** emojis, neon accents, or dark-mode cyber themes.
- **NO** dense dashboard widgets crammed into editorial spreads.
