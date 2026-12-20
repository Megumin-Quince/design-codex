# Progress Bars & Meters (`progress-bars`)

> A calibrated light-mode progress component kit translating determinate transfers, radial quotas, buffered media streams, indeterminate waits, brutalist steps, and obsidian bandwidth telemetry into tactile, accessible UI primitives.

---

## 1. Visual Philosophy

- **Truthful Momentum**: Progress indicators exist to reduce cognitive uncertainty—never decorate a bar with erratic speed jumps, fake stalls, or arbitrary neon glow when a calm hairline track tells the story faster.
- **Tactile Material Range**: The alabaster laboratory canvas (`#F8FAFC`) holds six deliberate material dialects—from optical frosted liquid glass to Swiss neo-brutalist stepped blocks and recessed dark telemetry—so teams can pick the exact weight their interface calls for.
- **Zero Numeric Jitter**: Every readout (`0%–100%`, `MB/s`, `ETA`, step counts) is locked to `font-variant-numeric: tabular-nums` so numbers never horizontally shift surrounding badges during rapid ticks.

---

## 2. Color & Semantic Status System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Alabaster Lab | `--color-bg` | `#F8FAFC` | Neutral gallery backdrop with ultra-subtle dot matrix texture |
| Pure Sheet | `--color-surface` | `#FFFFFF` | Specimen cards and frosted light control surfaces |
| Deep Ink | `--color-text` | `#0F172A` | Primary headings, percentages, and active brutalist labels |
| Refraction Blue | `--color-accent` | `#0066FF` | Default `Active` determinate fill and liquid glass halo |
| Success Emerald | `--color-success` | `#10B981` | Completed (`100%`) and `Success` state confirmation |
| Warning Amber | `--color-warning` | `#F59E0B` | Throttled, queued, or retry-pending status accent |
| Error Crimson | `--color-error` | `#EF4444` | Failed upload, broken pipe, or stalled transfer state |
| Obsidian Panel | `--color-surface-obsidian` | `#09090B` | Embedded dark telemetry meter container paired with `#38BDF8` ticks |

**Contrast Rule**: Keep muted labels at `#475569` or darker over `#FFFFFF` / `#F8FAFC` surfaces (`>= 7:1`), and reserve pure white badges over solid status fills (`#0066FF`, `#059669`, `#B45309`, `#DC2626`) or dark ink inside pale tints.

---

## 3. Typography & Numeric Readouts

- **Display & Body**: `Inter` / `SF Pro Display` with tight heading tracking (`-0.028em`) for crisp laboratory presentation.
- **Monospace Telemetry**: `JetBrains Mono` strictly for numeric percentages, buffer MB counters, bandwidth tick scales, ETA timers, and copied HTML/CSS source views.
- **Tabular Alignment**: Always apply `font-variant-numeric: tabular-nums` to live metrics and range readouts so layout widths remain static during 0% to 100% sweeps.

---

## 4. Layout, Spacing & Responsive Rhythm

- **Sticky Component Lab Bar**: Anchored at `top: 0` with frosted backdrop blur (`blur(16px)`), grouping range slider, quick presets (`18%`, `64%`, `100%`), Auto-Simulate playback, Status selector, and Size (`SM`/`MD`/`LG`) switcher inside a compact wrapping flex row.
- **Gallery Grid**: Max container `--container-max: 1180px`, `repeat(2, minmax(0, 1fr))` on desktop (`>= 900px`), collapsing cleanly to a single column below `900px` with `16px` horizontal gutters.
- **Mobile Safety (`390px`)**: Apply `overflow-x: clip` (never `overflow: hidden` on sticky ancestors) so sticky controls remain active and wide snippets scroll internally via `overflow-x: auto`.

---

## 5. Component Anatomy & Variants

1. **Liquid Glass Fluid Bar**: Translucent frosted track, subtle inner top specular rim, gradient fill with diagonal caustic shimmer, and a floating percentage pill anchored to the fill head (clamped safely within track bounds).
2. **Precision Circular Ring Gauge**: Dual-circle SVG gauge (`stroke-linecap: round`) animated via `stroke-dashoffset`, hairline radial tick ring, and centered tabular numeric percentage.
3. **Dual-Track Upload & Buffer Bar**: Layered primary transfer bar overlaid on a lookahead buffer track (`+14%–22%` deterministic offset), paired with MB/s throughput, transferred MB, and ETA footer.
4. **Indeterminate Optical Shimmer Bar**: Dual-band continuous horizontal shimmer communicating active work without fabricating a fake percentage; omits `aria-valuenow`.
5. **Swiss Neo-Brutalist 10-Block Stepped Meter**: Sharp `0px` corners, `2px solid #111111` border, zero-blur `4px 4px 0 #111111` hard shadow, and ten discrete threshold blocks (`10%` per block).
6. **Obsidian Telemetry Bandwidth Bar**: Recessed `#09090B` instrumentation strip featuring `#38BDF8` luminous bar fill, vertical micro-tick graduation marks (`0 / 25 / 50 / 75 / 100`), and live rate telemetry.

---

## 6. Motion Timing & Animation Curves

- **Fill Interpolation**: `--duration-fill: 420ms` using `--ease-progress: cubic-bezier(0.22, 1, 0.36, 1)` for responsive yet cushioned progress jumps.
- **SVG Gauge Sweep**: `stroke-dashoffset 480ms cubic-bezier(0.22, 1, 0.36, 1)` synchronized with status color transitions (`240ms ease`).
- **Caustic & Indeterminate Shimmer**: Diagonal highlight sweep at `1850ms linear infinite`; dual-band indeterminate glide at `1650ms cubic-bezier(0.65, 0, 0.35, 1) infinite`.
- **Auto-Simulate Cadence**: Steps monotonically every `45ms` in deterministic increments, holding at `100%` before pausing or restarting cleanly.

---

## 7. Accessibility & Token Contract

- **Determinate Semantics**: Always expose `role="progressbar"`, `aria-valuemin={0}`, `aria-valuemax={100}`, `aria-valuenow={Math.round(value)}`, and a concise localized `aria-label`.
- **Indeterminate Semantics**: Keep `role="progressbar"` and `aria-label`, **omit** `aria-valuenow`, and pair with an `aria-busy="true"` or `role="status"` text announcement for screen readers.
- **Copy Feedback**: Announce `Copied` state inside a polite `role="status"` live region alongside the button label.
- **Reduced Motion**: Inside `@media (prefers-reduced-motion: reduce)`, halt shimmer sweeps, disable continuous caustic glides, shorten fill transitions to `0.01ms`, and keep color/position state changes instant and readable.
- **Token Rules**: Reference `var(--*)` tokens directly from `tokens.css` (do not hardcode drifting hex palettes in consumer stylesheets). Preserve single-line `:root` declarations ending in `;` so `parseTokensCss` indexes every variable.

---

## 8. Strict Anti-Patterns

- **NO** fake percentage values on unknown-duration jobs—use the Indeterminate Optical Shimmer Bar instead.
- **NO** animating `width` alongside expensive `box-shadow` repaints when compositor-friendly `transform` or SVG `stroke-dashoffset` suffices (shimmer overlays strictly animate `transform: translate3d`).
- **NO** variable-width proportional digits inside ticking percentages or ETAs that make bars wobble left and right.
- **NO** color-only status signaling; always pair Warning/Error/Success tints with a distinct label or icon glyph.
- **NO** blurry gray drop shadows on the Swiss Neo-Brutalist stepped meter—keep its shadow strictly zero-blur solid `#111111`.
