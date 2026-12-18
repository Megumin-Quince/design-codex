import type { Locale, LocalizedRecord } from "@/i18n/config";

export type DropProductId = "icons" | "synth" | "zine";
export type LicenseTierId = "indie" | "studio";
export type VolumePreset = 25 | 100 | 500 | 2000;
export type CatalogCategory = "all" | "design" | "audio" | "shaders";

export interface CatalogDropItem {
  id: string;
  simId?: DropProductId;
  category: Exclude<CatalogCategory, "all">;
  accent: "yellow" | "mint" | "coral";
  name: string;
  formatTag: string;
  specs: string;
  price: number;
  salesBadge: string;
}

export interface NeoBrutalistCopy {
  navAriaLabel: string;
  navLinks: [string, string, string, string];
  navCta: string;
  crateLabel: string;
  crateToggleAria: string;
  crateDrawerTitle: string;
  crateEmpty: string;
  crateTotalLabel: string;
  crateClearCta: string;
  tickerItems: string[];
  sticker: string;
  headline: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  heroStamps: [string, string, string];
  simTitle: string;
  dropLabel: string;
  tierLabel: string;
  volumeLabel: string;
  volumeUnit: string;
  unitPriceLabel: string;
  grossLabel: string;
  payoutLabel: string;
  payoutGaugeKraftwerk: string;
  payoutGaugeFee: string;
  payoutVsLegacyPrefix: string;
  perMonthSuffix: string;
  buyDropCta: string;
  purchasedCta: string;
  drops: Record<
    DropProductId,
    {
      name: string;
      tag: string;
      indiePrice: number;
      studioPrice: number;
      assets: string;
    }
  >;
  tiers: Record<LicenseTierId, string>;
  catalogEyebrow: string;
  catalogTitle: string;
  catalogSubtitle: string;
  categories: Record<CatalogCategory, string>;
  addToCrate: string;
  inCrate: string;
  catalogItems: CatalogDropItem[];
  bentoEyebrow: string;
  bentoTitle: string;
  cards: [
    {
      badge: string;
      stat: string;
      title: string;
      desc: string;
      bg: "yellow" | "mint" | "coral" | "white";
    },
    {
      badge: string;
      stat: string;
      title: string;
      desc: string;
      bg: "yellow" | "mint" | "coral" | "white";
    },
    {
      badge: string;
      stat: string;
      title: string;
      desc: string;
      bg: "yellow" | "mint" | "coral" | "white";
    },
    {
      badge: string;
      stat: string;
      title: string;
      desc: string;
      bg: "yellow" | "mint" | "coral" | "white";
    },
  ];
  feeEyebrow: string;
  feeTitle: string;
  feeSubtitle: string;
  feePresetLabel: string;
  feeLegacyTitle: string;
  feeKraftwerkTitle: string;
  feeKeepLabel: string;
  feeCutLabel: string;
  feeSavingsTitle: string;
  feeAnnualLabel: string;
  quotesEyebrow: string;
  quotesTitle: string;
  quotes: {
    id: string;
    handle: string;
    role: string;
    city: string;
    metric: string;
    quote: string;
    bg: "yellow" | "mint" | "coral";
  }[];
  faqEyebrow: string;
  faqTitle: string;
  faqs: { id: string; q: string; a: string }[];
  closingSticker: string;
  closingTitle: string;
  closingDesc: string;
  closingCta: string;
  closingSecondaryCta: string;
  footerDesc: string;
  footerColumns: {
    heading: string;
    links: { label: string; href: string }[];
  }[];
  footerContrastTag: string;
  footerBottom: string;
}

export const NEO_BRUTALIST_COPY: LocalizedRecord<NeoBrutalistCopy> = {
  en: {
    navAriaLabel: "Store navigation",
    navLinks: ["Simulator", "Drops", "Manifesto", "FAQ"],
    navCta: "Start Selling",
    crateLabel: "CRATE",
    crateToggleAria: "Toggle crate summary",
    crateDrawerTitle: "ACTIVE CREATOR CRATE",
    crateEmpty: "Your crate is empty. Add any digital drop below or test a simulator purchase.",
    crateTotalLabel: "CRATE SUBTOTAL",
    crateClearCta: "CLEAR CRATE",
    tickerItems: [
      "95% CREATOR PAYOUT",
      "ZERO BLUR SHADOWS",
      "2PX EXPOSED INK GRID",
      "INSTANT GLOBAL SETTLEMENT",
      "5% FLAT PLATFORM FEE",
      "SWISS POSTER COMMERCE",
    ],
    sticker: "95% CREATOR PAYOUT · 5% FLAT FEE",
    headline: "SHIP DIGITAL DROPS WITH ZERO BLUR.",
    subtitle:
      "Exposed 2px ink borders, punchy Sunburst Yellow & Signal Mint blocks, and hard offset shadows that press down like mechanical keys.",
    primaryCta: "Launch Your Store",
    secondaryCta: "Explore Drops",
    heroStamps: ["0PX BLUR", "4PX HARD SHADOW", "140+ CURRENCIES"],
    simTitle: "INSTANT PAYOUT SIMULATOR",
    dropLabel: "1. SELECT DIGITAL DROP",
    tierLabel: "2. LICENSE TIER",
    volumeLabel: "3. MONTHLY SALES VOLUME",
    volumeUnit: "sales/mo",
    unitPriceLabel: "UNIT PRICE",
    grossLabel: "MONTHLY GROSS",
    payoutLabel: "YOU KEEP (95%)",
    payoutGaugeKraftwerk: "95% Creator Payout",
    payoutGaugeFee: "5% Flat Fee",
    payoutVsLegacyPrefix: "Extra kept vs 30% legacy cut:",
    perMonthSuffix: "/mo",
    buyDropCta: "TEST PURCHASE ACTION",
    purchasedCta: "ADDED TO CRATE!",
    drops: {
      icons: {
        name: "Swiss Grid Icon Pack",
        tag: "640 SVG",
        indiePrice: 28,
        studioPrice: 88,
        assets: "640 vector icons + Figma library",
      },
      synth: {
        name: "Analog Synth Patch Kit",
        tag: "WAV + MIDI",
        indiePrice: 40,
        studioPrice: 120,
        assets: "180 hardware stems + Ableton racks",
      },
      zine: {
        name: "Shader Art Zine Vol. 4",
        tag: "GLSL + PDF",
        indiePrice: 20,
        studioPrice: 60,
        assets: "148-page print PDF + 32 shaders",
      },
    },
    tiers: {
      indie: "Indie (1 Seat)",
      studio: "Studio (Team)",
    },
    catalogEyebrow: "DIGITAL DROP SHELF",
    catalogTitle: "Curated creator drops ready for instant checkout.",
    catalogSubtitle:
      "Filter by discipline and toggle items into your crate—watch the header counter react with crisp mechanical snap.",
    categories: {
      all: "All",
      design: "Design",
      audio: "Audio",
      shaders: "Shaders",
    },
    addToCrate: "Add to Crate",
    inCrate: "In Crate ✓",
    catalogItems: [
      {
        id: "icons",
        simId: "icons",
        category: "design",
        accent: "yellow",
        name: "Swiss Grid Icon Pack",
        formatTag: "640 SVG",
        specs: "2px uniform stroke · Figma + React TSX components",
        price: 28,
        salesBadge: "1,420 SOLD",
      },
      {
        id: "brutal-type",
        category: "design",
        accent: "coral",
        name: "Kinetik Poster Display Type",
        formatTag: "OTF + WOFF2",
        specs: "6 weights · Variable width axis · Extended Latin & CJK",
        price: 44,
        salesBadge: "860 SOLD",
      },
      {
        id: "synth",
        simId: "synth",
        category: "audio",
        accent: "mint",
        name: "Analog Synth Patch Kit",
        formatTag: "WAV + MIDI",
        specs: "180 hardware stems · 24-bit 96kHz · Ableton 12 racks",
        price: 40,
        salesBadge: "930 SOLD",
      },
      {
        id: "modular-drums",
        category: "audio",
        accent: "yellow",
        name: "Eurorack Percussion Vault",
        formatTag: "480 WAV",
        specs: "Tape-saturated transient hits · Octatrack ready chains",
        price: 32,
        salesBadge: "640 SOLD",
      },
      {
        id: "zine",
        simId: "zine",
        category: "shaders",
        accent: "coral",
        name: "Shader Art Zine Vol. 4",
        formatTag: "GLSL + PDF",
        specs: "148-page risograph layout + 32 interactive fragment files",
        price: 20,
        salesBadge: "2,110 SOLD",
      },
      {
        id: "raymarch-lab",
        category: "shaders",
        accent: "mint",
        name: "Raymarching SDF Field Lab",
        formatTag: "WGSL + GLSL",
        specs: "45 WebGPU compute kernels + Three.js post-pass nodes",
        price: 36,
        salesBadge: "510 SOLD",
      },
    ],
    bentoEyebrow: "POSTER SYSTEM ARCHITECTURE",
    bentoTitle: "Why makers ditch blurry SaaS templates.",
    cards: [
      {
        badge: "ZERO BLUR",
        stat: "4px 4px 0",
        title: "Hard Ink Offset Shadows",
        desc: "Every interactive control shifts +2px on click—tactile mechanical feedback you immediately feel.",
        bg: "yellow",
      },
      {
        badge: "INSTANT",
        stat: "95%",
        title: "Creator-First Economics",
        desc: "Transparent ledger breakdown with instant settlement across 140+ global currencies.",
        bg: "mint",
      },
      {
        badge: "SIGNAL POP",
        stat: "100%",
        title: "High-Energy Drop Urgency",
        desc: "Punch Coral banners and mono counter stamps highlight scarcity without manipulative popups.",
        bg: "coral",
      },
      {
        badge: "AAA CONTRAST",
        stat: "2px",
        title: "Unambiguous Swiss Structure",
        desc: "Stark #111111 ink lines frame archival cream cards with >= 7:1 contrast across every fill.",
        bg: "white",
      },
    ],
    feeEyebrow: "TRANSPARENT TAKE-HOME MATH",
    feeTitle: "Legacy 30% Cut vs. Kraftwerk 5% Flat.",
    feeSubtitle:
      "Select a monthly revenue benchmark to compare how much stays in your pocket versus legacy digital storefronts.",
    feePresetLabel: "MONTHLY GROSS BENCHMARK",
    feeLegacyTitle: "Legacy Marketplace (30% Cut)",
    feeKraftwerkTitle: "Kraftwerk Supply (5% Flat)",
    feeKeepLabel: "Creator Keeps",
    feeCutLabel: "Platform Cut",
    feeSavingsTitle: "EXTRA KEPT ON KRAFTWERK",
    feeAnnualLabel: "Annual creator upside",
    quotesEyebrow: "VERIFIED CREATOR DISPATCHES",
    quotesTitle: "Built for studios that refuse beige sameness.",
    quotes: [
      {
        id: "zurich",
        handle: "@HELVETICA_LAB",
        role: "Independent Type Studio",
        city: "Zurich, CH",
        metric: "+$4,200/MO SAVED",
        quote:
          "Switching our font drops from a 30% marketplace paid for an entire risograph print run in month one.",
        bg: "yellow",
      },
      {
        id: "tokyo",
        handle: "@KINETIC_SYNTH",
        role: "Modular Audio Collective",
        city: "Tokyo, JP",
        metric: "1,400+ PACKS SOLD",
        quote:
          "Buyers actually comment on how crisp the checkout feels. Zero sluggish modals, instant WAV zip delivery.",
        bg: "mint",
      },
      {
        id: "berlin",
        handle: "@GLSL_PRESS",
        role: "Creative Coding Zine",
        city: "Berlin, DE",
        metric: "95% INSTANT SPLIT",
        quote:
          "Hard 2px framing matches our zine aesthetic out of the box—no more fighting soft rounded SaaS cards.",
        bg: "coral",
      },
    ],
    faqEyebrow: "SPECIFICATIONS & FAQ",
    faqTitle: "Straight answers in 2px frames.",
    faqs: [
      {
        id: "payouts",
        q: "How does the 95% creator payout split work?",
        a: "Kraftwerk takes a flat 5% platform fee on every digital drop. Payouts settle directly to your linked bank or multi-currency account without hidden tier upgrades.",
      },
      {
        id: "delivery",
        q: "What file sizes and formats are supported?",
        a: "Upload vector kits, lossless 24-bit WAV bundles, Figma libraries, GLSL shader packs, or print-ready PDFs up to 25 GB per drop with signed CDN edge links.",
      },
      {
        id: "licensing",
        q: "Can I offer Indie and Studio seat licenses on one page?",
        a: "Yes. Every product supports multi-seat license matrices with automatic key generation and clean invoice PDFs for studio procurement teams.",
      },
      {
        id: "tax",
        q: "Who handles VAT and global sales tax compliance?",
        a: "Kraftwerk acts as merchant of record in 140+ jurisdictions, automatically calculating, collecting, and remitting VAT/GST so you ship creative work.",
      },
    ],
    closingSticker: "NO SUBSCRIPTION LOCK-IN",
    closingTitle: "READY TO MAKE SOMETHING UNMISTAKABLE?",
    closingDesc:
      "Launch your first digital drop in under four minutes with exposed Swiss geometry and 95% creator payouts.",
    closingCta: "Open Kraftwerk Drop",
    closingSecondaryCta: "Browse Drop Shelf",
    footerDesc:
      "Swiss Neo-Brutalist digital marketplace built for independent designers, audio engineers, and shader collectives.",
    footerColumns: [
      {
        heading: "Marketplace",
        links: [
          { label: "Digital Drops", href: "#catalog" },
          { label: "Payout Simulator", href: "#simulator" },
          { label: "Fee Comparison", href: "#fees" },
          { label: "Crate Checkout", href: "#catalog" },
        ],
      },
      {
        heading: "Creator Specs",
        links: [
          { label: "License Tiers", href: "#simulator" },
          { label: "95% Instant Split", href: "#fees" },
          { label: "Creator Dispatches", href: "#quotes" },
          { label: "Drop FAQ", href: "#faq" },
        ],
      },
      {
        heading: "Codex Tokens",
        links: [
          { label: "2px Ink Borders", href: "#bento" },
          { label: "4px Hard Shadows", href: "#bento" },
          { label: "Sunburst & Mint", href: "#bento" },
          { label: "Mechanical Press", href: "#simulator" },
        ],
      },
    ],
    footerContrastTag: "CONTRAST >= 7:1 · 2PX GRID",
    footerBottom: "Fictional neo-brutalist showcase for Design Codex (neo-brutalist).",
  },
  "zh-CN": {
    navAriaLabel: "商店导航",
    navLinks: ["收益模拟", "数字发售", "设计宣言", "常见问题"],
    navCta: "立即开店",
    crateLabel: "手提箱",
    crateToggleAria: "展开手提箱清单",
    crateDrawerTitle: "当前手提箱商品",
    crateEmpty: "手提箱还是空的，点击下方任意商品或模拟器按钮即可加入。",
    crateTotalLabel: "商品小计",
    crateClearCta: "清空手提箱",
    tickerItems: [
      "95% 创作者分成",
      "零模糊硬偏移投影",
      "2PX 纯黑露骨网格",
      "全球多币种实时结算",
      "仅收 5% 固定费率",
      "瑞士海报级数字商店",
    ],
    sticker: "95% 创作者分成 · 5% 固定费率",
    headline: "告别朦胧模糊，用硬核撞色卖爆数字作品。",
    subtitle:
      "锐利 2px 纯黑描边、亮黄与薄荷绿大色块碰撞、零模糊硬投影与实体按键下沉反馈——专为独立创作者市集与潮流发售打造。",
    primaryCta: "发布你的作品",
    secondaryCta: "浏览热门发售",
    heroStamps: ["0PX 模糊", "4PX 硬投影", "140+ 结算币种"],
    simTitle: "实时收益计算器",
    dropLabel: "1. 选择数字商品",
    tierLabel: "2. 授权版本",
    volumeLabel: "3. 预估月销量",
    volumeUnit: "份/月",
    unitPriceLabel: "单价",
    grossLabel: "月度总流水",
    payoutLabel: "创作者实得 (95%)",
    payoutGaugeKraftwerk: "创作者实得 95%",
    payoutGaugeFee: "固定平台费 5%",
    payoutVsLegacyPrefix: "相比 30% 传统平台多赚：",
    perMonthSuffix: "/月",
    buyDropCta: "测试点击购买反馈",
    purchasedCta: "已加入手提箱!",
    drops: {
      icons: {
        name: "瑞士网格矢量图标库",
        tag: "640 SVG",
        indiePrice: 28,
        studioPrice: 88,
        assets: "640 枚开源矢量图标 + Figma 组件",
      },
      synth: {
        name: "模拟合成器采样套件",
        tag: "WAV + MIDI",
        indiePrice: 40,
        studioPrice: 120,
        assets: "180 组硬件采样工程与音色包",
      },
      zine: {
        name: "着色器艺术电子刊 #04",
        tag: "GLSL + PDF",
        indiePrice: 20,
        studioPrice: 60,
        assets: "148 页精排版杂志 + 32 份源码",
      },
    },
    tiers: {
      indie: "个人版 (1 席)",
      studio: "工作室版 (团队)",
    },
    catalogEyebrow: "数字作品货架",
    catalogTitle: "精选数字作品，即点即入箱结账。",
    catalogSubtitle:
      "按品类筛选作品并切换加入手提箱——观察顶部计数器随之弹跳更新。",
    categories: {
      all: "全部",
      design: "设计",
      audio: "音频",
      shaders: "着色器",
    },
    addToCrate: "加入手提箱",
    inCrate: "已在箱中 ✓",
    catalogItems: [
      {
        id: "icons",
        simId: "icons",
        category: "design",
        accent: "yellow",
        name: "瑞士网格矢量图标库",
        formatTag: "640 SVG",
        specs: "2px 统一描边 · Figma 与 React TSX 组件",
        price: 28,
        salesBadge: "已售 1,420",
      },
      {
        id: "brutal-type",
        category: "design",
        accent: "coral",
        name: "Kinetik 海报展示字体",
        formatTag: "OTF + WOFF2",
        specs: "6 字重 · 可变字宽轴 · 支持拉丁与扩展字符",
        price: 44,
        salesBadge: "已售 860",
      },
      {
        id: "synth",
        simId: "synth",
        category: "audio",
        accent: "mint",
        name: "模拟合成器采样套件",
        formatTag: "WAV + MIDI",
        specs: "180 组硬件分轨 · 24-bit 96kHz · Ableton 机架",
        price: 40,
        salesBadge: "已售 930",
      },
      {
        id: "modular-drums",
        category: "audio",
        accent: "yellow",
        name: "Eurorack 模块打击乐库",
        formatTag: "480 WAV",
        specs: "磁带饱和瞬态采样 · 适配 Octatrack 切片链",
        price: 32,
        salesBadge: "已售 640",
      },
      {
        id: "zine",
        simId: "zine",
        category: "shaders",
        accent: "coral",
        name: "着色器艺术电子刊 #04",
        formatTag: "GLSL + PDF",
        specs: "148 页孔版印刷排版 + 32 组交互式片元源码",
        price: 20,
        salesBadge: "已售 2,110",
      },
      {
        id: "raymarch-lab",
        category: "shaders",
        accent: "mint",
        name: "光线步进 SDF 实验场",
        formatTag: "WGSL + GLSL",
        specs: "45 个 WebGPU 计算内核 + Three.js 后处理节点",
        price: 36,
        salesBadge: "已售 510",
      },
    ],
    bentoEyebrow: "海报级系统架构",
    bentoTitle: "为什么创作者偏爱新野兽派高对比风。",
    cards: [
      {
        badge: "零模糊",
        stat: "4px 4px 0",
        title: "纯黑硬偏移立体阴影",
        desc: "点击按钮瞬间按压下沉 +2px，自带机械键盘般的实体确定感。",
        bg: "yellow",
      },
      {
        badge: "高分成",
        stat: "95%",
        title: "直白透明的创作者账单",
        desc: "拒绝晦涩暗箱抽成，支持全球 140+ 币种即时收款结算。",
        bg: "mint",
      },
      {
        badge: "强张力",
        stat: "100%",
        title: "醒目的发售紧迫感",
        desc: "活力珊瑚色色块与等宽销量印章自然突出稀缺发售，不用烦人弹窗。",
        bg: "coral",
      },
      {
        badge: "高对比",
        stat: "2px",
        title: "一眼难忘的海报构图",
        desc: "#111111 黑框线框住奶白与明黄大色块，全色块均保持 >= 7:1 极高对比。",
        bg: "white",
      },
    ],
    feeEyebrow: "透明到手账目对比",
    feeTitle: "传统平台 30% 抽成 vs. Kraftwerk 5% 封顶。",
    feeSubtitle:
      "选择月度流水基准，直观对比创作者真实留存金额与传统数字商店抽成差异。",
    feePresetLabel: "月度总流水基准",
    feeLegacyTitle: "传统数字市场 (抽成 30%)",
    feeKraftwerkTitle: "Kraftwerk Supply (固定 5%)",
    feeKeepLabel: "创作者留存",
    feeCutLabel: "平台抽成",
    feeSavingsTitle: "使用 KRAFTWERK 每月多留存",
    feeAnnualLabel: "全年累计增收",
    quotesEyebrow: "创作者真实回响",
    quotesTitle: "为拒绝千篇一律米色模板的工作室而生。",
    quotes: [
      {
        id: "zurich",
        handle: "@HELVETICA_LAB",
        role: "独立字体工作室",
        city: "苏黎世",
        metric: "每月多留 $4,200",
        quote:
          "把字体包从抽成 30% 的老平台迁过来，第一个月省下的手续费就够印完整套实体孔版画刊。",
        bg: "yellow",
      },
      {
        id: "tokyo",
        handle: "@KINETIC_SYNTH",
        role: "模块化音频团队",
        city: "东京",
        metric: "累计售出 1,400+ 套",
        quote:
          "买过采样包的制作人都夸结账页面利落爽快，没有拖泥带水的弹窗，点完秒下 WAV 压缩包。",
        bg: "mint",
      },
      {
        id: "berlin",
        handle: "@GLSL_PRESS",
        role: "创意编程出版社",
        city: "柏林",
        metric: "95% 即时分账",
        quote:
          "2px 黑框天然契合我们的纸本电子刊气质，再也不用和圆角模糊的通用 SaaS 卡片较劲了。",
        bg: "coral",
      },
    ],
    faqEyebrow: "规格答疑",
    faqTitle: "明快直白的 2px 问答抽屉。",
    faqs: [
      {
        id: "payouts",
        q: "95% 创作者分成如何结算到账？",
        a: "Kraftwerk 对每笔数字作品仅收取 5% 固定费率，剩余 95% 直接结算至您绑定的本地银行或多币种账户，绝无隐形升级月费。",
      },
      {
        id: "delivery",
        q: "支持哪些文件格式与单品体积上限？",
        a: "支持矢量套件、24-bit 无损 WAV 工程、Figma 组件库、GLSL 着色器源码或印刷级 PDF，单品最高支持 25 GB 签名边缘加速分发。",
      },
      {
        id: "licensing",
        q: "可以在同一商品页提供个人版与团队版授权吗？",
        a: "可以。每件作品均内置多席位授权矩阵，自动签发序列密钥并生成可供企业采购报销的规范发票 PDF。",
      },
      {
        id: "tax",
        q: "全球增值税 (VAT/GST) 合规由谁处理？",
        a: "Kraftwerk 作为全球 140+ 司法辖区的名义商户自动计算、代扣并申报 VAT 与销售税，您只需专注创作发售。",
      },
    ],
    closingSticker: "无月租订阅捆绑",
    closingTitle: "准备好打造辨识度拉满的潮流页面了吗？",
    closingDesc:
      "4 分钟上线你的首个数字作品发售页，尽享瑞士露骨几何排版与 95% 创作者直达分成。",
    closingCta: "开启 Kraftwerk 发售",
    closingSecondaryCta: "浏览作品货架",
    footerDesc:
      "专为独立设计师、音频工程师与着色器团队打造的新野兽派数字作品市集。",
    footerColumns: [
      {
        heading: "数字市集",
        links: [
          { label: "精选作品货架", href: "#catalog" },
          { label: "实时收益计算器", href: "#simulator" },
          { label: "费率留存对比", href: "#fees" },
          { label: "手提箱结账", href: "#catalog" },
        ],
      },
      {
        heading: "创作者规范",
        links: [
          { label: "授权版本矩阵", href: "#simulator" },
          { label: "95% 即时分账", href: "#fees" },
          { label: "工作室案例", href: "#quotes" },
          { label: "常见问题", href: "#faq" },
        ],
      },
      {
        heading: "设计令牌",
        links: [
          { label: "2px 纯黑描边", href: "#bento" },
          { label: "4px 硬偏移阴影", href: "#bento" },
          { label: "亮黄与薄荷撞色", href: "#bento" },
          { label: "机械按键反馈", href: "#simulator" },
        ],
      },
    ],
    footerContrastTag: "对比度 >= 7:1 · 2PX 网格",
    footerBottom: "Design Codex 原创虚构新野兽派潮流展示页（neo-brutalist 规范实现）。",
  },
  "zh-TW": {
    navAriaLabel: "商店導覽",
    navLinks: ["收益模擬", "數位發售", "設計宣言", "常見問題"],
    navCta: "立即開店",
    crateLabel: "手提箱",
    crateToggleAria: "展開手提箱清單",
    crateDrawerTitle: "目前手提箱商品",
    crateEmpty: "手提箱還是空的，點擊下方任意商品或模擬器按鈕即可加入。",
    crateTotalLabel: "商品小計",
    crateClearCta: "清空手提箱",
    tickerItems: [
      "95% 創作者分潤",
      "零模糊硬偏移陰影",
      "2PX 純黑露骨網格",
      "全球多幣別即時結算",
      "僅收 5% 固定費率",
      "瑞士海報級數位商店",
    ],
    sticker: "95% 創作者分潤 · 5% 固定費率",
    headline: "告別朦朧模糊，用硬核撞色賣爆數位作品。",
    subtitle:
      "銳利 2px 純黑描邊、亮黃與薄荷綠大色塊碰撞、零模糊硬陰影與實體按鍵下沉回饋——專為獨立創作者市集與潮流發售打造。",
    primaryCta: "發布你的作品",
    secondaryCta: "瀏覽熱門發售",
    heroStamps: ["0PX 模糊", "4PX 硬陰影", "140+ 結算幣別"],
    simTitle: "即時收益計算器",
    dropLabel: "1. 選擇數位商品",
    tierLabel: "2. 授權版本",
    volumeLabel: "3. 預估月銷量",
    volumeUnit: "份/月",
    unitPriceLabel: "單價",
    grossLabel: "月度總流水",
    payoutLabel: "創作者實得 (95%)",
    payoutGaugeKraftwerk: "創作者實得 95%",
    payoutGaugeFee: "固定平台費 5%",
    payoutVsLegacyPrefix: "相較 30% 傳統平台多賺：",
    perMonthSuffix: "/月",
    buyDropCta: "測試點擊購買回饋",
    purchasedCta: "已加入手提箱!",
    drops: {
      icons: {
        name: "瑞士網格向量圖示庫",
        tag: "640 SVG",
        indiePrice: 28,
        studioPrice: 88,
        assets: "640 枚向量圖示 + Figma 元件庫",
      },
      synth: {
        name: "類比合成器取樣套件",
        tag: "WAV + MIDI",
        indiePrice: 40,
        studioPrice: 120,
        assets: "180 組硬體取樣音色包",
      },
      zine: {
        name: "著色器藝術電子刊 #04",
        tag: "GLSL + PDF",
        indiePrice: 20,
        studioPrice: 60,
        assets: "148 頁雜誌 PDF + 32 份原始碼",
      },
    },
    tiers: {
      indie: "個人版 (1 席)",
      studio: "工作室版 (團隊)",
    },
    catalogEyebrow: "數位作品貨架",
    catalogTitle: "精選數位作品，即點即入箱結帳。",
    catalogSubtitle:
      "依領域篩選作品並切換加入手提箱——觀察頂部計數器隨之彈跳更新。",
    categories: {
      all: "全部",
      design: "設計",
      audio: "音訊",
      shaders: "著色器",
    },
    addToCrate: "加入手提箱",
    inCrate: "已在箱中 ✓",
    catalogItems: [
      {
        id: "icons",
        simId: "icons",
        category: "design",
        accent: "yellow",
        name: "瑞士網格向量圖示庫",
        formatTag: "640 SVG",
        specs: "2px 統一描邊 · Figma 與 React TSX 元件",
        price: 28,
        salesBadge: "已售 1,420",
      },
      {
        id: "brutal-type",
        category: "design",
        accent: "coral",
        name: "Kinetik 海報展示字體",
        formatTag: "OTF + WOFF2",
        specs: "6 字重 · 可變字寬軸 · 支援拉丁與擴充字元",
        price: 44,
        salesBadge: "已售 860",
      },
      {
        id: "synth",
        simId: "synth",
        category: "audio",
        accent: "mint",
        name: "類比合成器取樣套件",
        formatTag: "WAV + MIDI",
        specs: "180 組硬體分軌 · 24-bit 96kHz · Ableton 機架",
        price: 40,
        salesBadge: "已售 930",
      },
      {
        id: "modular-drums",
        category: "audio",
        accent: "yellow",
        name: "Eurorack 模組打擊樂庫",
        formatTag: "480 WAV",
        specs: "磁帶飽和瞬態取樣 · 支援 Octatrack 切片鏈",
        price: 32,
        salesBadge: "已售 640",
      },
      {
        id: "zine",
        simId: "zine",
        category: "shaders",
        accent: "coral",
        name: "著色器藝術電子刊 #04",
        formatTag: "GLSL + PDF",
        specs: "148 頁孔版印刷排版 + 32 組互動式片元原始碼",
        price: 20,
        salesBadge: "已售 2,110",
      },
      {
        id: "raymarch-lab",
        category: "shaders",
        accent: "mint",
        name: "光線步進 SDF 實驗場",
        formatTag: "WGSL + GLSL",
        specs: "45 個 WebGPU 計算核心 + Three.js 後處理節點",
        price: 36,
        salesBadge: "已售 510",
      },
    ],
    bentoEyebrow: "海報級系統架構",
    bentoTitle: "為什麼創作者偏愛新野獸派高對比風。",
    cards: [
      {
        badge: "零模糊",
        stat: "4px 4px 0",
        title: "純黑硬偏移立體陰影",
        desc: "點擊按鈕瞬間下沉 +2px，自帶機械鍵盤般的實體確認感。",
        bg: "yellow",
      },
      {
        badge: "高分潤",
        stat: "95%",
        title: "直白透明的創作者帳單",
        desc: "拒絕晦澀抽成，支援全球 140+ 幣別即時收款結算。",
        bg: "mint",
      },
      {
        badge: "強張力",
        stat: "100%",
        title: "醒目的發售緊迫感",
        desc: "活力珊瑚色色塊與等寬銷量印章自然突顯稀缺發售，不靠煩人彈窗。",
        bg: "coral",
      },
      {
        badge: "高對比",
        stat: "2px",
        title: "一眼難忘的海報構圖",
        desc: "#111111 黑框線鎖住奶白與明黃大色塊，全色塊皆維持 >= 7:1 高對比。",
        bg: "white",
      },
    ],
    feeEyebrow: "透明到手帳目對比",
    feeTitle: "傳統平台 30% 抽成 vs. Kraftwerk 5% 封頂。",
    feeSubtitle:
      "選擇月度流水基準，直觀對比創作者實際留存金額與傳統數位商店抽成差異。",
    feePresetLabel: "月度總流水基準",
    feeLegacyTitle: "傳統數位市場 (抽成 30%)",
    feeKraftwerkTitle: "Kraftwerk Supply (固定 5%)",
    feeKeepLabel: "創作者留存",
    feeCutLabel: "平台抽成",
    feeSavingsTitle: "使用 KRAFTWERK 每月多留存",
    feeAnnualLabel: "全年累計增收",
    quotesEyebrow: "創作者真實回饋",
    quotesTitle: "為拒絕千篇一律米色範本的工作室而生。",
    quotes: [
      {
        id: "zurich",
        handle: "@HELVETICA_LAB",
        role: "獨立字體工作室",
        city: "蘇黎世",
        metric: "每月多留 $4,200",
        quote:
          "把字體包從抽成 30% 的老平台遷過來，第一個月省下的手續費就夠印完整套實體孔版畫刊。",
        bg: "yellow",
      },
      {
        id: "tokyo",
        handle: "@KINETIC_SYNTH",
        role: "模組化音訊團隊",
        city: "東京",
        metric: "累計售出 1,400+ 套",
        quote:
          "買過取樣包的製作人都誇結帳頁面俐落爽快，沒有拖泥帶水的彈窗，點完秒下 WAV 壓縮檔。",
        bg: "mint",
      },
      {
        id: "berlin",
        handle: "@GLSL_PRESS",
        role: "創意程式出版社",
        city: "柏林",
        metric: "95% 即時分帳",
        quote:
          "2px 黑框天然契合我們的紙本電子刊氣質，再也不用跟圓角模糊的通用 SaaS 卡片較勁了。",
        bg: "coral",
      },
    ],
    faqEyebrow: "規格問答",
    faqTitle: "明快直白的 2px 問答抽屜。",
    faqs: [
      {
        id: "payouts",
        q: "95% 創作者分潤如何結算入帳？",
        a: "Kraftwerk 對每筆數位作品僅收取 5% 固定費率，其餘 95% 直接結算至您綁定的本地銀行或多幣別帳戶，絕無隱藏升級月費。",
      },
      {
        id: "delivery",
        q: "支援哪些檔案格式與單品容量上限？",
        a: "支援向量套件、24-bit 無損 WAV 工程、Figma 元件庫、GLSL 著色器原始碼或印刷級 PDF，單品最高支援 25 GB 簽名邊緣加速分發。",
      },
      {
        id: "licensing",
        q: "可以在同一商品頁提供個人版與團隊版授權嗎？",
        a: "可以。每件作品皆內建多席位授權矩陣，自動簽發序號金鑰並產生可供企業採購報銷的規範發票 PDF。",
      },
      {
        id: "tax",
        q: "全球加值稅 (VAT/GST) 合規由誰處理？",
        a: "Kraftwerk 作為全球 140+ 司法轄區的名義商戶自動計算、代扣並申報 VAT 與銷售稅，您只需專注創作發售。",
      },
    ],
    closingSticker: "無月租訂閱綁約",
    closingTitle: "準備好打造辨識度滿點的潮流頁面了嗎？",
    closingDesc:
      "4 分鐘上線你的首個數位作品發售頁，盡享瑞士露骨幾何排版與 95% 創作者直達分潤。",
    closingCta: "開啟 Kraftwerk 發售",
    closingSecondaryCta: "瀏覽作品貨架",
    footerDesc:
      "專為獨立設計師、音訊工程師與著色器團隊打造的新野獸派數位作品市集。",
    footerColumns: [
      {
        heading: "數位市集",
        links: [
          { label: "精選作品貨架", href: "#catalog" },
          { label: "即時收益計算器", href: "#simulator" },
          { label: "費率留存對比", href: "#fees" },
          { label: "手提箱結帳", href: "#catalog" },
        ],
      },
      {
        heading: "創作者規範",
        links: [
          { label: "授權版本矩陣", href: "#simulator" },
          { label: "95% 即時分帳", href: "#fees" },
          { label: "工作室案例", href: "#quotes" },
          { label: "常見問題", href: "#faq" },
        ],
      },
      {
        heading: "設計權杖",
        links: [
          { label: "2px 純黑描邊", href: "#bento" },
          { label: "4px 硬偏移陰影", href: "#bento" },
          { label: "亮黃與薄荷撞色", href: "#bento" },
          { label: "機械按鍵回饋", href: "#simulator" },
        ],
      },
    ],
    footerContrastTag: "對比度 >= 7:1 · 2PX 網格",
    footerBottom: "Design Codex 原創虛構新野獸派潮流展示頁（neo-brutalist 規範實作）。",
  },
  ja: {
    navAriaLabel: "ストアナビゲーション",
    navLinks: ["収益試算", "ドロップ", "マニフェスト", "FAQ"],
    navCta: "出品する",
    crateLabel: "クレート",
    crateToggleAria: "クレートの中身を表示",
    crateDrawerTitle: "選択中のクレート",
    crateEmpty: "クレートは空です。下の商品またはシミュレーターから追加してください。",
    crateTotalLabel: "小計",
    crateClearCta: "空にする",
    tickerItems: [
      "95% クリエイター還元",
      "ぼかしゼロ・ハードシャドウ",
      "2PX 黒枠ポスター構造",
      "140通貨以上の即時決済",
      "手数料一律 5%",
      "スイスグリッド・コマース",
    ],
    sticker: "95% クリエイター還元 · 手数料一律 5%",
    headline: "ぼかしゼロでデジタル作品を売ろう。",
    subtitle:
      "くっきりとした 2px 黒枠線、サンバーストイエロー＆ミントの大胆な配色、押し心地のあるハードシャドウ。",
    primaryCta: "ストアを開設",
    secondaryCta: "ドロップを見る",
    heroStamps: ["0PX ブラー", "4PX ハード影", "140+ 通貨対応"],
    simTitle: "リアルタイム収益シミュレーター",
    dropLabel: "1. デジタル商品を選択",
    tierLabel: "2. ライセンス",
    volumeLabel: "3. 月間販売数",
    volumeUnit: "件/月",
    unitPriceLabel: "単価",
    grossLabel: "月間総売上",
    payoutLabel: "手取り額 (95%)",
    payoutGaugeKraftwerk: "クリエイター手取り 95%",
    payoutGaugeFee: "一律手数料 5%",
    payoutVsLegacyPrefix: "従来の30%手数料比の増収：",
    perMonthSuffix: "/月",
    buyDropCta: "購入ボタンを試す",
    purchasedCta: "クレートに追加完了!",
    drops: {
      icons: {
        name: "スイスグリッドアイコン集",
        tag: "640 SVG",
        indiePrice: 28,
        studioPrice: 88,
        assets: "640 ベクターアイコン + Figma データ",
      },
      synth: {
        name: "アナログシンセ音色キット",
        tag: "WAV + MIDI",
        indiePrice: 40,
        studioPrice: 120,
        assets: "180 ハード録音素材 + ラック",
      },
      zine: {
        name: "シェーダーアート Zine Vol.4",
        tag: "GLSL + PDF",
        indiePrice: 20,
        studioPrice: 60,
        assets: "148 ページ PDF + 32 ソース",
      },
    },
    tiers: {
      indie: "Indie (個人)",
      studio: "Studio (チーム)",
    },
    catalogEyebrow: "デジタルドロップ棚",
    catalogTitle: "厳選クリエイター作品を即座にクレートへ。",
    catalogSubtitle:
      "カテゴリで絞り込み、ボタン1つで追加——ヘッダーのカウンターが心地よく反応します。",
    categories: {
      all: "すべて",
      design: "デザイン",
      audio: "オーディオ",
      shaders: "シェーダー",
    },
    addToCrate: "クレートに追加",
    inCrate: "追加済み ✓",
    catalogItems: [
      {
        id: "icons",
        simId: "icons",
        category: "design",
        accent: "yellow",
        name: "スイスグリッドアイコン集",
        formatTag: "640 SVG",
        specs: "2px 統一ストローク · Figma + React TSX 同梱",
        price: 28,
        salesBadge: "1,420 売上",
      },
      {
        id: "brutal-type",
        category: "design",
        accent: "coral",
        name: "Kinetik ポスター書体",
        formatTag: "OTF + WOFF2",
        specs: "6ウェイト · 可変横幅軸 · 拡張ラテン文字対応",
        price: 44,
        salesBadge: "860 売上",
      },
      {
        id: "synth",
        simId: "synth",
        category: "audio",
        accent: "mint",
        name: "アナログシンセ音色キット",
        formatTag: "WAV + MIDI",
        specs: "180 録音ステム · 24-bit 96kHz · Ableton ラック",
        price: 40,
        salesBadge: "930 売上",
      },
      {
        id: "modular-drums",
        category: "audio",
        accent: "yellow",
        name: "Eurorack ドラム音源集",
        formatTag: "480 WAV",
        specs: "テープ飽和パーカッション · Octatrack チェーン付",
        price: 32,
        salesBadge: "640 売上",
      },
      {
        id: "zine",
        simId: "zine",
        category: "shaders",
        accent: "coral",
        name: "シェーダーアート Zine Vol.4",
        formatTag: "GLSL + PDF",
        specs: "148ページ リソグラフ風組版 + 32 フラグメントコード",
        price: 20,
        salesBadge: "2,110 売上",
      },
      {
        id: "raymarch-lab",
        category: "shaders",
        accent: "mint",
        name: "レイマーチング SDF 実験集",
        formatTag: "WGSL + GLSL",
        specs: "45 WebGPU コンピュートカーネル + Three.js ノード",
        price: 36,
        salesBadge: "510 売上",
      },
    ],
    bentoEyebrow: "ポスター設計アーキテクチャ",
    bentoTitle: "クリエイターがネオブルータリズムを選ぶ理由。",
    cards: [
      {
        badge: "NO BLUR",
        stat: "4px 4px 0",
        title: "くっきりしたハードシャドウ",
        desc: "クリック時に +2px 沈み込む、メカニカルキーのような触覚フィードバック。",
        bg: "yellow",
      },
      {
        badge: "即時決済",
        stat: "95%",
        title: "クリエイター最優先の分配",
        desc: "140 通貨以上に対応した明快なリアルタイム分配。",
        bg: "mint",
      },
      {
        badge: "高視認性",
        stat: "100%",
        title: "熱量のある限定ドロップ演出",
        desc: "コーラルのアクセントとモノスペース数字が煩わしいポップアップなしで注目を引きます。",
        bg: "coral",
      },
      {
        badge: "高コントラスト",
        stat: "2px",
        title: "記憶に残るポスター構成",
        desc: "#111111 の太線が紙面のような情報ブロックを力強く整理し、コントラスト比 7:1 以上を維持。",
        bg: "white",
      },
    ],
    feeEyebrow: "明確な手取り比較",
    feeTitle: "従来の 30% 手数料 vs. Kraftwerk 一律 5%。",
    feeSubtitle:
      "月間売上の目安を選んで、従来型マーケットプレイスとの手取り差額を確認しましょう。",
    feePresetLabel: "月間総売上ベンチマーク",
    feeLegacyTitle: "従来プラットフォーム (手数料 30%)",
    feeKraftwerkTitle: "Kraftwerk Supply (一律 5%)",
    feeKeepLabel: "クリエイター手取り",
    feeCutLabel: "プラットフォーム手数料",
    feeSavingsTitle: "KRAFTWERK なら毎月これだけ増える",
    feeAnnualLabel: "年間手取り増加額",
    quotesEyebrow: "クリエイターの声",
    quotesTitle: "無難なテンプレートを拒むスタジオのために。",
    quotes: [
      {
        id: "zurich",
        handle: "@HELVETICA_LAB",
        role: "独立タイプファウンドリ",
        city: "チューリッヒ",
        metric: "月 +$4,200 節約",
        quote:
          "手数料30%の市場から移行した初月だけで、リソグラフ印刷Zine一刷分の制作費が浮きました。",
        bg: "yellow",
      },
      {
        id: "tokyo",
        handle: "@KINETIC_SYNTH",
        role: "モジュラー音源チーム",
        city: "東京",
        metric: "1,400+ パック販売",
        quote:
          "購入者から決済の軽快さをよく褒められます。余計なモーダルがなく即 WAV をダウンロードできます。",
        bg: "mint",
      },
      {
        id: "berlin",
        handle: "@GLSL_PRESS",
        role: "クリエイティブ・コーディング誌",
        city: "ベルリン",
        metric: "95% 即時分配",
        quote:
          "2px の黒い枠線が自分たちのZineの世界観と完璧に一致し、ぼんやりしたSaaSカードと戦わずに済みます。",
        bg: "coral",
      },
    ],
    faqEyebrow: "仕様と FAQ",
    faqTitle: "2px フレームで答える疑問集。",
    faqs: [
      {
        id: "payouts",
        q: "95% のクリエイター分配はどのように支払われますか？",
        a: "Kraftwerk は一律 5% のプラットフォーム手数料のみをいただき、残り 95% を連携口座またはマルチカレンシー口座へ直接入金します。",
      },
      {
        id: "delivery",
        q: "対応しているファイル形式やサイズ上限は？",
        a: "ベクター素材、24-bit WAV、Figma データ、GLSL シェーダー、印刷用 PDF など 1 ドロップ最大 25 GB まで署名付き CDN 経由で高速配信します。",
      },
      {
        id: "licensing",
        q: "個人用とスタジオ用ライセンスを同時に販売できますか？",
        a: "はい。1つの商品ページに複数シート数の価格表を設定でき、ライセンスキー発行と法人向け請求書 PDF 作成も自動で行われます。",
      },
      {
        id: "tax",
        q: "各国の消費税や VAT の処理はどうなりますか？",
        a: "Kraftwerk が 140 以上の法域で Merchant of Record として税計算・徴収・納付を代行するため、制作に集中できます。",
      },
    ],
    closingSticker: "月額固定費ゼロ",
    closingTitle: "埋もれないデジタルストアを作ろう。",
    closingDesc:
      "スイスグリッドの構造美と 95% 還元で、4 分以内に最初のデジタルドロップを公開できます。",
    closingCta: "Kraftwerk を開く",
    closingSecondaryCta: "ドロップ棚を見る",
    footerDesc:
      "独立デザイナー、サウンドエンジニア、シェーダー表現者のためのネオブルータリズム・デジタルストア。",
    footerColumns: [
      {
        heading: "マーケット",
        links: [
          { label: "ドロップ一覧", href: "#catalog" },
          { label: "収益シミュレーター", href: "#simulator" },
          { label: "手数料比較", href: "#fees" },
          { label: "クレート決済", href: "#catalog" },
        ],
      },
      {
        heading: "クリエイター仕様",
        links: [
          { label: "ライセンス階層", href: "#simulator" },
          { label: "95% 即時分配", href: "#fees" },
          { label: "スタジオの声", href: "#quotes" },
          { label: "よくある質問", href: "#faq" },
        ],
      },
      {
        heading: "デザイン基準",
        links: [
          { label: "2px インク境界", href: "#bento" },
          { label: "4px ハードシャドウ", href: "#bento" },
          { label: "イエロー＆ミント配色", href: "#bento" },
          { label: "メカニカル押下感", href: "#simulator" },
        ],
      },
    ],
    footerContrastTag: "コントラスト >= 7:1 · 2PX 枠線",
    footerBottom: "Design Codex 向け架空ネオブルータリズム展示（neo-brutalist）。",
  },
  ko: {
    navAriaLabel: "스토어 내비게이션",
    navLinks: ["수익 시뮬레이터", "디지털 드롭", "매니페스토", "FAQ"],
    navCta: "판매 시작",
    crateLabel: "크레이트",
    crateToggleAria: "크레이트 장바구니 열기",
    crateDrawerTitle: "담긴 크레이트 목록",
    crateEmpty: "크레이트가 비어 있습니다. 아래 상품이나 시뮬레이터에서 담아보세요.",
    crateTotalLabel: "합계 금액",
    crateClearCta: "비우기",
    tickerItems: [
      "95% 크리에이터 정산",
      "흐림 없는 하드 오프셋 섀도",
      "2PX 잉크 노출 그리드",
      "글로벌 다중 통화 즉시 정산",
      "단일 5% 플랫폼 수수료",
      "스위스 포스터 디지털 상점",
    ],
    sticker: "95% 크리에이터 정산 · 단일 5% 수수료",
    headline: "흐릿함 없이 디지털 에셋을 판매하세요.",
    subtitle:
      "선명한 2px 잉크 외곽선, 옐로우와 민트 컬러 블록, 누르면 물리적으로 들어가는 하드 오프셋 섀도.",
    primaryCta: "스토어 열기",
    secondaryCta: "인기 드롭 보기",
    heroStamps: ["0PX 블러", "4PX 하드 섀도", "140+ 통화 지원"],
    simTitle: "즉시 정산 시뮬레이터",
    dropLabel: "1. 디지털 드롭 선택",
    tierLabel: "2. 라이선스 등급",
    volumeLabel: "3. 월간 예상 판매량",
    volumeUnit: "건/월",
    unitPriceLabel: "단가",
    grossLabel: "월간 총 매출",
    payoutLabel: "창작자 실수령 (95%)",
    payoutGaugeKraftwerk: "크리에이터 몫 95%",
    payoutGaugeFee: "고정 수수료 5%",
    payoutVsLegacyPrefix: "기존 30% 수수료 대비 추가 수익:",
    perMonthSuffix: "/월",
    buyDropCta: "버튼 클릭감 테스트",
    purchasedCta: "크레이트에 담김!",
    drops: {
      icons: {
        name: "스위스 그리드 아이콘 팩",
        tag: "640 SVG",
        indiePrice: 28,
        studioPrice: 88,
        assets: "640개 벡터 아이콘 + Figma 라이브러리",
      },
      synth: {
        name: "아날로그 신스 패치 킷",
        tag: "WAV + MIDI",
        indiePrice: 40,
        studioPrice: 120,
        assets: "180개 하드웨어 스템 + 프로젝트",
      },
      zine: {
        name: "셰이더 아트 진 Vol.4",
        tag: "GLSL + PDF",
        indiePrice: 20,
        studioPrice: 60,
        assets: "148페이지 PDF + 32개 셰이더",
      },
    },
    tiers: {
      indie: "Indie (개인)",
      studio: "Studio (팀)",
    },
    catalogEyebrow: "디지털 드롭 선반",
    catalogTitle: "즉시 결제 가능한 엄선 크리에이터 드롭.",
    catalogSubtitle:
      "카테고리별로 필터링하고 크레이트에 담아보세요—상단 배지가 경쾌하게 반응합니다.",
    categories: {
      all: "전체",
      design: "디자인",
      audio: "오디오",
      shaders: "셰이더",
    },
    addToCrate: "크레이트 담기",
    inCrate: "담김 ✓",
    catalogItems: [
      {
        id: "icons",
        simId: "icons",
        category: "design",
        accent: "yellow",
        name: "스위스 그리드 아이콘 팩",
        formatTag: "640 SVG",
        specs: "2px 균일 스트로크 · Figma + React TSX 컴포넌트",
        price: 28,
        salesBadge: "1,420 판매",
      },
      {
        id: "brutal-type",
        category: "design",
        accent: "coral",
        name: "Kinetik 포스터 디스플레이 서체",
        formatTag: "OTF + WOFF2",
        specs: "6 웨이트 · 가변 너비 축 · 확장 라틴 지원",
        price: 44,
        salesBadge: "860 판매",
      },
      {
        id: "synth",
        simId: "synth",
        category: "audio",
        accent: "mint",
        name: "아날로그 신스 패치 킷",
        formatTag: "WAV + MIDI",
        specs: "180개 하드웨어 스템 · 24-bit 96kHz · Ableton 랙",
        price: 40,
        salesBadge: "930 판매",
      },
      {
        id: "modular-drums",
        category: "audio",
        accent: "yellow",
        name: "Eurorack 모듈러 드럼 팩",
        formatTag: "480 WAV",
        specs: "테이프 포화 타악 샘플 · Octatrack 체인 포함",
        price: 32,
        salesBadge: "640 판매",
      },
      {
        id: "zine",
        simId: "zine",
        category: "shaders",
        accent: "coral",
        name: "셰이더 아트 진 Vol.4",
        formatTag: "GLSL + PDF",
        specs: "148페이지 리소그래프 판형 + 32개 셰이더 소스",
        price: 20,
        salesBadge: "2,110 판매",
      },
      {
        id: "raymarch-lab",
        category: "shaders",
        accent: "mint",
        name: "레이마칭 SDF 필드 랩",
        formatTag: "WGSL + GLSL",
        specs: "45개 WebGPU 컴퓨트 커널 + Three.js 포스트패스",
        price: 36,
        salesBadge: "510 판매",
      },
    ],
    bentoEyebrow: "포스터 시스템 아키텍처",
    bentoTitle: "메이커들이 뻔한 SaaS 템플릿을 버리는 이유.",
    cards: [
      {
        badge: "ZERO BLUR",
        stat: "4px 4px 0",
        title: "선명한 하드 오프셋 그림자",
        desc: "클릭할 때마다 +2px 눌려 들어가는 기계식 키감의 인터랙션.",
        bg: "yellow",
      },
      {
        badge: "즉시 정산",
        stat: "95%",
        title: "투명한 크리에이터 수익",
        desc: "140개 이상의 통화로 수수료 숨김 없이 깔끔하게 정산됩니다.",
        bg: "mint",
      },
      {
        badge: "시그널 팝",
        stat: "100%",
        title: "집중도를 높이는 드롭 카드",
        desc: "코랄 컬러 블록과 모노 배지가 성가신 팝업 없이 한정판 매력을 강조합니다.",
        bg: "coral",
      },
      {
        badge: "고대비",
        stat: "2px",
        title: "단번에 시선을 사로잡는 구조",
        desc: "#111111 잉크 테두리가 모든 배경에서 7:1 이상의 선명한 대비를 보장합니다.",
        bg: "white",
      },
    ],
    feeEyebrow: "투명한 수수료 비교",
    feeTitle: "기존 30% 수수료 vs. Kraftwerk 5% 정액제.",
    feeSubtitle:
      "월간 매출 기준을 선택해 기존 마켓플레이스 대비 실제 수령액 차이를 확인하세요.",
    feePresetLabel: "월간 총 매출 기준",
    feeLegacyTitle: "기존 마켓플레이스 (30% 차감)",
    feeKraftwerkTitle: "Kraftwerk Supply (5% 정액)",
    feeKeepLabel: "크리에이터 수령",
    feeCutLabel: "플랫폼 수수료",
    feeSavingsTitle: "KRAFTWERK 이용 시 월 추가 수익",
    feeAnnualLabel: "연간 누적 추가 수익",
    quotesEyebrow: "크리에이터 후기",
    quotesTitle: "무채색 평범함을 거부하는 스튜디오들의 선택.",
    quotes: [
      {
        id: "zurich",
        handle: "@HELVETICA_LAB",
        role: "독립 폰트 스튜디오",
        city: "취리히",
        metric: "월 +$4,200 절감",
        quote:
          "30% 수수료 플랫폼에서 옮긴 첫 달에 아낀 비용만으로도 리소그래프 인쇄본 한 회차를 전액 제작했습니다.",
        bg: "yellow",
      },
      {
        id: "tokyo",
        handle: "@KINETIC_SYNTH",
        role: "모듈러 사운드 랩",
        city: "도쿄",
        metric: "1,400+ 팩 판매",
        quote:
          "구매자들이 결제 화면이 놀라울 정도로 경쾌하다고 말합니다. 번잡한 모달 없이 WAV 파일이 즉시 내려받아집니다.",
        bg: "mint",
      },
      {
        id: "berlin",
        handle: "@GLSL_PRESS",
        role: "크리에이티브 코딩 매거진",
        city: "베를린",
        metric: "95% 즉시 정산",
        quote:
          "2px 검은 테두리가 우리 출판물 미학과 완벽히 맞아떨어져 흐릿한 SaaS 카드와 씨름할 필요가 없습니다.",
        bg: "coral",
      },
    ],
    faqEyebrow: "사양 및 FAQ",
    faqTitle: "2px 프레임에 담긴 명쾌한 답변.",
    faqs: [
      {
        id: "payouts",
        q: "95% 크리에이터 정산 구조는 어떻게 동작하나요?",
        a: "Kraftwerk는 모든 디지털 드롭에 5% 고정 수수료만 부과하며 나머지 95%를 연결된 은행 또는 다중 통화 계좌로 직접 송금합니다.",
      },
      {
        id: "delivery",
        q: "어떤 파일 형식과 용량까지 업로드할 수 있나요?",
        a: "벡터 키트, 24-bit WAV 팩, Figma 라이브러리, GLSL 셰이더, 인쇄용 PDF 등 드롭당 최대 25 GB까지 서명된 CDN으로 초고속 전송됩니다.",
      },
      {
        id: "licensing",
        q: "한 페이지에서 개인용과 스튜디오 팀 라이선스를 함께 팔 수 있나요?",
        a: "네. 모든 상품에 다중 시트 라이선스 표를 제공하며 자동 키 발급 및 기업 구매팀용 인보이스 PDF를 지원합니다.",
      },
      {
        id: "tax",
        q: "해외 부가세(VAT/GST) 정산과 신고는 누가 처리하나요?",
        a: "Kraftwerk가 140개 이상 관할권의 판매 주체(MoR)로 세금을 자동 계산·징수·납부하므로 창작에만 집중하실 수 있습니다.",
      },
    ],
    closingSticker: "월 구독료 부담 없음",
    closingTitle: "분명한 개성을 지닌 스토어를 시작할까요?",
    closingDesc:
      "스위스 노출 그리드와 95% 크리에이터 정산으로 4분 안에 첫 디지털 드롭을 공개하세요.",
    closingCta: "Kraftwerk 시작하기",
    closingSecondaryCta: "드롭 선반 보기",
    footerDesc:
      "독립 디자이너, 사운드 엔지니어, 셰이더 아티스트를 위한 스위스 네오 브루탈리즘 디지털 상점.",
    footerColumns: [
      {
        heading: "마켓플레이스",
        links: [
          { label: "디지털 드롭", href: "#catalog" },
          { label: "정산 시뮬레이터", href: "#simulator" },
          { label: "수수료 비교", href: "#fees" },
          { label: "크레이트 결제", href: "#catalog" },
        ],
      },
      {
        heading: "크리에이터 사양",
        links: [
          { label: "라이선스 등급", href: "#simulator" },
          { label: "95% 즉시 정산", href: "#fees" },
          { label: "창작자 후기", href: "#quotes" },
          { label: "자주 묻는 질문", href: "#faq" },
        ],
      },
      {
        heading: "디자인 토큰",
        links: [
          { label: "2px 잉크 보더", href: "#bento" },
          { label: "4px 하드 섀도", href: "#bento" },
          { label: "옐로우 & 민트", href: "#bento" },
          { label: "기계식 클릭감", href: "#simulator" },
        ],
      },
    ],
    footerContrastTag: "명도비 >= 7:1 · 2PX 그리드",
    footerBottom: "Design Codex용 가상 네오 브루탈리즘 쇼케이스 (neo-brutalist).",
  },
  es: {
    navAriaLabel: "Navegación de la tienda",
    navLinks: ["Simulador", "Drops", "Manifiesto", "FAQ"],
    navCta: "Vender ya",
    crateLabel: "CAJA",
    crateToggleAria: "Abrir resumen de caja",
    crateDrawerTitle: "CAJA ACTIVA DEL CREADOR",
    crateEmpty: "Tu caja está vacía. Añade cualquier lanzamiento abajo o prueba el simulador.",
    crateTotalLabel: "SUBTOTAL",
    crateClearCta: "VACIAR CAJA",
    tickerItems: [
      "95% PARA EL CREADOR",
      "SOMBRAS SIN DIFUMINADO",
      "REJILLA DE TINTA 2PX",
      "COBRO GLOBAL INSTANTÁNEO",
      "TARIFA PLANA DEL 5%",
      "COMERCIO CARTEL SUIZO",
    ],
    sticker: "95% PARA EL CREADOR · 5% FIJO",
    headline: "VENDE PRODUCTOS DIGITALES SIN DIFUMINADOS.",
    subtitle:
      "Bordes de tinta de 2px, bloques amarillo solar y menta señal con sombras sólidas de pulsación mecánica.",
    primaryCta: "Abrir tienda",
    secondaryCta: "Ver packs",
    heroStamps: ["0PX BLUR", "SOMBRA 4PX", "140+ DIVISAS"],
    simTitle: "SIMULADOR DE INGRESOS",
    dropLabel: "1. ELIGE UN PRODUCTO",
    tierLabel: "2. LICENCIA",
    volumeLabel: "3. VENTAS MENSUALES",
    volumeUnit: "ventas/mes",
    unitPriceLabel: "PRECIO",
    grossLabel: "BRUTO MENSUAL",
    payoutLabel: "GANAS (95%)",
    payoutGaugeKraftwerk: "95% para ti",
    payoutGaugeFee: "5% tarifa plana",
    payoutVsLegacyPrefix: "Extra frente al 30% clásico:",
    perMonthSuffix: "/mes",
    buyDropCta: "PROBAR BOTÓN TÁCTIL",
    purchasedCta: "¡AÑADIDO A LA CAJA!",
    drops: {
      icons: {
        name: "Pack Iconos Swiss Grid",
        tag: "640 SVG",
        indiePrice: 28,
        studioPrice: 88,
        assets: "640 iconos vectoriales + Figma",
      },
      synth: {
        name: "Kit Sintetizador Analógico",
        tag: "WAV + MIDI",
        indiePrice: 40,
        studioPrice: 120,
        assets: "180 pistas hardware + presets",
      },
      zine: {
        name: "Zine de Shaders Vol. 4",
        tag: "GLSL + PDF",
        indiePrice: 20,
        studioPrice: 60,
        assets: "148 págs. PDF + 32 shaders",
      },
    },
    tiers: {
      indie: "Indie (1 uso)",
      studio: "Studio (Equipo)",
    },
    catalogEyebrow: "ESTANTERÍA DIGITAL",
    catalogTitle: "Lanzamientos curados listos para compra directa.",
    catalogSubtitle:
      "Filtra por disciplina y añade packs a tu caja: observa cómo salta el contador superior.",
    categories: {
      all: "Todo",
      design: "Diseño",
      audio: "Audio",
      shaders: "Shaders",
    },
    addToCrate: "Añadir a caja",
    inCrate: "En caja ✓",
    catalogItems: [
      {
        id: "icons",
        simId: "icons",
        category: "design",
        accent: "yellow",
        name: "Pack Iconos Swiss Grid",
        formatTag: "640 SVG",
        specs: "Trazo uniforme 2px · Figma + componentes React TSX",
        price: 28,
        salesBadge: "1.420 VENDIDOS",
      },
      {
        id: "brutal-type",
        category: "design",
        accent: "coral",
        name: "Tipografía Poster Kinetik",
        formatTag: "OTF + WOFF2",
        specs: "6 pesos · Eje de ancho variable · Latín extendido",
        price: 44,
        salesBadge: "860 VENDIDOS",
      },
      {
        id: "synth",
        simId: "synth",
        category: "audio",
        accent: "mint",
        name: "Kit Sintetizador Analógico",
        formatTag: "WAV + MIDI",
        specs: "180 pistas hardware · 24-bit 96kHz · Racks Ableton",
        price: 40,
        salesBadge: "930 VENDIDOS",
      },
      {
        id: "modular-drums",
        category: "audio",
        accent: "yellow",
        name: "Archivo Percusión Eurorack",
        formatTag: "480 WAV",
        specs: "Golpes saturados en cinta · Cadenas para Octatrack",
        price: 32,
        salesBadge: "640 VENDIDOS",
      },
      {
        id: "zine",
        simId: "zine",
        category: "shaders",
        accent: "coral",
        name: "Zine de Shaders Vol. 4",
        formatTag: "GLSL + PDF",
        specs: "Maquetación risográfica 148 págs. + 32 fragmentos",
        price: 20,
        salesBadge: "2.110 VENDIDOS",
      },
      {
        id: "raymarch-lab",
        category: "shaders",
        accent: "mint",
        name: "Laboratorio Raymarching SDF",
        formatTag: "WGSL + GLSL",
        specs: "45 kernels WebGPU + nodos de postproceso Three.js",
        price: 36,
        salesBadge: "510 VENDIDOS",
      },
    ],
    bentoEyebrow: "ARQUITECTURA DE CARTEL",
    bentoTitle: "Por qué los creadores dejan atrás plantillas grises.",
    cards: [
      {
        badge: "CERO BLUR",
        stat: "4px 4px 0",
        title: "Sombras duras de tinta",
        desc: "Cada botón se hunde +2px al pulsarlo para dar respuesta física inmediata.",
        bg: "yellow",
      },
      {
        badge: "DIRECTO",
        stat: "95%",
        title: "Economía justa",
        desc: "Desglose transparente con cobros instantáneos en más de 140 divisas.",
        bg: "mint",
      },
      {
        badge: "IMPACTO",
        stat: "100%",
        title: "Lanzamientos con energía",
        desc: "Bloques coral y contadores monoespaciados destacan cada drop sin ventanas molestas.",
        bg: "coral",
      },
      {
        badge: "CONTRASTE AAA",
        stat: "2px",
        title: "Estructura de cartel",
        desc: "Contornos #111111 sobre crema de archivo con contraste >= 7:1 en cada bloque.",
        bg: "white",
      },
    ],
    feeEyebrow: "CUENTAS CLARAS",
    feeTitle: "Comisión clásica del 30% vs. 5% fijo en Kraftwerk.",
    feeSubtitle:
      "Elige una facturación mensual para comparar cuánto conservas frente a plataformas heredadas.",
    feePresetLabel: "FACTURACIÓN MENSUAL",
    feeLegacyTitle: "Mercado clásico (30% comisión)",
    feeKraftwerkTitle: "Kraftwerk Supply (5% fijo)",
    feeKeepLabel: "Para el creador",
    feeCutLabel: "Comisión plataforma",
    feeSavingsTitle: "AHORRO EXTRA CON KRAFTWERK",
    feeAnnualLabel: "Ventaja anual acumulada",
    quotesEyebrow: "CRÓNICAS DE CREADORES",
    quotesTitle: "Para estudios que rechazan la uniformidad gris.",
    quotes: [
      {
        id: "zurich",
        handle: "@HELVETICA_LAB",
        role: "Fundición tipográfica",
        city: "Zúrich",
        metric: "+$4.200/MES AHORRADOS",
        quote:
          "Dejar atrás un mercado del 30% pagó toda nuestra tirada impresa en risografía el primer mes.",
        bg: "yellow",
      },
      {
        id: "tokyo",
        handle: "@KINETIC_SYNTH",
        role: "Colectivo de audio modular",
        city: "Tokio",
        metric: "1.400+ PACKS VENDIDOS",
        quote:
          "Los compradores elogian lo rápido que es el pago. Cero modales lentos y descarga WAV al instante.",
        bg: "mint",
      },
      {
        id: "berlin",
        handle: "@GLSL_PRESS",
        role: "Editorial de creative coding",
        city: "Berlín",
        metric: "95% REPARTO DIRECTO",
        quote:
          "El marco de 2px encaja con nuestra revista impresa sin pelear contra tarjetas SaaS difuminadas.",
        bg: "coral",
      },
    ],
    faqEyebrow: "ESPECIFICACIONES Y FAQ",
    faqTitle: "Respuestas directas en cajas de 2px.",
    faqs: [
      {
        id: "payouts",
        q: "¿Cómo funciona el pago del 95% al creador?",
        a: "Kraftwerk aplica una tarifa plana del 5% en cada venta digital. El 95% restante llega directo a tu cuenta bancaria sin cuotas mensuales ocultas.",
      },
      {
        id: "delivery",
        q: "¿Qué formatos y tamaños de archivo están soportados?",
        a: "Sube kits vectoriales, WAV 24-bit, librerías Figma, shaders GLSL o PDFs de imprenta hasta 25 GB por pack mediante CDN firmado.",
      },
      {
        id: "licensing",
        q: "¿Puedo vender licencias Indie y Studio en la misma ficha?",
        a: "Sí. Cada producto soporta niveles por puestos con claves automáticas y facturas PDF listas para empresas.",
      },
      {
        id: "tax",
        q: "¿Quién gestiona el IVA y los impuestos internacionales?",
        a: "Kraftwerk actúa como comercio registrado en más de 140 jurisdicciones calculando y liquidando el IVA por ti.",
      },
    ],
    closingSticker: "SIN SUSCRIPCIÓN OBLIGATORIA",
    closingTitle: "¿LISTO PARA CREAR ALGO INCONFUNDIBLE?",
    closingDesc:
      "Publica tu primer lanzamiento digital en menos de cuatro minutos con geometría suiza y 95% de ingresos.",
    closingCta: "Abrir Kraftwerk",
    closingSecondaryCta: "Ver estantería",
    footerDesc:
      "Tienda digital neobrutalista suiza para diseñadores independientes, músicos y artistas de shaders.",
    footerColumns: [
      {
        heading: "Mercado",
        links: [
          { label: "Drops digitales", href: "#catalog" },
          { label: "Simulador de ingresos", href: "#simulator" },
          { label: "Comparativa de tarifas", href: "#fees" },
          { label: "Caja de compra", href: "#catalog" },
        ],
      },
      {
        heading: "Creadores",
        links: [
          { label: "Licencias por puesto", href: "#simulator" },
          { label: "Reparto 95% directo", href: "#fees" },
          { label: "Testimonios", href: "#quotes" },
          { label: "Preguntas frecuentes", href: "#faq" },
        ],
      },
      {
        heading: "Sistema Codex",
        links: [
          { label: "Bordes de tinta 2px", href: "#bento" },
          { label: "Sombras duras 4px", href: "#bento" },
          { label: "Amarillo y menta", href: "#bento" },
          { label: "Pulso mecánico", href: "#simulator" },
        ],
      },
    ],
    footerContrastTag: "CONTRASTE >= 7:1 · REJILLA 2PX",
    footerBottom: "Showcase neobrutalista ficticio para Design Codex (neo-brutalist).",
  },
  fr: {
    navAriaLabel: "Navigation boutique",
    navLinks: ["Simulateur", "Drops", "Manifeste", "FAQ"],
    navCta: "Vendre",
    crateLabel: "PANIER",
    crateToggleAria: "Afficher le panier",
    crateDrawerTitle: "PANIER CRÉATEUR ACTIF",
    crateEmpty: "Votre panier est vide. Ajoutez un pack ci-dessous ou testez le simulateur.",
    crateTotalLabel: "SOUS-TOTAL",
    crateClearCta: "VIDER",
    tickerItems: [
      "95% POUR LE CRÉATEUR",
      "OMBRES FRANCHES SANS FLOU",
      "GRILLE ENCRE 2PX EXPOSÉE",
      "PAIEMENT MONDIAL INSTANTANÉ",
      "COMMISSION FIXE DE 5%",
      "BOUTIQUE AFFICHE SUISSE",
    ],
    sticker: "95% POUR LE CRÉATEUR · 5% FIXE",
    headline: "VENDEZ VOS CRÉATIONS SANS FLOU SUPERFLU.",
    subtitle:
      "Contours d'encre nets de 2px, aplats jaune soleil et menthe signal, et ombres portées franches à effet mécanique.",
    primaryCta: "Lancer sa boutique",
    secondaryCta: "Explorer",
    heroStamps: ["0PX FLOU", "OMBRE 4PX", "140+ DEVISES"],
    simTitle: "SIMULATEUR DE REVENUS",
    dropLabel: "1. CHOISIR UN PACK",
    tierLabel: "2. LICENCE",
    volumeLabel: "3. VENTES MENSUELLES",
    volumeUnit: "ventes/mois",
    unitPriceLabel: "PRIX UNITAIRE",
    grossLabel: "BRUT MENSUEL",
    payoutLabel: "VOUS GARDEZ (95%)",
    payoutGaugeKraftwerk: "95% Créateur",
    payoutGaugeFee: "5% Fixe",
    payoutVsLegacyPrefix: "Gain face aux 30% classiques :",
    perMonthSuffix: "/mois",
    buyDropCta: "TESTER L'ACTION",
    purchasedCta: "AJOUTÉ AU PANIER!",
    drops: {
      icons: {
        name: "Pack d'icônes Swiss Grid",
        tag: "640 SVG",
        indiePrice: 28,
        studioPrice: 88,
        assets: "640 icônes vectorielles + Figma",
      },
      synth: {
        name: "Kit Synthé Analogique",
        tag: "WAV + MIDI",
        indiePrice: 40,
        studioPrice: 120,
        assets: "180 pistes hardware + racks",
      },
      zine: {
        name: "Zine Shaders Vol. 4",
        tag: "GLSL + PDF",
        indiePrice: 20,
        studioPrice: 60,
        assets: "PDF 148 pages + 32 shaders",
      },
    },
    tiers: {
      indie: "Indie (1 poste)",
      studio: "Studio (Équipe)",
    },
    catalogEyebrow: "RAYON NUMÉRIQUE",
    catalogTitle: "Drops créatifs prêts pour l'achat immédiat.",
    catalogSubtitle:
      "Filtrez par discipline et ajoutez au panier : observez le compteur rebondir instantanément.",
    categories: {
      all: "Tout",
      design: "Design",
      audio: "Audio",
      shaders: "Shaders",
    },
    addToCrate: "Ajouter au panier",
    inCrate: "Dans le panier ✓",
    catalogItems: [
      {
        id: "icons",
        simId: "icons",
        category: "design",
        accent: "yellow",
        name: "Pack d'icônes Swiss Grid",
        formatTag: "640 SVG",
        specs: "Trait uniforme 2px · Figma + composants React TSX",
        price: 28,
        salesBadge: "1 420 VENDUS",
      },
      {
        id: "brutal-type",
        category: "design",
        accent: "coral",
        name: "Fonte Affiche Kinetik",
        formatTag: "OTF + WOFF2",
        specs: "6 graisses · Axe variable · Jeu latin étendu",
        price: 44,
        salesBadge: "860 VENDUS",
      },
      {
        id: "synth",
        simId: "synth",
        category: "audio",
        accent: "mint",
        name: "Kit Synthé Analogique",
        formatTag: "WAV + MIDI",
        specs: "180 pistes hardware · 24-bit 96kHz · Racks Ableton",
        price: 40,
        salesBadge: "930 VENDUS",
      },
      {
        id: "modular-drums",
        category: "audio",
        accent: "yellow",
        name: "Banque Percussions Eurorack",
        formatTag: "480 WAV",
        specs: "Frappes saturées sur bande · Chaînes Octatrack",
        price: 32,
        salesBadge: "640 VENDUS",
      },
      {
        id: "zine",
        simId: "zine",
        category: "shaders",
        accent: "coral",
        name: "Zine Shaders Vol. 4",
        formatTag: "GLSL + PDF",
        specs: "148 pages façon risographie + 32 shaders GLSL",
        price: 20,
        salesBadge: "2 110 VENDUS",
      },
      {
        id: "raymarch-lab",
        category: "shaders",
        accent: "mint",
        name: "Labo Raymarching SDF",
        formatTag: "WGSL + GLSL",
        specs: "45 noyaux WebGPU + passes post-traitement Three.js",
        price: 36,
        salesBadge: "510 VENDUS",
      },
    ],
    bentoEyebrow: "SYSTÈME D'AFFICHE",
    bentoTitle: "Pourquoi les créateurs abandonnent les modèles flous.",
    cards: [
      {
        badge: "ZÉRO FLOU",
        stat: "4px 4px 0",
        title: "Ombres dures à fort impact",
        desc: "Chaque bouton s'enfonce de +2px au clic pour une réponse mécanique nette.",
        bg: "yellow",
      },
      {
        badge: "INSTANTANÉ",
        stat: "95%",
        title: "Revenus transparents",
        desc: "Rémunération directe dans plus de 140 devises sans frais cachés.",
        bg: "mint",
      },
      {
        badge: "COUP DE POING",
        stat: "100%",
        title: "Énergie éditoriale pure",
        desc: "Aplats corail et badges chiffrés mettent chaque drop en valeur sans popups invasifs.",
        bg: "coral",
      },
      {
        badge: "CONTRASTE AAA",
        stat: "2px",
        title: "Lisibilité d'affiche suisse",
        desc: "Traits #111111 affirmés garantissant un contraste >= 7:1 sur chaque surface.",
        bg: "white",
      },
    ],
    feeEyebrow: "COMPARAISON TRANSPARENTE",
    feeTitle: "30% de commission classique vs. 5% fixe Kraftwerk.",
    feeSubtitle:
      "Sélectionnez un volume mensuel pour mesurer l'écart réel conservé par le créateur.",
    feePresetLabel: "REVENU MENSUEL BRUT",
    feeLegacyTitle: "Plateforme classique (30% pris)",
    feeKraftwerkTitle: "Kraftwerk Supply (5% fixe)",
    feeKeepLabel: "Part créateur",
    feeCutLabel: "Commission",
    feeSavingsTitle: "ÉCONOMIE MENSUELLE KRAFTWERK",
    feeAnnualLabel: "Gain annuel estimé",
    quotesEyebrow: "RETOURS CRÉATEURS",
    quotesTitle: "Conçu pour les studios qui fuient le beige fade.",
    quotes: [
      {
        id: "zurich",
        handle: "@HELVETICA_LAB",
        role: "Fonderie typographique",
        city: "Zurich",
        metric: "+4 200 $/MOIS ÉCONOMISÉS",
        quote:
          "Quitter une marketplace à 30% a financé tout notre tirage risographie dès le premier mois.",
        bg: "yellow",
      },
      {
        id: "tokyo",
        handle: "@KINETIC_SYNTH",
        role: "Collectif audio modulaire",
        city: "Tokyo",
        metric: "1 400+ PACKS VENDUS",
        quote:
          "Nos acheteurs saluent la rapidité du paiement : aucune fenêtre lourde, téléchargement WAV immédiat.",
        bg: "mint",
      },
      {
        id: "berlin",
        handle: "@GLSL_PRESS",
        role: "Revue de code créatif",
        city: "Berlin",
        metric: "95% REVERSEMENT DIRECT",
        quote:
          "Les cadres 2px épousent parfaitement l'esprit de notre zine imprimé sans aucun flou SaaS.",
        bg: "coral",
      },
    ],
    faqEyebrow: "SPÉCIFICATIONS & FAQ",
    faqTitle: "Réponses nettes en tiroirs 2px.",
    faqs: [
      {
        id: "payouts",
        q: "Comment fonctionne le reversement de 95% ?",
        a: "Kraftwerk applique uniquement 5% fixe sur chaque vente numérique. Les 95% restants sont virés directement sur votre compte bancaire sans abonnement caché.",
      },
      {
        id: "delivery",
        q: "Quels formats et tailles de fichiers acceptez-vous ?",
        a: "Kits vectoriels, WAV 24-bit, librairies Figma, shaders GLSL ou PDF d'impression jusqu'à 25 Go par drop via CDN signé.",
      },
      {
        id: "licensing",
        q: "Puis-je proposer des licences Indie et Studio côte à côte ?",
        a: "Oui. Chaque fiche gère plusieurs paliers de postes avec clés générées et factures PDF conformes.",
      },
      {
        id: "tax",
        q: "Qui s'occupe de la TVA mondiale ?",
        a: "Kraftwerk agit comme marchand officiel dans plus de 140 juridictions pour calculer, collecter et reverser la TVA automatiquement.",
      },
    ],
    closingSticker: "SANS ABONNEMENT FORCÉ",
    closingTitle: "PRÊT À SORTIR DU LOT ?",
    closingDesc:
      "Mettez votre premier drop en ligne en moins de quatre minutes avec une grille suisse et 95% de revenus.",
    closingCta: "Ouvrir Kraftwerk",
    closingSecondaryCta: "Parcourir les drops",
    footerDesc:
      "Boutique néo-brutaliste suisse dédiée aux designers indépendants, sound designers et artistes GLSL.",
    footerColumns: [
      {
        heading: "Boutique",
        links: [
          { label: "Drops numériques", href: "#catalog" },
          { label: "Simulateur", href: "#simulator" },
          { label: "Comparateur de frais", href: "#fees" },
          { label: "Panier express", href: "#catalog" },
        ],
      },
      {
        heading: "Créateurs",
        links: [
          { label: "Licences par poste", href: "#simulator" },
          { label: "Partage 95% direct", href: "#fees" },
          { label: "Avis studios", href: "#quotes" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      {
        heading: "Tokens Codex",
        links: [
          { label: "Bordures 2px", href: "#bento" },
          { label: "Ombres dures 4px", href: "#bento" },
          { label: "Jaune & Menthe", href: "#bento" },
          { label: "Clic mécanique", href: "#simulator" },
        ],
      },
    ],
    footerContrastTag: "CONTRASTE >= 7:1 · GRILLE 2PX",
    footerBottom: "Vitrine néo-brutaliste fictive pour Design Codex (neo-brutalist).",
  },
  de: {
    navAriaLabel: "Shop-Navigation",
    navLinks: ["Rechner", "Drops", "Manifest", "FAQ"],
    navCta: "Loslegen",
    crateLabel: "KISTE",
    crateToggleAria: "Warenkorb-Kiste umschalten",
    crateDrawerTitle: "AKTUELLE CREATOR-KISTE",
    crateEmpty: "Deine Kiste ist leer. Wähle unten ein Paket oder teste den Simulator.",
    crateTotalLabel: "ZWISCHENSUMME",
    crateClearCta: "LEEREN",
    tickerItems: [
      "95% FÜR CREATOR",
      "NULL WEICHZEICHNER",
      "2PX TINTEN-RASTER",
      "SOFORT-AUSZAHLUNG WELTWEIT",
      "NUR 5% PAUSCHALGEBÜHR",
      "SCHWEIZER PLAKAT-SHOP",
    ],
    sticker: "95% FÜR CREATOR · 5% PAUSCHAL",
    headline: "VERKAUFE DIGITALE DROPS OHNE WEICHZEICHNER.",
    subtitle:
      "Harte 2px-Konturen, Sonnengelb & Signalmint und scharfe Offset-Schatten mit mechanischem Klickgefühl.",
    primaryCta: "Shop starten",
    secondaryCta: "Drops ansehen",
    heroStamps: ["0PX BLUR", "4PX SCHATTEN", "140+ WÄHRUNGEN"],
    simTitle: "AUSZAHLUNGS-SIMULATOR",
    dropLabel: "1. DIGITALES PRODUKT",
    tierLabel: "2. LIZENZ",
    volumeLabel: "3. MONATLICHE VERKÄUFE",
    volumeUnit: "Stück/Monat",
    unitPriceLabel: "STÜCKPREIS",
    grossLabel: "MONATSUMSATZ",
    payoutLabel: "DEIN ANTEIL (95%)",
    payoutGaugeKraftwerk: "95% Creator-Anteil",
    payoutGaugeFee: "5% Pauschale",
    payoutVsLegacyPrefix: "Mehrgewinn vs. 30% Plattform:",
    perMonthSuffix: "/Monat",
    buyDropCta: "KLICK-EFFEKT TESTEN",
    purchasedCta: "IN DIE KISTE GELEGT!",
    drops: {
      icons: {
        name: "Swiss Grid Icon Pack",
        tag: "640 SVG",
        indiePrice: 28,
        studioPrice: 88,
        assets: "640 Vektor-Icons + Figma-Datei",
      },
      synth: {
        name: "Analog Synth Patch Kit",
        tag: "WAV + MIDI",
        indiePrice: 40,
        studioPrice: 120,
        assets: "180 Hardware-Stems + Presets",
      },
      zine: {
        name: "Shader Art Zine Vol. 4",
        tag: "GLSL + PDF",
        indiePrice: 20,
        studioPrice: 60,
        assets: "148 Seiten PDF + 32 Shader",
      },
    },
    tiers: {
      indie: "Indie (1 Platz)",
      studio: "Studio (Team)",
    },
    catalogEyebrow: "DIGITALES REGAL",
    catalogTitle: "Kuratierte Creator-Drops für den Direktkauf.",
    catalogSubtitle:
      "Nach Bereich filtern und in die Kiste legen – der Zähler im Header reagiert sofort.",
    categories: {
      all: "Alle",
      design: "Design",
      audio: "Audio",
      shaders: "Shader",
    },
    addToCrate: "In die Kiste",
    inCrate: "In Kiste ✓",
    catalogItems: [
      {
        id: "icons",
        simId: "icons",
        category: "design",
        accent: "yellow",
        name: "Swiss Grid Icon Pack",
        formatTag: "640 SVG",
        specs: "2px Strichstärke · Figma + React TSX-Komponenten",
        price: 28,
        salesBadge: "1.420 VERKAUFT",
      },
      {
        id: "brutal-type",
        category: "design",
        accent: "coral",
        name: "Kinetik Plakat-Display-Font",
        formatTag: "OTF + WOFF2",
        specs: "6 Schnitte · Variable Breitenachse · Erweitertes Latein",
        price: 44,
        salesBadge: "860 VERKAUFT",
      },
      {
        id: "synth",
        simId: "synth",
        category: "audio",
        accent: "mint",
        name: "Analog Synth Patch Kit",
        formatTag: "WAV + MIDI",
        specs: "180 Hardware-Stems · 24-bit 96kHz · Ableton Racks",
        price: 40,
        salesBadge: "930 VERKAUFT",
      },
      {
        id: "modular-drums",
        category: "audio",
        accent: "yellow",
        name: "Eurorack Percussion Vault",
        formatTag: "480 WAV",
        specs: "Bandgesättigte Transienten · Octatrack-Chains",
        price: 32,
        salesBadge: "640 VERKAUFT",
      },
      {
        id: "zine",
        simId: "zine",
        category: "shaders",
        accent: "coral",
        name: "Shader Art Zine Vol. 4",
        formatTag: "GLSL + PDF",
        specs: "148 Seiten Risographie-Layout + 32 Fragment-Shader",
        price: 20,
        salesBadge: "2.110 VERKAUFT",
      },
      {
        id: "raymarch-lab",
        category: "shaders",
        accent: "mint",
        name: "Raymarching SDF Field Lab",
        formatTag: "WGSL + GLSL",
        specs: "45 WebGPU Compute-Kernel + Three.js Post-Nodes",
        price: 36,
        salesBadge: "510 VERKAUFT",
      },
    ],
    bentoEyebrow: "PLAKAT-ARCHITEKTUR",
    bentoTitle: "Warum Creator graue Standard-Templates hinter sich lassen.",
    cards: [
      {
        badge: "KEIN BLUR",
        stat: "4px 4px 0",
        title: "Harte Ink-Offset-Schatten",
        desc: "Jeder Button senkt sich beim Klick um +2px ab – spürbares Tasten-Feedback.",
        bg: "yellow",
      },
      {
        badge: "SOFORT",
        stat: "95%",
        title: "Faire Creator-Ökonomie",
        desc: "Transparente Abrechnung mit Sofortauszahlung in über 140 Währungen.",
        bg: "mint",
      },
      {
        badge: "SIGNALWERT",
        stat: "100%",
        title: "Klare Drop-Präsenz",
        desc: "Korall-Akzente und Monospace-Zähler heben Releases ohne nervige Popups hervor.",
        bg: "coral",
      },
      {
        badge: "AAA-KONTRAST",
        stat: "2px",
        title: "Unverwechselbare Plakat-Logik",
        desc: "Scharfe #111111-Linien garantieren >= 7:1 Kontrast auf allen Farbflächen.",
        bg: "white",
      },
    ],
    feeEyebrow: "TRANSPARENTE RECHNUNG",
    feeTitle: "30% Plattform-Abzug vs. 5% Pauschale bei Kraftwerk.",
    feeSubtitle:
      "Wähle ein monatliches Umsatzbeispiel und vergleiche, wie viel netto bei dir bleibt.",
    feePresetLabel: "MONATLICHER BRUTTOUMSATZ",
    feeLegacyTitle: "Klassischer Marktplatz (30% Abzug)",
    feeKraftwerkTitle: "Kraftwerk Supply (5% pauschal)",
    feeKeepLabel: "Creator behält",
    feeCutLabel: "Gebühr",
    feeSavingsTitle: "MONATLICHER MEHRGEWINN",
    feeAnnualLabel: "Jährliches Plus",
    quotesEyebrow: "CREATOR-STIMMEN",
    quotesTitle: "Gebaut für Studios ohne beige Gleichförmigkeit.",
    quotes: [
      {
        id: "zurich",
        handle: "@HELVETICA_LAB",
        role: "Unabhängige Type-Foundry",
        city: "Zürich",
        metric: "+$4.200/MONAT GESPART",
        quote:
          "Der Wechsel weg von einem 30%-Marktplatz hat schon im ersten Monat unsere ganze Risographie-Auflage bezahlt.",
        bg: "yellow",
      },
      {
        id: "tokyo",
        handle: "@KINETIC_SYNTH",
        role: "Modulares Audio-Kollektiv",
        city: "Tokio",
        metric: "1.400+ PAKETE VERKAUFT",
        quote:
          "Käufer loben ständig den direkten Checkout. Keine trägen Overlays, sofortiger WAV-Download.",
        bg: "mint",
      },
      {
        id: "berlin",
        handle: "@GLSL_PRESS",
        role: "Creative-Coding-Magazin",
        city: "Berlin",
        metric: "95% SOFORT-SPLIT",
        quote:
          "Die 2px-Kontur passt perfekt zu unserem Zine-Stil – kein Kampf mehr mit weichgezeichneten SaaS-Boxen.",
        bg: "coral",
      },
    ],
    faqEyebrow: "SPEZIFIKATIONEN & FAQ",
    faqTitle: "Klare Antworten im 2px-Rahmen.",
    faqs: [
      {
        id: "payouts",
        q: "Wie funktioniert der 95%-Creator-Split?",
        a: "Kraftwerk berechnet pauschal 5% pro digitalem Verkauf. Die übrigen 95% gehen direkt an dein verknüpftes Bank- oder Währungskonto.",
      },
      {
        id: "delivery",
        q: "Welche Dateiformate und Größen werden unterstützt?",
        a: "Lade Vektor-Kits, 24-bit WAV-Archive, Figma-Dateien, GLSL-Shader oder Druck-PDFs bis 25 GB pro Drop über signierte CDN-Links hoch.",
      },
      {
        id: "licensing",
        q: "Kann ich Indie- und Studio-Lizenzen gemeinsam anbieten?",
        a: "Ja. Jedes Produkt unterstützt gestaffelte Platzlizenzen inklusive automatischer Lizenzschlüssel und PDF-Rechnungen.",
      },
      {
        id: "tax",
        q: "Wer kümmert sich um weltweite Umsatzsteuer (VAT/GST)?",
        a: "Kraftwerk fungiert in über 140 Ländern als Merchant of Record und übernimmt Steuerberechnung sowie Abführung automatisch.",
      },
    ],
    closingSticker: "KEIN ABO-ZWANG",
    closingTitle: "BEREIT FÜR ETWAS UNVERWECHSELBARES?",
    closingDesc:
      "Starte deinen ersten digitalen Drop in unter vier Minuten mit Schweizer Rasterlogik und 95% Auszahlung.",
    closingCta: "Kraftwerk öffnen",
    closingSecondaryCta: "Drops ansehen",
    footerDesc:
      "Schweizer Neo-Brutalismus-Marktplatz für unabhängige Designer, Sound-Studios und Shader-Kollektive.",
    footerColumns: [
      {
        heading: "Marktplatz",
        links: [
          { label: "Digitale Drops", href: "#catalog" },
          { label: "Auszahlungs-Simulator", href: "#simulator" },
          { label: "Gebührenvergleich", href: "#fees" },
          { label: "Kisten-Checkout", href: "#catalog" },
        ],
      },
      {
        heading: "Creator-Specs",
        links: [
          { label: "Lizenzstufen", href: "#simulator" },
          { label: "95% Sofort-Split", href: "#fees" },
          { label: "Studio-Stimmen", href: "#quotes" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      {
        heading: "Codex-Tokens",
        links: [
          { label: "2px Tintenrahmen", href: "#bento" },
          { label: "4px Hard Shadows", href: "#bento" },
          { label: "Sonnengelb & Mint", href: "#bento" },
          { label: "Mechanischer Klick", href: "#simulator" },
        ],
      },
    ],
    footerContrastTag: "KONTRAST >= 7:1 · 2PX RASTER",
    footerBottom: "Fiktiver Neo-Brutalismus-Showcase für Design Codex (neo-brutalist).",
  },
} satisfies Record<Locale, NeoBrutalistCopy>;
