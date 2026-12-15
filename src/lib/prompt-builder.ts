import type { StyleRecord } from "./types";

export function buildAiPrompt(
  style: StyleRecord,
  mode: "en" | "zh-wrapper",
  siteUrl = "https://designcodex.dev"
): string {
  const { meta, designMd, tokensCss, snippetHtml } = style;
  const canonicalSpecUrl = `${siteUrl}/specs/${meta.slug}`;

  if (mode === "zh-wrapper") {
    return `# 设计规范指令包：${meta.name.zh}（${meta.name.en}）

> 来源：Design Codex (${canonicalSpecUrl})
> 风格标识：\`${meta.slug}\` | 色彩模式：\`${meta.colorScheme}\` | 版本：\`${meta.version}\`

## 给 AI 的执行指令

请严格按照下方提供的一整套设计标准，为我的业务需求构建网页界面。

1. **视觉与结构遵循**：严格执行 \`DESIGN.md\` 中的色彩对比度、字体阶梯、区块节奏、组件结构与禁用清单（Anti-Patterns），禁止退化为通用的紫蓝渐变卡片堆叠。
2. **变量单一真源**：将 \`tokens.css\` 中的 CSS 自定义属性原封不动引入样式根作用域（或映射到你使用的 Tailwind CSS 主题变量中）。
3. **语言与内容替换**：请使用**自然、地道的中文**编写页面文案，并将所有示例品牌名与内容替换为我自己的产品/业务内容（不要照搬演示品牌名称）。
4. **响应式与无障碍**：确保桌面端、平板（768px）和手机端（390px）布局无溢出，所有交互按钮具备清晰的聚焦态与语义化标签，且禁止使用 Emoji 作为结构图标。

---

## 1. 核心设计规范（DESIGN.md）

${designMd}

---

## 2. CSS 变量标准（tokens.css）

\`\`\`css
${tokensCss}
\`\`\`

---

## 3. 基准结构参考（snippet.html）

\`\`\`html
${snippetHtml}
\`\`\`

---

## 我的产品 / 页面需求

> 请在此处补充你要生成的页面主题、目标用户与核心功能模块：
> 例如：“请参考以上标准，为我的【产品名称/行业】生成一个包含 Hero、核心能力、数据背书与底部 CTA 的完整官网首页。”
`;
  }

  return `# Design Standard Specification: ${meta.name.en} (\`${meta.slug}\`)

> Source: Design Codex (${canonicalSpecUrl})
> Category: \`${meta.category}\` | Color Scheme: \`${meta.colorScheme}\` | Version: \`${meta.version}\`

## Instructions for the AI Coding Agent

Build the requested web page or application while strictly adhering to the design system specification below:

1. **Follow the Design Grammar**: Obey every typography, spacing, layout rhythm, component anatomy, and anti-pattern rule in \`DESIGN.md\`. Do not fall back to generic template aesthetics.
2. **Use the Exact Tokens**: Import or map the CSS custom properties from \`tokens.css\` directly as your styling foundation.
3. **Adapt Content Cleanly**: Replace any fictional example brand names with the user's actual product/domain copy while keeping the structural proportions and restraint intact.
4. **Accessibility & Responsiveness**: Ensure WCAG AA contrast (\`>= 4.5:1\` for body text), keyboard focus visibility, \`prefers-reduced-motion\` safety, vector SVG icons (no structural emojis), and clean collapse across desktop, 768px tablet, and 390px mobile viewports.

---

## 1. Design Specification (DESIGN.md)

${designMd}

---

## 2. Design Tokens (tokens.css)

\`\`\`css
${tokensCss}
\`\`\`

---

## 3. Baseline Reference Snippet (snippet.html)

\`\`\`html
${snippetHtml}
\`\`\`
`;
}

export function buildLlmsTxt(styles: StyleRecord[], siteUrl: string): string {
  const cleanUrl = siteUrl.replace(/\/+$/, "");
  const lines = [
    "# Design Codex",
    "",
    "> Open-source library of curated, machine-readable web design standards. Each standard pairs a live interactive human demo with a strict DESIGN.md specification, CSS custom property tokens, and a baseline HTML snippet.",
    "",
    "## How AI Agents Should Use This Site",
    "",
    "- Choose the standard below that best matches the user's product category and color scheme.",
    "- Fetch the plain-text Markdown specification bundle at `/specs/<slug>` (or raw CSS variables at `/specs/<slug>/tokens.css`).",
    "- Follow the `Strict Anti-Patterns` section and `tokens.css` variables verbatim to avoid generic AI styling drift.",
    "",
    "## Design Standards",
    "",
    ...styles.map(
      (s) =>
        `- [${s.meta.name.en}](${cleanUrl}/specs/${s.meta.slug}): (${s.meta.category}, ${s.meta.colorScheme}) ${s.meta.tagline.en} — Tokens: ${cleanUrl}/specs/${s.meta.slug}/tokens.css | Live Demo: ${cleanUrl}/preview/${s.meta.slug}`
    ),
    "",
    "## Human Gallery & Documentation",
    "",
    `- [Interactive Gallery](${cleanUrl}/): Browse and preview all design standards with viewport switching.`,
    `- [Contributing Guide](${cleanUrl}/contributing): Schema and curation guidelines for adding new standards.`,
  ];

  return `${lines.join("\n")}\n`;
}
