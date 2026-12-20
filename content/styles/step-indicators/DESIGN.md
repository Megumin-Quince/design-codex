# Step Indicators & Pipelines (`step-indicators`)

> Four interactive multi-step workflow indicators engineered on Obsidian Carbon (`#0B0D12`) with crisp node semantics, live CI/CD stage logs, error simulation, and keyboard-accessible controls.

---

## 1. Visual Philosophy

- **Clear Spatial Narrative**: Every workflow communicates three facts at a single glance—what is finished, what demands focus right now, and what waits ahead—without burying users in noisy badges.
- **Four Context-Matched Grammars**: Checkout onboarding requires an animated horizontal stepper; DevOps builds demand a vertical log-bearing pipeline; mobile modals need compact segmented pills; editorial launch guides benefit from a quiet Roman-numeral hairline rail.
- **Interactive Direct Manipulation**: Every node, row, pill segment, and Roman milestone is directly clickable so teams can inspect active, completed, pending, and error states effortlessly.

---

## 2. Color & Semantic State System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Obsidian Carbon | `--color-bg` | `#0B0D12` | Primary dark workspace canvas |
| Panel Slate | `--color-surface` | `#141821` | Elevated card containers housing workflow specimens |
| Crisp White | `--color-text` | `#F8FAFC` | Active titles, primary numerals, and high-contrast ink |
| Signal Sky | `--color-accent` | `#38BDF8` | Active step ring, live connecting fill, active underline |
| Verified Mint | `--color-verified` | `#34D399` | Completed steps, checkmark morph fill, passed stages |
| Error Rose | `--color-error` | `#F87171` | Failed stage highlight when simulating pipeline failure |
| Idle Rail | `--color-rail-idle` | `rgba(148, 163, 184, 0.24)` | Inactive connecting tracks and pending borders |

**Contrast Rule**: Pair muted step subtitles (`#94A3B8`) strictly over `#141821` / `#0B0D12` (`>= 5.8:1`). Never encode error or success states with color alone—always swap icon glyphs (`Check`, `AlertTriangle`, step index) and state text labels.

---

## 3. Typography & Hierarchy

- **UI Sans**: `Inter` / `SF Pro Display` for stepper labels, pipeline headings, and modal wizard headers.
- **Editorial Serif**: `Georgia` / `Noto Serif` exclusively for the `I · II · III · IV` Roman-numeral milestone rail to separate publishing warmth from engineering utility.
- **Monospace Telemetry**: `JetBrains Mono` for step ratios (`2 / 4`), elapsed stage durations (`00:08`), CI/CD terminal output lines, and copied HTML/CSS drawers.

---

## 4. Layout, Spacing & Responsive Rhythm

- **Sticky Component Lab Bar**: Docked cleanly at `top: 0` with frosted obsidian backing, exposing `Prev Step`, `Next Step`, `Auto-Run Pipeline`, `Simulate Step Error`, and `Reset`.
- **Stacked Editorial Gallery**: Single-column spacious showcase cards inside `--container-max: 1140px`, allowing horizontal steppers and Roman rails full breathing room without cramped wrapping.
- **Mobile Safety (`390px`)**: Root uses `overflow-x: clip`. Below `560px`, the horizontal checkout stepper gracefully collapses its connectors into a clean vertical stack so labels never collide or clip horizontally.

---

## 5. Component Anatomy & Variants

1. **Horizontal Checkout & Onboarding Stepper**: Four circular nodes linked by an animated filling rail (`transform: scaleX` or `width`), morphing completed numerals into crisp checkmarks with a soft active focus halo.
2. **Vertical CI/CD Build & Deploy Pipeline**: Stacked stage timeline with vertical connector bar, elapsed duration counters (`tabular-nums`), status tags, and a collapsible dark terminal log drawer on the active/selected stage.
3. **Compact Segmented Pill Wizard**: Minimal horizontal pill array for tight modals and mobile headers, pairing partial-fill animated segments with an explicit `Step X of Y` counter and preview caption.
4. **Editorial Roman-Numeral Milestone Rail**: Typographic `I · II · III · IV` milestones framed by hairline dividers, gliding sky underline, and concise editorial status notes.

---

## 6. Motion Timing & Animation Curves

- **Connecting Rail Fill**: `--duration-rail: 420ms` using `--ease-step: cubic-bezier(0.22, 1, 0.36, 1)`.
- **Node Ring & Checkmark Morph**: `--duration-node: 260ms` combining subtle scale settle (`0.88 -> 1`) and SVG `stroke-dashoffset` checkmark draw.
- **Active Pipeline Pulse**: Calm `1800ms ease-in-out infinite` halo breathing on the currently executing node (stopped immediately on completion, error, or reduced motion).
- **Auto-Run Cadence**: Advances sequentially across steps every `1150ms`, halting cleanly on step 3 if `Simulate Step Error` is enabled, or completing step 4 into `Verified Mint`.

---

## 7. Accessibility & Token Contract

- **Semantic List & Current Step**: Wrap step groups in `<ol>` inside `<nav aria-label="...">`, apply `aria-current="step"` to the active button node, and expose localized accessible names for completed, active, pending, and error states.
- **Progressbar Cross-Signal**: On the Compact Segmented Pill Wizard header bar, expose `role="progressbar"`, `aria-valuemin={1}`, `aria-valuemax={4}`, `aria-valuenow={step + 1}`.
- **Live Status**: Wrap dynamic CI/CD stage status and error banners in `role="status"` with `aria-live="polite"`.
- **Reduced Motion**: Inside `@media (prefers-reduced-motion: reduce)`, halt active node halo pulses and shorten rail/node transitions to `0.01ms` while keeping full state clarity.
- **Token Rules**: Reference `var(--*)` variables from `tokens.css`. Keep all `:root` declarations single-line ending in `;` so `parseTokensCss` indexes every design token cleanly.

---

## 8. Strict Anti-Patterns

- **NO** unclickable "decorative" stepper dots when users expect navigation back to completed steps.
- **NO** color-only red/green differentiation—always pair error states with a crisp warning glyph and localized status label.
- **NO** squeezing 4 wide horizontal step titles side by side at `390px`—collapse cleanly to vertical flow on narrow viewports.
- **NO** jarring bounce physics on serious checkout/CI deployment consoles; keep curves damped and predictable (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **NO** hardcoded `Math.random()` timings or volatile timestamps during render.
