# Tactile Micro-Controls (`tactile-controls`)

> Six stateful micro-controls built on archival chalk surfaces—pairing spring physics, unmistakable state morphs, mechanical keycap depth, and accessible press-and-hold safety.

---

## 1. Visual Philosophy

- **Physical Honesty**: Controls behave like precision instruments—buttons compress along tactile axes, segmented pills glide with subtle viscous overshoot, and destructive holds visibly charge before committing.
- **Zero-Ambiguity State Feedback**: Every asynchronous action transitions cleanly across `Idle → Pending → Confirmed`, removing duplicate-click risk without throwing jarring modal dialogs.
- **Cross-Grammar Craft**: Showcase how one cohesive archival canvas (`#FCFCFA`) gracefully frames liquid glass optics, Swiss neo-brutalist mechanical keycaps, and iridescent primary CTAs side by side.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Archival Chalk | `--color-bg` | `#FCFCFA` | Warm studio ground separating crisp white specimen cards |
| Crisp Surface | `--color-surface` | `#FFFFFF` | Individual control stages and clean button fills |
| Ink | `--color-text` | `#111111` | Primary labels, neo-brutalist borders, keycap shadows |
| Muted Ink | `--color-text-muted` | `#52525B` | Technical specs, micro-interaction hints, inactive pills |
| Refraction Blue | `--color-accent` | `#0066FF` | Active switches, holographic CTA accent, focus rings |
| Sunburst Yellow | `--color-yellow` | `#FFD43B` | Swiss neo-brutalist primary mechanical keycap fill |
| Craft Emerald | `--color-success` | `#10B981` | Confirmed async submit, copied morph, verified states |
| Destructive Rose | `--color-danger` | `#DC2626` | Press-and-hold confirm button fill bar and warning ring |

**Contrast Rule**: Ink (`#111111`) over Sunburst Yellow (`#FFD43B`) exceeds `13:1` contrast, and pure white (`#FFFFFF`) over Refraction Blue (`#0066FF`) exceeds `4.6:1`. Emerald confirmed badges pair `#047857` ink against `#ECFDF5` soft fills or `#FFFFFF` against `#059669`.

---

## 3. Typography Hierarchy

- **Font Stack**: `Inter` / `SF Pro Display` for control labels and concise action verbs; `JetBrains Mono` strictly for keycap legends, hold percentages, press counters, and timing curves (`font-variant-numeric: tabular-nums`).
- **Control Label Scale**: Button copy `0.875rem` weight `650`, tracking `-0.01em`; legend badges `0.6875rem` monospace uppercase tracking `0.06em`.

---

## 4. Layout & Spacing Rhythm

- **Sticky Reset Lab Bar**: Pinned hairline bar providing a live interaction count and a one-click `Reset All States` trigger that cleanly cancels pending timers and returns every specimen to `Idle`.
- **Two-Column Specimen Grid**: Balanced `repeat(2, minmax(0, 1fr))` gallery with generous internal stages (`min-height: 170px`), collapsing smoothly to a single column below `820px`.
- **Mobile Safety**: Root container applies `overflow-x: clip` and all interactive controls preserve `>= 40px` touch target heights for effortless tapping on `390px` screens.

---

## 5. Component Patterns & Token Rules

Consume tokens from `tokens.css` via `var(--*, fallback)` so copied HTML/CSS works standalone:

1. **Async Submit Button**: Smoothly morphs between `Idle → Spinning Wait (aria-busy="true") → Success ✓`, resetting automatically after `2600ms` or manually via the lab bar.
2. **Liquid Glass Segmented Control & Spring Toggle**: Frosted capsule track with an animated sliding pill (`translateX` + spring overshoot) paired with `role="switch"` tactile toggles.
3. **One-Click Copy → Copied ✓ Morph**: Pairs a monospace token strip with a button that morphs its icon, label, and emerald border for `2200ms`.
4. **Press-and-Hold Destructive Confirm**: Requires `1100ms` continuous press via pointer (`onPointerDown`/`Up`/`Leave`) or keyboard (`Enter`/`Space`), advancing a GPU `scaleX` progress bar with tabular percentage readout.
5. **Swiss Neo-Brutalist Hard-Press Keycap**: Crisp `2px solid #111111` keycaps with `4px 4px 0 #111111` shadow collapsing to `+2px` mechanical depression on press.
6. **Holographic Sheen Primary CTA**: Cursor-aware subtle iridescent gradient sheen sweep paired with a directional arrow glide (`translateX(4px)`) on hover.

---

## 6. Motion & Animation Timings

- **Spring Overshoot (`--ease-spring`)**: `cubic-bezier(0.34, 1.38, 0.64, 1)` over `320ms` for the sliding glass pill and toggle thumb glide.
- **Tactile Settle (`--ease-out`)**: `cubic-bezier(0.22, 1, 0.36, 1)` over `180ms` for hover lifts, arrow glides, and copy icon morphs.
- **Keycap Mechanical Snap**: `80ms ease-out` translating `(+2px, +2px)` while trimming shadow offset from `4px` to `2px`.
- **Hold Confirmation Ramp**: `1100ms` linear fill progression driven via `requestAnimationFrame` + GPU `scaleX()`, snapping back in `200ms` if released early.
- **Holographic Sweep**: Diagonal highlight beam sweeps `680ms cubic-bezier(0.22, 1, 0.36, 1)` across the CTA surface on hover.

---

## 7. Accessibility

- **Live Status Feedback**: Reset actions, async completion, copy confirmations, and hold-confirm activation announce through a visually hidden `role="status" aria-live="polite"` region.
- **Busy & Switch Semantics**: Async submit sets `aria-busy="true"` while waiting; toggles use `role="switch" aria-checked`; press-and-hold supports both pointer and keyboard (`Enter`/`Space`, ignoring auto-repeat flood).
- **Focus Visibility**: All buttons and keycaps render clear `2px solid #0066FF` `:focus-visible` outlines with `3px` offset so keyboard navigation never gets lost.
- **Reduced Motion**: Under `@media (prefers-reduced-motion: reduce)`, holographic sweeps, spring overshoots, and spinner rotations disable cleanly (`animation: none; transition-duration: 0ms`), preserving instant state updates and high contrast.

---

## 8. Anti-Patterns (Do Not Do)

- **NO** triggering destructive deletions immediately on hover or accidental single tap without an explicit hold or confirmation step.
- **NO** changing button width drastically between `Idle`, `Loading`, and `Success`, which shakes sibling form controls.
- **NO** shipping pointer-only press-and-hold buttons that trap keyboard-only users.
- **NO** garish high-saturation rainbow animations running infinitely on primary CTAs—keep holographic sheen subtle and hover-activated.
