# Modern Enterprise Trust (`corporate-trust`)

> An architectural B2B homepage standard designed to project institutional reliability, operational clarity, and immediate product credibility.

---

## 1. Visual Philosophy

- **Structured Authority**: Enterprise buyers evaluate clarity and stability within three seconds. Use visible `1px` structural grid lines (`#E2E8F0`), crisp slate typography (`#0F172A`), and restrained sapphire accents (`#2563EB`) to communicate precision.
- **Show the Product Mechanics Early**: Pair the hero headline with a live, interactive product preview card (settlement ledger, API latency widget, or workflow selector) rather than abstract stock illustrations or 3D cartoons.
- **Quantifiable Proof**: Anchor credibility with concrete operational metrics (`99.998% SLA`, `SOC 2 Type II`, `135 Currencies`) displayed in tabular monospace numerals.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Primary Canvas | `--color-bg` | `#FFFFFF` | Main editorial canvas and primary card surfaces |
| Secondary Band | `--color-surface` | `#F8FAFC` | Metric strip, interactive widget backdrop, alternating bands |
| Executive Ink | `--color-text` | `#0F172A` | Primary headings, KPI numbers, navigation text |
| Supporting Ink | `--color-text-muted` | `#475569` | Body paragraphs, card descriptions, table labels |
| Hairline Border | `--color-border` | `#E2E8F0` | Structural 1px grid dividers and card outlines |
| Primary Action | `--color-accent` | `#2563EB` | Primary CTA buttons, active tab indicators, key links |
| Verified State | `--color-success` | `#059669` | Live operational status dots and settled ledger badges |
| Closing Contrast Band | `--color-surface-navy` | `#0F172A` | High-contrast dark slate closing CTA section |

---

## 3. Typography Hierarchy

- **Font Stack**: `Inter` for clean geometric UI and display headings; `JetBrains Mono` (`font-variant-numeric: tabular-nums`) for financial amounts, timestamps, SLA percentages, and compliance identifiers.
- **Hero Display (`--text-hero`)**: `clamp(2.375rem, 4.5vw, 3.75rem)`, weight `600`–`700`, tracking `-0.025em`, line-height `1.12`, left-aligned in a 12-column grid.
- **Section Heading (`--text-section`)**: `clamp(1.75rem, 3vw, 2.5rem)`, weight `600`, tracking `-0.02em`.
- **Upper-Case Eyebrow**: `0.75rem`, weight `600`, letter-spacing `0.08em`, color `--color-accent`.

---

## 4. Layout & Spacing Rhythm

- **Container**: Max `1200px` centered with `24px` mobile and `32px` desktop inline padding.
- **Asymmetric 12-Column Hero**: Left 6 columns hold eyebrow, H1, 2-line value proposition, dual CTA (`Start pilot` + `Contact sales`), and 1-line compliance assurance; Right 6 columns hold a bordered interactive product ledger widget.
- **Joined Hairline Grids**: Use a shared `1px` outer border + `1px` internal dividers (`gap: 1px; background: var(--color-border)`) or crisp `12px`-radius cards with `24px` gap for metrics and capabilities.

---

## 5. Component Anatomy

- **Enterprise Header**: Height `64px`, white translucent backdrop, crisp geometric SVG mark + wordmark, 4 concise links (`Platform`, `Solutions`, `Security`, `Pricing`), and 2 right actions (`Sign in` ghost link + `Request demo` `8px`-radius button).
- **Interactive Ledger / Workflow Card**: Border `1px solid var(--color-border)`, `12px` radius, elevated `--shadow-widget`, segmented corridor switcher tabs at top, and 3-row tabular status feed underneath.
- **Metric Strip**: 4 equal columns on `#F8FAFC` separated by vertical `1px` borders, large `1.75rem–2.25rem` bold tabular numbers paired with concise `0.875rem` descriptors.
- **Compliance Grid**: Crisp 2-column or 3-column security cards (`SOC 2 Type II`, `ISO 27001`, `Zero-Trust KMS`) using consistent `1.5px`-stroke vector icons.

---

## 6. Motion & Micro-Interactions

- **Snappy & Functional**: `160ms–200ms` transitions (`cubic-bezier(0.2, 0.8, 0.2, 1)`) for tab switches, button hovers, and subtle border emphasis (`#CBD5E1`).
- **Zero Theatrics**: Avoid parallax scrolling, bouncing cards, or slow fade-in curtains that delay scanning.

---

## 7. Page Section Blueprint

1. **Executive Navigation Bar**: Wordmark, 4 product links, `Contact sales` + `Start pilot`.
2. **Asymmetric Hero + Live Interactive Widget**: Left copy + right live multi-currency settlement switcher.
3. **Authority Metric Strip**: 4 verifiable enterprise scale numbers.
4. **3-Column Core Platform Capabilities**: Programmable Ledgers, Automated Compliance, Deterministic Routing.
5. **Security & Governance Band**: Audit readiness badges and architecture summary.
6. **Deep Slate Closing CTA & Clean Multi-Column Footer**.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** generic pastel hero blobs, floating 3D Memphis shapes, or unverified fake testimonial avatars.
- **NO** oversized pill buttons everywhere—enterprise surfaces use disciplined `8px` (`--radius-button`) corners.
- **NO** low-contrast light gray text on `#F8FAFC` surfaces (maintain `>= 4.5:1` with `#475569` or `#0F172A`).
- **NO** emoji icons in navigation, security matrices, or KPI bars.
- **NO** multi-color rainbow gradients across headings or buttons.
