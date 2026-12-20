<h1 align="center">Design Codex</h1>

<p align="center">
  <strong>面向 AI 開發時代的開源設計標準庫：為人提供可互動的即時網頁標竿 Demo，為 AI 開發 Agent 提供機器可讀的 <code>DESIGN.md</code> 規範與 CSS Tokens。</strong>
</p>

<!-- i18n-nav:start -->
<p align="center">
  <a href="../README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <strong>繁體中文</strong> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.de.md">Deutsch</a>
</p>
<!-- i18n-nav:end -->

<p align="center">
  <strong>線上預覽：</strong><a href="https://design-codex-rho.vercel.app/zh-TW">https://design-codex-rho.vercel.app/zh-TW</a> ·
  <a href="https://design-codex-rho.vercel.app/llms.txt">llms.txt</a>
</p>

---

## 為什麼需要 Design Codex？

AI 開發 Agent 能輕鬆撰寫 React、Tailwind 與 HTML——但若缺少嚴格的審美護欄，產出往往會收斂為千篇一律的紫藍漸層、雜亂陰影與失衡間距。

Design Codex 透過雙表面架構解決此問題：

- **面向人類（`/`、`/styles/[slug]`、`/<locale>/...`）**：在獨立 `iframe` 視窗（`桌面版`、`768px 平板`、`390px 手機`）中檢視真實的響應式互動 Demo，瀏覽核心調色盤，切換 8 種介面語言，並一鍵複製 AI 規範提示詞包（支援英文原版或本地化任務包裝）。
- **面向 AI Agent（`/llms.txt`、`/specs/[slug]`、`/specs/[slug]/tokens.css`）**：透過穩定、無語系前綴的端點，直接抓取純淨無 HTML 的 Markdown 規範與原始 CSS 自訂屬性。

---

## 已收錄的標竿設計標準

### 整頁設計風格標準

| Slug | 名稱 | 分類 | 色彩模式 |
| :--- | :--- | :--- | :--- |
| `liquid-glass` | 流體液態玻璃風 | `product-app` | `light` |
| `bento-spotlight` | 流光聚光燈 Bento 主頁 | `product-app` | `dark` |
| `retro-desktop-os` | 復古桌面系統互動主頁 | `creative-showcase` | `light` |
| `spatial-canvas` | 無限畫布空間白板主頁 | `creative-showcase` | `light` |
| `prism-kinetic` | 炫彩流體炫技展演風 | `creative-showcase` | `dark` |
| `hardware-minimal` | 旗艦硬體極簡敘事風 | `hardware` | `light` |
| `editorial-atelier` | 典雅雜誌感品牌官網 | `brand-editorial` | `light` |
| `ai-canvas-product` | 現代效率與 AI 產品頁 | `product-app` | `light` |
| `obsidian-flagship` | 黑金奢華品牌旗艦官網 | `brand-editorial` | `dark` |
| `neo-brutalist` | 新野獸派高對比潮流風 | `creative-showcase` | `light` |
| `corporate-trust` | 現代科技企業信任官網 | `enterprise` | `light` |
| `dark-precision-saas` | 精密暗黑開發者 SaaS 風 | `developer-saas` | `dark` |

### 高頻 UI 元件庫

| Slug | 名稱 | 分類 | 色彩模式 |
| :--- | :--- | :--- | :--- |
| `spotlight-cards` | 3D 聚光燈與全息卡片集 | `interactive` | `dark` |
| `magnetic-dock` | 磁吸浮動 Dock 與徑向選單 | `interactive` | `dark` |
| `kinetic-typography` | 動態字效與機械翻牌文字集 | `interactive` | `dark` |
| `command-beam` | ⌘K 指令面板與流光拓撲連線 | `interactive` | `dark` |
| `progress-bars` | 進度條與計量器套件 | `progress` | `light` |
| `loading-orbitals` | 載入軌道與動態套件 | `loading` | `dark` |
| `step-indicators` | 步驟條與流水線套件 | `progress` | `dark` |
| `skeleton-shimmer` | 骨架屏掃光套件 | `loading` | `light` |
| `toast-notifications` | 輕提示與回饋套件 | `feedback` | `light` |
| `tactile-controls` | 觸控微互動控制集 | `feedback` | `light` |

---

## 多語系架構（i18n）

Design Codex **預設使用英文（`en`）**，並內建 8 種常用語系支援，所有語系皆由 [src/i18n/locales.json](../src/i18n/locales.json) 統一註冊管理：

- **SEO 友善的子路徑路由**：預設英文維持無前綴 URL（`/`、`/styles/[slug]`、`/contributing`），其餘語系透過 `src/proxy.ts` 與靜態預渲染掛載於 `/<locale>/...`（`/zh-CN`、`/zh-TW`、`/ja`、`/ko`、`/es`、`/fr`、`/de`），自動輸出 `hreflang` 並以 Cookie 儲存語系偏好（同時相容 `?lang=` 導轉）。
- **按語系拆分載入**：每種語系的介面文案與本地化 AI 提示詞範本獨立存放於 `src/i18n/messages/<locale>.json`，由伺服器端動態載入，瀏覽器僅下載目前使用中的語系。
- **漸進式內容翻譯**：設計標準中繼資料（`content/styles/*/meta.json`）與互動 Demo（`src/demos/*/copy.ts`）僅強制要求 `en`，其他語系為選填，缺少時透過 `pickLocalized()` 自動回退。
- **自動化一致性驗證**：`npm run validate:i18n` 會檢查所有字典鍵名、佔位符、各語系 README 的 `## ` 章節數、風格 Slug 涵蓋情況與相對連結。執行 `npm run i18n:sync-nav` 即可同步全部 README 的語言快捷導覽列。

新增語系的完整步驟請參閱 [CONTRIBUTING.md](../CONTRIBUTING.md)。

---

## 專案結構

```text
design-codex/
├── content/styles/<slug>/       # 與框架無關的設計標準（meta.json、DESIGN.md、tokens.css、snippet.html）
├── docs/README.<locale>.md      # 與根目錄 README.md 保持同步的多語系 README 文件
├── src/i18n/                    # 語系註冊表（locales.json）、設定與工具函式、延遲載入器及 messages/*.json
├── src/demos/<slug>/            # 即時互動 Demo（Page.tsx + 多語系 copy.ts），直接讀取 tokens.css
├── src/lib/                     # 檔案內容載入器、站點設定、型別定義、Prompt 與 llms.txt 產生器
├── src/components/              # 畫廊 UI、工作台、LanguageSwitcher、LocalizedLink、Markdown 檢視器
├── src/proxy.ts                 # Next.js 16 Proxy：按需多語系路由、?lang= 相容與 Cookie 偏好處理
├── src/app/[locale]/            # 靜態預渲染的多語系畫廊、工作台與貢獻指南頁面
├── src/app/preview/[slug]/      # 無外框的獨立 iframe 預覽路由
├── src/app/llms.txt/            # AI 索引探索入口
├── src/app/specs/[slug]/        # 純文字 Markdown 規範與原始 tokens.css 端點
└── scripts/                     # CI 驗證腳本（設計標準、i18n 字典與 README 同步檢查）
```

---

## 快速開始

```bash
npm install
npm run dev
```

開啟 `http://localhost:3000`。

### 驗證與建置

```bash
npm run validate        # 同時執行設計標準與 i18n/README 驗證
npm run validate:styles # 驗證 content/styles/* 目錄與 src/demos/registry.ts
npm run validate:i18n   # 驗證 locales.json、messages/*.json 一致性與所有 README
npm run i18n:sync-nav   # 重新產生 README.md 與 docs/README.*.md 的語言跳轉列
npm run lint            # 執行 ESLint
npm run build           # 建置 Next.js 正式版
```

---

## 部署指南（Vercel / Cloudflare Pages / VPS）

Design Codex 完全由檔案系統驅動，零資料庫相依：

1. 將 [.env.example](../.env.example) 複製為 `.env.local`，將 `NEXT_PUBLIC_SITE_URL` 設為您的自訂網域（例如 `https://designcodex.dev`），並將 `NEXT_PUBLIC_GITHUB_URL` 設為您的儲存庫網址。
2. 推送至 GitHub 並將儲存庫連結至 **Vercel** 或 **Cloudflare Pages**，再於平台 DNS 設定中綁定自訂網域。
3. 由於採用標準 Next.js App Router 與靜態檔案讀取，您也可隨時在任何 Node.js VPS 上自行託管（`npm run build && npm start`）並搭配 Nginx/Caddy。

---

## 參與貢獻與授權

歡迎提交精選的社群 Pull Request——包含新的設計標準與更多語系翻譯！提交 PR 前請先閱讀 [CONTRIBUTING.md](../CONTRIBUTING.md)。

本專案依據 [MIT License](../LICENSE) 授權開源。
