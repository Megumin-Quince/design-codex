# Flagship Hardware Narrative (`hardware-minimal`)

> A disciplined, gallery-grade product showcase specification engineered for physical hardware, spatial acoustics, and industrial design launches.

---

## 1. Visual Philosophy

- **Product as Monument**: The interface must recede completely behind the object being presented. Every container, hairline, and label exists only to frame the hardware and quantify its engineering.
- **Alternating Breathable Canvases**: Alternate full-bleed pure white (`#FFFFFF`) bands with soft studio gray (`#F5F5F7`) bands to establish chapter breaks without heavy divider lines or drop-shadow boxes.
- **Restraint Over Ornament**: Zero decorative blobs, zero multi-stop neon gradients, and zero icon clutter. Visual richness comes strictly from large-scale typographic contrast and crisp product staging.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Primary Canvas | `--color-bg` | `#FFFFFF` | Hero canvas, technical spec tables, footer separation |
| Studio Surface | `--color-surface` | `#F5F5F7` | Bento feature cards, alternating bands, spec callout tiles |
| Elevated Chrome | `--color-surface-elevated` | `#FBFBFD` | Sticky frosted header (`backdrop-filter: blur(18px)`) |
| Primary Ink | `--color-text` | `#1D1D1F` | Headlines, primary labels, specification values |
| Muted Ink | `--color-text-muted` | `#6E6E73` | Supporting descriptions, eyebrow captions, unit labels |
| Hairline Border | `--color-border-subtle` | `rgba(29,29,31,0.08)` | Spec table row dividers and subtle card edges |
| Action Accent | `--color-accent` | `#0071E3` | Reserved exclusively for primary pill CTAs and text links |

**Contrast Rule**: Body copy on `#FFFFFF` and `#F5F5F7` must stay at `#1D1D1F` or `#6E6E73` (both exceed 4.5:1 WCAG AA). Never place white text directly over light silver product areas.

---

## 3. Typography Hierarchy

- **Font Stack**: Neo-grotesque sans (`SF Pro Display` / `Inter` / `PingFang SC`) for headlines and body; `JetBrains Mono` strictly for acoustic/dimensional telemetry readouts.
- **Hero Display (`--text-hero`)**: `clamp(2.75rem, 6vw, 5rem)`, weight `600`, tight tracking `-0.03em`, line-height `1.05`. Keep hero headlines to **3–6 words maximum**.
- **Section Heading (`--text-section`)**: `clamp(2rem, 4vw, 3.25rem)`, weight `600`, tracking `-0.022em`.
- **Eyebrow / Category Label**: `0.8125rem`, weight `600`, muted ink or accent color, placed directly above the headline without pill badges or icons.
- **Body Measure**: Limit descriptive paragraphs to `52ch–60ch` centered under hero titles or left-aligned inside bento tiles.

---

## 4. Layout & Spacing Rhythm

- **Container Width**: Max `1120px` centered with `24px` horizontal gutter on mobile (`< 768px`) and `40px` on desktop.
- **Vertical Section Cadence**: `--space-section` (`clamp(5rem, 9vw, 8.5rem)`) top and bottom padding between major narrative chapters. Never cram consecutive sections closer than `64px`.
- **Asymmetric Bento Grid**: Pair one full-width feature banner (`grid-column: span 2`) with a symmetrical 2-column row (`1fr 1fr`, `gap: 20px`) using `24px` corner radius (`--radius-card`) and generous internal padding (`clamp(1.75rem, 3vw, 2.75rem)`).
- **Responsive Collapse**: At `<= 768px`, collapse 2-column Bento and specification rows into single-column stacks while preserving generous vertical padding.

---

## 5. Component Anatomy

- **Sticky Translucent Navbar**: Height `52px–56px`, translucent `--color-surface-elevated` background (`82%` opacity + `blur(18px)`), `1px` bottom hairline, wordmark left, 3–4 short anchor links center/right, and a single compact pill CTA (`border-radius: 9999px`, `padding: 6px 14px`).
- **Primary Pill Button**: Background `--color-accent`, white text, `border-radius: 9999px`, `padding: 12px 24px`, font-weight `500`. Pair with an underlined or chevron-suffixed secondary text link (`Learn more >`) rather than a competing second solid button.
- **Finish / Material Selector**: Circular `24px–28px` color swatches inside a `2px` outer selection ring separated by a `2px` white gap. Clicking swaps the visual finish state immediately.
- **Technical Specification Matrix**: Clean 2-column `dl` grid separated by `1px solid var(--color-border-subtle)` horizontal rules—never use zebra-striped tables or heavy outer boxes.

---

## 6. Motion & Micro-Interactions

- **Easing Curve**: Use `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` over `240ms–320ms` for state transitions and product finish switches.
- **Compositor Only**: Animate exclusively `opacity` and `transform`. Never animate `height`, `width`, or `box-shadow` continuously.
- **Reduced Motion**: Wrap non-essential reveal animations in `@media (prefers-reduced-motion: no-preference)`. Under reduced motion, all elements render immediately at `opacity: 1`.

---

## 7. Page Section Blueprint

1. **Minimalist Sticky Header**: Brand mark, 3 chapter links (`Overview`, `Acoustics`, `Specs`), and compact `Buy` pill.
2. **Hero Stage**: Eyebrow label, 3–5 word display headline, concise 1-sentence subtitle, dual CTA (`Order` pill + `Explore specs` link), interactive material finish swatches, and clean centered product silhouette stage.
3. **2-Up + Full-Width Bento Highlights**: 3 studio-gray (`#F5F5F7`) feature cards highlighting acoustic engineering, battery endurance, and spatial isolation with oversized numerical callouts (`40 mm`, `48 hr`, `-42 dB`).
4. **Precision Technical Specs**: Clean white canvas (`#FFFFFF`) with structured 2-column engineering metrics separated by subtle hairlines.
5. **Restrained Closing CTA & Footer**: Focused acquisition callout on `#F5F5F7` followed by a quiet, low-contrast legal/navigation footer.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** purple/blue cyberpunk gradients, glowing neon borders, or dark-mode glassmorphism cards.
- **NO** emoji icons (`🎧`, `🔋`, `🚀`) inside feature cards, navigation bars, or specification rows.
- **NO** busy 4-button hero clusters, floating chat bubbles, or countdown scarcity banners.
- **NO** heavy gray drop shadows (`0 20px 50px rgba(0,0,0,0.25)`) around flat cards; rely on surface contrast (`#FFFFFF` vs `#F5F5F7`).
- **NO** cramped body paragraphs exceeding 3–4 lines inside marketing feature cards.
