# Chromatic Kinetic Showcase (`prism-kinetic`)

> A high-impact interactive showcase specification pairing void-carbon depth with prismatic holographic foil borders, cursor-reactive 3D tilt, kinetic display marquees, and live frame telemetry.

---

## 1. Visual Philosophy

- **Choreographed Kinetic Energy**: Motion is structural, not incidental. Every hover tilt, conic-gradient border, and scrolling ribbon responds directly to user velocity or spatial pointer coordinates.
- **Prismatic Dispersion Over Generic Purple**: Break the generic indigo/violet SaaS stereotype by splitting highlights across pure optical spectrum stops: Prism Cyan (`#00F0FF`), Volt Lime (`#CCFF00`), Laser Coral (`#FF3366`), and Solar Amber (`#FFAA00`).
- **Darkroom Precision Contrast**: Keep container backdrops pitch carbon (`#06070A` / `#0D1017`) so crisp `#FFFFFF` typography and holographic edge foils command instant focal hierarchy.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Void Carbon Canvas | `--color-bg` | `#06070A` | Primary full-bleed viewport backdrop |
| Stage Panel Surface | `--color-surface` | `#0D1017` | 3D perspective showcase cards, telemetry console |
| Elevated HUD Surface | `--color-surface-elevated` | `#141824` | Active mode pills, hovering preview overlays |
| Primary Ink | `--color-text` | `#F8FAFC` | Oversized Space Grotesk headlines and telemetry keys |
| Muted Ink | `--color-text-muted` | `#94A3B8` | Supporting labels, render notes, coordinates |
| Prism Cyan | `--color-accent` | `#00F0FF` | Primary optical beam highlights, active mode strokes |
| Volt Lime | `--color-volt` | `#CCFF00` | Live 120 FPS pulse beacon, primary kinetic action CTA |
| Laser Coral | `--color-coral` | `#FF3366` | Chromatic counter-refraction gradient stop and error/peak markers |

**Contrast Rule**: Primary kinetic buttons using `#CCFF00` Volt Lime must pair exclusively with `#06070A` dark carbon ink (`> 15:1` contrast). Never place white text over Volt Lime.

---

## 3. Typography Hierarchy

- **Font Stack**: `Space Grotesk` for geometric wide-stance kinetic display headlines and outlined marquee bands; `Inter` for readable narrative copy; `JetBrains Mono` uppercase for frame-rate telemetry and shader tags.
- **Hero Display (`--text-hero`)**: `clamp(2.75rem, 6.5vw, 5.25rem)`, weight `700`, tracking `-0.04em`, line-height `0.98`.
- **Outlined Marquee Text**: `clamp(2rem, 5vw, 3.75rem)` alternating filled `#F8FAFC` words with `1px` transparent-fill `-webkit-text-stroke` words.

---

## 4. Layout & Spacing Rhythm

- **Split Kinetic Hero**: 12-column hero pairing assertive asymmetric left-aligned headline + shader mode controls with a right-side `perspective(1100px)` interactive 3D prism stage.
- **Full-Bleed Kinetic Marquee Strip**: Edge-to-edge `1px` bordered ticker band separating hero experimentation from curated interactive installation rows.
- **Strict Horizontal Overflow Clip**: Wrap animated marquee ribbons and rotating conic borders inside `overflow: clip` containers so mobile `390px` viewports stay locked with zero horizontal scroll.

---

## 5. Component Anatomy

- **3D Tilt Holographic Stage**: Container computing bounded `rotateX` / `rotateY` (`+/- 9deg`) from `onPointerMove` normalized coordinates, layered over a rotating `conic-gradient` prismatic border mask (`1.5px`) and pointer-following radial specular glare.
- **Shader Mode Switcher**: Tabular mono tabs (`01 / PRISM REFRACT`, `02 / VOLT WIREFRAME`, `03 / SOLAR FLUX`) + speed multiplier (`1x`, `2x`, `4x`) altering live SVG geometry harmonics and shader metrics.
- **Interactive Installation Row**: Hover-reactive list rows displaying project index, render engine tag, FPS cap, and an accompanying live generative preview pane.

---

## 6. Motion & Micro-Interactions

- **GPU Transform Physics**: Drive 3D tilt, SVG ring rotation, and marquee translation exclusively via `transform` and `opacity`.
- **Reduced Motion Safety**: Wrap continuous conic foil spin, pulse indicators, and marquee drift inside `@media (prefers-reduced-motion: no-preference)`. Under `prefers-reduced-motion: reduce`, freeze animations cleanly with full content legibility.

---

## 7. Page Section Blueprint

1. **Telemetry Sticky Bar**: Brand mark, pulsing Volt Lime `120 FPS // WEBGPU` indicator, and solid Volt CTA.
2. **Interactive 3D Prism Hero**: Kinetic headline, shader mode & harmonic speed toggles, and cursor-tilting holographic prism stage.
3. **Seamless Chromatic Ticker**: Alternating solid and stroked typographic marquee band.
4. **Interactive Showreel Matrix**: Selectable installation list coupled with a live vector preview card.
5. **High-Voltage Closing Callout & Colophon**: Bold Volt Lime conversion strip over void carbon.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** lazy generic `#8B5CF6` / `#6366F1` purple-indigo SaaS gradients pretending to be creative tech.
- **NO** unbounded `overflow-x` animations that cause horizontal scrollbar flicker on mobile viewports.
- **NO** low-contrast white text over bright `#CCFF00` or `#00F0FF` fills.
- **NO** un-clipped `prefers-reduced-motion` infinite strobe effects.
