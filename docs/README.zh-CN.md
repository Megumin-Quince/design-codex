<h1 align="center">Design Codex</h1>

<p align="center">
  <strong>面向 AI 编程时代的开源设计标准库：为人提供可交互的活网页标杆 Demo，为 AI 编程 Agent 提供机器可读的 <code>DESIGN.md</code> 规范与 CSS Tokens。</strong>
</p>

<!-- i18n-nav:start -->
<p align="center">
  <a href="../README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.de.md">Deutsch</a>
</p>
<!-- i18n-nav:end -->

<p align="center">
  <strong>在线访问：</strong><a href="https://design-codex-rho.vercel.app/zh-CN">https://design-codex-rho.vercel.app/zh-CN</a> ·
  <a href="https://design-codex-rho.vercel.app/llms.txt">llms.txt</a>
</p>

---

## 为什么需要 Design Codex？

AI 编程 Agent 可以轻松写出 React、Tailwind 与 HTML 代码——但如果没有严格的审美护栏，产出很容易趋同于千篇一律的紫蓝渐变、杂乱阴影与失衡间距。

Design Codex 通过双表面架构解决这一问题：

- **面向人类（`/`、`/styles/[slug]`、`/<locale>/...`）**：在独立 `iframe` 视口（`桌面端`、`768px 平板`、`390px 手机`）中体验真实的响应式交互 Demo，浏览核心调色板，自由切换 8 种界面语言，并一键复制 AI 规范提示词包（支持英文原版或本地化任务包装）。
- **面向 AI Agent（`/llms.txt`、`/specs/[slug]`、`/specs/[slug]/tokens.css`）**：通过稳定、无语言前缀的端点，直接抓取纯净无 HTML 的 Markdown 规范与原始 CSS 自定义属性。

---

## 已收录的标杆设计标准

### 整页设计风格标准

| Slug | 名称 | 分类 | 色彩模式 |
| :--- | :--- | :--- | :--- |
| `liquid-glass` | 流体液态玻璃风 | `product-app` | `light` |
| `bento-spotlight` | 流光聚光灯 Bento 主页 | `product-app` | `dark` |
| `retro-desktop-os` | 复古桌面系统交互主页 | `creative-showcase` | `light` |
| `spatial-canvas` | 无限画布空间白板主页 | `creative-showcase` | `light` |
| `prism-kinetic` | 炫彩流体炫技展演风 | `creative-showcase` | `dark` |
| `hardware-minimal` | 旗舰硬件极简叙事风 | `hardware` | `light` |
| `editorial-atelier` | 典雅杂志感品牌官网 | `brand-editorial` | `light` |
| `ai-canvas-product` | 现代效率与 AI 产品页 | `product-app` | `light` |
| `obsidian-flagship` | 黑金奢华品牌旗舰官网 | `brand-editorial` | `dark` |
| `neo-brutalist` | 新野兽派高对比潮流风 | `creative-showcase` | `light` |
| `corporate-trust` | 现代科技企业信任官网 | `enterprise` | `light` |
| `dark-precision-saas` | 精密暗黑开发者 SaaS 风 | `developer-saas` | `dark` |

### 高频 UI 组件库

| Slug | 名称 | 分类 | 色彩模式 |
| :--- | :--- | :--- | :--- |
| `spotlight-cards` | 3D 聚光灯与全息卡片集 | `interactive` | `dark` |
| `magnetic-dock` | 磁吸浮动程序坞与径向菜单 | `interactive` | `dark` |
| `kinetic-typography` | 动态字效与机械翻牌文字集 | `interactive` | `dark` |
| `command-beam` | ⌘K 命令面板与流光拓扑连线 | `interactive` | `dark` |
| `progress-bars` | 进度条与计量器套件 | `progress` | `light` |
| `loading-orbitals` | 加载轨道与动效套件 | `loading` | `dark` |
| `step-indicators` | 步骤条与流水线套件 | `progress` | `dark` |
| `skeleton-shimmer` | 骨架屏扫光套件 | `loading` | `light` |
| `toast-notifications` | 轻提示与反馈套件 | `feedback` | `light` |
| `tactile-controls` | 触控微交互控件集 | `feedback` | `light` |

---

## 多语言架构（i18n）

Design Codex **默认使用英文（`en`）**，并内置 8 种常用语言支持，所有语种均由 [src/i18n/locales.json](../src/i18n/locales.json) 统一注册管理：

- **SEO 友好的子路径路由**：默认英文保持无前缀 URL（`/`、`/styles/[slug]`、`/contributing`），其余语言通过 `src/proxy.ts` 与静态预渲染挂载在 `/<locale>/...`（`/zh-CN`、`/zh-TW`、`/ja`、`/ko`、`/es`、`/fr`、`/de`），自动输出 `hreflang` 并使用 Cookie 持久化语言偏好（同时向后兼容 `?lang=` 跳转）。
- **按语种拆包加载**：每种语言的界面文案与本地化 AI 提示词模板独立存放在 `src/i18n/messages/<locale>.json` 中，由服务端动态导入，浏览器仅加载当前激活语言。
- **渐进式内容翻译**：设计标准元数据（`content/styles/*/meta.json`）与交互 Demo（`src/demos/*/copy.ts`）仅强制要求 `en`，其他语种可按需补充，缺失时通过 `pickLocalized()` 自动回退。
- **自动化一致性校验**：`npm run validate:i18n` 会校验所有词典键名、占位符、各语种 README 的 `## ` 章节数量、风格 Slug 覆盖情况及相对链接。运行 `npm run i18n:sync-nav` 即可一键同步全部 README 的语言快捷跳转栏。

新增语种的完整步骤请参阅 [CONTRIBUTING.md](../CONTRIBUTING.md)。

---

## 项目结构

```text
design-codex/
├── content/styles/<slug>/       # 框架无关的设计标准（meta.json、DESIGN.md、tokens.css、snippet.html）
├── docs/README.<locale>.md      # 与根目录 README.md 保持同步的多语种 README 文档
├── src/i18n/                    # 语种注册表（locales.json）、配置与工具函数、懒加载器及 messages/*.json
├── src/demos/<slug>/            # 实时交互 Demo（Page.tsx + 多语种 copy.ts），直接消费 tokens.css
├── src/lib/                     # 文件内容加载器、站点配置、类型定义、Prompt 与 llms.txt 构建器
├── src/components/              # 画廊 UI、工作台、LanguageSwitcher、LocalizedLink、Markdown 渲染器
├── src/proxy.ts                 # Next.js 16 Proxy：按需多语言路由、?lang= 兼容与 Cookie 偏好处理
├── src/app/[locale]/            # 静态预渲染的多语言画廊、工作台与贡献指南页面
├── src/app/preview/[slug]/      # 无外壳的独立 iframe 预览路由
├── src/app/llms.txt/            # AI 索引发现入口
├── src/app/specs/[slug]/        # 纯文本 Markdown 规范与原始 tokens.css 端点
└── scripts/                     # CI 校验脚本（设计标准、i18n 词典与 README 同步检查）
```

---

## 快速开始

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

### 校验与构建

```bash
npm run validate        # 同时运行设计标准与 i18n/README 校验
npm run validate:styles # 校验 content/styles/* 目录与 src/demos/registry.ts
npm run validate:i18n   # 校验 locales.json、messages/*.json 一致性与所有 README
npm run i18n:sync-nav   # 重新生成 README.md 与 docs/README.*.md 的语言跳转栏
npm run lint            # 运行 ESLint
npm run build           # 构建 Next.js 生产包
```

---

## 部署指南（Vercel / Cloudflare Pages / VPS）

Design Codex 完全由文件系统驱动，零数据库依赖：

1. 将 [.env.example](../.env.example) 复制为 `.env.local`，把 `NEXT_PUBLIC_SITE_URL` 设为你的自定义域名（如 `https://designcodex.dev`），把 `NEXT_PUBLIC_GITHUB_URL` 设为你的仓库地址。
2. 推送至 GitHub 并将仓库接入 **Vercel** 或 **Cloudflare Pages**，随后在平台 DNS 设置中绑定自定义域名。
3. 由于项目基于标准 Next.js App Router 与静态文件读取，你也可以随时在任意 Node.js VPS 上自托管（`npm run build && npm start`）并配合 Nginx/Caddy 反向代理。

---

## 参与贡献与开源协议

欢迎提交精选的社区 Pull Request——包括新的设计标准与更多语言翻译！提交 PR 前请先阅读 [CONTRIBUTING.md](../CONTRIBUTING.md)。

本项目基于 [MIT License](../LICENSE) 开源。
