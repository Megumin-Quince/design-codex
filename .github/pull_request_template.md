## Summary

<!-- Describe the new design standard or improvement you are contributing. -->

- **Style Slug**: `your-style-slug`
- **Category**: `hardware` / `enterprise` / `developer-saas`
- **Color Scheme**: `light` / `dark`

## Curation & Quality Checklist

- [ ] Uses an **original fictional brand name and copy** (no copyrighted third-party trademarks, logos, or scraped assets).
- [ ] `meta.json` includes complete `en` and `zh` names, taglines, descriptions, and `bestFor` lists.
- [ ] `DESIGN.md` defines all core sections (Visual Philosophy, Color System, Typography, Layout Rhythm, Component Anatomy, Motion, Page Blueprint, Strict Anti-Patterns).
- [ ] `tokens.css` uses `:root` CSS custom properties as the single source of truth, and the demo consumes them directly.
- [ ] Demo verified at **Desktop**, **768px Tablet**, and **390px Mobile** with accessible contrast (`>= 4.5:1` for body copy) and zero structural emojis.
- [ ] Tested locally with `npm run validate`, `npm run lint`, and `npm run build`.

## AI Verification Notes

<!-- Briefly describe which AI models you tested this DESIGN.md against (e.g., Claude, Gemini, GPT) and any anti-patterns it prevented. -->
