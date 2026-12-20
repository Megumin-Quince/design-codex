<h1 align="center">Design Codex</h1>

<p align="center">
  <strong>人間のためのライブ・インタラクティブ Web デザインベンチマークと、AI コーディングエージェント向けの機械可読な <code>DESIGN.md</code> + CSS トークンを備えたオープンソースライブラリ。</strong>
</p>

<!-- i18n-nav:start -->
<p align="center">
  <a href="../README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <strong>日本語</strong> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.de.md">Deutsch</a>
</p>
<!-- i18n-nav:end -->

<p align="center">
  <strong>ライブデモ：</strong><a href="https://design-codex-rho.vercel.app/ja">https://design-codex-rho.vercel.app/ja</a> ·
  <a href="https://design-codex-rho.vercel.app/llms.txt">llms.txt</a>
</p>

---

## なぜ Design Codex なのか？

AI コーディングエージェントは React、Tailwind、HTML を素早く書けますが、明確な美的ガードレールがなければ、ありきたりな紫のグラデーション、過剰なドロップシャドウ、不揃いな余白に収束しがちです。

Design Codex はデュアルサーフェス構造でこの課題を解決します。

- **人間向け（`/`、`/styles/[slug]`、`/<locale>/...`）**：独立した `iframe` ビューポート（`デスクトップ`、`768px タブレット`、`390px モバイル`）で本物のレスポンシブデモを確認し、カラーパレットを閲覧し、8 言語を切り替えて、AI 用プロンプトパック（英語原文または各言語のタスクラッパー）をワンクリックでコピーできます。
- **AI エージェント向け（`/llms.txt`、`/specs/[slug]`、`/specs/[slug]/tokens.css`）**：プレフィックスなしの安定した URL から、HTML を含まない純粋な Markdown 仕様と生の CSS カスタムプロパティを直接取得できます。

---

## 収録されているベンチマーク標準

### フルページ・デザイン標準

| Slug | 名称 | カテゴリ | モード |
| :--- | :--- | :--- | :--- |
| `liquid-glass` | 空間リキッドグラス | `product-app` | `light` |
| `bento-spotlight` | スポットライト Bento ショーケース | `product-app` | `dark` |
| `retro-desktop-os` | レトロデスクトップ OS ホーム | `creative-showcase` | `light` |
| `spatial-canvas` | 無限空間キャンバス | `creative-showcase` | `light` |
| `prism-kinetic` | クロマティック・キネティック演出 | `creative-showcase` | `dark` |
| `hardware-minimal` | フラッグシップ・ハードウェア・ナラティブ | `hardware` | `light` |
| `editorial-atelier` | エディトリアル・ブランド公式 | `brand-editorial` | `light` |
| `ai-canvas-product` | モダン AI・プロダクトページ | `product-app` | `light` |
| `obsidian-flagship` | ノワール・ラグジュアリー公式 | `brand-editorial` | `dark` |
| `neo-brutalist` | スイス・ネオブルータリズム | `creative-showcase` | `light` |
| `corporate-trust` | モダン・エンタープライズ・トラスト | `enterprise` | `light` |
| `dark-precision-saas` | プレシジョン・ダーク開発者 SaaS | `developer-saas` | `dark` |

### 高頻度 UI コンポーネントキット

| Slug | 名称 | カテゴリ | モード |
| :--- | :--- | :--- | :--- |
| `spotlight-cards` | 3D グレア＆スポットライトカード | `interactive` | `dark` |
| `magnetic-dock` | マグネティックドック＆ラジアルメニュー | `interactive` | `dark` |
| `kinetic-typography` | キネティックテキスト＆スプリットフラップ | `interactive` | `dark` |
| `command-beam` | ⌘K コマンドパレット＆シグナルビーム | `interactive` | `dark` |
| `progress-bars` | プログレスバー＆メーター | `progress` | `light` |
| `loading-orbitals` | ローディングオービタル＆スピナー | `loading` | `dark` |
| `step-indicators` | ステップインジケーター＆パイプライン | `progress` | `dark` |
| `skeleton-shimmer` | スケルトンシマーキット | `loading` | `light` |
| `toast-notifications` | トースト＆フィードバックキット | `feedback` | `light` |
| `tactile-controls` | タクタイル・マイクロコントロール | `feedback` | `light` |

---

## 国際化（i18n）

Design Codex は**英語（`en`）をデフォルト**として 8 言語のローカライズを標準搭載しており、すべての言語は [src/i18n/locales.json](../src/i18n/locales.json) で一元管理されます。

- **SEO に強いサブパスルーティング**：英語はプレフィックスなし（`/`、`/styles/[slug]`、`/contributing`）のまま維持し、その他の言語は `src/proxy.ts` と静的プリレンダリングにより `/<locale>/...`（`/zh-CN`、`/zh-TW`、`/ja`、`/ko`、`/es`、`/fr`、`/de`）で配信されます。`hreflang` 出力、Cookie による言語保存、`?lang=` の後方互換リダイレクトにも対応しています。
- **言語ごとのバンドル分割**：各言語の UI 文字列と AI プロンプトラッパーは独立した `src/i18n/messages/<locale>.json` に配置され、サーバー側で動的インポートされるため、ブラウザには選択中の言語のみが送信されます。
- **段階的なコンテンツ翻訳**：スタイルのメタデータ（`content/styles/*/meta.json`）とデモ（`src/demos/*/copy.ts`）は `en` のみ必須で、他言語は任意です。未翻訳項目は `pickLocalized()` により安全にフォールバックします。
- **自動整合性チェック**：`npm run validate:i18n` が辞書のキー・プレースホルダー一致、全 README の `## ` セクション数、スタイルスラッグの網羅性、相対リンクを検証します。`npm run i18n:sync-nav` で全 README の言語切り替えバーを一括同期できます。

新しい言語の追加手順は [CONTRIBUTING.md](../CONTRIBUTING.md) を参照してください。

---

## プロジェクト構成

```text
design-codex/
├── content/styles/<slug>/       # フレームワーク非依存のデザイン標準（meta.json, DESIGN.md, tokens.css, snippet.html）
├── docs/README.<locale>.md      # ルートの README.md と同期される多言語 README
├── src/i18n/                    # 言語レジストリ（locales.json）、設定・ヘルパー、遅延ローダー、messages/*.json
├── src/demos/<slug>/            # tokens.css を参照するインタラクティブデモ（Page.tsx + copy.ts）
├── src/lib/                     # コンテンツローダー、サイト設定、型定義、プロンプト / llms.txt ビルダー
├── src/components/              # ギャラリー UI、ワークベンチ、LanguageSwitcher、LocalizedLink、Markdown ビューア
├── src/proxy.ts                 # Next.js 16 Proxy（言語ルーティング、?lang= / Cookie 処理）
├── src/app/[locale]/            # 静的プリレンダリングされる多言語ギャラリー・ワークベンチ・貢献ガイド
├── src/app/preview/[slug]/      # 独立した iframe プレビュールート
├── src/app/llms.txt/            # AI ディスカバリーインデックス
├── src/app/specs/[slug]/        # プレーン Markdown 仕様・生 tokens.css エンドポイント
└── scripts/                     # スタイル標準・i18n 辞書・README 同期用の CI 検証スクリプト
```

---

## クイックスタート

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:3000` を開きます。

### 検証とビルド

```bash
npm run validate        # スタイル標準と i18n/README の両方を検証
npm run validate:styles # content/styles/* と src/demos/registry.ts を検証
npm run validate:i18n   # locales.json・messages/*.json・全 README を検証
npm run i18n:sync-nav   # README.md と docs/README.*.md の言語リンクバーを再生成
npm run lint            # ESLint を実行
npm run build           # 本番用 Next.js バンドルをビルド
```

---

## デプロイ（Vercel / Cloudflare Pages / VPS）

Design Codex はデータベース不要のファイルシステム駆動構成です。

1. [.env.example](../.env.example) を `.env.local` にコピーし、`NEXT_PUBLIC_SITE_URL` に独自ドメイン（例：`https://designcodex.dev`）、`NEXT_PUBLIC_GITHUB_URL` にリポジトリ URL を設定します。
2. GitHub にプッシュして **Vercel** または **Cloudflare Pages** に接続し、DNS 設定で独自ドメインを紐づけます。
3. 標準的な Next.js App Router + 静的ファイル読み込みで動作するため、任意の Node.js VPS 上で Nginx/Caddy の配下にセルフホスト（`npm run build && npm start`）することも可能です。

---

## コントリビュートとライセンス

新しいデザイン標準や言語翻訳など、厳選されたコミュニティからの Pull Request を歓迎します。提出前に [CONTRIBUTING.md](../CONTRIBUTING.md) をお読みください。

[MIT License](../LICENSE) の下で公開されています。
