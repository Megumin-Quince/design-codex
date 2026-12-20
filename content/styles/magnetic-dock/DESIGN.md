# Magnetic Dock & Radial Menus (`magnetic-dock`)

> Physics-driven obsidian glass navigation primitives featuring a Gaussian magnification dock, four-state morphing Dynamic Island, dual-layer magnetic pull buttons, and a staggered orbital radial quick menu.

---

## 1. Visual Philosophy

- **Weight & Elasticity in Dark Glass**: Interactive surfaces float gently above Deep Obsidian (`#08090C`) with razor-thin specular rims (`rgba(255, 255, 255, 0.16)`) and crisp backdrop blur so motion feels weighted, tactile, and immediately responsive.
- **Direct Interactive Entry**: Showcases open straight into the title, sticky physics bar, and live interactive stages with zero redundant descriptive blurbs between headers and controls.
- **Unified Physics Contract**: Selecting `Crisp`, `Bouncy`, or `Viscous` recalibrates every dock lift, island morph, button snap-back, and radial stagger globally so teams can audition interaction feel in real time.

---

## 2. Color & Accent Palette

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Deep Obsidian | `--md-bg` | `#08090C` | Primary exhibition backdrop |
| Glass Well | `--md-surface` | `#101218` | Recessed stage cavity framing floating elements |
| Card Graphite | `--md-surface-card` | `#141720` | Showcase module container surface |
| Island Pitch | `--md-surface-island` | `#050507` | High-contrast hardware cutout capsule |
| Crisp White | `--md-text` | `#F5F7FA` | Primary typography, active icon strokes, and labels |
| Telemetry Cyan | `--md-accent-cyan` | `#38BDF8` | Default active dot, EQ bars, progress arc, and rings |
| Prism Violet | `--md-accent-violet` | `#A78BFA` | Secondary spectral swatch preset |
| Volt Lime | `--md-accent-volt` | `#CCFF00` | High-visibility kinetic swatch preset |
| Warm Amber | `--md-accent-amber` | `#FBBF24` | Studio warmth accent swatch preset |

---

## 3. Typography & Tabular Telemetry

- **Display & UI Labels**: `Inter` / `SF Pro Display` with crisp `-0.03em` heading tracking and concise single-word tooltips inside floating dock pills.
- **Monospace Specs**: `JetBrains Mono` for `[01..04]` indices, timer digits, sync percentages, physics preset labels, degree marks, and expandable HTML/CSS drawers.
- **Tabular Figures**: Enable `font-variant-numeric: tabular-nums` across the Focus Timer countdown (`24:59`), Cloud Sync readout (`%`), and interaction counters so changing numbers never shift pill widths.

---

## 4. Layout, Spacing & Responsive Rhythm

- **Sticky Lab Bar**: Pinned at `top: 0` with translucent obsidian glass (`rgba(8, 9, 12, 0.84)` + `blur(18px)`), grouping the Physics Preset switcher (`Crisp / Bouncy / Viscous`) and Accent color swatches.
- **Desktop Grid (`>= 960px`)**: Two-column layout (`repeat(2, minmax(0, 1fr))`) giving Card `01` (Gaussian Magnification Dock) and Card `04` (Orbital Radial Quick Menu) full panoramic width (`grid-column: 1 / -1`) while Card `02` (Dynamic Island) and Card `03` (Magnetic Pull Buttons) sit side by side.
- **Tablet (`768px`)**: Cards stack cleanly into one spacious column with preserved magnification and island headroom.
- **Mobile (`390px`)**: Root applies `overflow-x: clip`. The dock shrinks icon tiles smoothly so all 7 icons stay on one row without horizontal scroll, Dynamic Island caps width at `calc(100% - 1rem)`, and the radial orbit scales its radius inward cleanly inside the viewport.

---

## 5. Component Anatomy & Variants

1. **01 Gaussian Magnification Dock**: Seven crisp Lucide vector icons inside rounded-squircle glass tiles. Pointer proximity applies a Gaussian scale curve (`1 + 0.58 * exp(-d² / 2σ²)`) with upward lift, floating tooltip pill, active indicator dot, and tactile click bounce.
2. **02 Morphing Dynamic Island**: Pitch-black capsule morphing fluidly across four states—`Idle`, `Audio Waveform` (animated deterministic EQ bars), `Focus Timer` (working start/pause/reset countdown), and `Cloud Sync` (animated SVG progress arc + completion check).
3. **03 Magnetic Pull Buttons**: Three archetypes (Solid Primary Pill, Glass Outline Pill, Circular Icon Trigger) translating outer surface (`0.30x`) and inner label/glyph (`0.16x`) toward the pointer for true parallax depth, snapping cleanly back on pointer leave.
4. **04 Orbital Radial Quick Menu**: Central trigger rotating `45deg` (`+` to `×`) to fan out five staggered action buttons along a circular arc (`92px` radius). Selecting an item updates the live status readout chip; pressing `Escape` dismisses the menu.

---

## 6. Motion Timing & Animation Curves

- **Crisp**: `180ms` · `cubic-bezier(0.2, 0.9, 0.25, 1)` · `35ms` radial stagger.
- **Bouncy**: `420ms` · `cubic-bezier(0.34, 1.56, 0.64, 1)` · `55ms` radial stagger.
- **Viscous**: `620ms` · `cubic-bezier(0.22, 1, 0.36, 1)` · `75ms` radial stagger.
- **Click Bounce**: Deterministic `380ms` vertical squash-and-hop keyframe when activating dock icons.
- **Audio Waveform**: Five GPU `scaleY` bars with staggered deterministic durations/delays (`transform-origin: bottom`).

---

## 7. Accessibility & Token Contract

- **Focus & Keyboard**: Dock icons expose `aria-label` and `aria-pressed`; Dynamic Island mode pills use `role="group"`; the radial trigger exposes `aria-expanded` and collapses on `Escape`.
- **Copy Code Parity**: Every card header pairs `[01..04] [Title]` opposite a working `Copy Code` button using `navigator.clipboard.writeText` with a hidden `<textarea>` + `execCommand("copy")` fallback and immediate `Copied` visual toggle.
- **Reduced Motion**: Under `@media (prefers-reduced-motion: reduce)`, EQ bars freeze into a balanced static waveform, bounce keyframes turn off, and transitions collapse to instant calm state swaps.
- **Standalone Tokens**: Custom properties stay single-line inside `:root` in `tokens.css`; `Page.tsx` uses `var(--md-*, fallback)` inline without static CSS imports.

---

## 8. Anti-Patterns

- **NO** eyebrow kickers, subtitle filler paragraphs, or footer disclaimers above or below interactive stages.
- **NO** layout-thrashing animations on `margin` or `padding` inside 60fps EQ bars or hover tooltips—prefer `transform` and `opacity`.
- **NO** `Math.random()` inside render loops for waveform bars or sync progress percentages; keep animation profiles deterministic.
- **NO** clipping elevated dock tooltips or magnified squircles with tight `overflow: hidden` frames.
- **NO** unlabeled icon-only buttons across the dock, island timer, or orbital radial menu.
