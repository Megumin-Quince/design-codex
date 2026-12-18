# Tactile AI & Product Page (`ai-canvas-product`)

> A human-centric software and AI workspace landing standard combining warm archival paper surfaces, an interactive live product sandbox in the hero, and structured billing-toggle pricing.

---

## 1. Visual Philosophy

- **Show the Product, Not Metaphors**: Place an authentic, interactive miniature workspace canvas right inside the hero fold so visitors can switch tabs, toggle tasks, and trigger AI synthesis before scrolling.
- **Warm Paper Tactility**: Ground the page on `#FCFCFA` Warm Chalk and `#F3F1EC` Paper Stone with subtle `#E5E2DA` pencil borders instead of sterile stark blue-whites.
- **Editorial Warmth + Utility**: Pair crisp dark charcoal ink (`#151513`) with Craft Vermilion (`#DF4B2F`) highlights exclusively for high-intent CTAs and AI synthesis callouts.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Warm Chalk Canvas | `--color-bg` | `#FCFCFA` | Primary page canvas and interactive document interior |
| Paper Stone Surface | `--color-surface` | `#F3F1EC` | Sidebar tabs, secondary capability tiles, toggle tracks |
| Elevated Sheet | `--color-surface-elevated` | `#FFFFFF` | Floating product sandbox sheet and highlighted Pro pricing card |
| Charcoal Ink | `--color-text` | `#151513` | Headlines, document body, pricing figures |
| Warm Slate Muted | `--color-text-muted` | `#615E57` | Descriptions, timestamps, billing hints |
| Pencil Border | `--color-border` | `#E5E2DA` | `1px` crisp sheet dividers and sandbox card outlines |
| Craft Vermilion | `--color-accent` | `#DF4B2F` | AI synthesis highlight strip, primary accents, savings pills |

**Contrast Rule**: Primary `#151513` charcoal buttons with `#FCFCFA` white text achieve `> 17:1` contrast; Craft Vermilion (`#DF4B2F`) badges pair strictly with crisp `#FFFFFF` ink or light tint `#FDF0ED` with `#B8371E` text (`>= 5.2:1`).

---

## 3. Typography Hierarchy

- **Font Stack**: `Inter` across UI and document previews; `JetBrains Mono` for keyboard shortcuts (`⌘K`), timestamps, and version numbers.
- **Hero Display (`--text-hero`)**: `clamp(2.35rem, 5vw, 4rem)`, weight `600`, tracking `-0.03em`, line-height `1.08`.
- **Pricing Numerals**: Use `font-variant-numeric: tabular-nums` so Monthly <-> Annual transitions never cause horizontal layout shift.

---

## 4. Layout & Spacing Rhythm

- **Centered Editorial Product Hero**: Crisp badge-free eyebrow or compact tag, headline, concise 1-sentence subtitle, dual CTAs, immediately followed by a wide `--container-max: 1120px` interactive application canvas with subtle multi-layer paper shadow.
- **Pricing Comparison Band**: Balanced 3-column tier layout (`Starter`, `Pro Team`, `Enterprise`) anchored by a pill Monthly / Annual (`-20%`) billing toggle.

---

## 5. Component Anatomy

- **Interactive Product Sandbox**: Rounded `16px` white document frame with top macOS-style traffic-light-free workspace header, switchable doc tabs (`Product Spec`, `User Synthesis`, `Release Plan`), clickable checklist rows, and an inline `Run AI Synthesis` toggle revealing citation-backed summary notes.
- **Paper Capability Cards**: `1px solid var(--color-border)` surface cards with sharp visual hierarchy, zero emoji icons, and compact micro-illustrations.
- **Billing Toggle & Tier Cards**: Interactive switch dynamically updating monthly vs annual rate numbers and highlighted recommended tier ring.

---

## 6. Motion & Micro-Interactions

- **Snappy Tactile Curve**: Use `--ease-tactile: cubic-bezier(0.2, 0.8, 0.2, 1)` over `180ms–240ms` for checklist checks, document tab switches, and AI synthesis expansion.
- **Zero Layout Shift**: Keep price numerals tabular and avoid sudden height jumps during tab changes.

---

## 7. Page Section Blueprint

1. **Clean Sticky Product Navbar**: Wordmark, 3 anchor links (`Workspace`, `Workflow`, `Pricing`), `Sign in` link + `Get started` charcoal CTA.
2. **Hero + Live Interactive Workspace Sandbox**: Switchable doc tabs, live toggleable tasks, and clickable `Run AI Synthesis` callout.
3. **3-Column Workflow Capability Strip**: Capture, Synthesize, and Ship feature cards on `#F3F1EC`.
4. **Interactive Pricing Tiers**: Monthly/Annual switch + 3 transparent plan cards + clean product footer.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** fake dashboard stock charts when demonstrating a document/AI product—use authentic document blocks, citations, and tasks.
- **NO** cold neon purple/cyan dark-mode hero templates.
- **NO** un-tabular price figures that jitter horizontally when switching billing cycles.
- **NO** cluttered multi-row marketing banners packed with 12 badges.
