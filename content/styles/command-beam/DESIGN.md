# Command Palette & Signal Beams (`command-beam`)

> Four AI-era interaction primitives uniting animated SVG Bezier signal beams, a live keyboard-driven `⌘K` fuzzy launcher, opposing CSS orbiting constellations, and a morphing inline AI prompt bar.

---

## 1. Visual Philosophy

- **Signal Clarity Over Decoration**: Luminous energy flows strictly along meaningful connections—curved rails show data topology, keyboard highlights lock selection instantly, and conic borders pulse quietly around ready input bars.
- **Tactile Keyboard Craft**: Every launcher row pairs crisp icons, aligned group dividers, and monospaced shortcut caps so power users never need a pointer to execute commands.
- **Restrained Obsidian Stage**: Deep blue-black graphite (`#07080D` / `#10121A`) separates active beam pulses and subtle hairline rings without blinding bloom or noisy background filler.

---

## 2. Color & Accent Palette

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Deep Obsidian | `--color-bg` | `#07080D` | Exhibition backdrop canvas |
| Graphite Panel | `--color-surface` | `#10121A` | Specimen card and embedded palette surface |
| Elevated Chrome | `--color-surface-elevated` | `#171A25` | Nodes, keyboard caps, and active rows |
| Pure Light | `--color-text` | `#F8FAFC` | Primary labels, headings, and selected items |
| Signal Sky | `--color-accent-sky` | `#38BDF8` | Default telemetry beam & highlight swatch |
| Circuit Emerald | `--color-accent-emerald` | `#34D399` | Live success & verified flow swatch |
| Core Violet | `--color-accent-violet` | `#A78BFA` | Agent reasoning & neural hub swatch |

**Contrast Rule**: Active selected items pair dark translucent accent fills (`--color-accent-soft`) with full-luminance white text and crisp accent borders to maintain sharp legibility on dark obsidian.

---

## 3. Typography & Telemetry Metadata

- **UI Sans**: `Inter` / `SF Pro Text` for command titles, node chips, and prompt controls.
- **Monospace Shortcuts**: `JetBrains Mono` for `⌘K`, `G H`, `T E`, orbital ring tags, and expandable code snippets.
- **Compact Information Hierarchy**: Single-line card headers align `[01..04] [Title]` directly opposite `[Code]` and `[Copy Code]` with zero redundant description lines.

---

## 4. Layout, Spacing & Responsive Rhythm

- **Sticky Lab Bar**: Docked at `top: 0` on translucent obsidian glass, exposing `Beam Speed` (`Slow / Normal / Fast`) and 3 accent swatches (`Sky`, `Emerald`, `Violet`).
- **Two-Column Stage Grid**: `repeat(2, minmax(0, 1fr))` on desktop and tablet (`>= 768px`), stacking cleanly to a single column below `768px`.
- **Responsive SVG Hub**: Uses intrinsic `viewBox="0 0 560 240"` scaling smoothly from `1280px` down to `390px` without overflowing card bounds.
- **Mobile Safety (`390px`)**: Root enforces `overflow-x: clip`, wrapping node toggle chips and prompt preset pills cleanly inside card padding.

---

## 5. Component Anatomy & Variants

1. **Animated Signal Beams Hub**: SVG cubic Bezier topology linking 3 source nodes (`Spec / Tokens / Code`) through a central glowing AI Core to 3 destination nodes (`Cursor / Claude / Web`), with pulsing `stroke-dashoffset` beams and interactive route toggles.
2. **Live `⌘K` Fuzzy Command Launcher**: Embedded command dialog supporting fuzzy subsequence filtering across 7 actions (`Navigation / Actions / Tokens`), `↑`/`↓`/`Enter`/`Escape` navigation, shortcut keycaps, and executed command toast feedback.
3. **Orbiting Constellation**: Opposing counter-rotating concentric dashed rings carrying 7 upright Lucide satellites; includes `Pause / Resume` control and click-to-inspect core readout.
4. **Morphing AI Prompt Bar**: Inline glowing-border prompt pill with preset chips (`Refactor / Audit / Tokens`), three-state animated submit button (`Idle → Thinking → Ready`), and collapsible structured output chip.

---

## 6. Motion Timing & Animation Curves

- **Speed Multiplier**: `Slow` (`0.55x`), `Normal` (`1x`), `Fast` (`1.75x`) scale beam travel, orbit revolution, border spin, and thinking morph duration proportionally.
- **Signal Beam Dash**: `2200ms linear infinite` `stroke-dashoffset` sweep along Bezier curves with staggered per-path offsets.
- **Orbiting Rings**: Inner ring `18s` clockwise; outer ring `26s` counter-clockwise; satellite nodes apply equal opposite rotation so icons remain upright.
- **Border Glow Rotation**: `3200ms linear infinite` rotating conic gradient masked inside a `1.5px` border ring.
- **Send Morph**: `Idle` transitions to `Thinking` shimmer (`1250ms` scaled by speed) before snapping cleanly to `Ready` confirmation checkmark.

---

## 7. Accessibility & Token Contract

- **Keyboard Navigation**: The `⌘K` command input uses `role="combobox"`, `aria-expanded`, `aria-activedescendant`, and listbox option semantics for reliable screen-reader feedback.
- **Toggle Semantics**: Signal path pills, speed toggles, accent swatches, orbit pause, and drawer triggers declare `aria-pressed` or `aria-expanded` explicitly.
- **Reduced Motion**: Inside `@media (prefers-reduced-motion: reduce)`, beam dashes, conic border spin, and orbital revolutions pause smoothly while keeping all nodes and controls crisp and interactive.
- **Token Architecture**: All color, rail, radius, typography, and motion tokens reside inside single-line `:root` properties in `tokens.css`.

---

## 8. Strict Anti-Patterns

- **NO** crossing spaghetti Bezier paths when clean fan-in / fan-out symmetry conveys topology effortlessly.
- **NO** non-interactive fake command palettes — typing, arrow keys, `Enter`, and click execution must all operate genuinely.
- **NO** rotating satellite icons upside down — pair every ring rotation with matching counter-rotation on child buttons.
- **NO** stacked eyebrow/subtitle prose bloat above hero titles or inside showcase cards.
- **NO** `Math.random()` or synchronous `setState` inside top-level effects.
