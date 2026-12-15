import type { Locale, TokenCategory } from "./types";

export interface UiDictionary {
  nav: {
    explore: string;
    llmsTxt: string;
    contribute: string;
    github: string;
    switchLangAria: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    aiReadyNote: string;
  };
  workflow: {
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  gallery: {
    searchPlaceholder: string;
    allCategories: string;
    allThemes: string;
    lightTheme: string;
    darkTheme: string;
    resultsCount: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilters: string;
    openWorkbench: string;
    copyPrompt: string;
    copied: string;
    verifiedLabel: string;
  };
  workbench: {
    backToGallery: string;
    promptModeLabel: string;
    promptModeEn: string;
    promptModeZh: string;
    copyAiPrompt: string;
    copySpecUrl: string;
    copiedPrompt: string;
    copiedUrl: string;
    openFullscreen: string;
    bestForTitle: string;
    verifiedTitle: string;
    authorLabel: string;
    tabs: {
      preview: string;
      spec: string;
      tokens: string;
      snippet: string;
    };
    previewControls: {
      desktop: string;
      tablet: string;
      mobile: string;
      reload: string;
      isolatedNote: string;
    };
    specTab: {
      rawEndpointLabel: string;
      copyMarkdown: string;
      copiedMarkdown: string;
    };
    tokensTab: {
      paletteTitle: string;
      tableTitle: string;
      rawCssTitle: string;
      copyCss: string;
      copiedCss: string;
      tokenNameCol: string;
      tokenValueCol: string;
      clickToCopy: string;
      categories: Record<TokenCategory, string>;
    };
    snippetTab: {
      baselineTitle: string;
      copySnippet: string;
      copiedSnippet: string;
      agentUsageTitle: string;
      agentUsageDesc: string;
      cursorTipTitle: string;
      cursorTipBody: string;
      urlTipTitle: string;
      urlTipBody: string;
    };
  };
  contributing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    philosophyTitle: string;
    philosophyBody: string;
    anatomyTitle: string;
    anatomyDesc: string;
    checklistTitle: string;
    checklistItems: string[];
    commandsTitle: string;
    aiProtocolTitle: string;
    aiProtocolDesc: string;
    backHome: string;
  };
  footer: {
    tagline: string;
    license: string;
    endpoints: string;
    community: string;
  };
}

export const DICTIONARY: Record<Locale, UiDictionary> = {
  en: {
    nav: {
      explore: "Standards",
      llmsTxt: "llms.txt",
      contribute: "Contribute",
      github: "GitHub",
      switchLangAria: "Switch language",
    },
    hero: {
      badge: "CURATED OPEN-SOURCE DESIGN STANDARDS FOR AI",
      title: "Stop prompting AI for generic websites.",
      subtitle:
        "Browse live interactive benchmark pages for humans, and copy machine-readable DESIGN.md specs + CSS tokens that any AI coding agent can execute with zero aesthetic drift.",
      primaryCta: "Browse Standards",
      secondaryCta: "Read /llms.txt",
      aiReadyNote: "Works with Cursor, Claude Code, Antigravity, Gemini & GPT",
    },
    workflow: {
      step1Title: "1. Pick a live visual standard",
      step1Desc:
        "Inspect real interactive demos at desktop, tablet, and mobile viewports—not static screenshots.",
      step2Title: "2. Copy the AI Design Pack",
      step2Desc:
        "One click bundles DESIGN.md rules, single-source CSS tokens, anti-patterns, and baseline HTML.",
      step3Title: "3. Generate without AI clichés",
      step3Desc:
        "Or point your coding agent directly to /specs/[slug] and /llms.txt for automatic standard ingestion.",
    },
    gallery: {
      searchPlaceholder: "Search styles, industries, or tags...",
      allCategories: "All Categories",
      allThemes: "All Modes",
      lightTheme: "Light",
      darkTheme: "Dark",
      resultsCount: "standards",
      emptyTitle: "No matching design standards",
      emptyDesc: "Try clearing your search query or switching category filters.",
      resetFilters: "Reset filters",
      openWorkbench: "Inspect & Preview",
      copyPrompt: "Copy AI Prompt",
      copied: "Copied",
      verifiedLabel: "Tested",
    },
    workbench: {
      backToGallery: "All Standards",
      promptModeLabel: "Prompt Format",
      promptModeEn: "English Spec",
      promptModeZh: "中文任务包装",
      copyAiPrompt: "Copy AI Prompt",
      copySpecUrl: "Copy /specs URL",
      copiedPrompt: "AI Prompt Copied",
      copiedUrl: "Spec URL Copied",
      openFullscreen: "Fullscreen Demo",
      bestForTitle: "Best Suited For",
      verifiedTitle: "Verified With",
      authorLabel: "Curator",
      tabs: {
        preview: "Live Preview",
        spec: "DESIGN.md",
        tokens: "CSS Tokens",
        snippet: "Snippet & AI Usage",
      },
      previewControls: {
        desktop: "Desktop",
        tablet: "Tablet (768px)",
        mobile: "Mobile (390px)",
        reload: "Reload",
        isolatedNote:
          "Isolated iframe consuming content/styles/[slug]/tokens.css directly",
      },
      specTab: {
        rawEndpointLabel: "Machine endpoint",
        copyMarkdown: "Copy DESIGN.md",
        copiedMarkdown: "Copied",
      },
      tokensTab: {
        paletteTitle: "Core Palette",
        tableTitle: "Parsed Custom Properties (Single Source of Truth)",
        rawCssTitle: "tokens.css",
        copyCss: "Copy tokens.css",
        copiedCss: "Copied",
        tokenNameCol: "Variable",
        tokenValueCol: "Value",
        clickToCopy: "Click any value to copy",
        categories: {
          colors: "Colors",
          typography: "Typography",
          spacing: "Spacing & Radii",
          motion: "Motion & Effects",
          other: "Other",
        },
      },
      snippetTab: {
        baselineTitle: "Baseline HTML + CSS Reference",
        copySnippet: "Copy snippet.html",
        copiedSnippet: "Copied",
        agentUsageTitle: "How to Feed This Standard to Your AI Agent",
        agentUsageDesc:
          "Choose either zero-setup URL ingestion or direct prompt pasting depending on your workflow.",
        cursorTipTitle: "Direct Agent URL (/specs)",
        cursorTipBody:
          "Paste the /specs URL into Cursor, Claude Code, or Antigravity and ask the agent to fetch it before scaffolding your UI.",
        urlTipTitle: "Prompt Bundle Copy",
        urlTipBody:
          "Click 'Copy AI Prompt' above, then append one sentence describing your own product or business domain.",
      },
    },
    contributing: {
      eyebrow: "OPEN-SOURCE CURATION PROTOCOL",
      title: "Contribute a Design Standard",
      subtitle:
        "Design Codex is curated open source: file-system driven, framework-agnostic at the spec layer, and strictly reviewed for typographic and contrast craft.",
      philosophyTitle: "Curated Quality Over Volume",
      philosophyBody:
        "Every pull request adds a self-contained folder under content/styles/[slug]/. We reject trademarked clones, copyrighted brand assets, and generic template dumps. Abstract the architectural grammar into an original fictional showcase.",
      anatomyTitle: "Required Style Folder Anatomy",
      anatomyDesc:
        "Each style is a 4-file directory paired with one isolated demo page in src/demos/registry.ts.",
      checklistTitle: "PR Acceptance Checklist",
      checklistItems: [
        "Original fictional brand name & copy (no third-party trademarks or scraped assets).",
        "Complete 8-section DESIGN.md with explicit Anti-Patterns banning AI clichés.",
        "Single-source-of-truth tokens.css with >= 8 CSS custom properties on :root.",
        "Interactive React demo verified at Desktop, 768px Tablet, and 390px Mobile.",
        "Passes `npm run validate`, `npm run lint`, and `npm run build` cleanly in CI.",
      ],
      commandsTitle: "Local Verification Commands",
      aiProtocolTitle: "Machine-Readable Endpoints",
      aiProtocolDesc:
        "Every merged standard is automatically exposed as plain Markdown and raw CSS for autonomous coding agents.",
      backHome: "Back to Standards",
    },
    footer: {
      tagline:
        "Open-source AI design standards library. Live demos for humans, structured specs for agents.",
      license: "MIT License · Curated Open Source",
      endpoints: "AI Endpoints",
      community: "Project",
    },
  },
  zh: {
    nav: {
      explore: "设计标准库",
      llmsTxt: "llms.txt",
      contribute: "参与贡献",
      github: "GitHub",
      switchLangAria: "切换界面语言",
    },
    hero: {
      badge: "面向 AI 编程的开源设计标准库",
      title: "别再让 AI 写出千篇一律的“AI 味”网页。",
      subtitle:
        "给人看的可交互标杆 Demo，给 AI 吃的结构化 DESIGN.md 规范与 CSS Tokens。一键复制标准包或直连 /specs 接口，让任何 AI 稳定还原大厂级审美。",
      primaryCta: "浏览设计标准",
      secondaryCta: "查看 /llms.txt",
      aiReadyNote: "兼容 Cursor、Claude Code、Antigravity、Gemini 与 GPT",
    },
    workflow: {
      step1Title: "1. 挑选中意的活网页风格",
      step1Desc:
        "在工作台直接操作真实交互 Demo，支持桌面、平板与手机断点切换，而非死板的截图。",
      step2Title: "2. 一键复制 AI 设计规范包",
      step2Desc:
        "自动打包 DESIGN.md 排版哲学、单一真源 CSS 变量、禁用清单与精简基准 HTML。",
      step3Title: "3. 稳定生成高水准前端代码",
      step3Desc:
        "也可直接把 /specs/[slug] 或 /llms.txt 链接丢给编程 Agent，自动读取整套规范。",
    },
    gallery: {
      searchPlaceholder: "搜索风格名称、行业场景或标签...",
      allCategories: "全部分类",
      allThemes: "全部明暗",
      lightTheme: "浅色",
      darkTheme: "深色",
      resultsCount: "套标准",
      emptyTitle: "没有找到匹配的设计标准",
      emptyDesc: "试试清空搜索关键词或切换其他分类筛选。",
      resetFilters: "重置筛选",
      openWorkbench: "预览与规范",
      copyPrompt: "复制 AI 规范",
      copied: "已复制",
      verifiedLabel: "已实测",
    },
    workbench: {
      backToGallery: "返回标准库",
      promptModeLabel: "提示词模式",
      promptModeEn: "英文原版规范",
      promptModeZh: "中文任务包装",
      copyAiPrompt: "一键复制 AI 规范",
      copySpecUrl: "复制 /specs 链接",
      copiedPrompt: "已复制 AI 规范",
      copiedUrl: "已复制规范链接",
      openFullscreen: "全屏独立预览",
      bestForTitle: "适用场景",
      verifiedTitle: "已验证模型",
      authorLabel: "策展贡献者",
      tabs: {
        preview: "实时交互预览",
        spec: "DESIGN.md 规范",
        tokens: "CSS Tokens",
        snippet: "基准代码与用法",
      },
      previewControls: {
        desktop: "桌面端",
        tablet: "平板 (768px)",
        mobile: "手机 (390px)",
        reload: "刷新预览",
        isolatedNote: "独立 iframe 沙箱渲染，直接消费 content/styles/[slug]/tokens.css",
      },
      specTab: {
        rawEndpointLabel: "AI 直读接口",
        copyMarkdown: "复制 DESIGN.md",
        copiedMarkdown: "已复制",
      },
      tokensTab: {
        paletteTitle: "核心调色板",
        tableTitle: "解析自 tokens.css 的设计变量（单一真源）",
        rawCssTitle: "tokens.css 源码",
        copyCss: "复制 tokens.css",
        copiedCss: "已复制",
        tokenNameCol: "变量名",
        tokenValueCol: "变量值",
        clickToCopy: "点击任意值即可复制",
        categories: {
          colors: "色彩系统",
          typography: "字体与排版",
          spacing: "间距与圆角",
          motion: "动效与质感",
          other: "其他变量",
        },
      },
      snippetTab: {
        baselineTitle: "精简基准 HTML + CSS 参考片段",
        copySnippet: "复制 snippet.html",
        copiedSnippet: "已复制",
        agentUsageTitle: "如何喂给你的 AI 编程工具？",
        agentUsageDesc: "支持链接直读与提示词粘贴两种方式，适配主流 AI IDE 与对话窗口。",
        cursorTipTitle: "方式一：直接让 Agent 读 /specs 链接",
        cursorTipBody:
          "将 /specs 链接粘贴到 Cursor、Claude Code 或 Antigravity 中，指示 AI 先读取该规范再生成页面。",
        urlTipTitle: "方式二：粘贴完整 AI Prompt 包",
        urlTipBody:
          "点击上方“一键复制 AI 规范”（推荐中文项目选“中文任务包装”），末尾补充一句你的业务需求即可。",
      },
    },
    contributing: {
      eyebrow: "开源策展规范",
      title: "向 Design Codex 贡献设计标准",
      subtitle:
        "本项目采用「严格策展式开源（Curated Open Source）」：纯文件驱动、规范层与框架解耦，由自动化校验与人工审美双重把关。",
      philosophyTitle: "宁缺毋滥，质量优先",
      philosophyBody:
        "每个 PR 只需在 content/styles/[slug]/ 下提交一套自包含的设计标准文件夹。我们不收录直接照搬大厂商标/版权素材的页面，而是将其抽象为原创虚构品牌的通用设计语法。",
      anatomyTitle: "标准目录结构",
      anatomyDesc:
        "每套标准由 4 个规范文件与 src/demos/registry.ts 中注册的可交互 Demo 组成。",
      checklistTitle: "PR 合入检查清单",
      checklistItems: [
        "使用原创虚构品牌与文案（不包含第三方商标、版权图片或扒站源码）。",
        "提供完整的 8 章节 DESIGN.md，并明确列出 AI 禁用项（Anti-Patterns）。",
        "tokens.css 在 :root 中定义不少于 8 个标准 CSS 变量，且 Demo 直接消费该文件。",
        "交互 Demo 在桌面端、768px 平板与 390px 手机端均无溢出与对比度问题。",
        "本地及 CI 顺利通过 `npm run validate`、`npm run lint` 与 `npm run build`。",
      ],
      commandsTitle: "本地校验命令",
      aiProtocolTitle: "AI 机器直读接口",
      aiProtocolDesc:
        "合入主分支的每套标准都会自动生成纯文本 Markdown 与 CSS 变量端点，方便各类 Agent 自动检索。",
      backHome: "返回设计标准库",
    },
    footer: {
      tagline: "AI 时代的开源设计标准库：为人提供活网页预览，为 AI 提供可执行规范。",
      license: "MIT 开源协议 · 策展式社区共建",
      endpoints: "AI 接口",
      community: "开源项目",
    },
  },
};
