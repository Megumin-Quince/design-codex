import type { LocalizedRecord } from "@/i18n/config";

export type WorkspaceDocId = "spec" | "synthesis" | "release";
export type WorkflowStageId = "capture" | "synthesize" | "ship";
export type SlashActionId = "summarize" | "extract" | "cite";
export type MorphMode = "before" | "after";
export type BillingCycle = "monthly" | "annual";

export interface AiCanvasCopy {
  navAriaLabel: string;
  navLinks: [string, string, string, string];
  signIn: string;
  getStarted: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  sandboxTitle: string;
  runAiBtn: string;
  rerunAiBtn: string;
  scanningLabel: string;
  hideAiBtn: string;
  progressLabel: string;
  aiSummaryLabel: string;
  docs: Record<
    WorkspaceDocId,
    {
      tab: string;
      docTitle: string;
      updated: string;
      tasks: [string, string, string];
      citations: [string, string, string];
      aiSummary: string;
    }
  >;
  metricsEyebrow: string;
  metrics: [
    { value: string; label: string },
    { value: string; label: string },
    { value: string; label: string },
    { value: string; label: string },
  ];
  proofQuote: string;
  proofAuthor: string;
  featuresEyebrow: string;
  featuresTitle: string;
  pipelineSvgLabel: string;
  features: Record<
    WorkflowStageId,
    {
      tag: string;
      title: string;
      desc: string;
      inputLabel: string;
      outputLabel: string;
    }
  >;
  playgroundEyebrow: string;
  playgroundTitle: string;
  playgroundSubtitle: string;
  commandBarHint: string;
  slashActions: Record<
    SlashActionId,
    {
      slash: string;
      label: string;
      outputTitle: string;
      badge: string;
      lines: [string, string, string];
    }
  >;
  bentoCards: [
    { tag: string; title: string; desc: string },
    { tag: string; title: string; desc: string },
    { tag: string; title: string; desc: string },
    { tag: string; title: string; desc: string },
    { tag: string; title: string; desc: string },
    { tag: string; title: string; desc: string },
  ];
  morphEyebrow: string;
  morphTitle: string;
  beforeLabel: string;
  afterLabel: string;
  beforeCards: [
    { source: string; snippet: string; status: string },
    { source: string; snippet: string; status: string },
    { source: string; snippet: string; status: string },
  ];
  afterSpec: {
    header: string;
    badge: string;
    title: string;
    bullets: [string, string, string];
    citations: [string, string];
  };
  pricingEyebrow: string;
  pricingTitle: string;
  billingAriaLabel: string;
  monthlyLabel: string;
  annualLabel: string;
  saveBadge: string;
  perMonth: string;
  selectedPlanLabel: string;
  tiers: {
    id: string;
    name: string;
    monthlyPrice: string;
    annualPrice: string;
    desc: string;
    bullets: [string, string, string];
    cta: string;
    highlighted?: boolean;
  }[];
  faqEyebrow: string;
  faqTitle: string;
  faqs: [
    { q: string; a: string },
    { q: string; a: string },
    { q: string; a: string },
    { q: string; a: string },
    { q: string; a: string },
  ];
  calloutEyebrow: string;
  calloutTitle: string;
  calloutDesc: string;
  calloutPrimary: string;
  calloutSecondary: string;
  footerCreed: string;
  footerStatus: string;
  footerColumns: [
    { heading: string; links: [string, string, string, string] },
    { heading: string; links: [string, string, string, string] },
    { heading: string; links: [string, string, string, string] },
  ];
  footer: string;
  versionTag: string;
}

export const AI_CANVAS_COPY: LocalizedRecord<AiCanvasCopy> = {
  en: {
    navAriaLabel: "Product navigation",
    navLinks: ["Workspace", "Workflow", "Commands", "Pricing"],
    signIn: "Sign in",
    getStarted: "Start free",
    eyebrow: "NOTEWEAVE 3.0 · AI RESEARCH WORKSPACE",
    headline: "Turn raw customer notes into shippable product specs.",
    subtitle:
      "A calm paper-tactile workspace where transcripts, structured specs, and citation-backed AI synthesis live together.",
    primaryCta: "Try Noteweave Free",
    secondaryCta: "Test Live Sandbox",
    sandboxTitle: "Q4 Audio Engine Workspace",
    runAiBtn: "Run AI Synthesis",
    rerunAiBtn: "Re-run Synthesis",
    scanningLabel: "Scanning 14 transcripts...",
    hideAiBtn: "Synthesis Complete",
    progressLabel: "Spec Readiness",
    aiSummaryLabel: "CITED AI SYNTHESIS · 14 INTERVIEWS",
    docs: {
      spec: {
        tab: "Product Spec",
        docTitle: "Offline Sync Architecture v3",
        updated: "Updated 4m ago",
        tasks: [
          "Persist CRDT snapshots in IndexedDB before background flush",
          "Expose conflict banner only on divergent schema versions",
          "Verify sub-50ms local search across 10k markdown blocks",
        ],
        citations: ["04:18 · Lead Eng", "11:42 · Design Ops", "19:05 · Core Infra"],
        aiSummary:
          "11 of 14 engineering leads prioritized silent background merge over modal conflict popups. Target < 40 ms cold resume latency.",
      },
      synthesis: {
        tab: "User Synthesis",
        docTitle: "Enterprise Design Review Findings",
        updated: "Synced just now",
        tasks: [
          "Tag 24 onboarding drop-off timestamps from customer calls",
          "Cluster keyboard-first navigation requests for power users",
          "Link Jira epic IDs directly to verified customer quotes",
        ],
        citations: ["02:51 · PM Lead", "08:14 · Staff UX", "23:40 · Enterprise"],
        aiSummary:
          "Keyboard command palette adoption jumped 3.2x once shortcut hints were placed inline beside tab titles.",
      },
      release: {
        tab: "Release Plan",
        docTitle: "Public Beta Rollout Checklist",
        updated: "Ready for launch",
        tasks: [
          "Enable regional edge caches across Frankfurt, Tokyo, Virginia",
          "Publish migration guide for Markdown + Notion imports",
          "Monitor p99 webhook delivery during first 48 hours",
        ],
        citations: ["06:09 · SRE On-Call", "14:27 · Solutions", "21:15 · Security"],
        aiSummary:
          "Staged 10% → 50% → 100% rollout keeps write throughput balanced while giving early adopters immediate import parity.",
      },
    },
    metricsEyebrow: "MEASURED PRODUCT VELOCITY",
    metrics: [
      { value: "40 ms", label: "Cold resume & local search across blocks" },
      { value: "10K blocks", label: "Offline CRDT canvas capacity per workspace" },
      { value: "3.2x", label: "Faster spec approval with inline citations" },
      { value: "SOC 2 II", label: "Audited isolation & zero-retention AI" },
    ],
    proofQuote:
      "“Noteweave replaced three disconnected docs tools before our v3 launch. Every PM requirement now links straight back to the exact minute of a customer call.”",
    proofAuthor: "— Maya Lin, VP of Product at Fieldcraft Audio",
    featuresEyebrow: "BUILT FOR CLARITY",
    featuresTitle: "Every stage from raw spark to signed-off release.",
    pipelineSvgLabel: "Three-stage document transformation schematic",
    features: {
      capture: {
        tag: "01 / CAPTURE",
        title: "Zero-friction meeting & voice capture",
        desc: "Drop audio, markdown, or screenshots onto one canvas without hunting through nested folders.",
        inputLabel: "Raw Audio + Call Scraps",
        outputLabel: "Indexed Paper Blocks",
      },
      synthesize: {
        tag: "02 / SYNTHESIZE",
        title: "Inline AI citations you can audit",
        desc: "Every generated requirement links directly back to the exact timestamped customer quote.",
        inputLabel: "14 Interview Transcripts",
        outputLabel: "Verified Insight Nodes",
      },
      ship: {
        tag: "03 / SHIP",
        title: "Synced engineering checklists",
        desc: "Turn approved insight summaries into interactive tasks and export directly to your tracker.",
        inputLabel: "Approved Spec Block",
        outputLabel: "Live Linear & Jira Tasks",
      },
    },
    playgroundEyebrow: "COMMAND PALETTE & CAPABILITIES",
    playgroundTitle: "Invoke structured synthesis with one keystroke.",
    playgroundSubtitle:
      "Test slash commands inside a calm paper editor—zero prompt engineering required.",
    commandBarHint: "⌘K · Select a slash action",
    slashActions: {
      summarize: {
        slash: "/summarize",
        label: "Executive Brief",
        outputTitle: "Synthesized Executive Summary",
        badge: "3 SOURCES CITED",
        lines: [
          "Silent IndexedDB snapshots eliminate tab-switch data loss [04:18]",
          "Inline shortcut hints raise command palette usage by 3.2x [08:14]",
          "Phased regional rollout avoids edge write spikes [14:27]",
        ],
      },
      extract: {
        slash: "/extract-tasks",
        label: "Engineering Tasks",
        outputTitle: "Extracted Sprint Deliverables",
        badge: "SYNCED TO LINEAR",
        lines: [
          "[NW-402] Add CRDT schema version diff guard before merge",
          "[NW-408] Place ⌘K badge inline on primary workspace tabs",
          "[NW-415] Warm Frankfurt & Tokyo edge caches pre-launch",
        ],
      },
      cite: {
        slash: "/cite-calls",
        label: "Verified Quotes",
        outputTitle: "Timestamped Customer Evidence",
        badge: "AUDIO VERIFIED",
        lines: [
          "“We lose 20 minutes every sprint hunting for why a spec changed.” — Call #04",
          "“If the search takes under 50ms offline, my team switches tomorrow.” — Call #09",
          "“Auditable quotes save us in architecture review.” — Call #12",
        ],
      },
    },
    bentoCards: [
      {
        tag: "LOCAL-FIRST",
        title: "CRDT Offline Sync",
        desc: "Edit smoothly on flights or trains; IndexedDB snapshots reconcile deterministically on reconnect.",
      },
      {
        tag: "AUDIO THREADS",
        title: "Timestamped Anchors",
        desc: "Click any synthesized sentence to scrub straight to the second the customer spoke it.",
      },
      {
        tag: "CITATION GRAPH",
        title: "Zero-Hallucination Provenance",
        desc: "Every claim shows source badge count and exact quote excerpt inline.",
      },
      {
        tag: "KEYBOARD",
        title: "Sub-50ms Command Bar",
        desc: "Jump documents, extract tasks, or cite calls without lifting hands from home row.",
      },
      {
        tag: "DELIVERY",
        title: "Two-Way Issue Sync",
        desc: "Check off tasks in Noteweave or Linear—statuses mirror cleanly in real time.",
      },
      {
        tag: "PRIVACY",
        title: "Zero-Data-Retention AI",
        desc: "Customer transcripts never train external models and stay encrypted at rest.",
      },
    ],
    morphEyebrow: "BEFORE & AFTER",
    morphTitle: "Replace scattered thread chaos with cited calm.",
    beforeLabel: "Before Noteweave (Scattered Docs)",
    afterLabel: "With Noteweave (Cited Clarity)",
    beforeCards: [
      {
        source: "Slack #product-sync",
        snippet: "Did anyone save the recording link from Tuesday's enterprise call?",
        status: "Lost Context",
      },
      {
        source: "Untitled Memo v2-final",
        snippet: "Maybe prioritize offline mode? Wait—check if schema changed last week.",
        status: "Outdated Draft",
      },
      {
        source: "Spreadsheet Feedback",
        snippet: "Row 48: Customer wants faster search (no timestamp or owner)",
        status: "Unverified",
      },
    ],
    afterSpec: {
      header: "VERIFIED PRODUCT SPEC · NW-3.0",
      badge: "14 CALLS LINKED",
      title: "Offline Sync & Command Palette Specification",
      bullets: [
        "IndexedDB CRDT snapshot persistence prior to background sync flush",
        "Non-blocking schema conflict bar triggered solely on version drift",
        "Sub-40ms local full-text index across 10,000 markdown blocks",
      ],
      citations: ["Call #04 · 04:18", "Call #11 · 19:05"],
    },
    pricingEyebrow: "TRANSPARENT PRICING",
    pricingTitle: "Start small, scale with your product team.",
    billingAriaLabel: "Billing cycle",
    monthlyLabel: "Monthly",
    annualLabel: "Annual",
    saveBadge: "Save 20%",
    perMonth: "/ seat / mo",
    selectedPlanLabel: "Plan selected",
    tiers: [
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "For solo makers drafting specs and personal research libraries.",
        bullets: [
          "Up to 250 workspace documents",
          "50 monthly AI synthesis runs",
          "Full Markdown & JSON export",
        ],
        cta: "Start Free",
      },
      {
        id: "pro",
        name: "Pro Team",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "For fast-moving product, design, and engineering squads.",
        bullets: [
          "Unlimited shared canvases & history",
          "Unlimited cited AI synthesis runs",
          "Real-time multiplayer & Linear sync",
        ],
        cta: "Launch Pro Trial",
        highlighted: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "Dedicated workspace isolation, SSO, and audit logs.",
        bullets: [
          "SAML SSO & SCIM provisioning",
          "Zero-data-retention AI guarantee",
          "Dedicated solution architect",
        ],
        cta: "Contact Sales",
      },
    ],
    faqEyebrow: "FREQUENT QUESTIONS",
    faqTitle: "Technical & security answers for product teams.",
    faqs: [
      {
        q: "How does offline CRDT syncing handle simultaneous spec edits?",
        a: "Every block maintains a compact causal vector clock in IndexedDB. When teammates reconnect, non-conflicting paragraphs merge silently and schema-level changes surface in a single non-blocking review bar.",
      },
      {
        q: "Are our customer interviews ever used to train AI models?",
        a: "Never. Noteweave operates under strict zero-data-retention enterprise inference agreements across every tier, including Starter.",
      },
      {
        q: "How accurate are the inline audio citation timestamps?",
        a: "Word-level alignment maps every synthesized claim back to exact millisecond ranges in your uploaded call audio or transcript.",
      },
      {
        q: "Can we import existing Notion spaces and Markdown repositories?",
        a: "Yes. Drop a Notion ZIP export or point Noteweave to a Markdown folder to preserve headings, tables, and task checkboxes automatically.",
      },
      {
        q: "How does billing adjust when seats are added mid-cycle?",
        a: "Additional seats are prorated to the day, and unused annual seats convert automatically into workspace credit.",
      },
    ],
    calloutEyebrow: "READY IN TWO MINUTES",
    calloutTitle: "Bring your next product spec onto calmer paper.",
    calloutDesc:
      "Import Markdown or call transcripts and watch citation-backed engineering specs assemble in seconds.",
    calloutPrimary: "Start Free Workspace",
    calloutSecondary: "Explore Pricing",
    footerCreed: "A paper-tactile research and specification workspace for thoughtful product teams.",
    footerStatus: "All systems operational · 99.98%",
    footerColumns: [
      {
        heading: "Product",
        links: ["Live Sandbox", "Workflow Pipeline", "⌘K Commands", "Pricing"],
      },
      {
        heading: "Architecture",
        links: ["CRDT Offline Sync", "Citation Graph", "Before & After", "Product FAQ"],
      },
      {
        heading: "Trust",
        links: ["SOC 2 Type II", "Zero-Retention AI", "Markdown Migration", "Contact Team"],
      },
    ],
    footer: "Fictional AI & product landing page for Design Codex (ai-canvas-product).",
    versionTag: "NOTEWEAVE 3.0 · WARM PAPER BUILD",
  },
  "zh-CN": {
    navAriaLabel: "产品导航",
    navLinks: ["产品工作区", "协作流程", "命令面板", "定价方案"],
    signIn: "登录",
    getStarted: "免费开始",
    eyebrow: "NOTEWEAVE 3.0 · AI 产品研究工作台",
    headline: "把零散的用户访谈，沉淀为可落地的产品方案。",
    subtitle:
      "纸感温润的现代产品工作台：将会议纪要、结构化 PRD 与可溯源 AI 摘要凝聚在同一张画布中。",
    primaryCta: "免费试用 Noteweave",
    secondaryCta: "体验首屏沙盒",
    sandboxTitle: "Q4 音频引擎产品工作区",
    runAiBtn: "运行 AI 提炼",
    rerunAiBtn: "重新提炼",
    scanningLabel: "正在扫描 14 份访谈记录...",
    hideAiBtn: "已完成提炼",
    progressLabel: "方案就绪度",
    aiSummaryLabel: "可溯源 AI 洞察 · 14 份访谈记录",
    docs: {
      spec: {
        tab: "产品需求",
        docTitle: "离线同步引擎 v3 架构方案",
        updated: "4 分钟前更新",
        tasks: [
          "后台刷新前先将 CRDT 快照持久化写入本地 IndexedDB",
          "仅在数据结构版本分歧时再弹出轻量化冲突提醒条",
          "确保 1 万条文档块下的本地模糊搜索低于 50ms",
        ],
        citations: ["04:18 · 技术负责人", "11:42 · 设计运营", "19:05 · 基础架构"],
        aiSummary:
          "14 位技术负责人中有 11 位明确倾向于无感静默合并，建议将冷启动恢复延迟控制在 40ms 以内。",
      },
      synthesis: {
        tab: "用户洞察",
        docTitle: "企业级设计评审核心发现",
        updated: "刚刚同步",
        tasks: [
          "标记 24 处客户首次上手引导流失的关键时间戳",
          "归类高频用户最关注的纯键盘快捷跳转指令",
          "把开发工单编号直接关联到原始客户原话引用",
        ],
        citations: ["02:51 · 产品总监", "08:14 · 资深设计", "23:40 · 企业客户"],
        aiSummary: "当标签栏旁内嵌快捷键提示后，命令面板的日均唤起率提升了 3.2 倍。",
      },
      release: {
        tab: "上线计划",
        docTitle: "公测灰度发布检查表",
        updated: "准备就绪",
        tasks: [
          "在法兰克福、东京与弗吉尼亚节点开启边缘只读缓存",
          "发布 Markdown 与 Notion 数据一键迁移指南",
          "上线后前 48 小时重点盯防 Webhook p99 投递延迟",
        ],
        citations: ["06:09 · SRE 值班", "14:27 · 解决方案", "21:15 · 安全团队"],
        aiSummary:
          "按 10% → 50% → 100% 阶梯放量既能保证写入峰值平稳，又能让早期用户立刻体验无缝迁移。",
      },
    },
    metricsEyebrow: "实测产品推进效率",
    metrics: [
      { value: "40 ms", label: "本地冷恢复与全文检索响应" },
      { value: "10K blocks", label: "单画布离线 CRDT 块承载量" },
      { value: "3.2x", label: "内嵌引用带来更快的评审签核" },
      { value: "SOC 2 II", label: "审计级租户隔离与零留存 AI" },
    ],
    proofQuote:
      "“Noteweave 在 v3 发布前替我们整合了三个割裂的文档工具。现在每条需求都能直接点回客户通话的那一分钟。”",
    proofAuthor: "— 林麦雅，Fieldcraft Audio 产品副总裁",
    featuresEyebrow: "专为清晰思考而造",
    featuresTitle: "打通从灵感捕捉到版本交付的每一步。",
    pipelineSvgLabel: "三步文档转化工作流示意图",
    features: {
      capture: {
        tag: "01 / 捕捉",
        title: "零阻力记录访谈与灵感碎片",
        desc: "录音、Markdown 与截图直接拖入画布，不再迷失在层层嵌套的文件夹里。",
        inputLabel: "原始录音 + 会议零碎记录",
        outputLabel: "结构化纸感信息块",
      },
      synthesize: {
        tag: "02 / 提炼",
        title: "每一条 AI 结论都可点击溯源",
        desc: "自动生成的每一项需求摘要都附带原始客户录音时间戳，拒绝幻觉拍脑袋。",
        inputLabel: "14 份深度访谈逐字稿",
        outputLabel: "带溯源锚点的洞察节点",
      },
      ship: {
        tag: "03 / 交付",
        title: "结论一键转化为可勾选研发清单",
        desc: "确认无误后直接拆分任务卡片，实时同步至团队研发协作流。",
        inputLabel: "已签核产品规格文档",
        outputLabel: "实时同步的 Linear / Jira 工单",
      },
    },
    playgroundEyebrow: "命令面板与核心能力",
    playgroundTitle: "一次按键，唤起结构化产品提炼。",
    playgroundSubtitle: "在温润纸面中体验斜杠命令——无需编写复杂提示词。",
    commandBarHint: "⌘K · 点击测试斜杠指令",
    slashActions: {
      summarize: {
        slash: "/summarize",
        label: "提炼摘要",
        outputTitle: "结构化高管摘要",
        badge: "已关联 3 处来源",
        lines: [
          "IndexedDB 本地快照消除切屏数据丢失 [04:18]",
          "标签旁内嵌快捷键提示使命令唤起率翻至 3.2 倍 [08:14]",
          "阶梯灰度发布有效规避边缘写入拥塞 [14:27]",
        ],
      },
      extract: {
        slash: "/extract-tasks",
        label: "拆解研发任务",
        outputTitle: "可交付冲刺任务清单",
        badge: "已同步至 LINEAR",
        lines: [
          "[NW-402] 在合并前增加 CRDT 数据结构版本校验守卫",
          "[NW-408] 在主工作区标签栏内嵌 ⌘K 快捷提示徽标",
          "[NW-415] 发布前预热法兰克福与东京边缘缓存节点",
        ],
      },
      cite: {
        slash: "/cite-calls",
        label: "追溯客户原话",
        outputTitle: "带时间戳的一线客户原声",
        badge: "音频时间戳已校验",
        lines: [
          "“每个迭代我们都要花 20 分钟翻找某条需求当初为何被改动。” — 通话 #04",
          "“如果离线搜索能控制在 50ms 内，我们明天就全组迁移。” — 通话 #09",
          "“带录音锚点的引用在架构评审会上非常省心。” — 通话 #12",
        ],
      },
    },
    bentoCards: [
      {
        tag: "本地优先",
        title: "CRDT 离线协同",
        desc: "飞机或高铁途中顺畅编辑，恢复联网后 IndexedDB 快照自动无感合并。",
      },
      {
        tag: "音轨锚点",
        title: "录音时间戳定位",
        desc: "点击任意 AI 摘要句，即刻定位到客户说出该观点的具体秒数。",
      },
      {
        tag: "引用图谱",
        title: "零幻觉可信溯源",
        desc: "每条结论均显示原始访谈数量徽标与原话摘录。",
      },
      {
        tag: "全键盘流",
        title: "50ms 级命令面板",
        desc: "双手无需离开键盘即可跳转文档、拆解任务或插入引用。",
      },
      {
        tag: "研发闭环",
        title: "双向工单同步",
        desc: "在 Noteweave 或 Linear 中勾选完成状态，两边实时镜像同步。",
      },
      {
        tag: "隐私合规",
        title: "零数据留存 AI",
        desc: "客户录音与 PRD 绝不用于外部模型训练，全程静态加密隔离。",
      },
    ],
    morphEyebrow: "工作方式对比",
    morphTitle: "告别零散消息与过时文档，回归有据可查的秩序。",
    beforeLabel: "使用前（零散文档）",
    afterLabel: "使用 Noteweave（溯源清晰）",
    beforeCards: [
      {
        source: "Slack #产品同步群",
        snippet: "谁存了周二企业客户访谈的录音链接？找不到了",
        status: "上下文丢失",
      },
      {
        source: "未命名备忘录 v2-终稿",
        snippet: "或许先做离线模式？等等，确认下上周数据结构改没改",
        status: "版本过时",
      },
      {
        source: "表格第 48 行反馈",
        snippet: "客户希望搜索再快点（无时间戳，无跟进人）",
        status: "缺乏依据",
      },
    ],
    afterSpec: {
      header: "已验证产品规格 · NW-3.0",
      badge: "关联 14 份访谈",
      title: "离线同步与命令面板规格说明书",
      bullets: [
        "后台刷盘前先将 CRDT 快照持久化写入本地 IndexedDB",
        "仅在数据结构版本分歧时触发非阻断冲突提示栏",
        "1 万条 Markdown 文档块下的本地全文索引低于 40ms",
      ],
      citations: ["通话 #04 · 04:18", "通话 #11 · 19:05"],
    },
    pricingEyebrow: "透明清晰的定价",
    pricingTitle: "轻装起步，随团队成长平滑扩展。",
    billingAriaLabel: "计费周期",
    monthlyLabel: "按月付费",
    annualLabel: "按年付费",
    saveBadge: "省 20%",
    perMonth: "/ 席位 / 月",
    selectedPlanLabel: "已选定方案",
    tiers: [
      {
        id: "starter",
        name: "Starter 入门版",
        monthlyPrice: "¥0",
        annualPrice: "¥0",
        desc: "适合独立创作者撰写产品方案与个人研究归档。",
        bullets: [
          "最多 250 篇工作区文档",
          "每月 50 次 AI 洞察提炼",
          "完整导出 Markdown 与 JSON",
        ],
        cta: "免费使用",
      },
      {
        id: "pro",
        name: "Pro 团队版",
        monthlyPrice: "¥128",
        annualPrice: "¥98",
        desc: "适合追求高效协同的产品、设计与研发小队。",
        bullets: [
          "无限共享画布与历史版本回溯",
          "不限次数可溯源 AI 摘要分析",
          "多人实时协同与 Linear 双向同步",
        ],
        cta: "开启团队试用",
        highlighted: true,
      },
      {
        id: "enterprise",
        name: "Enterprise 企业版",
        monthlyPrice: "¥268",
        annualPrice: "¥210",
        desc: "独立租户隔离、SSO 单点登录与完整审计日志。",
        bullets: [
          "SAML SSO 单点登录与组织同步",
          "零数据留存商业级 AI 合规承诺",
          "专属解决方案架构师支持",
        ],
        cta: "联系商务",
      },
    ],
    faqEyebrow: "常见问题解答",
    faqTitle: "关于架构、隐私与团队协作的技术说明。",
    faqs: [
      {
        q: "离线 CRDT 同步如何处理多人同时编辑冲突？",
        a: "每个文档块都在 IndexedDB 中维护轻量级因果向量时钟。重新联网后，无冲突段落会自动静默合并，数据结构级变更则以非阻断审核条形式提示。",
      },
      {
        q: "我们的客户访谈录音是否会被用于训练 AI 模型？",
        a: "绝对不会。包括 Starter 免费版在内，Noteweave 全线遵循严格的零数据留存企业推理协议。",
      },
      {
        q: "音频引用时间戳的定位准确度如何？",
        a: "词级对齐索引会将每条提炼结论精准锚定到原始录音或逐字稿的具体毫秒区间。",
      },
      {
        q: "能否批量导入现有的 Notion 空间与 Markdown 仓库？",
        a: "支持。直接拖入 Notion ZIP 导出包或 Markdown 文件夹，系统会自动保留标题层级、表格与任务复选框。",
      },
      {
        q: "计费周期中途增减团队席位如何结算？",
        a: "新增席位按天精准折算，未使用的年度席位余额将自动转为工作区抵扣额度。",
      },
    ],
    calloutEyebrow: "两分钟即可启程",
    calloutTitle: "在更宁静的纸面上，起草下一份产品方案。",
    calloutDesc: "导入 Markdown 或会议逐字稿，即刻生成有据可查的工程交付清单。",
    calloutPrimary: "免费创建工作区",
    calloutSecondary: "查看定价方案",
    footerCreed: "为注重深度思考的产品团队打造纸感研究与规格工作台。",
    footerStatus: "全线服务运行正常 · 99.98%",
    footerColumns: [
      {
        heading: "产品功能",
        links: ["首屏交互沙盒", "三步转化流", "⌘K 命令面板", "定价方案"],
      },
      {
        heading: "技术架构",
        links: ["CRDT 离线同步", "可溯源图谱", "对比视图", "常见问题"],
      },
      {
        heading: "信任合规",
        links: ["SOC 2 Type II", "零留存 AI", "数据迁移指南", "联系团队"],
      },
    ],
    footer: "Design Codex 原创虚构现代 AI 与产品落地页（ai-canvas-product 规范实现）。",
    versionTag: "NOTEWEAVE 3.0 · 温润纸感版本",
  },
  "zh-TW": {
    navAriaLabel: "產品導覽",
    navLinks: ["產品工作區", "協作流程", "命令面板", "定價方案"],
    signIn: "登入",
    getStarted: "免費開始",
    eyebrow: "NOTEWEAVE 3.0 · AI 產品研究工作台",
    headline: "把零散的使用者訪談，沉澱為可落地的產品方案。",
    subtitle:
      "紙感溫潤的現代產品工作台：將會議紀錄、結構化 PRD 與可溯源 AI 摘要凝聚在同一張畫布中。",
    primaryCta: "免費試用 Noteweave",
    secondaryCta: "體驗首屏沙盒",
    sandboxTitle: "Q4 音訊引擎產品工作區",
    runAiBtn: "執行 AI 提煉",
    rerunAiBtn: "重新提煉",
    scanningLabel: "正在掃描 14 份訪談紀錄...",
    hideAiBtn: "已完成提煉",
    progressLabel: "方案就緒度",
    aiSummaryLabel: "可溯源 AI 洞察 · 14 份訪談紀錄",
    docs: {
      spec: {
        tab: "產品需求",
        docTitle: "離線同步引擎 v3 架構方案",
        updated: "4 分鐘前更新",
        tasks: [
          "背景重新整理前先將 CRDT 快照寫入本地 IndexedDB",
          "僅在資料結構版本分歧時再顯示輕量化衝突提醒",
          "確保 1 萬筆區塊下的本地搜尋延遲低於 50ms",
        ],
        citations: ["04:18 · 技術負責人", "11:42 · 設計營運", "19:05 · 基礎架構"],
        aiSummary:
          "14 位技術負責人中有 11 位傾向於無感靜默合併，建議將冷啟動恢復延遲控制在 40ms 以內。",
      },
      synthesis: {
        tab: "使用者洞察",
        docTitle: "企業級設計評審核心發現",
        updated: "剛剛同步",
        tasks: [
          "標記 24 處客戶首次引導流失的關鍵時間戳",
          "歸類高頻使用者最關注的鍵盤快捷指令",
          "將開發工單編號直接關聯到原始客戶原話引用",
        ],
        citations: ["02:51 · 產品總監", "08:14 · 資深設計", "23:40 · 企業客戶"],
        aiSummary: "當分頁旁內嵌快捷鍵提示後，命令面板的日均喚起率提升了 3.2 倍。",
      },
      release: {
        tab: "上線計畫",
        docTitle: "公測漸進式發布檢查表",
        updated: "準備就緒",
        tasks: [
          "在法蘭克福、東京與維吉尼亞節點開啟邊緣快取",
          "發布 Markdown 與 Notion 資料一鍵遷移指南",
          "上線後前 48 小時重點監控 Webhook p99 延遲",
        ],
        citations: ["06:09 · SRE 值班", "14:27 · 解決方案", "21:15 · 安全團隊"],
        aiSummary: "依 10% → 50% → 100% 階梯放量可保持寫入平穩，並讓早期團隊無縫遷移。",
      },
    },
    metricsEyebrow: "實測產品推進效率",
    metrics: [
      { value: "40 ms", label: "本地冷恢復與全文檢索延遲" },
      { value: "10K blocks", label: "單畫布離線 CRDT 區塊容量" },
      { value: "3.2x", label: "內嵌引用帶來更快的規格簽核" },
      { value: "SOC 2 II", label: "稽核級租戶隔離與零留存 AI" },
    ],
    proofQuote:
      "「Noteweave 在 v3 上線前替我們整合了三個割裂的文件工具。現在每條需求都能直接連回客戶通話的那一分鐘。」",
    proofAuthor: "— 林麥雅，Fieldcraft Audio 產品副總裁",
    featuresEyebrow: "專為清晰思考而造",
    featuresTitle: "打通從靈感捕捉到版本交付的每一步。",
    pipelineSvgLabel: "三步文件轉化工作流示意圖",
    features: {
      capture: {
        tag: "01 / 捕捉",
        title: "零阻力記錄訪談與靈感碎片",
        desc: "錄音、Markdown 與截圖直接拖入畫布，不再迷失在層層巢狀資料夾裡。",
        inputLabel: "原始錄音 + 會議零碎紀錄",
        outputLabel: "結構化紙感資訊塊",
      },
      synthesize: {
        tag: "02 / 提煉",
        title: "每一條 AI 結論都可點擊溯源",
        desc: "自動產生的每一項需求摘要都附帶原始客戶錄音時間戳記。",
        inputLabel: "14 份深度訪談逐字稿",
        outputLabel: "帶溯源錨點的洞察節點",
      },
      ship: {
        tag: "03 / 交付",
        title: "結論一鍵轉化為可勾選研發清單",
        desc: "確認無誤後直接拆分任務卡片，即時同步至團隊協作流。",
        inputLabel: "已簽核產品規格文件",
        outputLabel: "即時同步的 Linear / Jira 工單",
      },
    },
    playgroundEyebrow: "命令面板與核心能力",
    playgroundTitle: "一次按鍵，喚起結構化產品提煉。",
    playgroundSubtitle: "在溫潤紙面中體驗斜線命令——無需編寫複雜提示詞。",
    commandBarHint: "⌘K · 點擊測試斜線指令",
    slashActions: {
      summarize: {
        slash: "/summarize",
        label: "提煉摘要",
        outputTitle: "結構化高管摘要",
        badge: "已關聯 3 處來源",
        lines: [
          "IndexedDB 本地快照消除切換分頁資料遺失 [04:18]",
          "分頁旁內嵌快捷鍵提示使命令喚起率升至 3.2 倍 [08:14]",
          "階梯漸進式發布有效避開邊緣寫入尖峰 [14:27]",
        ],
      },
      extract: {
        slash: "/extract-tasks",
        label: "拆解研發任務",
        outputTitle: "可交付衝刺任務清單",
        badge: "已同步至 LINEAR",
        lines: [
          "[NW-402] 合併前新增 CRDT 資料結構版本校驗守衛",
          "[NW-408] 於主工作區分頁旁內嵌 ⌘K 快捷提示徽標",
          "[NW-415] 上線前預熱法蘭克福與東京邊緣快取節點",
        ],
      },
      cite: {
        slash: "/cite-calls",
        label: "追溯客戶原話",
        outputTitle: "帶時間戳的一線客戶原聲",
        badge: "音訊時間戳已校驗",
        lines: [
          "「每個衝刺我們都要花 20 分鐘翻找某條需求當初為何被更動。」 — 通話 #04",
          "「如果離線搜尋能控制在 50ms 內，我們明天就全組遷移。」 — 通話 #09",
          "「帶錄音錨點的引用在架構評審會上非常省事。」 — 通話 #12",
        ],
      },
    },
    bentoCards: [
      {
        tag: "本地優先",
        title: "CRDT 離線協同",
        desc: "飛航或通勤途中順暢編輯，恢復連線後 IndexedDB 快照自動無感合併。",
      },
      {
        tag: "音軌錨點",
        title: "錄音時間戳定位",
        desc: "點擊任意 AI 摘要句，即刻定位到客戶說出該觀點的具體秒數。",
      },
      {
        tag: "引用圖譜",
        title: "零幻覺可信溯源",
        desc: "每條結論皆顯示原始訪談數量徽標與原話摘錄。",
      },
      {
        tag: "全鍵盤流",
        title: "50ms 級命令面板",
        desc: "雙手無需離開鍵盤即可跳轉文件、拆解任務或插入引用。",
      },
      {
        tag: "研發閉環",
        title: "雙向工單同步",
        desc: "在 Noteweave 或 Linear 中勾選完成狀態，兩端即時鏡像同步。",
      },
      {
        tag: "隱私合規",
        title: "零資料留存 AI",
        desc: "客戶錄音與 PRD 絕不用於外部模型訓練，全程靜態加密隔離。",
      },
    ],
    morphEyebrow: "工作方式對比",
    morphTitle: "告別零散訊息與過時文件，回歸有據可查的秩序。",
    beforeLabel: "使用前（零散文件）",
    afterLabel: "使用 Noteweave（溯源清晰）",
    beforeCards: [
      {
        source: "Slack #產品同步群",
        snippet: "誰存了週二企業客戶訪談的錄音連結？找不到了",
        status: "上下文遺失",
      },
      {
        source: "未命名備忘錄 v2-定稿",
        snippet: "或許先做離線模式？等等，確認下上週資料結構改沒改",
        status: "版本過時",
      },
      {
        source: "試算表第 48 列回饋",
        snippet: "客戶希望搜尋再快點（無時間戳，無負責人）",
        status: "缺乏依據",
      },
    ],
    afterSpec: {
      header: "已驗證產品規格 · NW-3.0",
      badge: "關聯 14 份訪談",
      title: "離線同步與命令面板規格說明書",
      bullets: [
        "背景重新整理前先將 CRDT 快照持久化寫入本地 IndexedDB",
        "僅在資料結構版本分歧時觸發非阻斷衝突提示欄",
        "1 萬筆 Markdown 區塊下的本地全文索引低於 40ms",
      ],
      citations: ["通話 #04 · 04:18", "通話 #11 · 19:05"],
    },
    pricingEyebrow: "透明清晰的定價",
    pricingTitle: "輕裝起步，隨團隊成長平滑擴展。",
    billingAriaLabel: "計費週期",
    monthlyLabel: "按月付費",
    annualLabel: "按年付費",
    saveBadge: "省 20%",
    perMonth: "/ 席位 / 月",
    selectedPlanLabel: "已選定方案",
    tiers: [
      {
        id: "starter",
        name: "Starter 入門版",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "適合獨立創作者撰寫產品方案與個人研究歸檔。",
        bullets: [
          "最多 250 篇工作區文件",
          "每月 50 次 AI 洞察提煉",
          "完整匯出 Markdown 與 JSON",
        ],
        cta: "免費使用",
      },
      {
        id: "pro",
        name: "Pro 團隊版",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "適合追求高效協同的產品、設計與研發小隊。",
        bullets: [
          "無限共享畫布與歷史版本回溯",
          "不限次數可溯源 AI 摘要分析",
          "多人即時協同與 Linear 同步",
        ],
        cta: "開啟團隊試用",
        highlighted: true,
      },
      {
        id: "enterprise",
        name: "Enterprise 企業版",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "獨立租戶隔離、SSO 單一登入與完整稽核日誌。",
        bullets: [
          "SAML SSO 單一登入與組織同步",
          "零資料留存商業級 AI 合規承諾",
          "專屬解決方案架構師支援",
        ],
        cta: "聯繫商務",
      },
    ],
    faqEyebrow: "常見問題解答",
    faqTitle: "關於架構、隱私與團隊協作的技術說明。",
    faqs: [
      {
        q: "離線 CRDT 同步如何處理多人同時編輯衝突？",
        a: "每個區塊都在 IndexedDB 中維護輕量級因果向量時鐘。重新連線後，無衝突段落會自動靜默合併，結構級變更則以非阻斷審核條提示。",
      },
      {
        q: "我們的客戶訪談錄音是否會被用於訓練 AI 模型？",
        a: "絕對不會。包含 Starter 免費版在內，Noteweave 全線遵循嚴格的零資料留存企業推論協議。",
      },
      {
        q: "音訊引用時間戳的定位準確度如何？",
        a: "詞級對齊索引會將每條提煉結論精準錨定到原始錄音或逐字稿的具體毫秒區間。",
      },
      {
        q: "能否匯入現有的 Notion 空間與 Markdown 儲存庫？",
        a: "支援。直接拖入 Notion ZIP 匯出檔或 Markdown 資料夾，系統會自動保留標題層級、表格與任務核取方塊。",
      },
      {
        q: "計費週期中途增減團隊席位如何結算？",
        a: "新增席位依天數按比例計算，未使用的年度席位餘額將自動轉為工作區折抵額度。",
      },
    ],
    calloutEyebrow: "兩分鐘即可啟程",
    calloutTitle: "在更寧靜的紙面上，起草下一份產品方案。",
    calloutDesc: "匯入 Markdown 或會議逐字稿，即刻產生有據可查的工程交付清單。",
    calloutPrimary: "免費建立工作區",
    calloutSecondary: "查看定價方案",
    footerCreed: "為注重深度思考的產品團隊打造紙感研究與規格工作台。",
    footerStatus: "全線服務運行正常 · 99.98%",
    footerColumns: [
      {
        heading: "產品功能",
        links: ["首屏互動沙盒", "三步轉化流", "⌘K 命令面板", "定價方案"],
      },
      {
        heading: "技術架構",
        links: ["CRDT 離線同步", "可溯源圖譜", "對比視圖", "常見問題"],
      },
      {
        heading: "信任合規",
        links: ["SOC 2 Type II", "零留存 AI", "資料遷移指南", "聯繫團隊"],
      },
    ],
    footer: "Design Codex 原創虛構現代 AI 與產品落地頁（ai-canvas-product 規範實作）。",
    versionTag: "NOTEWEAVE 3.0 · 溫潤紙感版本",
  },
  ja: {
    navAriaLabel: "プロダクト・ナビゲーション",
    navLinks: ["ワークスペース", "ワークフロー", "コマンド", "料金プラン"],
    signIn: "ログイン",
    getStarted: "無料で始める",
    eyebrow: "NOTEWEAVE 3.0 · AI リサーチワークスペース",
    headline: "散らばったメモを、実装できる製品仕様へ。",
    subtitle:
      "温かな紙質感のキャンバス上で、顧客インタビュー・仕様書・引用付き AI 要約がひとつに繋がります。",
    primaryCta: "Noteweave を無料で試す",
    secondaryCta: "ライブサンドボックス",
    sandboxTitle: "Q4 オーディオエンジン作業場",
    runAiBtn: "AI 要約を実行",
    rerunAiBtn: "要約を再実行",
    scanningLabel: "14 件の記録を解析中...",
    hideAiBtn: "要約完了",
    progressLabel: "仕様完成度",
    aiSummaryLabel: "引用付き AI サマリー · インタビュー 14 件",
    docs: {
      spec: {
        tab: "製品仕様書",
        docTitle: "オフライン同期設計 v3",
        updated: "4 分前",
        tasks: [
          "バックグラウンド送信前に CRDT スナップショットを保存",
          "スキーマ競合時のみ非モーダルバナーを表示",
          "1 万ブロック規模でも 50ms 未満でローカル検索",
        ],
        citations: ["04:18 · Lead Eng", "11:42 · Design Ops", "19:05 · Core Infra"],
        aiSummary:
          "技術リード 14 名中 11 名がサイレントマージを支持。復帰レイテンシ目標は 40ms 未満です。",
      },
      synthesis: {
        tab: "ユーザー分析",
        docTitle: "導入レビュー調査結果",
        updated: "たった今同期",
        tasks: [
          "通話記録から離脱タイムスタンプ 24 箇所をタグ付け",
          "キーボードショートカット要望のクラスタリング",
          "顧客の発言引用へ開発チケット ID を紐付け",
        ],
        citations: ["02:51 · PM Lead", "08:14 · Staff UX", "23:40 · Enterprise"],
        aiSummary:
          "タブ横にショートカット表記を追加したところ、コマンドパレット利用が 3.2 倍に増加しました。",
      },
      release: {
        tab: "リリース計画",
        docTitle: "パブリックベータ公開チェックリスト",
        updated: "公開準備完了",
        tasks: [
          "フランクフルト・東京・バージニアでエッジキャッシュ有効化",
          "Markdown / Notion インポート移行ガイドの公開",
          "公開後 48 時間の Webhook p99 レイテンシ監視",
        ],
        citations: ["06:09 · SRE On-Call", "14:27 · Solutions", "21:15 · Security"],
        aiSummary: "10% → 50% → 100% の段階的ロールアウトで書き込み負荷を平準化します。",
      },
    },
    metricsEyebrow: "実測プロダクト開発速度",
    metrics: [
      { value: "40 ms", label: "コールド復帰・ローカル全文検索" },
      { value: "10K blocks", label: "オフライン CRDT キャンバス上限" },
      { value: "3.2x", label: "引用リンクによる仕様承認スピード" },
      { value: "SOC 2 II", label: "監査済み分離環境＆非学習 AI" },
    ],
    proofQuote:
      "「v3 リリース前に 3 つのバラバラなドキュメントツールを Noteweave に統合しました。すべての要件が顧客通話の該当分秒に直結しています。」",
    proofAuthor: "— Maya Lin, Fieldcraft Audio 製品担当 VP",
    featuresEyebrow: "明快さのための設計",
    featuresTitle: "着想からリリース承認までをシームレスに。",
    pipelineSvgLabel: "3 段階ドキュメント変換図式",
    features: {
      capture: {
        tag: "01 / 収集",
        title: "音声やメモを瞬時にキャンバスへ",
        desc: "録音データや Markdown、スクリーンショットを階層迷子なしで整理。",
        inputLabel: "生音声・会議メモ",
        outputLabel: "索引化された紙ブロック",
      },
      synthesize: {
        tag: "02 / 要約",
        title: "根拠のある引用付き AI サマリー",
        desc: "生成された要件ごとに顧客発言のタイムスタンプへ直接ジャンプ可能。",
        inputLabel: "14 件の顧客記録",
        outputLabel: "根拠付きインサイト",
      },
      ship: {
        tag: "03 / 開発",
        title: "そのまま使えるタスクチェックリスト",
        desc: "合意された仕様をそのままチェック可能な開発タスクへ変換。",
        inputLabel: "承認済み仕様ブロック",
        outputLabel: "Linear / Jira 同期タスク",
      },
    },
    playgroundEyebrow: "コマンドパレットと機能群",
    playgroundTitle: "ワンキーで構造化された要約を呼び出す。",
    playgroundSubtitle: "プロンプト設計不要で、スラッシュ操作から仕様ブロックを生成できます。",
    commandBarHint: "⌘K · アクションを選択",
    slashActions: {
      summarize: {
        slash: "/summarize",
        label: "要約生成",
        outputTitle: "エグゼクティブ・サマリー",
        badge: "3 件の出典引用",
        lines: [
          "IndexedDB スナップショットによりタブ切替時の消失をゼロ化 [04:18]",
          "インラインのショートカット表記で ⌘K 利用率が 3.2 倍 [08:14]",
          "段階的ロールアウトがエッジ書き込みスパイクを回避 [14:27]",
        ],
      },
      extract: {
        slash: "/extract-tasks",
        label: "タスク抽出",
        outputTitle: "スプリント開発タスク",
        badge: "LINEAR 同期済み",
        lines: [
          "[NW-402] マージ前の CRDT スキーマバージョン検証ガード追加",
          "[NW-408] 主要タブ横への ⌘K ショートカットバッジ配置",
          "[NW-415] 公開前フランクフルト／東京エッジキャッシュ予熱",
        ],
      },
      cite: {
        slash: "/cite-calls",
        label: "顧客引用",
        outputTitle: "タイムスタンプ付き顧客証言",
        badge: "音声照合済み",
        lines: [
          "「毎スプリント仕様変更の経緯探しに 20 分溶かしています」 — 通話 #04",
          "「オフライン検索が 50ms 未満なら明日から乗り換えます」 — 通話 #09",
          "「設計レビューで音声付き引用がそのまま根拠になります」 — 通話 #12",
        ],
      },
    },
    bentoCards: [
      {
        tag: "ローカル優先",
        title: "CRDT オフライン同期",
        desc: "機内や移動中も快適に編集でき、再接続時に矛盾なく自動統合されます。",
      },
      {
        tag: "音声アンカー",
        title: "タイムスタンプ直結",
        desc: "要約の文面をクリックすると、顧客が話した正確な秒数へ再生ジャンプ。",
      },
      {
        tag: "引用グラフ",
        title: "ハルシネーション抑止",
        desc: "すべての要件に出典数バッジと元の発言抜粋がインライン表示されます。",
      },
      {
        tag: "キーボード",
        title: "50ms 未満コマンドバー",
        desc: "ホームポジションから手を離さず文書移動・タスク抽出・引用挿入を実行。",
      },
      {
        tag: "開発連携",
        title: "双方向チケット同期",
        desc: "Noteweave と Linear のどちらで完了チェックを入れても即座に反映。",
      },
      {
        tag: "プライバシー",
        title: "データ非保持 AI 保証",
        desc: "顧客記録が外部モデルの学習に使われることは一切ありません。",
      },
    ],
    morphEyebrow: "導入前後の比較",
    morphTitle: "散逸したスレッドを、引用に裏付けられた秩序へ。",
    beforeLabel: "導入前（散在ドキュメント）",
    afterLabel: "Noteweave 導入後（根拠ある仕様）",
    beforeCards: [
      {
        source: "Slack #product-sync",
        snippet: "火曜日の商談録画リンクを誰か保存していますか？",
        status: "文脈喪失",
      },
      {
        source: "無題メモ v2-final",
        snippet: "オフライン優先かも？先週スキーマ変更があったか要確認",
        status: "古い下書き",
      },
      {
        source: "スプレッドシート 48 行目",
        snippet: "高速検索の要望（タイムスタンプ・担当者なし）",
        status: "根拠未検証",
      },
    ],
    afterSpec: {
      header: "検証済み製品仕様 · NW-3.0",
      badge: "14 件の通話と連携",
      title: "オフライン同期＆コマンドパレット仕様書",
      bullets: [
        "バックグラウンド同期前に IndexedDB へ CRDT スナップショットを永続化",
        "スキーマ版本乖離時のみ非ブロッキングの通知バーを表示",
        "1 万ブロックの Markdown 上で 40ms 未満のローカル全文検索",
      ],
      citations: ["通話 #04 · 04:18", "通話 #11 · 19:05"],
    },
    pricingEyebrow: "明朗な料金体系",
    pricingTitle: "小さく始めて、チームの成長に合わせて拡張。",
    billingAriaLabel: "請求サイクル",
    monthlyLabel: "月払い",
    annualLabel: "年払い",
    saveBadge: "20% 割引",
    perMonth: "/ 席 / 月",
    selectedPlanLabel: "選択済みプラン",
    tiers: [
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "個人メーカーや仕様書ドラフト向けの無料プラン。",
        bullets: [
          "ワークスペース文書 250 件まで",
          "月間 50 回の AI 要約実行",
          "Markdown / JSON 完全エクスポート",
        ],
        cta: "無料で始める",
      },
      {
        id: "pro",
        name: "Pro Team",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "スピード重視のプロダクト・デザインチーム向け。",
        bullets: [
          "共有キャンバスと履歴が無制限",
          "引用付き AI 要約が無制限",
          "リアルタイム共同編集と Linear 連携",
        ],
        cta: "Pro トライアル開始",
        highlighted: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "専有環境、SSO、監査ログを備えた組織向け。",
        bullets: [
          "SAML SSO & SCIM プロビジョニング",
          "データ非保持 AI プライバシー保証",
          "専任ソリューションアーキテクト",
        ],
        cta: "営業に相談",
      },
    ],
    faqEyebrow: "よくある質問",
    faqTitle: "技術アーキテクチャとセキュリティに関する回答。",
    faqs: [
      {
        q: "オフライン CRDT 同期は複数人の同時編集競合をどう処理しますか？",
        a: "各ブロックが IndexedDB 内で因果ベクタークロックを保持します。再接続時に矛盾のない段落は自動統合され、スキーマ変更のみ非ブロッキングバーで通知されます。",
      },
      {
        q: "顧客インタビュー記録が AI の学習に使われることはありますか？",
        a: "一切ありません。Starter を含む全プランで厳格なデータ非保持契約が適用されます。",
      },
      {
        q: "音声引用タイムスタンプの精度はどの程度ですか？",
        a: "単語レベルのアライメントにより、要約された各要件が通話録音・文字起こしのミリ秒単位に紐付けられます。",
      },
      {
        q: "既存の Notion や Markdown リポジトリを移行できますか？",
        a: "はい。Notion の ZIP エクスポートや Markdown フォルダをドロップするだけで見出しやチェックリストを自動復元します。",
      },
      {
        q: "請求期間途中のシート追加はどのように精算されますか？",
        a: "追加シートは日割りで計算され、未使用の年間シート分は自動的にワークスペースクレジットへ充当されます。",
      },
    ],
    calloutEyebrow: "2 分で開始",
    calloutTitle: "次の製品仕様を、落ち着いた紙のキャンバスへ。",
    calloutDesc: "Markdown や通話記録を取り込めば、根拠付きの仕様書が数秒で形になります。",
    calloutPrimary: "無料でワークスペース作成",
    calloutSecondary: "料金プランを見る",
    footerCreed: "思慮深いプロダクトチームのための紙質感リサーチ＆仕様ワークスペース。",
    footerStatus: "全システム正常稼働 · 99.98%",
    footerColumns: [
      {
        heading: "プロダクト",
        links: ["ライブサンドボックス", "ワークフロー", "⌘K コマンド", "料金プラン"],
      },
      {
        heading: "アーキテクチャ",
        links: ["CRDT オフライン同期", "引用グラフ", "導入前後比較", "FAQ"],
      },
      {
        heading: "信頼と安全",
        links: ["SOC 2 Type II", "非保持 AI 保証", "移行ガイド", "お問い合わせ"],
      },
    ],
    footer: "Design Codex 向け架空 AI・製品ページ（ai-canvas-product）。",
    versionTag: "NOTEWEAVE 3.0 · ウォームペーパー版",
  },
  ko: {
    navAriaLabel: "제품 내비게이션",
    navLinks: ["워크스페이스", "워크플로우", "커맨드", "요금제"],
    signIn: "로그인",
    getStarted: "무료 시작",
    eyebrow: "NOTEWEAVE 3.0 · AI 리서치 워크스페이스",
    headline: "흩어진 고객 노트를 즉시 실행 가능한 스펙으로.",
    subtitle:
      "따뜻한 종이 질감의 워크스페이스에서 인터뷰 기록, 구조화된 기획서, 출처 기반 AI 요약을 하나로 연결합니다.",
    primaryCta: "Noteweave 무료 체험",
    secondaryCta: "라이브 샌드박스 체험",
    sandboxTitle: "Q4 오디오 엔진 워크스페이스",
    runAiBtn: "AI 요약 실행",
    rerunAiBtn: "요약 다시 실행",
    scanningLabel: "인터뷰 14건 스캔 중...",
    hideAiBtn: "요약 완료",
    progressLabel: "스펙 완성도",
    aiSummaryLabel: "출처 기반 AI 요약 · 인터뷰 14건",
    docs: {
      spec: {
        tab: "제품 스펙",
        docTitle: "오프라인 동기화 아키텍처 v3",
        updated: "4분 전 업데이트",
        tasks: [
          "백그라운드 전송 전 IndexedDB에 CRDT 스냅샷 저장",
          "스키마 버전이 충돌할 때만 상단 알림 배너 노출",
          "1만 개 블록 기준 50ms 이내 로컬 검색 속도 검증",
        ],
        citations: ["04:18 · 테크 리드", "11:42 · 디자인 옵스", "19:05 · 코어 인프라"],
        aiSummary:
          "엔지니어링 리드 14명 중 11명이 팝업 없는 자동 병합을 선호했습니다. 콜드 복구 목표는 40ms 미만입니다.",
      },
      synthesis: {
        tab: "사용자 분석",
        docTitle: "엔터프라이즈 디자인 리뷰 인사이트",
        updated: "방금 동기화됨",
        tasks: [
          "고객 통화에서 온보딩 이탈 구간 24개 타임스탬프 태깅",
          "파워 유저용 키보드 단축키 요청 군집화",
          "검증된 고객 인용문에 Jira 에픽 ID 직접 연결",
        ],
        citations: ["02:51 · PM 리드", "08:14 · 스태프 UX", "23:40 · 엔터프라이즈"],
        aiSummary:
          "탭 제목 옆에 단축키 힌트를 인라인 배치한 뒤 커맨드 팔레트 사용량이 3.2배 증가했습니다.",
      },
      release: {
        tab: "출시 계획",
        docTitle: "퍼블릭 베타 출시 체크리스트",
        updated: "출시 준비 완료",
        tasks: [
          "프랑크푸르트·도쿄·버지니아 엣지 캐시 활성화",
          "Markdown 및 Notion 마이그레이션 가이드 배포",
          "출시 후 첫 48시간 웹훅 p99 지연 시간 모니터링",
        ],
        citations: ["06:09 · SRE 온콜", "14:27 · 솔루션즈", "21:15 · 보안팀"],
        aiSummary: "10% → 50% → 100% 단계적 배포로 쓰기 부하 균형을 유지합니다.",
      },
    },
    metricsEyebrow: "검증된 제품 개발 속도",
    metrics: [
      { value: "40 ms", label: "콜드 복구 및 로컬 블록 검색" },
      { value: "10K blocks", label: "워크스페이스당 오프라인 CRDT 용량" },
      { value: "3.2x", label: "인라인 인용으로 빨라진 스펙 승인" },
      { value: "SOC 2 II", label: "감사 완료 격리 및 데이터 비보관 AI" },
    ],
    proofQuote:
      "“v3 출시 전 흩어져 있던 세 개의 문서 도구를 Noteweave 하나로 통합했습니다. 이제 모든 요구사항이 고객 통화의 정확한 분·초와 연결됩니다.”",
    proofAuthor: "— 마야 린, Fieldcraft Audio 제품 VP",
    featuresEyebrow: "명료한 협업을 위한 설계",
    featuresTitle: "아이디어 포착부터 최종 릴리스까지 한 흐름으로.",
    pipelineSvgLabel: "3단계 문서 변환 도식",
    features: {
      capture: {
        tag: "01 / 수집",
        title: "회의록과 음성을 막힘없이 기록",
        desc: "복잡한 폴더 트리 없이 녹음, 마크다운, 스크린샷을 한 캔버스에 모읍니다.",
        inputLabel: "원본 음성 & 회의 메모",
        outputLabel: "인덱싱된 페이퍼 블록",
      },
      synthesize: {
        tag: "02 / 요약",
        title: "근거를 확인할 수 있는 AI 인사이트",
        desc: "생성된 모든 요구사항이 고객 원문 타임스탬프로 바로 연결됩니다.",
        inputLabel: "인터뷰 녹취 14건",
        outputLabel: "검증된 인사이트 노드",
      },
      ship: {
        tag: "03 / 실행",
        title: "체크리스트로 바로 전환되는 스펙",
        desc: "승인된 요약을 클릭 가능한 할 일 목록으로 바꾸고 이슈 트래커와 동기화하세요.",
        inputLabel: "승인된 스펙 블록",
        outputLabel: "실시간 Linear · Jira 태스크",
      },
    },
    playgroundEyebrow: "커맨드 팔레트 & 핵심 역량",
    playgroundTitle: "단축키 한 번으로 구조화된 요약을 실행하세요.",
    playgroundSubtitle: "프롬프트 작성 없이 슬래시 명령만으로 검증된 문서를 생성합니다.",
    commandBarHint: "⌘K · 슬래시 액션 선택",
    slashActions: {
      summarize: {
        slash: "/summarize",
        label: "핵심 요약",
        outputTitle: "경영진 요약 브리프",
        badge: "출처 3건 연결",
        lines: [
          "IndexedDB 스냅샷으로 탭 전환 시 데이터 유실 제거 [04:18]",
          "인라인 단축키 힌트 배치 후 커맨드 팔레트 사용 3.2배 증가 [08:14]",
          "단계적 리전 배포로 엣지 쓰기 부하 급증 방지 [14:27]",
        ],
      },
      extract: {
        slash: "/extract-tasks",
        label: "태스크 추출",
        outputTitle: "스프린트 전달 태스크",
        badge: "LINEAR 동기화",
        lines: [
          "[NW-402] 병합 전 CRDT 스키마 버전 검증 가드 추가",
          "[NW-408] 주요 워크스페이스 탭 옆 ⌘K 단축키 뱃지 배치",
          "[NW-415] 출시 전 프랑크푸르트·도쿄 엣지 캐시 워밍업",
        ],
      },
      cite: {
        slash: "/cite-calls",
        label: "고객 원문 인용",
        outputTitle: "타임스탬프 기반 고객 근거",
        badge: "오디오 검증 완료",
        lines: [
          "“매 스프린트마다 스펙이 바뀐 이유를 찾는 데 20분을 씁니다.” — 통화 #04",
          "“오프라인 검색이 50ms 미만이면 내일 바로 팀 전체가 옮깁니다.” — 통화 #09",
          "“아키텍처 리뷰에서 음성 타임스탬프 인용이 큰 힘이 됩니다.” — 통화 #12",
        ],
      },
    },
    bentoCards: [
      {
        tag: "로컬 우선",
        title: "CRDT 오프라인 동기화",
        desc: "비행기 안에서도 끊김 없이 편집하고 재연결 시 자동으로 병합합니다.",
      },
      {
        tag: "오디오 앵커",
        title: "타임스탬프 즉시 이동",
        desc: "요약 문장을 클릭하면 고객이 실제로 말한 정확한 시점으로 이동합니다.",
      },
      {
        tag: "인용 그래프",
        title: "환각 없는 출처 증명",
        desc: "모든 요구사항에 출처 수 뱃지와 고객 원문 발췌가 함께 표시됩니다.",
      },
      {
        tag: "키보드",
        title: "50ms 미만 커맨드 바",
        desc: "마우스 없이 문서 이동, 태스크 추출, 인용 삽입을 처리합니다.",
      },
      {
        tag: "배포 연동",
        title: "양방향 이슈 동기화",
        desc: "Noteweave와 Linear 어느 쪽에서 완료해도 즉시 반영됩니다.",
      },
      {
        tag: "보안",
        title: "데이터 비보관 AI",
        desc: "고객 녹취는 외부 모델 학습에 사용되지 않으며 암호화 격리됩니다.",
      },
    ],
    morphEyebrow: "도입 전후 비교",
    morphTitle: "흩어진 스레드 혼란을 근거 있는 명료함으로.",
    beforeLabel: "도입 전 (흩어진 문서)",
    afterLabel: "Noteweave 도입 후 (인용 기반 스펙)",
    beforeCards: [
      {
        source: "Slack #product-sync",
        snippet: "화요일 엔터프라이즈 통화 녹음 링크 저장하신 분 계신가요?",
        status: "맥락 유실",
      },
      {
        source: "제목 없는 메모 v2-최종",
        snippet: "오프라인 모드 우선? 잠깐, 지난주 스키마 변경 확인 필요",
        status: "오래된 초안",
      },
      {
        source: "스프레드시트 48행",
        snippet: "검색 속도 개선 요청 (타임스탬프 및 담당자 없음)",
        status: "근거 미확인",
      },
    ],
    afterSpec: {
      header: "검증된 제품 스펙 · NW-3.0",
      badge: "14건 통화 연결",
      title: "오프라인 동기화 & 커맨드 팔레트 명세서",
      bullets: [
        "백그라운드 플러시 전 IndexedDB에 CRDT 스냅샷 영구 저장",
        "스키마 버전 불일치 시에만 비차단 충돌 알림 배너 표시",
        "10,000개 마크다운 블록 기준 40ms 이내 로컬 전문 검색",
      ],
      citations: ["통화 #04 · 04:18", "통화 #11 · 19:05"],
    },
    pricingEyebrow: "투명한 요금제",
    pricingTitle: "가볍게 시작하고 팀 규모에 맞게 확장하세요.",
    billingAriaLabel: "결제 주기",
    monthlyLabel: "월간 결제",
    annualLabel: "연간 결제",
    saveBadge: "20% 할인",
    perMonth: "/ 좌석 / 월",
    selectedPlanLabel: "선택된 요금제",
    tiers: [
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "개인 메이커의 스펙 작성 및 리서치 아카이브용.",
        bullets: [
          "최대 250개 워크스페이스 문서",
          "월 50회 AI 요약 실행",
          "Markdown 및 JSON 전체 내보내기",
        ],
        cta: "무료 시작",
      },
      {
        id: "pro",
        name: "Pro Team",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "빠르게 움직이는 제품·디자인·엔지니어링 팀용.",
        bullets: [
          "무제한 공유 캔버스 및 히스토리",
          "무제한 출처 기반 AI 요약",
          "실시간 협업 및 Linear 동기화",
        ],
        cta: "Pro 무료 체험",
        highlighted: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "전용 격리 환경, SSO, 감사 로그를 제공합니다.",
        bullets: [
          "SAML SSO 및 SCIM 프로비저닝",
          "데이터 비보관 AI 보안 보증",
          "전담 솔루션 아키텍트 지원",
        ],
        cta: "영업팀 문의",
      },
    ],
    faqEyebrow: "자주 묻는 질문",
    faqTitle: "아키텍처 및 보안에 관한 기술 안내.",
    faqs: [
      {
        q: "오프라인 CRDT 동기화는 동시 편집 충돌을 어떻게 처리하나요?",
        a: "모든 블록이 IndexedDB에 경량 인과 벡터 클록을 유지합니다. 재연결 시 충돌 없는 문단은 자동 병합되며 스키마 변경만 단일 비차단 바에 표시됩니다.",
      },
      {
        q: "고객 인터뷰 데이터가 AI 모델 학습에 사용되나요?",
        a: "아니요. Starter를 포함한 모든 요금제에 엄격한 데이터 비보관 추론 정책이 적용됩니다.",
      },
      {
        q: "오디오 인용 타임스탬프는 얼마나 정확한가요?",
        a: "단어 단위 정렬을 통해 요약된 모든 문장이 원본 녹음의 정확한 밀리초 구간과 연결됩니다.",
      },
      {
        q: "기존 Notion 문서와 Markdown 저장소를 가져올 수 있나요?",
        a: "네. Notion ZIP 내보내기나 Markdown 폴더를 끌어다 놓으면 제목, 표, 체크박스가 그대로 유지됩니다.",
      },
      {
        q: "결제 주기 도중 좌석을 추가하면 어떻게 정산되나요?",
        a: "추가된 좌석은 일할 계산되며 미사용 연간 좌석은 자동으로 워크스페이스 크레딧으로 전환됩니다.",
      },
    ],
    calloutEyebrow: "2분 만에 시작",
    calloutTitle: "다음 제품 스펙을 더 차분한 종이 위에서 완성하세요.",
    calloutDesc: "Markdown이나 통화 녹취를 가져오면 출처가 연결된 스펙이 몇 초 만에 정리됩니다.",
    calloutPrimary: "무료 워크스페이스 시작",
    calloutSecondary: "요금제 살펴보기",
    footerCreed: "깊이 있는 사고를 지향하는 제품 팀을 위한 종이 질감 리서치 & 스펙 워크스페이스.",
    footerStatus: "모든 시스템 정상 작동 · 99.98%",
    footerColumns: [
      {
        heading: "제품",
        links: ["라이브 샌드박스", "워크플로우", "⌘K 커맨드", "요금제"],
      },
      {
        heading: "아키텍처",
        links: ["CRDT 오프라인 동기화", "인용 그래프", "도입 전후 비교", "자주 묻는 질문"],
      },
      {
        heading: "신뢰 및 보안",
        links: ["SOC 2 Type II", "비보관 AI 보증", "데이터 마이그레이션", "팀 문의"],
      },
    ],
    footer: "Design Codex용 가상 AI 및 제품 랜딩 페이지 (ai-canvas-product).",
    versionTag: "NOTEWEAVE 3.0 · 웜 페이퍼 빌드",
  },
  es: {
    navAriaLabel: "Navegación del producto",
    navLinks: ["Espacio", "Flujo", "Comandos", "Precios"],
    signIn: "Acceder",
    getStarted: "Empezar gratis",
    eyebrow: "NOTEWEAVE 3.0 · ESPACIO DE INVESTIGACIÓN IA",
    headline: "Convierte notas dispersas en especificaciones listas.",
    subtitle:
      "Un espacio táctil sobre papel cálido donde conviven entrevistas, requisitos y síntesis IA con citas verificables.",
    primaryCta: "Probar Noteweave gratis",
    secondaryCta: "Probar sandbox en vivo",
    sandboxTitle: "Espacio Motor de Audio Q4",
    runAiBtn: "Ejecutar síntesis IA",
    rerunAiBtn: "Re-ejecutar síntesis",
    scanningLabel: "Analizando 14 entrevistas...",
    hideAiBtn: "Síntesis lista",
    progressLabel: "Madurez del Spec",
    aiSummaryLabel: "SÍNTESIS IA CON CITAS · 14 ENTREVISTAS",
    docs: {
      spec: {
        tab: "Especificación",
        docTitle: "Arquitectura Sync Offline v3",
        updated: "Hace 4 min",
        tasks: [
          "Persistir instantáneas CRDT en IndexedDB antes de sincronizar",
          "Mostrar aviso solo ante versiones divergentes de esquema",
          "Verificar búsqueda local < 50ms en 10k bloques Markdown",
        ],
        citations: ["04:18 · Lead Ing.", "11:42 · Design Ops", "19:05 · Infra"],
        aiSummary:
          "11 de 14 líderes prefirieron fusión silenciosa en segundo plano frente a ventanas modales. Objetivo < 40 ms.",
      },
      synthesis: {
        tab: "Síntesis Usuarios",
        docTitle: "Hallazgos de revisión empresarial",
        updated: "Sincronizado ahora",
        tasks: [
          "Etiquetar 24 momentos de abandono en llamadas iniciales",
          "Agrupar peticiones de atajos de teclado avanzados",
          "Vincular citas reales con tickets de ingeniería",
        ],
        citations: ["02:51 · PM Lead", "08:14 · Staff UX", "23:40 · Empresa"],
        aiSummary:
          "La paleta de comandos creció 3,2x al mostrar atajos junto a las pestañas.",
      },
      release: {
        tab: "Lanzamiento",
        docTitle: "Lista de despliegue Beta pública",
        updated: "Listo para lanzar",
        tasks: [
          "Activar cachés en Fráncfort, Tokio y Virginia",
          "Publicar guía de importación desde Markdown y Notion",
          "Supervisar latencia p99 de webhooks 48 horas",
        ],
        citations: ["06:09 · SRE", "14:27 · Soluciones", "21:15 · Seguridad"],
        aiSummary:
          "Despliegue progresivo 10% → 50% → 100% equilibra la carga de escritura inicial.",
      },
    },
    metricsEyebrow: "VELOCIDAD DE PRODUCTO MEDIDA",
    metrics: [
      { value: "40 ms", label: "Reanudación local y búsqueda instantánea" },
      { value: "10K blocks", label: "Capacidad CRDT offline por lienzo" },
      { value: "3.2x", label: "Aprobación más rápida con citas en línea" },
      { value: "SOC 2 II", label: "Aislamiento auditado y cero retención IA" },
    ],
    proofQuote:
      "«Noteweave reemplazó tres herramientas desconectadas antes de nuestro lanzamiento v3. Cada requisito enlaza al minuto exacto de la llamada.»",
    proofAuthor: "— Maya Lin, VP de Producto en Fieldcraft Audio",
    featuresEyebrow: "DISEÑADO PARA CLARIDAD",
    featuresTitle: "Cada paso de la nota cruda al lanzamiento.",
    pipelineSvgLabel: "Esquema de transformación documental en tres etapas",
    features: {
      capture: {
        tag: "01 / CAPTURA",
        title: "Captura de reuniones sin fricción",
        desc: "Suelta audio, Markdown o capturas en un único lienzo sin perderte en carpetas.",
        inputLabel: "Audio y notas crudas",
        outputLabel: "Bloques indexados",
      },
      synthesize: {
        tag: "02 / SÍNTESIS",
        title: "Citas de IA auditables al clic",
        desc: "Cada requisito generado enlaza con el minuto exacto de la entrevista.",
        inputLabel: "14 transcripciones",
        outputLabel: "Nodos verificados",
      },
      ship: {
        tag: "03 / ENTREGA",
        title: "Listas de tareas sincronizadas",
        desc: "Transforma conclusiones aprobadas en checklists interactivos para ingeniería.",
        inputLabel: "Spec aprobado",
        outputLabel: "Tareas en Linear y Jira",
      },
    },
    playgroundEyebrow: "COMANDOS Y CAPACIDADES",
    playgroundTitle: "Invoca síntesis estructurada con una sola tecla.",
    playgroundSubtitle: "Prueba acciones slash sobre papel editorial, sin redactar prompts complejos.",
    commandBarHint: "⌘K · Elige un comando slash",
    slashActions: {
      summarize: {
        slash: "/summarize",
        label: "Resumen Ejecutivo",
        outputTitle: "Síntesis Ejecutiva",
        badge: "3 FUENTES CITADAS",
        lines: [
          "IndexedDB evita pérdidas al cambiar de pestaña [04:18]",
          "Atajos visibles elevan 3,2x el uso de la paleta [08:14]",
          "Despliegue gradual evita picos de escritura [14:27]",
        ],
      },
      extract: {
        slash: "/extract-tasks",
        label: "Extraer Tareas",
        outputTitle: "Entregables del Sprint",
        badge: "SINCRONIZADO LINEAR",
        lines: [
          "[NW-402] Validar esquema CRDT antes de fusionar",
          "[NW-408] Mostrar insignia ⌘K junto a pestañas",
          "[NW-415] Precalentar cachés en Fráncfort y Tokio",
        ],
      },
      cite: {
        slash: "/cite-calls",
        label: "Citar Llamadas",
        outputTitle: "Evidencia con Marca Temporal",
        badge: "AUDIO VERIFICADO",
        lines: [
          "«Perdemos 20 minutos buscando por qué cambió un spec.» — Llamada #04",
          "«Si la búsqueda offline baja de 50ms, migramos mañana.» — Llamada #09",
          "«Las citas verificadas agilizan las revisiones.» — Llamada #12",
        ],
      },
    },
    bentoCards: [
      {
        tag: "LOCAL-FIRST",
        title: "Sincronización CRDT Offline",
        desc: "Edita en vuelos o trenes; los cambios se reconcilian automáticamente al reconectar.",
      },
      {
        tag: "AUDIO",
        title: "Anclas Temporales Exactas",
        desc: "Haz clic en cualquier frase para saltar al segundo exacto de la grabación.",
      },
      {
        tag: "GRAFO DE CITAS",
        title: "Trazabilidad sin Alucinaciones",
        desc: "Cada conclusión muestra fuentes contadas y fragmentos originales.",
      },
      {
        tag: "TECLADO",
        title: "Paleta < 50ms",
        desc: "Navega, extrae tareas o cita entrevistas sin soltar el teclado.",
      },
      {
        tag: "ENTREGA",
        title: "Sync Bidireccional",
        desc: "Marca tareas en Noteweave o Linear con espejo instantáneo.",
      },
      {
        tag: "PRIVACIDAD",
        title: "IA Cero Retención",
        desc: "Las grabaciones nunca entrenan modelos externos y permanecen cifradas.",
      },
    ],
    morphEyebrow: "ANTES Y DESPUÉS",
    morphTitle: "Reemplaza hilos caóticos por claridad con citas.",
    beforeLabel: "Antes (Docs Dispersos)",
    afterLabel: "Con Noteweave (Claridad Citada)",
    beforeCards: [
      {
        source: "Slack #product-sync",
        snippet: "¿Alguien guardó el enlace de la grabación del martes?",
        status: "Contexto perdido",
      },
      {
        source: "Nota v2-final",
        snippet: "¿Priorizamos offline? Revisa si cambió el esquema.",
        status: "Borrador obsoleto",
      },
      {
        source: "Hoja de cálculo fila 48",
        snippet: "El cliente pide búsqueda rápida (sin enlace ni dueño)",
        status: "Sin verificar",
      },
    ],
    afterSpec: {
      header: "SPEC VERIFICADO · NW-3.0",
      badge: "14 LLAMADAS ENLAZADAS",
      title: "Especificación de Sync Offline y Comandos",
      bullets: [
        "Instantáneas CRDT persistentes en IndexedDB antes del envío",
        "Banner no intrusivo solo ante divergencias de esquema",
        "Índice local inferior a 40ms en 10.000 bloques Markdown",
      ],
      citations: ["Llamada #04 · 04:18", "Llamada #11 · 19:05"],
    },
    pricingEyebrow: "PRECIOS TRANSPARENTES",
    pricingTitle: "Empieza ligero y escala con tu equipo.",
    billingAriaLabel: "Ciclo de facturación",
    monthlyLabel: "Mensual",
    annualLabel: "Anual",
    saveBadge: "Ahorra 20%",
    perMonth: "/ asiento / mes",
    selectedPlanLabel: "Plan seleccionado",
    tiers: [
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "Para creadores independientes y notas de producto.",
        bullets: [
          "Hasta 250 documentos en el espacio",
          "50 síntesis IA al mes",
          "Exportación completa Markdown y JSON",
        ],
        cta: "Empezar gratis",
      },
      {
        id: "pro",
        name: "Pro Team",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "Para equipos ágiles de producto, diseño e ingeniería.",
        bullets: [
          "Lienzos compartidos e historial ilimitados",
          "Síntesis IA con citas ilimitadas",
          "Colaboración en vivo y sync con Linear",
        ],
        cta: "Probar Pro",
        highlighted: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "Aislamiento dedicado, SSO y registros de auditoría.",
        bullets: [
          "SAML SSO y aprovisionamiento SCIM",
          "Garantía de cero retención de datos IA",
          "Arquitecto de soluciones dedicado",
        ],
        cta: "Contactar ventas",
      },
    ],
    faqEyebrow: "PREGUNTAS FRECUENTES",
    faqTitle: "Respuestas técnicas y de seguridad para tu equipo.",
    faqs: [
      {
        q: "¿Cómo gestiona la sincronización CRDT ediciones simultáneas offline?",
        a: "Cada bloque mantiene un reloj vectorial causal en IndexedDB. Al reconectar, los párrafos compatibles se fusionan en silencio y los cambios de esquema aparecen en una barra discreta.",
      },
      {
        q: "¿Se usan nuestras entrevistas para entrenar modelos de IA?",
        a: "Nunca. Todos los planes, incluido Starter, cuentan con acuerdos estrictos de cero retención de datos.",
      },
      {
        q: "¿Qué precisión tienen las marcas temporales de audio?",
        a: "La alineación a nivel de palabra vincula cada afirmación al milisegundo exacto de la grabación.",
      },
      {
        q: "¿Podemos importar espacios de Notion y repositorios Markdown?",
        a: "Sí. Arrastra un archivo ZIP de Notion o una carpeta Markdown para conservar encabezados, tablas y checklists.",
      },
      {
        q: "¿Cómo se ajustan los asientos añadidos a mitad de ciclo?",
        a: "Los nuevos asientos se prorratean por día y los anuales no usados pasan a crédito del espacio.",
      },
    ],
    calloutEyebrow: "LISTO EN DOS MINUTOS",
    calloutTitle: "Redacta tu próximo spec sobre papel más sereno.",
    calloutDesc: "Importa Markdown o transcripciones y obtén especificaciones listas para ingeniería.",
    calloutPrimary: "Crear espacio gratis",
    calloutSecondary: "Ver precios",
    footerCreed: "Un espacio de papel táctil para equipos de producto centrados en la claridad.",
    footerStatus: "Todos los sistemas operativos · 99,98%",
    footerColumns: [
      {
        heading: "Producto",
        links: ["Sandbox en vivo", "Flujo de trabajo", "Comandos ⌘K", "Precios"],
      },
      {
        heading: "Arquitectura",
        links: ["Sync CRDT Offline", "Grafo de citas", "Antes y después", "FAQ"],
      },
      {
        heading: "Confianza",
        links: ["SOC 2 Tipo II", "IA Cero Retención", "Migración Markdown", "Contacto"],
      },
    ],
    footer: "Página de producto IA ficticia para Design Codex (ai-canvas-product).",
    versionTag: "NOTEWEAVE 3.0 · EDICIÓN PAPEL CÁLIDO",
  },
  fr: {
    navAriaLabel: "Navigation produit",
    navLinks: ["Espace", "Flux", "Commandes", "Tarifs"],
    signIn: "Connexion",
    getStarted: "Essai gratuit",
    eyebrow: "NOTEWEAVE 3.0 · ESPACE DE RECHERCHE IA",
    headline: "Transformez vos notes brutes en specs prêtes à livrer.",
    subtitle:
      "Un espace au toucher papier réunissant entretiens clients, spécifications et synthèses IA sourcées sur un même canevas.",
    primaryCta: "Essayer Noteweave",
    secondaryCta: "Tester le bac à sable",
    sandboxTitle: "Espace Moteur Audio Q4",
    runAiBtn: "Lancer la synthèse IA",
    rerunAiBtn: "Relancer la synthèse",
    scanningLabel: "Analyse de 14 entretiens...",
    hideAiBtn: "Synthèse terminée",
    progressLabel: "Avancement Spec",
    aiSummaryLabel: "SYNTHÈSE IA SOURCÉE · 14 ENTRETIENS",
    docs: {
      spec: {
        tab: "Spec Produit",
        docTitle: "Architecture Sync Hors-Ligne v3",
        updated: "Il y a 4 min",
        tasks: [
          "Sauvegarder les instantanés CRDT dans IndexedDB avant envoi",
          "Afficher l'alerte uniquement en cas de divergence de schéma",
          "Vérifier une recherche locale < 50ms sur 10k blocs",
        ],
        citations: ["04:18 · Lead Tech", "11:42 · Design Ops", "19:05 · Infra"],
        aiSummary:
          "11 responsables techniques sur 14 préfèrent une fusion silencieuse en arrière-plan. Latence cible < 40 ms.",
      },
      synthesis: {
        tab: "Synthèse Clients",
        docTitle: "Retours de revue entreprise",
        updated: "Synchronisé à l'instant",
        tasks: [
          "Annoter 24 points de friction lors des appels d'onboarding",
          "Regrouper les demandes de raccourcis clavier",
          "Lier les tickets d'ingénierie aux citations clients",
        ],
        citations: ["02:51 · PM Lead", "08:14 · Staff UX", "23:40 · Entreprise"],
        aiSummary:
          "La palette de commandes a progressé de 3,2x après affichage des raccourcis en ligne.",
      },
      release: {
        tab: "Plan Sortie",
        docTitle: "Checklist Bêta Publique",
        updated: "Prêt à publier",
        tasks: [
          "Activer les caches edge à Francfort, Tokyo et Virginie",
          "Publier le guide d'import Markdown & Notion",
          "Surveiller la latence p99 des webhooks sur 48h",
        ],
        citations: ["06:09 · SRE", "14:27 · Solutions", "21:15 · Sécurité"],
        aiSummary:
          "Le déploiement progressif 10% → 50% → 100% stabilise la charge d'écriture.",
      },
    },
    metricsEyebrow: "VÉLOCITÉ PRODUIT MESURÉE",
    metrics: [
      { value: "40 ms", label: "Reprise à froid & recherche locale" },
      { value: "10K blocks", label: "Capacité CRDT hors ligne par espace" },
      { value: "3.2x", label: "Validation accélérée par citations" },
      { value: "SOC 2 II", label: "Isolation auditée & IA zéro rétention" },
    ],
    proofQuote:
      "« Noteweave a remplacé trois outils fragmentés avant notre v3. Chaque exigence pointe directement vers la minute exacte d'un appel client. »",
    proofAuthor: "— Maya Lin, VP Produit chez Fieldcraft Audio",
    featuresEyebrow: "CONÇU POUR LA CLARTÉ",
    featuresTitle: "Chaque étape, de l'idée brute à la mise en ligne.",
    pipelineSvgLabel: "Schéma de transformation documentaire en trois étapes",
    features: {
      capture: {
        tag: "01 / CAPTURE",
        title: "Capture audio et notes sans friction",
        desc: "Déposez enregistrements, Markdown et captures sur un seul canevas.",
        inputLabel: "Audio & notes brutes",
        outputLabel: "Blocs papier indexés",
      },
      synthesize: {
        tag: "02 / SYNTHÈSE",
        title: "Citations IA vérifiables au clic",
        desc: "Chaque exigence pointe directement vers l'extrait client horodaté.",
        inputLabel: "14 transcriptions",
        outputLabel: "Nœuds sourcés",
      },
      ship: {
        tag: "03 / LIVRAISON",
        title: "Checklists synchronisées pour l'équipe",
        desc: "Convertissez vos conclusions en tâches interactives prêtes pour le sprint.",
        inputLabel: "Spec validée",
        outputLabel: "Tickets Linear & Jira",
      },
    },
    playgroundEyebrow: "PALETTE DE COMMANDES",
    playgroundTitle: "Déclenchez une synthèse structurée d'une touche.",
    playgroundSubtitle: "Testez les commandes slash directement sur papier, sans prompt complexe.",
    commandBarHint: "⌘K · Choisir une action slash",
    slashActions: {
      summarize: {
        slash: "/summarize",
        label: "Synthèse Exécutive",
        outputTitle: "Résumé Exécutif Sourcé",
        badge: "3 SOURCES CITÉES",
        lines: [
          "Les instantanés IndexedDB évitent toute perte au changement d'onglet [04:18]",
          "Les raccourcis visibles multiplient par 3,2 l'usage de ⌘K [08:14]",
          "Le déploiement par paliers évite les pics edge [14:27]",
        ],
      },
      extract: {
        slash: "/extract-tasks",
        label: "Extraire Tâches",
        outputTitle: "Livrables de Sprint",
        badge: "SYNCHRO LINEAR",
        lines: [
          "[NW-402] Contrôle de version de schéma CRDT avant fusion",
          "[NW-408] Raccourci ⌘K en ligne sur les onglets",
          "[NW-415] Préchauffage des caches Francfort & Tokyo",
        ],
      },
      cite: {
        slash: "/cite-calls",
        label: "Citer les Appels",
        outputTitle: "Preuves Clients Horodatées",
        badge: "AUDIO VÉRIFIÉ",
        lines: [
          "« Nous perdons 20 minutes par sprint à retrouver l'origine d'un changement. » — Appel #04",
          "« Si la recherche hors-ligne passe sous 50ms, on migre demain. » — Appel #09",
          "« Les citations audio accélèrent nos revues d'architecture. » — Appel #12",
        ],
      },
    },
    bentoCards: [
      {
        tag: "LOCAL-FIRST",
        title: "Synchronisation CRDT",
        desc: "Travaillez en avion ou train ; les instantanés se réconcilient au retour en ligne.",
      },
      {
        tag: "AUDIO",
        title: "Ancres Horodatées",
        desc: "Cliquez sur une phrase pour écouter la seconde exacte de l'entretien.",
      },
      {
        tag: "CITATIONS",
        title: "Traçabilité Sans Hallucination",
        desc: "Chaque point affiche le compteur de sources et la citation exacte.",
      },
      {
        tag: "CLAVIER",
        title: "Palette < 50ms",
        desc: "Naviguez, extrayez ou citez sans quitter la rangée de touches.",
      },
      {
        tag: "LIVRAISON",
        title: "Synchro Bidirectionnelle",
        desc: "Cochez une tâche dans Noteweave ou Linear en temps réel.",
      },
      {
        tag: "CONFIDENTIALITÉ",
        title: "IA Zéro Rétention",
        desc: "Vos enregistrements n'entraînent jamais de modèles externes.",
      },
    ],
    morphEyebrow: "AVANT & APRÈS",
    morphTitle: "Remplacez les fils épars par une clarté sourcée.",
    beforeLabel: "Avant (Docs Éparpillés)",
    afterLabel: "Avec Noteweave (Clarté Sourcée)",
    beforeCards: [
      {
        source: "Slack #product-sync",
        snippet: "Quelqu'un a gardé le lien d'enregistrement de mardi ?",
        status: "Contexte perdu",
      },
      {
        source: "Mémo sans titre v2",
        snippet: "Prioriser le mode hors-ligne ? Vérifier le schéma d'abord.",
        status: "Brouillon obsolète",
      },
      {
        source: "Tableur ligne 48",
        snippet: "Client demande recherche rapide (sans source ni responsable)",
        status: "Non vérifié",
      },
    ],
    afterSpec: {
      header: "SPEC VÉRIFIÉE · NW-3.0",
      badge: "14 APPELS LIÉS",
      title: "Spécification Sync Hors-Ligne & Commandes",
      bullets: [
        "Instantanés CRDT persistants dans IndexedDB avant envoi",
        "Bannière discrète uniquement sur divergence de schéma",
        "Index local inférieur à 40ms sur 10 000 blocs Markdown",
      ],
      citations: ["Appel #04 · 04:18", "Appel #11 · 19:05"],
    },
    pricingEyebrow: "TARIFS TRANSPARENTS",
    pricingTitle: "Commencez simplement, évoluez avec votre équipe.",
    billingAriaLabel: "Cycle de facturation",
    monthlyLabel: "Mensuel",
    annualLabel: "Annuel",
    saveBadge: "-20%",
    perMonth: "/ membre / mois",
    selectedPlanLabel: "Formule sélectionnée",
    tiers: [
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: "0 €",
        annualPrice: "0 €",
        desc: "Pour les créateurs solos et carnets de recherche.",
        bullets: [
          "Jusqu'à 250 documents dans l'espace",
          "50 synthèses IA par mois",
          "Export complet Markdown & JSON",
        ],
        cta: "Démarrer",
      },
      {
        id: "pro",
        name: "Pro Team",
        monthlyPrice: "18 €",
        annualPrice: "14 €",
        desc: "Pour les équipes produit, design et ingénierie.",
        bullets: [
          "Canevas partagés et historique illimités",
          "Synthèses IA sourcées illimitées",
          "Édition temps réel & synchro Linear",
        ],
        cta: "Essayer Pro",
        highlighted: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyPrice: "38 €",
        annualPrice: "30 €",
        desc: "Isolation dédiée, SSO et journaux d'audit.",
        bullets: [
          "SAML SSO & provisioning SCIM",
          "Garantie zéro rétention IA",
          "Architecte solutions dédié",
        ],
        cta: "Contacter l'équipe",
      },
    ],
    faqEyebrow: "QUESTIONS FRÉQUENTES",
    faqTitle: "Réponses techniques et sécurité pour vos équipes.",
    faqs: [
      {
        q: "Comment la synchro CRDT gère-t-elle les éditions simultanées hors-ligne ?",
        a: "Chaque bloc conserve une horloge causale compacte dans IndexedDB. Les paragraphes compatibles fusionnent silencieusement à la reconnexion.",
      },
      {
        q: "Nos entretiens clients servent-ils à entraîner des modèles d'IA ?",
        a: "Jamais. Chaque formule, y compris Starter, bénéficie d'une politique stricte de zéro rétention.",
      },
      {
        q: "Quelle est la précision des repères audio horodatés ?",
        a: "L'alignement au mot près relie chaque phrase synthétisée à la milliseconde exacte de l'enregistrement.",
      },
      {
        q: "Pouvons-nous importer Notion et des dépôts Markdown ?",
        a: "Oui. Déposez une archive ZIP Notion ou un dossier Markdown pour conserver titres, tableaux et cases à cocher.",
      },
      {
        q: "Comment sont facturés les sièges ajoutés en cours de cycle ?",
        a: "Les sièges supplémentaires sont calculés au prorata journalier et les sièges annuels inutilisés sont crédités.",
      },
    ],
    calloutEyebrow: "PRÊT EN DEUX MINUTES",
    calloutTitle: "Écrivez votre prochaine spec sur un papier plus serein.",
    calloutDesc: "Importez Markdown ou transcriptions et obtenez des spécifications prêtes à livrer.",
    calloutPrimary: "Créer un espace gratuit",
    calloutSecondary: "Voir les tarifs",
    footerCreed: "Un espace papier tactile pensé pour la clarté des équipes produit.",
    footerStatus: "Tous les systèmes opérationnels · 99,98%",
    footerColumns: [
      {
        heading: "Produit",
        links: ["Bac à sable", "Flux de travail", "Commandes ⌘K", "Tarifs"],
      },
      {
        heading: "Architecture",
        links: ["Sync CRDT", "Graphe de citations", "Avant & Après", "FAQ"],
      },
      {
        heading: "Confiance",
        links: ["SOC 2 Type II", "IA Zéro Rétention", "Migration Markdown", "Contact"],
      },
    ],
    footer: "Page produit IA fictive pour Design Codex (ai-canvas-product).",
    versionTag: "NOTEWEAVE 3.0 · ÉDITION PAPIER CHAUD",
  },
  de: {
    navAriaLabel: "Produktnavigation",
    navLinks: ["Workspace", "Workflow", "Befehle", "Preise"],
    signIn: "Anmelden",
    getStarted: "Kostenlos starten",
    eyebrow: "NOTEWEAVE 3.0 · KI-FORSCHUNGS-WORKSPACE",
    headline: "Aus verstreuten Notizen werden klare Produktspecs.",
    subtitle:
      "Ein ruhiger Papier-Workspace, in dem Interviews, Spezifikationen und zitierte KI-Synthese auf einer Fläche zusammenlaufen.",
    primaryCta: "Noteweave kostenlos testen",
    secondaryCta: "Live-Sandbox testen",
    sandboxTitle: "Q4 Audio-Engine Workspace",
    runAiBtn: "KI-Synthese starten",
    rerunAiBtn: "Synthese wiederholen",
    scanningLabel: "14 Transkripte werden analysiert...",
    hideAiBtn: "Synthese fertig",
    progressLabel: "Spec-Status",
    aiSummaryLabel: "ZITIERTE KI-SYNTHESE · 14 INTERVIEWS",
    docs: {
      spec: {
        tab: "Produktspec",
        docTitle: "Offline-Sync-Architektur v3",
        updated: "Vor 4 Min.",
        tasks: [
          "CRDT-Snapshots vor dem Hintergrund-Sync in IndexedDB sichern",
          "Konflikthinweis nur bei abweichenden Schemaversionen zeigen",
          "Lokale Suche < 50ms über 10.000 Markdown-Blöcke prüfen",
        ],
        citations: ["04:18 · Tech Lead", "11:42 · Design Ops", "19:05 · Infra"],
        aiSummary:
          "11 von 14 Tech-Leads bevorzugen stilles Background-Merging gegenüber Popups. Zielwert < 40 ms.",
      },
      synthesis: {
        tab: "Nutzer-Synthese",
        docTitle: "Erkenntnisse aus Design-Reviews",
        updated: "Gerade synchronisiert",
        tasks: [
          "24 Onboarding-Abbruchstellen in Kundengesprächen markieren",
          "Wünsche nach Tastatur-Navigation bündeln",
          "Jira-Tickets direkt mit verifizierten Kundenzitaten verknüpfen",
        ],
        citations: ["02:51 · PM Lead", "08:14 · Staff UX", "23:40 · Enterprise"],
        aiSummary:
          "Die Nutzung der Befehlspalette stieg um das 3,2-Fache durch direkte Shortcut-Hinweise.",
      },
      release: {
        tab: "Release-Plan",
        docTitle: "Public-Beta-Rollout-Checkliste",
        updated: "Startklar",
        tasks: [
          "Edge-Caches in Frankfurt, Tokio und Virginia aktivieren",
          "Migrationsleitfaden für Markdown & Notion veröffentlichen",
          "Webhook-p99-Latenz in den ersten 48 Stunden überwachen",
        ],
        citations: ["06:09 · SRE", "14:27 · Solutions", "21:15 · Security"],
        aiSummary: "Gestaffelter Rollout (10% → 50% → 100%) hält die Schreiblast stabil.",
      },
    },
    metricsEyebrow: "MESSBARE PRODUKTGESCHWINDIGKEIT",
    metrics: [
      { value: "40 ms", label: "Kaltstart & lokale Volltextsuche" },
      { value: "10K blocks", label: "Offline-CRDT-Kapazität pro Canvas" },
      { value: "3.2x", label: "Schnellere Spec-Freigabe mit Zitaten" },
      { value: "SOC 2 II", label: "Geprüfte Isolation & Zero-Retention-KI" },
    ],
    proofQuote:
      "„Noteweave hat vor unserem v3-Launch drei getrennte Dokument-Tools ersetzt. Jede Anforderung verweist direkt auf die exakte Gesprächsminute.“",
    proofAuthor: "— Maya Lin, VP of Product bei Fieldcraft Audio",
    featuresEyebrow: "FÜR KLARHEIT ENTWICKELT",
    featuresTitle: "Jeder Schritt von der Notiz bis zum fertigen Release.",
    pipelineSvgLabel: "Schema der dreistufigen Dokumenttransformation",
    features: {
      capture: {
        tag: "01 / ERFASSEN",
        title: "Notizen und Audio ohne Umwege",
        desc: "Legen Sie Aufnahmen, Markdown und Screenshots direkt auf einer Fläche ab.",
        inputLabel: "Audio & Rohnotizen",
        outputLabel: "Indexierte Papierblöcke",
      },
      synthesize: {
        tag: "02 / VERDICHTEN",
        title: "Nachprüfbare KI-Zitate per Klick",
        desc: "Jede Anforderung verweist direkt auf die exakte Interview-Stelle.",
        inputLabel: "14 Gesprächstranskripte",
        outputLabel: "Verifizierte Erkenntnisse",
      },
      ship: {
        tag: "03 / LIEFERN",
        title: "Synchronisierte Checklisten fürs Team",
        desc: "Verwandeln Sie abgestimmte Erkenntnisse direkt in abhakbare Aufgaben.",
        inputLabel: "Freigegebene Spec",
        outputLabel: "Linear & Jira Aufgaben",
      },
    },
    playgroundEyebrow: "BEFEHLSPALETTE & FUNKTIONEN",
    playgroundTitle: "Strukturierte Synthese mit einem Tastenbefehl.",
    playgroundSubtitle: "Testen Sie Slash-Befehle auf Papier ohne komplexes Prompting.",
    commandBarHint: "⌘K · Slash-Aktion wählen",
    slashActions: {
      summarize: {
        slash: "/summarize",
        label: "Kurzzusammenfassung",
        outputTitle: "Verdichtete Management-Übersicht",
        badge: "3 QUELLEN ZITIERT",
        lines: [
          "IndexedDB-Snapshots verhindern Datenverlust beim Tab-Wechsel [04:18]",
          "Inline-Shortcuts steigern die Palette-Nutzung auf 3,2x [08:14]",
          "Gestaffelter Rollout vermeidet Edge-Schreibspitzen [14:27]",
        ],
      },
      extract: {
        slash: "/extract-tasks",
        label: "Aufgaben extrahieren",
        outputTitle: "Sprint-Aufgabenliste",
        badge: "MIT LINEAR SYNCHRON",
        lines: [
          "[NW-402] CRDT-Schemaprüfung vor Hintergrund-Merge ergänzen",
          "[NW-408] ⌘K-Hinweis direkt neben Workspace-Tabs platzieren",
          "[NW-415] Edge-Caches in Frankfurt & Tokio vor Launch wärmen",
        ],
      },
      cite: {
        slash: "/cite-calls",
        label: "Gespräche zitieren",
        outputTitle: "Zeitgestempelte Kundenstimmen",
        badge: "AUDIO GEPRÜFT",
        lines: [
          "„Wir verlieren 20 Minuten pro Sprint beim Suchen alter Entscheidungen.“ — Call #04",
          "„Unter 50ms Offline-Suche wechselt mein Team morgen.“ — Call #09",
          "„Belegte Zitate beschleunigen jedes Architektur-Review.“ — Call #12",
        ],
      },
    },
    bentoCards: [
      {
        tag: "LOCAL-FIRST",
        title: "CRDT-Offline-Sync",
        desc: "Im Zug oder Flugzeug arbeiten; IndexedDB führt Änderungen sauber zusammen.",
      },
      {
        tag: "AUDIO-ANKER",
        title: "Exakte Zeitstempel",
        desc: "Ein Klick auf einen Satz springt direkt zur entsprechenden Audio-Sekunde.",
      },
      {
        tag: "ZITAT-GRAPH",
        title: "Belegte Herkunft",
        desc: "Jede Aussage zeigt Quellenanzahl und Originalzitat direkt inline.",
      },
      {
        tag: "TASTATUR",
        title: "Palette unter 50ms",
        desc: "Dokumente wechseln, Aufgaben extrahieren und zitieren ohne Maus.",
      },
      {
        tag: "DELIVERY",
        title: "Zwei-Wege-Sync",
        desc: "Status in Noteweave oder Linear abhaken – beide Seiten bleiben aktuell.",
      },
      {
        tag: "DATENSCHUTZ",
        title: "Zero-Retention-KI",
        desc: "Kundenaufnahmen trainieren keine Modelle und bleiben verschlüsselt.",
      },
    ],
    morphEyebrow: "VORHER & NACHHER",
    morphTitle: "Ersetzen Sie verstreute Threads durch zitierte Klarheit.",
    beforeLabel: "Vorher (Verstreute Docs)",
    afterLabel: "Mit Noteweave (Zitierte Klarheit)",
    beforeCards: [
      {
        source: "Slack #product-sync",
        snippet: "Hat jemand noch den Link zur Aufnahme vom Dienstag?",
        status: "Kontext fehlt",
      },
      {
        source: "Notiz v2-final",
        snippet: "Offline zuerst? Erst prüfen, ob sich das Schema geändert hat.",
        status: "Veraltet",
      },
      {
        source: "Tabelle Zeile 48",
        snippet: "Kunde wünscht schnellere Suche (ohne Zeitstempel/Owner)",
        status: "Ungeprüft",
      },
    ],
    afterSpec: {
      header: "VERIFIZIERTE SPEC · NW-3.0",
      badge: "14 CALLS VERKNÜPFT",
      title: "Spezifikation Offline-Sync & Befehlspalette",
      bullets: [
        "CRDT-Snapshots in IndexedDB vor jedem Hintergrund-Sync sichern",
        "Nicht-blockierender Hinweis nur bei Schema-Abweichung",
        "Lokaler Volltextindex unter 40ms über 10.000 Blöcke",
      ],
      citations: ["Call #04 · 04:18", "Call #11 · 19:05"],
    },
    pricingEyebrow: "TRANSPARENTE PREISE",
    pricingTitle: "Klein starten, im Tempo Ihres Teams skalieren.",
    billingAriaLabel: "Abrechnungszyklus",
    monthlyLabel: "Monatlich",
    annualLabel: "Jährlich",
    saveBadge: "20% sparen",
    perMonth: "/ Platz / Monat",
    selectedPlanLabel: "Plan ausgewählt",
    tiers: [
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: "0 €",
        annualPrice: "0 €",
        desc: "Für Solo-Maker und persönliche Produktnotizen.",
        bullets: [
          "Bis zu 250 Workspace-Dokumente",
          "50 KI-Synthesen pro Monat",
          "Vollständiger Markdown- & JSON-Export",
        ],
        cta: "Kostenlos starten",
      },
      {
        id: "pro",
        name: "Pro Team",
        monthlyPrice: "18 €",
        annualPrice: "14 €",
        desc: "Für schnelle Produkt-, Design- und Engineering-Teams.",
        bullets: [
          "Unbegrenzte geteilte Canvases & Verlauf",
          "Unbegrenzte zitierte KI-Synthesen",
          "Echtzeit-Kollaboration & Linear-Sync",
        ],
        cta: "Pro testen",
        highlighted: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyPrice: "38 €",
        annualPrice: "30 €",
        desc: "Dedizierte Isolation, SSO und Audit-Protokolle.",
        bullets: [
          "SAML SSO & SCIM-Provisioning",
          "Zero-Data-Retention KI-Garantie",
          "Dedizierter Solution Architect",
        ],
        cta: "Vertrieb kontaktieren",
      },
    ],
    faqEyebrow: "HÄUFIGE FRAGEN",
    faqTitle: "Antworten zu Architektur und Datenschutz.",
    faqs: [
      {
        q: "Wie löst Offline-CRDT-Sync gleichzeitige Bearbeitungen?",
        a: "Jeder Block führt eine kompakte kausale Vektoruhr in IndexedDB. Bei Wiederverbindung werden Absätze still zusammengeführt.",
      },
      {
        q: "Werden Kundeninterviews jemals für KI-Training verwendet?",
        a: "Niemals. In jedem Tarif gilt eine strikte Zero-Data-Retention-Vereinbarung.",
      },
      {
        q: "Wie genau sind die Audio-Zeitstempel?",
        a: "Wortgenaues Alignment verknüpft jede Aussage exakt auf die Millisekunde der Aufnahme.",
      },
      {
        q: "Können Notion-Bereiche und Markdown-Ordner importiert werden?",
        a: "Ja. Ziehen Sie einfach ein Notion-ZIP oder Markdown-Verzeichnis in Noteweave.",
      },
      {
        q: "Wie werden unterjährig hinzugefügte Plätze abgerechnet?",
        a: "Neue Plätze werden tagesgenau berechnet; ungenutzte Jahresplätze werden als Guthaben angerechnet.",
      },
    ],
    calloutEyebrow: "IN ZWEI MINUTEN STARTKLAR",
    calloutTitle: "Bringen Sie Ihre nächste Spec auf ruhigeres Papier.",
    calloutDesc: "Importieren Sie Markdown oder Transkripte und erhalten Sie direkt zitierte Specs.",
    calloutPrimary: "Workspace kostenlos starten",
    calloutSecondary: "Preise ansehen",
    footerCreed: "Ein Papier-Workspace für Produktteams, die Klarheit und Verlässlichkeit schätzen.",
    footerStatus: "Alle Systeme betriebsbereit · 99,98%",
    footerColumns: [
      {
        heading: "Produkt",
        links: ["Live-Sandbox", "Workflow", "⌘K Befehle", "Preise"],
      },
      {
        heading: "Architektur",
        links: ["CRDT Offline-Sync", "Zitat-Graph", "Vorher & Nachher", "FAQ"],
      },
      {
        heading: "Vertrauen",
        links: ["SOC 2 Typ II", "Zero-Retention-KI", "Markdown-Import", "Kontakt"],
      },
    ],
    footer: "Fiktive KI- & Produkt-Landingpage für Design Codex (ai-canvas-product).",
    versionTag: "NOTEWEAVE 3.0 · WARM PAPER BUILD",
  },
};
