# Obsidian Bento Spotlight (`bento-spotlight`)

> A high-craft dark product showcase engineered around deep obsidian planes, converging SVG light beams, switchable aura accents, and a cursor-proximity spotlight bento grid.

---

## 1. Visual Philosophy

- **Light Reveals Structure**: Rather than relying on heavy drop shadows or saturated purple backgrounds, surfaces remain restrained in deep obsidian (`#07080B` / `#101218`) with razor-thin `rgba(248, 250, 252, 0.08)` borders illuminated strictly where the cursor passes.
- **One Switchable Aura at a Time**: A single controlled optical accent (`Cyan #38BDF8`, `Volt #B4FF39`, or `Rose #FB7185`) propagates cleanly across hero beams, border spotlights, SVG signal pulses, keycap glows, and primary CTAs.
- **Interactive Micro-Proof**: Every bento tile demonstrates engineering craft directly—signal routing, 3D specular tilt, live keyboard shortcuts, odometer roll, dynamic glow refraction, and cross-surface parity.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Deep Obsidian Canvas | `--color-bg` | `#07080B` | Primary page canvas |
| Elevated Tile Surface | `--color-surface` | `#101218` | Bento cards, panels, and switcher strips |
| Inset Well | `--color-surface-inset` | `#0B0D12` | Recessed interactive wells, keycap trays |
| Primary Ink | `--color-text` | `#F8FAFC` | Display headlines, values, primary labels |
| Muted Ink | `--color-text-muted` | `#94A3B8` | Secondary labels and inactive nav items |
| Hairline Border | `--color-border` | `rgba(248, 250, 252, 0.08)` | Subtle base card outline |
| Aura Cyan | `--color-aura-cyan` | `#38BDF8` | Default optical accent |
| Aura Volt | `--color-aura-volt` | `#B4FF39` | High-energy alternate accent |
| Aura Rose | `--color-aura-rose` | `#FB7185` | Warm crimson-rose alternate accent |

**Contrast Rule**: On solid Aura fills (`#38BDF8`, `#B4FF39`, `#FB7185`), always set button/badge text to `#07080B` (`>= 9:1` contrast) — never place white ink on bright Volt or Cyan pills.

---

## 3. Typography Hierarchy

- **Display (`--font-display`)**: `Space Grotesk` `700` with tight `-0.04em` tracking for the centered converging-beam hero and section headers.
- **UI Body (`--font-body`)**: `Inter` `500–600` for concise tile titles, architecture labels, and pricing comparisons.
- **Telemetry Mono (`--font-mono`)**: `JetBrains Mono` with `tabular-nums` for latencies, odometer counters, tilt readouts, and shortcut caps.

---

## 4. Layout & Spacing Rhythm

- **4-Column Balanced Bento Matrix**: On desktop (`lg:grid-cols-4`), Row 1 packs Tile 1 (`col-span-2`) + Tile 2 (`col-span-1`) + Tile 3 (`col-span-1`); Row 2 packs Tile 4 (`col-span-1`) + Tile 5 (`col-span-1`) + Tile 6 (`col-span-2`). Zero orphan gaps across `desktop` (`4 cols`), `tablet` (`2 cols`), and `mobile` (`1 col`).
- **Max Container Width**: `1240px` centered with crisp `14px` gutters so adjacent card border spotlights bleed naturally across neighbors.

---

## 5. Component Anatomy

- **Spotlight Tile Frame**: Relative rounded container (`18px`) combining an outer masked radial-gradient border (`::before` keyed to `--mx`, `--my`) and an inner subtle radial surface sheen (`--aura-intensity`).
- **Signal Beam Tile (Wide)**: SVG curved paths linking `Prompt → Tokens → UI → Ship` with animated forward and return pulses.
- **3D Pass Card**: Pointer-tilting `RAYFORGE PRO` pass with specular gradient sheen.
- **Shortcut Tester**: Tactile keycaps (`⌘K`, `G`, `R`, `S`) responding to both clicks and real `keydown` listeners.
- **Rolling Odometer**: Vertical `0–9` digit strips transitioning smoothly on `10x / 100x / 1k` selection.
- **Refraction Slider & Mode Parity Strip**: Live `--aura-intensity` slider controlling the entire grid plus instant `Obsidian / Graphite / Paper` UI preview parity.

---

## 6. Motion & Micro-Interactions

- **Zero-Rerender Pointer Tracking**: `onPointerMove` updates `--mx` and `--my` CSS variables directly on each tile DOM ref for locked 60–120 FPS spotlight tracking.
- **Reduced Motion Safeguard**: Beam dash travel, pulse rings, and transitions respect `@media (prefers-reduced-motion: reduce)`.

---

## 7. Page Section Blueprint

1. **Minimal Obsidian Nav Bar**: Mark, 3 links, compact Aura dot switcher, and primary CTA.
2. **Converging SVG Light-Beam Hero**: Dramatic radial beam fan behind bold centered `<h1>`, live Aura pill bar, and dual CTAs.
3. **6-Tile Cursor-Proximity Bento Grid**: Full balanced `2+1+1` / `1+1+2` showcase matrix.
4. **Architecture / Pricing Switcher Strip**: Interactive toggle between 3-column system architecture metrics and tiered pricing.
5. **Closing CTA Band & Minimal Footer**: Luminous top hairline beam, bold closing headline, and compact footer.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** unrequested rainbow neon clutter — limit active luminescence strictly to the single chosen Aura accent.
- **NO** per-pixel React `setState` on mousemove across the bento grid; write `--mx`/`--my` directly to DOM style properties.
- **NO** white text on `#B4FF39` Volt or `#38BDF8` Cyan buttons.
- **NO** stacked eyebrow + heading + verbose subtitle blocks inside bento tiles or hero headers.
