# Spatial Liquid Glass (`liquid-glass`)

> An optical translucent interface standard inspired by iOS 26, macOS Tahoe, and visionOS—combining dynamic ambient light refraction, dual-edge specular glass rims, and concentric geometry.

---

## 1. Visual Philosophy

- **Luminous Optical Materiality**: Treat UI surfaces as sculpted lenses suspended over daylight sky gradients, never opaque flat gray rectangles or muddy dark overlays.
- **Specular Rim Discipline**: Every glass vessel gains physical thickness from an outer translucent hair border paired with an upper `1.5px` bright specular inner rim (`rgba(255,255,255,0.9)`) and soft lower caustic bounce.
- **Concentric Geometry**: Nested surfaces must strictly obey `R_outer = R_inner + padding` (`32px` outer shells -> `24px` bento cards -> `16px` inner tiles -> `9999px` pill controls).

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Ambient Daylight Canvas | `--color-bg` | `#EAF2FF` | Base daylight backdrop underneath floating radial light fields |
| Primary Optical Glass | `--color-surface` | `rgba(255, 255, 255, 0.58)` | Main control shells and bento glass cards (`blur(28px) saturate(185%)`) |
| Elevated Specular Glass | `--color-surface-elevated` | `rgba(255, 255, 255, 0.76)` | Floating capsule dock, active segmented pills, hovered glass cards |
| Primary Ink | `--color-text` | `#0B1324` | All headlines, control labels, and primary metrics (`> 11:1` over light glass) |
| Muted Ink | `--color-text-muted` | `#475569` | Secondary descriptions, telemetry labels, unit subtitles |
| Optical Glass Rim | `--color-border` | `rgba(255, 255, 255, 0.72)` | `1px` outer glass silhouette separating lens from ambient sky |
| Refraction Accent | `--color-accent` | `#0066FF` | Primary liquid pill CTAs, active switch toggles, active status halos |

**Contrast Rule**: Glass tint opacity must remain `>= 0.52` over pale ambient gradients (`#EAF2FF`, `#E0F2FE`, `#F1F5FF`) so `#0B1324` text preserves WCAG AAA readability across every window state.

---

## 3. Typography Hierarchy

- **Font Stack**: `SF Pro Display` / `Inter` with tight optical display tracking; `JetBrains Mono` strictly for spatial coordinates, latency telemetry, and refraction percentage indicators.
- **Hero Display (`--text-hero`)**: `clamp(2.5rem, 5.6vw, 4.5rem)`, weight `600`, tracking `-0.032em`, line-height `1.04`.
- **Section Heading (`--text-section`)**: `clamp(1.75rem, 3.4vw, 2.75rem)`, weight `600`, tracking `-0.025em`.
- **Body Measure**: Keep copy clear and concise (`50ch–58ch`), never setting light pastel text directly onto blurred orbs.

---

## 4. Layout & Spacing Rhythm

- **Floating Capsule Header**: Detached from the viewport top (`top: 14px`) as a centered or max-width floating pill (`border-radius: 9999px`) allowing ambient light fields to breathe behind and around navigation edges.
- **Spatial Workbench Shell**: Max container `--container-max: 1140px`, primary rounded shell `32px` (`--radius-shell`) padded by `16px–20px` so nested `24px` (`--radius-card`) panes stay optically concentric.
- **Responsive Collapse**: Collapse multi-pane control grids cleanly to single-column stacks below `768px` while maintaining `16px` outer gutters and `overflow-x: clip`.

---

## 5. Component Anatomy

- **Specular Glass Card**: `background: var(--color-surface)`, `backdrop-filter: blur(28px) saturate(185%)`, `border: 1px solid var(--color-border)`, combined inner rim + soft ambient shadow (`--shadow-glass`).
- **Floating Segmented Liquid Control**: Recessed translucent track (`rgba(15, 23, 42, 0.06)`) holding an elevated frosted white pill (`rgba(255,255,255,0.88)`) for workspace tabs or refraction presets.
- **Glossy Tactile Switch**: `48px x 28px` pill switch with `#0066FF` illuminated track when active and crisp white thumb casting a subtle optical contact shadow.
- **Refraction Depth Selector**: Interactive pill presets (`35%`, `65%`, `100%`) dynamically tuning blur density and card translucency in real time.

---

## 6. Motion & Micro-Interactions

- **Liquid Spring Curve**: Use `--ease-liquid: cubic-bezier(0.22, 1, 0.36, 1)` over `280ms` for ambient backdrop crossfades, refraction depth shifts, and switch toggles.
- **GPU Compositing**: Animate only `transform`, `opacity`, and discrete optical filter states; avoid layout reflows.
- **Reduced Motion**: Wrap continuous gentle orb ambient drift in `@media (prefers-reduced-motion: no-preference)`.

---

## 7. Page Section Blueprint

1. **Floating Capsule Dock Header**: Glass pill navigation with wordmark, 3 section links, and liquid primary button.
2. **Ambient Backdrop Switcher + Hero Title**: Compact selector switching 3 daylight atmospheric scenes (`Alpine Sky`, `Coral Dawn`, `Fjord Mist`) that illuminate the frosted stage below.
3. **Interactive Liquid Glass Control Center**: Concentric `32px` glass window featuring segmented tabs (`Focus Studio`, `Spatial Audio`, `Continuity`), refraction presets, and glossy toggle switches.
4. **3-Card Optical Architecture Bento**: Frosted cards explaining concentric squircles, specular inner rims, and zero-drift typography contrast.
5. **Floating Glass Release Platter & Footer**: Centered frosted call-to-action shell and minimal colophon.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** opaque dark-slate gray boxes disguised as glass (`rgba(20,20,30,0.95)` without daylight backdrop refraction).
- **NO** purple-on-dark cybernetic glows or neon cyan/magenta wireframe outlines.
- **NO** sharp `2px` brutalist borders or heavy pitch-black `0 25px 60px rgba(0,0,0,0.45)` shadows that flatten the lightness of optical glass.
- **NO** unreadable white text stacked over bright white frosted glass panes.
