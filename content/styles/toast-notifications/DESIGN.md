# Toast & Feedback Kit (`toast-notifications`)

> A multi-grammar feedback system uniting transient toast notifications, inline semantic alerts, live pulse status badges, and recovery empty states inside a calm studio palette.

---

## 1. Visual Philosophy

- **Hierarchy by Urgency**: Separate fleeting confirmations (auto-decaying toasts) from persistent contextual guidance (inline alert banners), ambient connectivity health (pulse status badges), and missing-data recovery (empty-state cards).
- **Theme-Agnostic Semantics**: Keep emerald/amber/rose semantic icons and accents constant while allowing the outer container shell to swap smoothly across four distinct grammars (`Liquid Glass`, `Crisp Minimal`, `Obsidian Dev`, `Neo-Brutalist`).
- **Non-Destructive Containment**: Anchor preview toast stacks inside a spacious bounded viewport so interactive demonstrations never obstruct navigation or trigger bars.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Clean Studio | `--color-bg` | `#F7F8FA` | Outer lab canvas and subtle dotted stage |
| Card White | `--color-surface` | `#FFFFFF` | Companion gallery cards and minimal toast body |
| Ink Slate | `--color-text` | `#0F172A` | Primary headings, labels, Obsidian toast surface |
| Muted Ink | `--color-text-muted` | `#475569` | Secondary copy and notification descriptions |
| Success Emerald | `--color-success` | `#10B981` | Completion states, online pulse, confirmation bars |
| Warn Amber | `--color-warn` | `#F59E0B` | Warning notices, degraded latency indicators |
| Error Rose | `--color-error` | `#EF4444` | Failed mutations, retry prompts, critical alerts |
| Info Cobalt | `--color-info` | `#2563EB` | Async syncing status, undo affordances, info banners |

**Contrast Rule**: Body text inside light toasts (`#0F172A` on `#FFFFFF`) and Obsidian Dev toasts (`#F8FAFC` on `#0F172A`) must exceed `12:1`. Semantic badges pair saturated dots/icons with darkened foreground text (`#047857`, `#B45309`, `#B91C1C`, `#1D4ED8`) over soft tinted surfaces.

---

## 3. Typography Hierarchy

- **Font Stack**: `Inter` / `SF Pro Display` for alert headlines and crisp button actions; `JetBrains Mono` strictly for elapsed timings, latency values, and Obsidian Dev status tags (`font-variant-numeric: tabular-nums`).
- **Compact Toast Scale**: Title `0.86rem` weight `650`, tracking `-0.01em`; supporting description `0.78rem` line-height `1.45`; inline action button `0.75rem` weight `650`.

---

## 4. Layout & Spacing Rhythm

- **Playground Controls & Bounded Viewport**: Trigger strip, visual grammar switcher, and position selector (`Top-Right`, `Bottom-Right`, `Top-Center`) sit above a framed `min-height: 360px` stage with `16px` safe insets.
- **Toast Stack Geometry**: Each notification clamps cleanly to `width: min(360px, calc(100% - 24px))` with `10px` vertical stack gap (`--space-toast-gap`).
- **Responsive Safety**: Root wrapper enforces `overflow-x: clip`. Companion status badges and alert banners reflow cleanly to single-column stacks on `390px` viewports.

---

## 5. Component Patterns & Token Rules

Consume tokens from `tokens.css` using `var(--*, fallback)` so exported snippets drop cleanly into any project:

1. **Interactive Toast Stack**: Supports `Success`, `Async Loading → Done`, `Warning`, `Error + Retry`, and `Undo Action` across `Liquid Glass`, `Crisp Minimal`, `Obsidian Dev`, and `Neo-Brutalist` skins.
2. **Inline Semantic Alert Banners**: Persistent dismissible banners for `Info`, `Success`, `Warning`, and `Error` with leading icon rail and subtle left accent rule.
3. **Live Pulse Status Badges**: Four operational chips (`Online`, `Syncing`, `Degraded`, `Offline`) combining CSS sonar rings or spin glyphs with tabular-nums latency readouts.
4. **Clean Empty-State Card**: Centered geometric mark, concise recovery headline/description, primary async recovery button, and secondary documentation action.

---

## 6. Motion & Animation Timings

- **Toast Enter**: `280ms` using `--ease-spring: cubic-bezier(0.22, 1, 0.36, 1)` animating `opacity: 0 → 1` and `translateY(±12px) scale(0.96) → translateY(0) scale(1)`.
- **Progress Decay Bar**: GPU-composited `transform: scaleX(1) → scaleX(0)` anchored at `transform-origin: left center` over the toast duration (`4200ms` success, `5200ms` warning, `7000ms` error/undo). Hovering pauses decay via `animation-play-state: paused`.
- **Async Morph**: Clicking `Async Loading → Done` keeps the toast ID mounted, transitioning the spinner to a check icon at `1800ms` and starting a fresh `3600ms` decay sweep.
- **Sonar Pulse Ring**: Online badge emits a gentle `2000ms` radial ring scaling `1 → 2.2` while fading `0.6 → 0`.

---

## 7. Accessibility

- **Live Regions**: Non-error toast stack wraps items inside `role="status" aria-live="polite" aria-atomic="false"`; urgent error notifications declare `role="alert"` so assistive tools announce failures immediately.
- **Busy Feedback**: Loading toasts and empty-state recovery buttons mark `aria-busy="true"` while asynchronous work is pending.
- **Pause & Keyboard Dismiss**: Every dismiss button exposes a localized `aria-label`, and action buttons (`Retry`, `Undo`) stay keyboard-focusable with crisp visible focus rings.
- **Reduced Motion**: Under `@media (prefers-reduced-motion: reduce)`, toast slide/scale transforms, sonar rings, and loading spinner rotations disable cleanly (`animation: none`), keeping clear static state icons and color contrast.

---

## 8. Anti-Patterns (Do Not Do)

- **NO** covering primary submit buttons or top navigation with full-screen auto-dismissing toast stacks.
- **NO** hiding destructive error recovery behind fast 2-second auto-dismiss timers without a `Retry` or dismiss control.
- **NO** stacking more than 4–5 concurrent notifications without offering a `Clear All` action.
- **NO** relying solely on red/green hue to communicate severity—always pair color with an explicit icon and clear status text.
