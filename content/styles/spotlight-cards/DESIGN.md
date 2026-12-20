# 3D Glare & Spotlight Cards (`spotlight-cards`)

> Pointer-reactive dark card systems engineered with shared-coordinate proximity borders, 3D holographic tilt foil with flip summaries, rotating conic laser beams, and an optical X-ray blueprint lens.

---

## 1. Visual Philosophy

- **Light as Material Structure**: Cards live on deep obsidian (`#07070B`) with hairline `1px` borders that appear dormant until a pointer illuminates them like brushed anodized aluminum catching a directional beam.
- **Zero-Filler Exhibition Framing**: Every showcase opens directly with a concise title, sticky lab controls, and live optical stages—no decorative blurbs explaining behavior that responds instantly to cursor movement.
- **Hardware-Composited Physics**: Pointer tracking drives `transform`, `clip-path`, and CSS custom properties directly inside container refs rather than triggering heavy layout recalculations.

---

## 2. Color & Accent Palette

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Void Obsidian | `--sc-bg` | `#07070B` | Primary exhibition backdrop and light-falloff sink |
| Graphite Well | `--sc-surface` | `#0E0E14` | Inner recessed stage well behind optical cards |
| Card Slate | `--sc-surface-card` | `#13131C` | Default dark showcase card fill |
| Elevated Edge | `--sc-surface-elevated` | `#1B1B27` | Nested chip surfaces and code drawers |
| Alabaster Text | `--sc-text` | `#F4F4F8` | Primary headings, card indices, and tabular metrics |
| Telemetry Cyan | `--sc-accent-cyan` | `#38BDF8` | Default optical accent swatch |
| Prism Violet | `--sc-accent-violet` | `#A78BFA` | Secondary spectral swatch preset |
| Volt Lime | `--sc-accent-volt` | `#CCFF00` | High-energy kinetic swatch preset |
| Signal Rose | `--sc-accent-rose` | `#FB7185` | Warm contrast swatch preset |

**Intensity Calibration**: The sticky Glow Intensity toggle (`Low` / `Med` / `High`) scales `--sc-glow-intensity` (`0.42` / `0.72` / `1`), radial spotlight radius (`220px` / `300px` / `390px`), holographic sheen opacity, and laser beam ambient blur uniformly across all four cards.

---

## 3. Typography & Tabular Telemetry

- **Display & Labels**: `Inter` / `SF Pro Display` with tight `-0.03em` tracking on headings and crisp `600` weight on card titles.
- **Monospace Metadata**: `JetBrains Mono` for `[01..04]` indices, blueprint CAD dimensions (`--radius-card`, `gap: 16px`), CSS snippet drawers, and color hex swatches.
- **Tabular Figures**: Apply `font-variant-numeric: tabular-nums` to all KPIs, latency metrics, flip-card hashes, and coordinate readouts so live updates never cause horizontal jitter.

---

## 4. Layout, Spacing & Responsive Rhythm

- **Sticky Lab Bar**: Docked cleanly at `top: 0` with frosted dark glass (`rgba(7, 7, 11, 0.84)` + `blur(18px)`), grouping Accent swatches, Glow Intensity toggle, and Tilt Reset trigger.
- **Desktop Grid (`>= 960px`)**: Two-column exhibition rhythm (`repeat(2, minmax(0, 1fr))`) where Card `01` (Proximity Glow Trio) and Card `04` (Optical X-Ray Blueprint Lens) span both columns (`grid-column: 1 / -1`) while Cards `02` and `03` sit side by side.
- **Tablet (`768px`)**: Cards stack gracefully to single column while the Proximity Glow Trio retains three adjacent columns across `720px` of usable width.
- **Mobile (`390px`)**: Root enforces `overflow-x: clip`. The Trio collapses to a vertical stack sharing container pointer coordinates, the X-Ray lens pairs with a direct horizontal range slider for effortless touch sweeping, and every card stays completely inside the viewport.

---

## 5. Component Anatomy & Variants

1. **01 Proximity Glow Trio**: Three adjacent dark cards inside a shared pointer-tracking wrapper. Moving across any card writes `--mx` and `--my` relative to each sibling card's bounding box so the `1px` radial border spotlight visibly bleeds across adjacent edges.
2. **02 3D Holographic Foil Card**: A `perspective(900px)` tilt pass card applying damped `rotateX` / `rotateY` angles, shifting diagonal iridescent foil sheen, and tracking a specular radial glare hotspot. Clicking (or pressing Enter/Space) flips the card `180deg` along Y to reveal its tabular summary back face.
3. **03 Rotating Laser Border Beam**: Precision metric card with a rotating `conic-gradient` beam clipped through an outer `1px` border track backed by a subtle blurred halo. Includes an inline `1x / 2x / Pause` speed selector.
4. **04 Optical X-Ray Blueprint Lens**: Dual-layer dashboard module combining a polished UI surface with an aligned CAD wireframe & token blueprint revealed through a circular `clip-path: circle(Rpx at Xpx Ypx)` lens and draggable range slider.

---

## 6. Motion Timing & Animation Curves

- **Proximity Border Falloff**: Opacity transitions smoothly over `240ms ease` when entering or leaving the trio wrapper while coordinates update directly on pointer events for zero latency.
- **Holographic Tilt & Reset**: Active tilt tracks at `70ms linear` for tactile crispness; pointer leave snaps back to flat `(0deg, 0deg)` with `560ms cubic-bezier(0.22, 1, 0.36, 1)`. Card flip animates `rotateY` over `640ms cubic-bezier(0.22, 1, 0.36, 1)`.
- **Laser Border Beam**: Pure GPU `transform: rotate(360deg)` at `3600ms linear infinite` (`1x`), `1800ms linear infinite` (`2x`), or `animation-play-state: paused` (`Pause`).
- **Blueprint Lens**: Instant `onPointerMove` and slider tracking with a subtle circular SVG reticle ring anchored to the clip boundary.

---

## 7. Accessibility & Token Contract

- **Keyboard Parity**: Every card header control, speed toggle, accent swatch (`aria-pressed`), flip card (`role="button"`, Enter/Space trigger), and X-Ray range slider (`aria-label`) operates natively via keyboard with clear `:focus-visible` accent rings.
- **Copy Feedback**: Each card's `Copy Code` button pairs `navigator.clipboard.writeText` with a hidden `<textarea>` + `execCommand("copy")` fallback and immediate visual `Copied` confirmation.
- **Reduced Motion**: Under `@media (prefers-reduced-motion: reduce)`, laser beam rotation pauses, holographic tilt stays flat while preserving specular contrast, and flip transitions reduce cleanly.
- **Standalone Tokens**: All custom properties live in single-line `:root` format inside `tokens.css`; `Page.tsx` references `var(--sc-*, fallback)` without static CSS imports.

---

## 8. Anti-Patterns

- **NO** stacked eyebrow, subtitle, or card description prose cluttering the visual showcase stage.
- **NO** `box-shadow` blur keyframes or animating `width`/`height`/`top`/`left` inside the rotating laser beam—use pure `transform: rotate()` inside an `overflow: hidden` `1px` frame.
- **NO** `Math.random()` inside render functions for sparklines, foil patterns, or blueprint labels; keep all coordinates and metrics deterministic.
- **NO** clipping the 3D holographic card with `overflow: hidden` on its `perspective` parent, which breaks `preserve-3d` depth.
- **NO** relying solely on hover for the X-Ray lens—always expose direct touch drag and a synchronized range slider.
