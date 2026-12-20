# Contributing to Design Codex

Thank you for helping build an open-source library of **AI-readable web design standards**!

Design Codex follows a **Curated Open Source** model: every submission is reviewed for typographic discipline, accessible color contrast, and faithful token parity before merge.

---

## 1. Core Principles

1. **Abstract the Archetype, Never Copy Trademarks**: Do not submit brand clones, proprietary logos, or scraped assets. Invent an original fictional product or company name to showcase the design grammar.
2. **Single Source of Truth**: Your interactive demo must consume the exact CSS custom properties defined in `content/styles/<slug>/tokens.css`.
3. **LLM-First Precision**: Write `DESIGN.md` with concrete pixel/rem scales, contrast rules, section blueprints, and explicit `Strict Anti-Patterns` so AI coding agents do not fall back to generic template habits.
4. **Progressive Internationalization**: English (`en`) is the required default fallback for style metadata and demos. All UI chrome lives in `src/i18n/messages/<locale>.json`, and every registered language has a matching README listed in `src/i18n/locales.json`.
5. **Visual Conciseness — Zero AI Subtitle Bloat**: Never stack redundant eyebrows and explanatory small-text subtitles under self-evident headings, gallery cards, or component cards. Let live visuals, interactive controls, and crisp primary titles speak for themselves; keep verbose descriptions strictly in `meta.json` for SEO and `/llms.txt`.

---

## 2. Adding a New Design Standard

1. Create a folder `content/styles/<your-slug>/` containing:
   - `meta.json` — localized metadata (`en` required; any additional locale registered in `src/i18n/locales.json` is optional), `kind` (`"page"` or `"component"`), palette swatches, category (page: `hardware`, `product-app`, `brand-editorial`, `creative-showcase`, `enterprise`, or `developer-saas`; component: `progress`, `loading`, or `feedback`), tags, and verified models.
   - `DESIGN.md` — 8-section specification including Visual Philosophy, Color System, Typography, Layout & Spacing, Component Anatomy, Motion, Page Section Blueprint, and Strict Anti-Patterns.
   - `tokens.css` — `:root` CSS custom properties (`>= 8` tokens).
   - `snippet.html` — concise framework-agnostic HTML + CSS baseline.
2. Create an interactive responsive demo at `src/demos/<your-slug>/Page.tsx` (with localized copy in `copy.ts` read via `pickLocalized` from `@/i18n/config`) accepting `{ lang?: Locale }` and consuming your CSS variables (`var(--color-*)`). Do **not** statically import `tokens.css` into the demo file—`/preview/[slug]` injects it dynamically per route for full isolation.
3. Register the demo in `src/demos/registry.ts`.
4. Add the new standard to the table in `README.md` and every translated file under `docs/README.<locale>.md` (`npm run validate` verifies that every style slug appears in all READMEs).
5. Verify locally before opening a PR:

```bash
npm run validate
npm run lint
npm run build
```

---

## 3. Adding or Updating Translations (i18n)

All supported locales are registered in **`src/i18n/locales.json`**. Default English (`en`) stays at unprefixed URLs (`/`, `/styles/[slug]`, `/contributing`), while additional locales are statically pre-rendered under `/<locale>/...` (e.g. `/zh-CN`, `/ja`, `/ko`).

### Adding a New UI Key

1. Add the key to `src/i18n/messages/en.json`.
2. Add the matching translated key (preserving exact `{placeholder}` names) to every sibling file in `src/i18n/messages/*.json`.
3. Run `npm run validate:i18n` to verify key parity, non-empty strings, and placeholders.

### Adding a New Language

1. Add the locale entry (`code`, `htmlLang`, `ogLocale`, `dir`, `nativeName`, `englishName`, `shortLabel`, `readmeFile`, optional `fallback`, `aliases`) to `src/i18n/locales.json`.
2. Add the new code to the `Locale` union type in `src/i18n/config.ts`.
3. Register its lazy JSON import in `src/i18n/dictionaries.ts`.
4. Copy `src/i18n/messages/en.json` to `src/i18n/messages/<code>.json` and translate it.
5. Copy `README.md` to `docs/README.<code>.md`, adjust relative links (`../CONTRIBUTING.md`, `../LICENSE`, etc.), and translate it keeping the `<!-- i18n-nav:start -->` / `<!-- i18n-nav:end -->` markers and matching `## ` section count.
6. Run `npm run i18n:sync-nav` to refresh the quick-jump language bar across all READMEs.
7. *(Optional)* Add progressive translations for existing styles in `content/styles/*/meta.json` and `src/demos/*/copy.ts` (missing entries automatically fall back to `fallback` or `en`).
8. Verify with `npm run validate`, `npm run lint`, and `npm run build`.
