# Loading Orbitals & Spinners (`loading-orbitals`)

> Eight GPU-composited indeterminate wait indicators staged on Void Obsidian (`#09090B`) with live speed, scale, accent color, and Dark/Light contrast verification controls.

---

## 1. Visual Philosophy

- **Quiet Precision Under Latency**: Wait states appear when users are already slowed down—spinners must feel effortlessly damped, balanced on exact geometric centers, and free of frantic wobble.
- **Stage Contrast Verification**: Every indicator ships on a deep graphite stage (`#13131A`) and flips instantly to an alabaster stage (`#F8FAFC`) so engineers can catch low-contrast glow rings before shipping across themes.
- **Distinct Visual Grammars**: Rather than eight slight variations of one rotating circle, the kit spans mechanical orbitals, refractive glass rings, AI token pulses, acoustic bars, elastic physics, terminal Braille steps, brutalist geometry, and radar sonar pings.

---

## 2. Color & Accent Palette

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Void Obsidian | `--color-bg` | `#09090B` | Primary dark exhibition backdrop |
| Stage Graphite | `--color-surface` | `#13131A` | Specimen card surface framing luminous strokes |
| Pure Light | `--color-text` | `#F8FAFC` | Primary labels, headings, and light-stage preview canvas |
| Telemetry Cyan | `--color-accent` | `#38BDF8` | Default high-clarity loader accent |
| Volt Lime | `--color-accent-lime` | `#CCFF00` | High-energy kinetic & brutalist accent preset |
| Electric Blue | `--color-accent-blue` | `#0066FF` | Optical light-mode and spatial ring accent |
| Signal Rose | `--color-accent-rose` | `#FF3366` | Alert/critical stream accent preset |
| Champagne Brass | `--color-accent-champagne` | `#C9A96E` | Luxury editorial watchmaker accent preset |

**Contrast Rule**: On the Light Stage (`#FFFFFF`), translucent halos automatically drop excessive additive bloom so bright accents like `#CCFF00` receive subtle dark framing strokes to stay legible.

---

## 3. Typography & Telemetry Metadata

- **Display & Body**: `Inter` / `SF Pro Display` for uncluttered gallery titles and short capability copy.
- **Monospace Specs**: `JetBrains Mono` for speed multipliers (`0.6x`, `1x`, `1.8x`), pixel sizes (`24px`, `40px`, `56px`), hex color tags, terminal matrix spinner frames, and HTML/CSS drawers.
- **Line Measure**: Keep variant descriptions under two crisp lines inside each gallery card so the central stage carries immediate visual priority.

---

## 4. Layout, Spacing & Responsive Rhythm

- **Sticky Component Lab Bar**: Docked cleanly at `top: 0` with translucent obsidian glass backing (`rgba(9, 9, 11, 0.85)` + `blur(16px)`), grouping Speed, Size, Accent Swatches, and Surface Preview toggle.
- **Responsive Grid**: `repeat(4, minmax(0, 1fr))` on wide desktops (`>= 1120px`), `repeat(2, minmax(0, 1fr))` on tablets (`>= 640px`), collapsing smoothly to a single column below `640px`.
- **Mobile Safety (`390px`)**: Root enforces `overflow-x: clip`, wrapping swatches and toggles cleanly without pinching cards or obscuring specimen stages.

---

## 5. Component Anatomy & Variants

1. **Dual-Arc Precision Orbital**: Two counter-rotating SVG arcs on concentric tracks with rounded stroke caps and calibrated opacity separation.
2. **Liquid Glass Refraction Ring**: Swept `conic-gradient` ring carved through a crisp radial mask, framed by subtle inner specular edge thickness.
3. **AI Thinking Neural Pulse & Token Stream**: Three synchronized glowing pulse nodes flanking a rhythmic streaming token bar sequence.
4. **Acoustic Equalizer Wave Bars**: Five rounded vertical bars scaling from `transform-origin: bottom` across staggered harmonic phases.
5. **Kinetic Elastic Dots**: Three tactile dots jumping sequentially with overshoot easing (`cubic-bezier(0.34, 1.56, 0.64, 1)`).
6. **Terminal Matrix Spinner**: Deterministic 10-frame Braille glyph spinner rendered in crisp `JetBrains Mono` inside a minimal shell prompt chip.
7. **Swiss Neo-Brutalist Rotating Blocks**: Sharp zero-radius geometric blocks snapping cleanly across 90-degree stepped orientations with solid ink borders.
8. **Radar Horizon Sonar Ping**: Concentric expanding ping circles paired with a subtle sweeping conical radar sector and fixed crosshair ticks.

---

## 6. Motion Timing & Animation Curves

- **Dual-Arc Orbital**: Outer arc `1100ms linear infinite`, inner counter-arc `820ms linear infinite reverse`.
- **Refraction Ring**: `980ms linear infinite` smooth conic rotation.
- **Neural Pulse**: `1400ms ease-in-out infinite` with `160ms` sibling phase offsets.
- **Equalizer Waves**: `920ms ease-in-out infinite` alternating `scaleY(0.28)` to `scaleY(1)` across 5 staggered bars.
- **Elastic Dots**: `1050ms cubic-bezier(0.34, 1.56, 0.64, 1) infinite` vertical translate with subtle opacity breathing.
- **Terminal Spinner**: `85ms` per deterministic frame scaled inversely by the selected Speed preset (`0.6x` = `142ms`, `1x` = `85ms`, `1.8x` = `47ms`).
- **Brutalist Blocks**: `1600ms steps(4, end) infinite` crisp geometric snap rotation.
- **Radar Ping**: `1800ms ease-out infinite` expanding ring plus `2400ms linear infinite` sweep arm.

---

## 7. Accessibility & Token Contract

- **Role & Live Status**: Wrap active waiting specimens in `role="status"` with `aria-live="polite"` and a localized screen-reader status label (avoid verbose spammy announcements; keep copy concise).
- **Progressbar Semantics**: When substituting an orbital for a blocking page/modal wait, expose `role="progressbar"` without `aria-valuenow` or pair with visually hidden text matching the active phase.
- **Color Swatches**: Label every accent button with its explicit hex/name `aria-label` and `aria-pressed={active}` state.
- **Reduced Motion**: Inside `@media (prefers-reduced-motion: reduce)`, pause rotating keyframes, keep the terminal spinner locked on a calm static frame, and retain a clear subtle opacity indicator so loading state remains unmistakable without vestibular stress.
- **Token Rules**: Drive surface, border, typography, and motion timing through `var(--*)` tokens defined in single-line `:root` format in `tokens.css` so `parseTokensCss` extracts all properties cleanly.

---

## 8. Strict Anti-Patterns

- **NO** layout-thrashing animations (`top`, `left`, `width`, `height` keyframes) inside repeating spinners—animate only `transform` and `opacity`.
- **NO** aggressive multi-color rainbow gradients spinning at `< 400ms` that induce eye strain or seizure risk.
- **NO** illegible neon strokes dropped blindly onto white backgrounds without contrast verification on the Light Stage toggle.
- **NO** `Math.random()` inside render loops for equalizer bar heights or terminal frames—keep every frame cycle deterministic.
- **NO** omitting `prefers-reduced-motion` safeguards on infinite looping animations.
