<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Maintenance Rules (README & i18n)

- **Keep READMEs continuously updated**: `README.md` (English) is the canonical source of truth. Whenever a task adds, removes, or changes a design standard, route, feature, directory, script, environment variable, or supported language, update `README.md` **and** synchronize every translated README listed in `src/i18n/locales.json` (`docs/README.<locale>.md`) before completing the task.
- **Keep language bars synced**: Never edit the `<!-- i18n-nav:start --> ... <!-- i18n-nav:end -->` links by hand after adding/renaming a locale; run `npm run i18n:sync-nav`.
- **Single source of truth for UI copy**: Do not hardcode user-facing copy or `aria-label` strings in `src/components/` or `src/app/[locale]/`. Add keys to `src/i18n/messages/en.json` and translate them into all sibling `src/i18n/messages/<locale>.json` files with identical keys and `{placeholder}` variables.
- **Locale-aware navigation and lookups**:
  - Use `LocalizedLink` (`src/components/LocalizedLink.tsx`) for internal site links so the active locale prefix is preserved.
  - Keep `/llms.txt`, `/specs/*`, and `/preview/*` unprefixed.
  - Use `pickLocalized()` from `src/i18n/config.ts` when reading localized fields from `content/styles/*/meta.json` or `src/demos/*/copy.ts` (`en` is required; additional locales are optional and fall back cleanly).
- **Adding a new language**: Add its entry to `src/i18n/locales.json`, add the code to `Locale` in `src/i18n/config.ts`, register the lazy loader in `src/i18n/dictionaries.ts`, add `src/i18n/messages/<locale>.json` and `docs/README.<locale>.md`, run `npm run i18n:sync-nav`, and verify with `npm run validate`.
- **Always validate before finishing**: Run `npm run validate` (which checks both style folders and i18n/README parity) alongside `npm run lint` and `npm run build` when code or docs change.

## UI & Visual Conciseness Rules (No AI Subtitle Bloat)

- **Zero redundant subtitle bloat ("Show, don't over-explain")**: Never generate stacked `[Eyebrow] + [Heading] + [Small descriptive subtitle]` patterns on pages, sections, gallery cards, or component cards.
- **Visual-first cards & thumbnails**: Gallery cards and component cards render only the visual preview + crisp title + category/index badge — never add descriptive small-text blurbs underneath card titles or noisy micro-text spec footnotes inside thumbnails.
- **Self-standing section headings**: Lead sections and heroes with a clean `<h1>` or `<h2>` and go directly into interactive UI, visuals, or controls without filler prose explaining what is immediately visible below.
- **Keep verbose descriptions in `meta.json` for SEO & AI endpoints only**: `tagline` and `description` in `content/styles/*/meta.json` serve `<meta>` tags, `/llms.txt`, and `/specs/*` — do not repeat them as small-text UI clutter on visual cards or headers.
