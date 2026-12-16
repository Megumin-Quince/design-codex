## Summary

<!-- Describe the new design standard, feature, or translation you are contributing. -->

- **Style Slug** *(if applicable)*: `your-style-slug`
- **Category** *(if applicable)*: `hardware` / `enterprise` / `developer-saas`
- **Color Scheme** *(if applicable)*: `light` / `dark`

## Curation & Quality Checklist

- [ ] Uses an **original fictional brand name and copy** (no copyrighted third-party trademarks, logos, or scraped assets).
- [ ] `meta.json` includes complete `en` copy (`name`, `tagline`, `description`, `bestFor`); any optional extra locale codes are registered in `src/i18n/locales.json`.
- [ ] `DESIGN.md` defines all core sections (Visual Philosophy, Color System, Typography, Layout Rhythm, Component Anatomy, Motion, Page Blueprint, Strict Anti-Patterns).
- [ ] `tokens.css` uses `:root` CSS custom properties as the single source of truth, and the demo consumes them directly.
- [ ] Demo verified at **Desktop**, **768px Tablet**, and **390px Mobile** with accessible contrast (`>= 4.5:1` for body copy) and zero structural emojis.
- [ ] Any new/changed UI copy is added to all `src/i18n/messages/*.json` files.
- [ ] `README.md` and all `docs/README.<locale>.md` translations are updated to reflect user-facing changes or new standards (and `npm run i18n:sync-nav` run if locales changed).
- [ ] Tested locally with `npm run validate`, `npm run lint`, and `npm run build`.

## AI Verification Notes

<!-- Briefly describe which AI models you tested this DESIGN.md against (e.g., Claude, Gemini, GPT) and any anti-patterns it prevented. -->
