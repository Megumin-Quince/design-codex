# Design Codex

**Open-source library of live interactive web design benchmarks for humans and machine-readable `DESIGN.md` + CSS token packages for AI coding agents.**

> **中文简介**：Design Codex 是一个面向 AI 编程时代的开源设计标准库——给人提供可切换桌面/平板/手机断点的**活网页交互 Demo**，给 AI 提供结构化的 **`DESIGN.md` 规范、单一真源 `tokens.css` 变量与防跑偏禁用清单**。支持一键复制英文/中文任务包装提示词，以及 `/llms.txt` 与 `/specs/[slug]` 纯文本接口直连。

---

## Why Design Codex?

AI coding agents can write React, Tailwind, and HTML effortlessly—but without strict aesthetic guardrails, outputs converge on generic purple gradients, noisy drop shadows, and inconsistent spacing.

Design Codex solves this with a dual-surface architecture:
- **For Humans (`/`, `/styles/[slug]`)**: Inspect live, responsive interactive demos in isolated `iframe` viewports (`Desktop`, `768px Tablet`, `390px Mobile`), browse visual palettes, and copy an AI-ready prompt pack in one click.
- **For AI Agents (`/llms.txt`, `/specs/[slug]`, `/specs/[slug]/tokens.css`)**: Fetch clean, zero-HTML Markdown specifications and raw CSS custom properties directly.

---

## Included Benchmark Standards

| Slug | Name (EN / 中文) | Category | Mode |
| :--- | :--- | :--- | :--- |
| `hardware-minimal` | Flagship Hardware Narrative / 旗舰硬件极简叙事风 | `hardware` | `light` |
| `corporate-trust` | Modern Enterprise Trust / 现代科技企业信任官网 | `enterprise` | `light` |
| `dark-precision-saas` | Precision Dark Developer SaaS / 精密暗黑开发者 SaaS 风 | `developer-saas` | `dark` |

---

## Project Structure

```text
design-codex/
├── content/styles/<slug>/       # Framework-agnostic design standards (meta.json, DESIGN.md, tokens.css, snippet.html)
├── src/demos/<slug>/Page.tsx    # Interactive live demos consuming tokens.css dynamically
├── src/lib/                     # Bilingual i18n dictionary, fs content loader, prompt & llms.txt builders
├── src/components/              # Gallery UI, Workbench tabs, Markdown viewer, Locale switcher
├── src/app/(site)/              # Human gallery, workbench, and contributing guide
├── src/app/preview/[slug]/      # Chrome-free isolated iframe preview route
├── src/app/llms.txt/            # AI discovery index
├── src/app/specs/[slug]/        # Plain Markdown specification & raw tokens.css endpoints
└── scripts/validate-styles.mjs  # CI validator for schema, tokens, DESIGN.md sections & registry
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
npm run validate   # Validate all content/styles/* folders and src/demos/registry.ts
npm run lint       # Run ESLint
npm run build      # Build production Next.js bundle
```

---

## Deployment (Vercel / Cloudflare Pages / VPS)

Design Codex is file-system driven with zero database dependencies:

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your custom domain (e.g. `https://designcodex.dev`) and `NEXT_PUBLIC_GITHUB_URL` to your repository.
2. Push to GitHub and connect the repo to **Vercel** or **Cloudflare Pages**, then bind your custom domain in the platform DNS settings.
3. Because everything runs as standard Next.js App Router + static file reads, you can also self-host on any Node.js VPS (`npm run build && npm start`) behind Nginx/Caddy at any time.

---

## Contributing & License

We welcome curated community pull requests! Read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting a new style standard.

Licensed under the [MIT License](./LICENSE).
