# Spatial Blueprint Canvas (`spatial-canvas`)

> A clean, architectural infinite-canvas standard pairing crisp dot-grid paper, selectable wireframe artboards, SVG Bézier connector wires, tactile pastel sticky notes, multiplayer cursors, and a live CSS token inspector.

---

## 1. Visual Philosophy

- **Drafting-Table Clarity**: Every element sits on a crisp architectural dot grid (`#F6F7F9` paper with `20px` `#CBD5E1` dots), separating pure white artboard nodes (`#FFFFFF`) cleanly with subtle `1px` hairlines (`#E2E8F0`).
- **Blueprint Precision + Human Warmth**: Precision geometry (`#2563EB` selection handles, coordinate tags, Bézier curves) contrasts joyfully with tactile tilted sticky notes (`#FEF08A`, `#BBF7D0`, `#FECACA`) and drifting collaborator cursors.
- **Direct Manipulation First**: Visitors immediately select nodes, toggle live Bézier wires, zoom the canvas, add/edit/remove sticky notes, and copy CSS variables without wading through explanatory prose.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Architectural Paper | `--color-bg` | `#F6F7F9` | Primary canvas backdrop and page ground |
| Pure Artboard | `--color-surface` | `#FFFFFF` | Selectable artboards, toolbar, inspector panel |
| Dot Grid | `--color-dot` | `#CBD5E1` | Repeating `20px × 20px` radial drafting dots |
| Blueprint Ink | `--color-text` | `#111827` | Headings, active tool buttons, primary labels |
| Blueprint Blue | `--color-blueprint` | `#2563EB` | Selection rings, active wires, primary CTAs |
| Sticky Yellow | `--color-sticky-yellow` | `#FEF08A` | Default note accent (pair strictly with `#1F2937` ink) |
| Sticky Mint | `--color-sticky-mint` | `#BBF7D0` | Secondary note accent (pair with `#1F2937` ink) |
| Sticky Coral | `--color-sticky-coral` | `#FECACA` | Tertiary note accent (pair with `#1F2937` ink) |

**Contrast Rule**: Always render sticky note text in `#1F2937` ink (`>= 10:1` across Yellow, Mint, and Coral fills) and primary blueprint buttons with `#FFFFFF` over `#2563EB`.

---

## 3. Typography Hierarchy

- **Display (`--font-display`)**: `Space Grotesk` `700` for **KOSMOS BOARD**, section headlines, and artboard card titles.
- **UI Body (`--font-body`)**: `Inter` `500–600` for toolbar tools, inspector fields, and capability tiles.
- **Blueprint Mono (`--font-mono`)**: `JetBrains Mono` for artboard coordinates (`x:44 y:46`), zoom ratios (`100%`), wire counts, and copyable `var(--...)` token rows.

---

## 4. Layout & Spacing Rhythm

- **Sticky Studio Toolbar**: Single horizontal hairline bar hosting brand mark, 4 tool triggers (`Select`, `Connect`, `Sticky`, `Inspect`), zoom selector (`80%`, `100%`, `115%`), and `+ Add Sticky`.
- **Canvas + Docked Inspector**: `lg:grid-cols-[1fr_300px]` keeps the interactive drafting board expansive while docking token inspection cleanly at right; on mobile (`390px`), the canvas pans gracefully inside its rounded viewport and the inspector stacks cleanly beneath.

---

## 5. Component Anatomy

- **Artboard Node**: Pure white card with header tag, coordinate badge, miniature UI preview skeleton, 4 crisp `#2563EB` corner selection handles when active, and wire ports.
- **SVG Bézier Connector Wires**: Cubic curve links mathematically bound to node port coordinates, highlighting smoothly in `#2563EB` with subtle animated flow dash when attached to the selected node.
- **Sticky Note**: Pastel tilted card (`-2°` to `2°`) featuring editable `<textarea>` copy and top-corner remove (`×`) button.
- **Multiplayer Cursor Badges**: Crisp SVG pointer arrows + name pills (`Maya`, `Kenji`) gliding on CSS keyframes.
- **Inspector Panel**: Live metadata readout + one-click copy buttons for each node's CSS variables.

---

## 6. Motion & Micro-Interactions

- **Collaborator Drift**: Pure CSS `@keyframes` glide `Maya` and `Kenji` smoothly on non-blocking compositor `transform` paths.
- **Active Wire Flow**: Connected Bézier wires pulse via animated `stroke-dashoffset`.
- **Reduced Motion Safeguard**: Both cursor drift and wire dash animations pause automatically under `@media (prefers-reduced-motion: reduce)`.

---

## 7. Page Section Blueprint

1. **Sticky Studio Toolbar**: Brand, interactive tool palette, zoom toggle, and `+ Add Sticky`.
2. **Compact Canvas Header**: Self-standing `KOSMOS BOARD` `<h1>` alongside live node/wire/zoom status chip.
3. **Dot-Grid Canvas + Docked Inspector**: Interactive artboard graph, Bézier wires, editable stickies, multiplayer cursors, and copyable token panel.
4. **Blueprint Capabilities Row**: 4 crisp architectural hairline tiles (`20px Grid`, `SVG Bézier`, `2 Cursors`, `CSS Vars`).
5. **Clean Blueprint Closing CTA & Footer**: Subtle dot-grid CTA band with crisp blueprint actions.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** blurry neon dark-mode backgrounds or loud saturated gradients on the drafting canvas.
- **NO** detached SVG connector wires that break alignment when zooming or resizing the viewport.
- **NO** light gray or white text inside `#FEF08A`, `#BBF7D0`, or `#FECACA` sticky notes.
- **NO** `Math.random()` positions for newly spawned sticky notes that cause hydration mismatch or chaotic overlap.
