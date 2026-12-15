# Contributing to Design Codex

Thank you for helping build an open-source library of **AI-readable web design standards**!

Design Codex follows a **Curated Open Source** model: every submission is reviewed for typographic discipline, accessible color contrast, and faithful token parity before merge.

---

## 1. Core Principles

1. **Abstract the Archetype, Never Copy Trademarks**: Do not submit brand clones, proprietary logos, or scraped assets. Invent an original fictional product or company name to showcase the design grammar.
2. **Single Source of Truth**: Your interactive demo must consume the exact CSS custom properties defined in `content/styles/<slug>/tokens.css`.
3. **LLM-First Precision**: Write `DESIGN.md` with concrete pixel/rem scales, contrast rules, section blueprints, and explicit `Strict Anti-Patterns` so AI coding agents do not fall back to generic template habits.

---

## 2. Adding a New Design Standard

1. Create a folder `content/styles/<your-slug>/` containing:
   - `meta.json` — bilingual (`en` & `zh`) metadata, palette swatches, category, tags, and verified models.
   - `DESIGN.md` — 8-section specification including Visual Philosophy, Color System, Typography, Layout & Spacing, Component Anatomy, Motion, Page Section Blueprint, and Strict Anti-Patterns.
   - `tokens.css` — `:root` CSS custom properties (`>= 8` tokens).
   - `snippet.html` — concise framework-agnostic HTML + CSS baseline.
2. Create an interactive responsive demo at `src/demos/<your-slug>/Page.tsx` accepting `{ lang?: "en" | "zh" }` and consuming your CSS variables (`var(--color-*)`). Do **not** statically import `tokens.css` into the demo file—`/preview/[slug]` injects it dynamically per route for full isolation.
3. Register the demo in `src/demos/registry.ts`.
4. Verify locally before opening a PR:

```bash
npm run validate
npm run lint
npm run build
```
