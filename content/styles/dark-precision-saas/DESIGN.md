# Precision Dark Developer SaaS (`dark-precision-saas`)

> A dark-mode technical product standard engineered for developer platforms, observability tools, and keyboard-first software.

---

## 1. Visual Philosophy

- **Surface Depth via Hairlines, Not Shadows**: On `#09090B` obsidian surfaces, drop shadows disappear. Create elevation through subtle surface steps (`#09090B` -> `#121216` -> `#18181D`) and crisp `1px` translucent borders (`rgba(255, 255, 255, 0.08)`).
- **Controlled Atmospheric Lighting**: Use a single, subtle radial top wash (`--glow-top`) behind the hero headline. Never flood cards or buttons with saturated purple/magenta glows.
- **Information Density with Precision**: Showcase real telemetry—live trace waterfalls, latency numbers (`0.42 ms`), and keyboard shortcut hints (`⌘K`)—with tabular monospace alignment.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Deep Canvas | `--color-bg` | `#09090B` | Page background (`color-scheme: only dark`) |
| Card Surface | `--color-surface` | `#121216` | Bento tiles, telemetry workbench frame |
| Elevated Surface | `--color-surface-elevated` | `#18181D` | Active rows, command bar inputs, popover surfaces |
| Primary Ink | `--color-text` | `#FAFAFA` | Headlines, primary button labels, active metrics |
| Muted Ink | `--color-text-muted` | `#A1A1AA` | Supporting body text (`>= 4.5:1` contrast on `#09090B`) |
| Hairline Border | `--color-border` | `rgba(255,255,255,0.08)` | Card frames, table rows, header bottom rule |
| Technical Accent | `--color-accent` | `#38BDF8` | Active filter highlights, telemetry spark accents |

**Accessibility Mandate**: Never use `#52525B` or darker zinc shades for readable body copy on `#09090B`. Body text must remain `#A1A1AA` or lighter to preserve `>= 4.5:1` contrast.

---

## 3. Typography Hierarchy

- **Font Stack**: `Inter` for architectural headings and UI; `JetBrains Mono` (`tabular-nums`) for trace IDs, latency metrics, code commands, and `<kbd>` hints.
- **Hero Display (`--text-hero`)**: `clamp(2.5rem, 5.2vw, 4.25rem)`, weight `600`, tracking `-0.03em`, subtle top-to-bottom neutral ink tone (`#FFFFFF` to `#A1A1AA` optional on display text only, or solid `#FAFAFA`).
- **Monospace Tags & `<kbd>`**: `0.75rem` uppercase or monospace pills inside `1px` hairline boxes (`padding: 2px 6px`, `border-radius: 5px`).

---

## 4. Layout & Spacing Rhythm

- **Container**: Max `1140px` centered with `24px` mobile and `32px` desktop inline padding.
- **Hero + Workbench Stage**: Centered hero copy (`max-width: 680px`) directly above a full-width (`100%`) interactive telemetry preview frame with `16px` radius and `1px` border.
- **Asymmetric Bento Grid**: 3-column desktop grid (`repeat(3, 1fr)`, `gap: 16px`) where the flagship feature spans 2 columns and supporting capabilities occupy 1 column each, collapsing cleanly to 1 column below `768px`.

---

## 5. Component Anatomy

- **Minimalist Dark Navbar**: Height `56px`, translucent `--color-surface-glass` + `backdrop-filter: blur(12px)`, geometric mark left, 3–4 muted links center, `⌘K` shortcut pill + crisp high-contrast `Get started` button (`#FAFAFA` bg with `#09090B` ink, or `--color-accent` CTA).
- **Interactive Filter Workbench**: Bordered `--color-surface` container with top bar holding traffic light/status dot, selectable filter pills (`All Spans`, `P99 Latency`, `Edge Errors`), and monospace trace rows below.
- **Bento Capability Cards**: `padding: 24px`, `1px solid var(--color-border)`, smooth border highlight (`--color-border-hover`) on hover, and a minimalist mini-diagram or CLI snippet inside each tile.

---

## 6. Motion & Micro-Interactions

- **Border & Opacity Precision**: Hovering interactive cards transitions `border-color` over `150ms` (`--ease-precision`).
- **No Perpetual Pulse Spam**: Keep status indicators static or gently transitioned only on state change; avoid distracting infinite glowing pulses across the viewport.

---

## 7. Page Section Blueprint

1. **Translucent Obsidian Header**: Brand mark, 4 links, `⌘K` badge, primary action.
2. **Atmospheric Hero**: Compact release eyebrow pill, tight display headline, 2-line developer pitch, primary CTA + CLI install copy pill (`npm i @kinetix/trace`).
3. **Interactive Trace Workbench**: Live filterable telemetry table demonstrating real product speed.
4. **1px-Bordered Bento Grid**: 3–4 focused engineering capabilities.
5. **Minimalist Developer CTA & Footer**.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** spinning rainbow gradient borders (`conic-gradient` neon rings) around cards or buttons.
- **NO** purple-pink-cyan cyberpunk mesh gradients covering the entire hero.
- **NO** unreadable dark gray (`#52525B`) paragraph text on `#09090B`.
- **NO** emoji icons in telemetry tables, feature cards, or navigation menus.
- **NO** bloated marketing testimonials or generic stock laptop mockups.
