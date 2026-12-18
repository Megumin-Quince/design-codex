# Swiss Neo-Brutalist Pop (`neo-brutalist`)

> A bold, high-contrast poster-grid standard defined by exposed 2px ink borders, zero-blur offset block shadows, joyful color blocks, and crisp mechanical press feedback.

---

## 1. Visual Philosophy

- **Zero Blur, Exposed Construction**: Replace soft atmospheric drop shadows and blurred glass with sharp `2px solid #111111` borders and crisp zero-blur offset shadows (`4px 4px 0 #111111`).
- **Joyful Primary & Signal Color Blocks**: Alternate archival cream canvases (`#FFFDF7`) with confident pops of Sunburst Yellow (`#FFD43B`), Signal Mint (`#2EE59D`), and Punch Coral (`#FF6B6B`).
- **Mechanical Press Physics**: Buttons and tabs behave like physical keycaps—hover/active states translate `(+2px, +2px)` while trimming shadow offset from `4px` to `2px`.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Archival Cream Canvas | `--color-bg` | `#FFFDF7` | Primary warm poster canvas |
| Crisp White Card | `--color-surface` | `#FFFFFF` | Framed cards, interactive calculators, specification tiles |
| Sunburst Yellow | `--color-yellow` | `#FFD43B` | Primary CTAs, highlighted hero sticker blocks, discount cards |
| Signal Mint | `--color-mint` | `#2EE59D` | Instant creator payout blocks, active tier badges |
| Punch Coral | `--color-coral` | `#FF6B6B` | Secondary editorial highlights, drop status accents |
| Stark Ink | `--color-text` | `#111111` | All borders (`2px solid`), headlines, body copy, hard shadows |

**Contrast Rule**: Every colored surface (`#FFD43B`, `#2EE59D`, `#FF6B6B`, `#FFFDF7`) pairs strictly with `#111111` dark ink (`>= 7:1` across all fills). Never put pastel or white text over yellow or mint cards.

---

## 3. Typography Hierarchy

- **Font Stack**: `Space Grotesk` weight `700` for assertive Swiss poster headlines and button labels; `Inter` for clean UI descriptions; `JetBrains Mono` for prices, percentages (`95% PAYOUT`), and sticker tags.
- **Hero Display (`--text-hero`)**: `clamp(2.5rem, 6vw, 4.65rem)`, weight `700`, tracking `-0.035em`, line-height `1.0`.

---

## 4. Layout & Spacing Rhythm

- **Exposed Poster Grid**: Max `1160px` container structured with crisp `16px–20px` gaps so hard offset shadows have room to breathe without overlapping adjacent cards.
- **Consistent 2px Frame Geometry**: Corners stay compact (`8px` cards, `6px` buttons, `9999px` mono sticker tags), always bounded by `2px solid #111111`.

---

## 5. Component Anatomy

- **Hard-Shadow Brutalist Button**: `border: 2px solid #111111`, `box-shadow: 4px 4px 0 #111111`, crisp active press transform `translate(2px, 2px)` with `box-shadow: 2px 2px 0 #111111`.
- **Interactive Drop & Payout Simulator**: Switchable drop items (`Vector Icon Pack`, `Analog Synth Kit`, `Shader Zine`) + license tiers (`Indie`, `Studio`) dynamically updating gross price and creator payout receipt inside a Signal Mint block.
- **Asymmetric Poster Bento Grid**: Color-blocked feature grid pairing crisp icons, oversized tabular figures, and concise brutalist copy.

---

## 6. Motion & Micro-Interactions

- **Snappy Mechanical Snap**: `120ms cubic-bezier(0.2, 0, 0, 1)` on shadow/translate keycap feedback—no sloppy slow eases.
- **Respect Reduced Motion**: Keep interactions discrete and responsive without disorienting continuous wobble animations.

---

## 7. Page Section Blueprint

1. **Bold Top Bar**: Heavy geometric logo tile, 3 crisp links, and Sunburst Yellow hard-shadow CTA.
2. **Asymmetric Poster Hero + Payout Simulator**: Left headline + CTAs paired with right interactive drop & `95%` creator payout calculator card.
3. **Color-Blocked 3-Card Bento Grid**: Yellow, Mint, and Crisp White structural highlights.
4. **Brutalist Launch Strip & Footer**: High-contrast yellow band framed by `2px` ink borders.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** blurry gray `rgba()` SaaS drop shadows mixed with `2px` ink borders.
- **NO** neon dark-mode gradients or subtle frosted glass (`backdrop-filter`).
- **NO** white text placed on top of `#FFD43B` Sunburst Yellow or `#2EE59D` Signal Mint.
- **NO** sloppy misaligned overlapping shadows that break mobile viewport edges.
