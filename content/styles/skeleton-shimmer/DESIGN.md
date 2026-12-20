# Skeleton Shimmer Kit (`skeleton-shimmer`)

> Zero-layout-shift loading skeletons engineered for perceptual speed, strict geometric parity, and calm crossfade transitions into live content.

---

## 1. Visual Philosophy

- **Structural Honesty**: Placeholder tracks mirror the exact silhouette, font-line rhythm, avatar diameter, and card padding of the hydrated state so users recognize upcoming content before it arrives.
- **Calm Optical Luminance**: Avoid harsh high-contrast blinking bars. Keep shimmer gradients inside a tight cool-gray band (`#E9EDF3` → `#F8FAFC` → `#E9EDF3`) suspended over crisp `#FFFFFF` cards and a `#FAFAFA` studio canvas.
- **Zero Cumulative Layout Shift (CLS = 0)**: Stack the skeleton layer and loaded content layer inside the same CSS Grid track (`grid-area: 1 / 1`) so crossfading between loading and ready never shifts surrounding elements by even a single pixel.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Crisp Canvas | `--color-bg` | `#FAFAFA` | Outer lab background and preview stage |
| Surface Card | `--color-surface` | `#FFFFFF` | Primary container cards and table shells |
| Subtle Surface | `--color-surface-muted` | `#F1F5F9` | Secondary toolbar strips and nested KPI tiles |
| Shimmer Base | `--sk-base` | `#E9EDF3` | Resting neutral fill for all skeleton blocks |
| Shimmer Peak | `--sk-highlight` | `#F8FAFC` | Traveling specular highlight band (`45%`–`55%` stop) |
| Slate Ink | `--color-text` | `#0F172A` | Loaded titles, metrics, and primary UI labels |
| Muted Ink | `--color-text-muted` | `#475569` | Secondary descriptions, table metadata, timestamps |
| Accent Cobalt | `--color-accent` | `#2563EB` | Active lab toggles, links, and focus indicators |

**Contrast Rule**: Hydrated body text over `#FFFFFF` and `#FAFAFA` must maintain `>= 4.5:1` contrast (Slate Ink `#0F172A` reaches `> 17:1`). Shimmer peak highlights must remain at least `8%` luminance below pure white on `#F1F5F9` containers or pair with crisp hairlines so boundaries stay readable.

---

## 3. Typography Hierarchy

- **Font Stack**: `Inter` / `SF Pro Display` for headings and compact UI labels; `JetBrains Mono` strictly for numeric telemetry, tabular prices, timing specs, and latency readouts (`font-variant-numeric: tabular-nums`).
- **Title Scale**: Lab heading `--text-hero` (`clamp(1.75rem, 3.6vw, 2.75rem)`), tracking `-0.03em`, line-height `1.08`.
- **Skeleton Line Height Parity**: Every placeholder text bar matches its corresponding line's cap-height (`height: 0.875rem` for `0.9375rem` body copy, `1.25rem` for section headings) and rounds to `--radius-bar` (`6px`).

---

## 4. Layout & Spacing Rhythm

- **Sticky Component Lab Bar**: Detached hairline toolbar pinned at `top: 0` with `backdrop-filter: blur(14px)` offering instant switching between `Loading Skeleton` ↔ `Loaded Content`, effect mode (`Wave Shimmer` vs `Soft Pulse`), and animation speed (`Slow`, `Normal`, `Fast`).
- **Single-Track Crossfade Stack**: Each pattern shell uses `display: grid` with both `.sk-layer-skeleton` and `.sk-layer-content` placed in `grid-area: 1 / 1`. Toggling transitions `opacity` and `visibility` in lockstep with zero reflow.
- **Responsive Mobile Safety**: Root wrapper applies `overflow-x: clip`. The 3-column product shelf collapses smoothly to `1fr` below `720px`, and the SaaS table wraps inside `overflow-x: auto` so `390px` viewports never clip horizontally.

---

## 5. Component Patterns & Token Rules

All custom properties live in `:root` inside `tokens.css` and are consumed via `var(--*, fallback)` so snippets stay portable across projects:

1. **Editorial Article & Media Card**: `16:9` media frame, pill tag, 2-line headline, 2-line excerpt, and circular author metadata footer.
2. **E-Commerce 3-Column Product Shelf**: Square artwork tile, brand caption, title, tabular-nums price, rating badge, and compact CTA pill.
3. **SaaS Structured Data Table (4 Rows)**: Header filter bar + 4 structured rows with avatar/service cell, status chip, monospace region/latency columns, and deployment timestamp.
4. **AI Streaming Chat Response Skeleton**: User prompt bubble paired with assistant response lines staggered by `90ms` wave offsets (`--sk-delay-step`), plus inline citation chips and structured summary card.
5. **Liquid Glass Profile & Metrics Card**: Daylight radial ambient backdrop refracted through a `blur(22px) saturate(180%)` frosted panel with specular inner rim (`--shadow-glass`), circular avatar, bio bars, and 3 KPI tiles.

---

## 6. Motion & Animation Timings

- **Wave Shimmer (`--sk-duration`)**: GPU-composited `transform: translateX(-100%) → translateX(100%)` inside an `::after` pseudo-element using `linear` easing across three speed presets:
  - `Slow`: `2200ms`
  - `Normal` (default): `1400ms`
  - `Fast`: `850ms`
- **Soft Pulse**: Smooth `opacity` oscillation (`1 → 0.48 → 1`) with `cubic-bezier(0.4, 0, 0.2, 1)` over the active `--sk-duration`.
- **Crossfade Transition**: `--sk-fade-duration: 320ms` using `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` for `opacity` and `visibility` swap between skeleton and loaded layers.
- **Line Stagger**: Sequential AI streaming bars offset animation delay by `90ms` per line so motion flows downward like live token synthesis.

---

## 7. Accessibility

- **Busy State Semantics**: Every loading pattern wrapper declares `aria-busy="true"` while skeleton tracks are active and flips to `aria-busy="false"` once content resolves.
- **Live Status Announcements**: State changes trigger a visually hidden `role="status" aria-live="polite"` announcement informing assistive technology users when content is loading or ready.
- **Hidden Layer Hygiene**: Inactive skeleton and content layers apply `aria-hidden="true"` and `visibility: hidden` (with `pointer-events: none`) so screen readers and keyboard tabs never land on invisible controls.
- **Reduced Motion**: Inside `@media (prefers-reduced-motion: reduce)`, shimmer translation sweeps and pulse oscillations pause completely (`animation: none`), rendering calm static `#E9EDF3` placeholders with an instant `0ms` crossfade.

---

## 8. Anti-Patterns (Do Not Do)

- **NO** animating `background-position` on large multi-row tables; use pseudo-element `transform: translateX()` so frames stay on the compositor thread at 60fps.
- **NO** swapping fixed-height skeleton placeholders with variable-height loaded cards that cause vertical page jumps (`CLS > 0`).
- **NO** dark-gray heavy neon streaks or rapid sub-500ms strobing flashes that trigger visual fatigue.
- **NO** leaving `aria-busy="true"` stuck after data hydration or omitting `aria-live="polite"` status feedback on interactive reloads.
