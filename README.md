<h1 align="center">Design Codex</h1>

<p align="center">
  <strong>Open-source library of live interactive web design benchmarks for humans and machine-readable <code>DESIGN.md</code> + CSS token packages for AI coding agents.</strong>
</p>

<!-- i18n-nav:start -->
<p align="center">
  <strong>English</strong> ·
  <a href="./docs/README.zh-CN.md">简体中文</a> ·
  <a href="./docs/README.zh-TW.md">繁體中文</a> ·
  <a href="./docs/README.ja.md">日本語</a> ·
  <a href="./docs/README.ko.md">한국어</a> ·
  <a href="./docs/README.es.md">Español</a> ·
  <a href="./docs/README.fr.md">Français</a> ·
  <a href="./docs/README.de.md">Deutsch</a>
</p>
<!-- i18n-nav:end -->

<p align="center">
  <strong>Live Demo:</strong> <a href="https://design-codex-rho.vercel.app/">https://design-codex-rho.vercel.app/</a> ·
  <a href="https://design-codex-rho.vercel.app/llms.txt">llms.txt</a>
</p>

---

## Why Design Codex?

AI coding agents can write React, Tailwind, and HTML effortlessly—but without strict aesthetic guardrails, outputs converge on generic purple gradients, noisy drop shadows, and inconsistent spacing.

Design Codex solves this with a dual-surface architecture:

- **For Humans (`/`, `/styles/[slug]`, `/<locale>/...`)**: Inspect live, responsive interactive demos in isolated `iframe` viewports (`Desktop`, `768px Tablet`, `390px Mobile`), browse visual palettes, switch between 8 interface languages, and copy an AI-ready prompt pack (in English or a localized task wrapper) in one click.
- **For AI Agents (`/llms.txt`, `/specs/[slug]`, `/specs/[slug]/tokens.css`)**: Fetch clean, zero-HTML Markdown specifications and raw CSS custom properties directly at stable, unprefixed URLs.

---

## Included Benchmark Standards

### Full-Page Design Standards

| Slug | Name | Category | Mode |
| :--- | :--- | :--- | :--- |
| `liquid-glass` | Spatial Liquid Glass | `product-app` | `light` |
| `bento-spotlight` | Spotlight Bento Showcase | `product-app` | `dark` |
| `retro-desktop-os` | Retro Desktop OS Homepage | `creative-showcase` | `light` |
| `spatial-canvas` | Infinite Spatial Canvas | `creative-showcase` | `light` |
| `prism-kinetic` | Chromatic Kinetic Showcase | `creative-showcase` | `dark` |
| `hardware-minimal` | Flagship Hardware Narrative | `hardware` | `light` |
| `editorial-atelier` | Editorial Brand Flagship | `brand-editorial` | `light` |
| `ai-canvas-product` | Tactile AI & Product Page | `product-app` | `light` |
| `obsidian-flagship` | Noir Luxury Flagship | `brand-editorial` | `dark` |
| `neo-brutalist` | Swiss Neo-Brutalist Pop | `creative-showcase` | `light` |
| `corporate-trust` | Modern Enterprise Trust | `enterprise` | `light` |
| `dark-precision-saas` | Precision Dark Developer SaaS | `developer-saas` | `dark` |

### High-Frequency UI Component Kits

| Slug | Name | Category | Mode |
| :--- | :--- | :--- | :--- |
| `spotlight-cards` | 3D Glare & Spotlight Cards | `interactive` | `dark` |
| `magnetic-dock` | Magnetic Dock & Radial Menus | `interactive` | `dark` |
| `kinetic-typography` | Kinetic Text & Split-Flap Kit | `interactive` | `dark` |
| `command-beam` | Command Palette & Signal Beams | `interactive` | `dark` |
| `progress-bars` | Progress Bars & Meters | `progress` | `light` |
| `loading-orbitals` | Loading Orbitals & Spinners | `loading` | `dark` |
| `step-indicators` | Step Indicators & Pipelines | `progress` | `dark` |
| `skeleton-shimmer` | Skeleton Shimmer Kit | `loading` | `light` |
| `toast-notifications` | Toast & Feedback Kit | `feedback` | `light` |
| `tactile-controls` | Tactile Micro-Controls | `feedback` | `light` |

---

## Internationalization (i18n)

Design Codex ships with **English (`en`) as the default** and built-in localization across 8 languages, powered by a single registry in [src/i18n/locales.json](./src/i18n/locales.json):

- **Clean SEO routing**: English stays unprefixed (`/`, `/styles/[slug]`, `/contributing`), while additional locales are statically pre-rendered under `/<locale>/...` (`/zh-CN`, `/zh-TW`, `/ja`, `/ko`, `/es`, `/fr`, `/de`) via `src/proxy.ts` with `hreflang` alternates and cookie-based preference persistence (plus backward-compatible `?lang=` redirects).
- **Per-locale bundle splitting**: Each language's UI strings and localized AI prompt wrapper live in its own `src/i18n/messages/<locale>.json` file and are loaded dynamically on the server—only the active locale is sent to the browser.
- **Progressive content translation**: Style metadata (`content/styles/*/meta.json`) and live demos (`src/demos/*/copy.ts`) only require `en`; additional locales are optional and fall back cleanly via `pickLocalized()`.
- **Automated parity checks**: `npm run validate:i18n` checks dictionary key/placeholder parity, `## ` section count, style slug coverage, and relative links across all READMEs. Run `npm run i18n:sync-nav` to regenerate the language switcher bar across every README.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the step-by-step checklist to add a new language.

---

## Project Structure

```text
design-codex/
├── content/styles/<slug>/       # Framework-agnostic design standards (meta.json, DESIGN.md, tokens.css, snippet.html)
├── docs/README.<locale>.md      # Translated README documents synced with root README.md
├── src/i18n/                    # Locale registry (locales.json), config/helpers, lazy loader & messages/*.json
├── src/demos/<slug>/            # Interactive live demos (Page.tsx + localized copy.ts) consuming tokens.css
├── src/lib/                     # Content loader, site config, shared types, prompt & llms.txt builders
├── src/components/              # Gallery UI, Workbench tabs, LanguageSwitcher, LocalizedLink, Markdown viewer
├── src/proxy.ts                 # Next.js 16 proxy for as-needed locale routing & ?lang= / cookie handling
├── src/app/[locale]/            # Statically pre-rendered localized gallery, workbench, and contributing routes
├── src/app/preview/[slug]/      # Chrome-free isolated iframe preview route
├── src/app/llms.txt/            # AI discovery index
├── src/app/specs/[slug]/        # Plain Markdown specification & raw tokens.css endpoints
└── scripts/                     # CI validators for style standards, i18n dictionaries & README sync
```

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Validation & Build

```bash
npm run validate        # Run both style and i18n/README validators
npm run validate:styles # Validate content/styles/* folders and src/demos/registry.ts
npm run validate:i18n   # Validate locales.json, messages/*.json parity & all READMEs
npm run i18n:sync-nav   # Regenerate language jump bars across README.md and docs/README.*.md
npm run lint            # Run ESLint
npm run build           # Build production Next.js bundle
```

---

## Deployment (Vercel / Cloudflare Pages / VPS)

Design Codex is file-system driven with zero database dependencies:

1. Copy [.env.example](./.env.example) to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your custom domain (e.g. `https://designcodex.dev`) and `NEXT_PUBLIC_GITHUB_URL` to your repository.
2. Push to GitHub and connect the repo to **Vercel** or **Cloudflare Pages**, then bind your custom domain in the platform DNS settings.
3. Because everything runs as standard Next.js App Router + static file reads, you can also self-host on any Node.js VPS (`npm run build && npm start`) behind Nginx/Caddy at any time.

---

## Contributing & License

We welcome curated community pull requests—including new design standards and new language translations! Read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting a PR.

Licensed under the [MIT License](./LICENSE).
