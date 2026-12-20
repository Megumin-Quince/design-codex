# Kinetic Text & Split-Flap Kit (`kinetic-typography`)

> Four high-contrast dark-stage text motion primitives uniting monospace cipher decoding, mechanical Solari split-flap drums, spring word-slot cycling, and radial spotlight chromatic wordmarks.

---

## 1. Visual Philosophy

- **Mechanical Precision Meets Optical Drama**: Kinetic typography must snap with physical discipline rather than drifting noiselessly. Flap plates carry hairline split seams and bevel depth; cipher glyphs resolve strictly left-to-right; chromatic beams reveal high-energy color only inside the focused aperture.
- **Zero Chrome Noise**: Cards frame only the numeric index, concise title, copy/code controls, and the live typographic stage. No decorative paragraph clutter competes with glyph silhouettes.
- **Deterministic First Paint**: SSR and initial hydration display clean legible target text before any pointer interaction, hover replay, or interval sweep starts.

---

## 2. Color & Accent Palette

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Void Obsidian | `--color-bg` | `#08090C` | Full-bleed exhibition canvas |
| Graphite Stage | `--color-surface` | `#111319` | Specimen card shell |
| Plate Charcoal | `--color-surface-plate` | `#151821` | Mechanical split-flap & odometer drum housing |
| Pure Light | `--color-text` | `#F8FAFC` | Resolved primary glyphs and titles |
| Telemetry Cyan | `--color-accent-cyan` | `#38BDF8` | Default electric cyan accent swatch |
| Signal Amber | `--color-accent-amber` | `#FBBF24` | Departure-board classic amber accent swatch |
| Volt Lime | `--color-accent-volt` | `#CCFF00` | High-voltage kinetic accent swatch |

**Contrast Rule**: Active word-slot pills pair luminous accent backgrounds (`#38BDF8`, `#FBBF24`, `#CCFF00`) with deep ink (`#071018`) to hold strong readability above WCAG AA across all three swatches.

---

## 3. Typography & Telemetry Metadata

- **Display Sans**: `Inter` / `SF Pro Display` with tight `-0.03em` to `-0.04em` tracking for spring word-slots and oversized torch wordmarks.
- **Monospace Precision**: `JetBrains Mono` with `font-variant-numeric: tabular-nums` for cipher scramble lockouts, Solari flap characters, odometer strips, and expandable code drawers.
- **Zero Wrapping Distortion**: Fixed-width character slots prevent horizontal reflow jitter while glyphs cycle rapidly inside scramble and flap frames.

---

## 4. Layout, Spacing & Responsive Rhythm

- **Sticky Lab Bar**: Docked cleanly at `top: 0` with translucent obsidian glass (`blur(16px)`), grouping `Trigger All Replay`, `Motion Speed` (`Slow / Normal / Fast`), and 3 accent swatches.
- **Two-Column Stage Grid**: `repeat(2, minmax(0, 1fr))` on desktop and tablet (`>= 768px`), collapsing smoothly to a single column below `768px`.
- **Card Header Anatomy**: Single-line flex row aligning `[01..04] [Title]` opposite `[Code]` and `[Copy Code]` controls with crisp hairline dividers.
- **Mobile Safety (`390px`)**: Root enforces `overflow-x: clip`, wrapping flap plates and hero controls gracefully without horizontal clipping.

---

## 5. Component Anatomy & Variants

1. **Cipher Scramble Decode**: Monospace headline resolving left-to-right across randomized glyph sweeps inside `setInterval`, highlighting active unresolved characters in the selected accent.
2. **Solari Split-Flap & Odometer**: Five fixed-width hinged character plates (`READY / BUILD / SHIP! / LIVE!`) featuring a horizontal split seam and `rotateX` turnover flap, paired with a four-drum vertical rolling odometer (`+1 / +128 / Reset`).
3. **Spring Word-Slot Cycler**: Editorial headline frame enclosing a clip-masked accent pill slot rotating through four curated words with spring vertical slide, `Play/Pause`, and manual step controls.
4. **Cursor Torch Chromatic Text**: Layered ghost outline wordmark beneath a `radial-gradient` masked electric chromatic gradient duplicate driven by `onPointerMove` with an automatic sweep fallback for touch viewports.

---

## 6. Motion Timing & Animation Curves

- **Speed Multiplier**: `Slow` (`0.6x`), `Normal` (`1x`), `Fast` (`1.6x`) scale intervals and CSS animation durations coherently.
- **Cipher Sweep**: `44ms` baseline frame tick scaled inversely by speed, locking one glyph every three ticks.
- **Solari Flap Turn**: `420ms` top-half fold (`rotateX(0deg → -90deg)`) plus bottom-half unfold (`rotateX(90deg → 0deg)`) using `cubic-bezier(0.22, 0.85, 0.36, 1)`.
- **Odometer Drum**: `520ms` GPU `translateY()` strip glide using `cubic-bezier(0.22, 1.32, 0.36, 1)` overshoot.
- **Word-Slot Slide**: `460ms` vertical clip-mask swap paired with automatic `2400ms` advance interval when playing.

---

## 7. Accessibility & Token Contract

- **Deterministic Labels**: Provide stable accessible labels (`aria-label`) containing the target string so screen readers never announce rapidly flashing scramble characters.
- **Keyboard & Focus Parity**: Replay, speed, swatch, flip, odometer, and play/pause controls use native `<button>` elements with visible focus rings and `aria-pressed` states.
- **Reduced Motion**: Under `@media (prefers-reduced-motion: reduce)`, auto-cycling timers pause, flap rotation snaps cleanly to final characters, and the torch wordmark displays a soft centered static beam.
- **Token Architecture**: All palette, font, sizing, and timing properties live in single-line `:root` definitions in `tokens.css`.

---

## 8. Strict Anti-Patterns

- **NO** calling `Math.random()` or `Date.now()` directly inside React render functions — keep scramble updates strictly inside timer callbacks.
- **NO** layout-shifting proportional fonts inside scramble or split-flap frames that cause sibling elements to bounce horizontally.
- **NO** stacked subtitle paragraphs or noisy spec footnotes inside kinetic card thumbnails.
- **NO** infinite aggressive flashing below `400ms` full-contrast strobe thresholds that strain vision or trigger motion sickness.
- **NO** missing fallback for touch devices on cursor-reactive mask effects — always pair pointer tracking with a calm auto-sweep fallback.
