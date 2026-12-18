import type { LocalizedRecord } from "@/i18n/config";

export type CraftStageId = "quarry" | "lathe" | "kiln" | "stamping";
export type ArchiveChapterId = "I" | "II" | "III" | "IV";
export type MaterialSpecimenId = "travertine" | "bronze" | "cedar" | "linen";
export type PatinaAge = "year0" | "year10";
export type AtelierCityId = "kyoto" | "copenhagen" | "milan";

export interface EditorialAtelierCopy {
  issueLabel: string;
  navAriaLabel: string;
  navLinks: [string, string, string, string];
  inquiryCta: string;
  chapterEyebrow: string;
  headline: string;
  manifesto: string;
  exploreCta: string;
  secondaryCta: string;
  plateCaption: string;
  plateSubcaption: string;
  heroMetrics: [
    { value: string; label: string },
    { value: string; label: string },
    { value: string; label: string },
  ];
  manifestoCoordLeft: string;
  manifestoCoordRight: string;
  manifestoEyebrow: string;
  pullQuote: string;
  quoteAttribution: string;
  manifestoColumns: [
    { title: string; body: string },
    { title: string; body: string },
  ];
  craftEyebrow: string;
  craftTitle: string;
  stagePrevLabel: string;
  stageNextLabel: string;
  telemetryLabels: {
    origin: string;
    tooling: string;
    tolerance: string;
    duration: string;
  };
  stages: Record<
    CraftStageId,
    {
      num: string;
      title: string;
      subtitle: string;
      origin: string;
      tooling: string;
      tolerance: string;
      duration: string;
      notes: string;
      diagramLabel: string;
    }
  >;
  archiveEyebrow: string;
  archiveTitle: string;
  materialLabel: string;
  dimensionsLabel: string;
  yearLabel: string;
  provenanceLabel: string;
  chapters: Record<
    ArchiveChapterId,
    {
      numeral: ArchiveChapterId;
      title: string;
      subtitle: string;
      material: string;
      dimensions: string;
      year: string;
      provenance: string;
      essay: string;
      plateTag: string;
    }
  >;
  patinaEyebrow: string;
  patinaTitle: string;
  patinaYear0Label: string;
  patinaYear10Label: string;
  patinaHexLabel: string;
  patinaFinishLabel: string;
  patinaNotesLabel: string;
  materials: Record<
    MaterialSpecimenId,
    {
      name: string;
      origin: string;
      year0: { toneLabel: string; finish: string; note: string };
      year10: { toneLabel: string; finish: string; note: string };
    }
  >;
  journalEyebrow: string;
  journalTitle: string;
  readDispatchLabel: string;
  closeDispatchLabel: string;
  dispatches: [
    {
      issue: string;
      readTime: string;
      title: string;
      summary: string;
      author: string;
      excerpt: string;
    },
    {
      issue: string;
      readTime: string;
      title: string;
      summary: string;
      author: string;
      excerpt: string;
    },
    {
      issue: string;
      readTime: string;
      title: string;
      summary: string;
      author: string;
      excerpt: string;
    },
  ];
  directoryEyebrow: string;
  directoryTitle: string;
  hoursLabel: string;
  focusLabel: string;
  slotLabel: string;
  appointmentBtn: string;
  appointmentConfirmed: string;
  conciergeRefLabel: string;
  timeSlots: [string, string, string];
  cities: Record<
    AtelierCityId,
    {
      name: string;
      atelierTitle: string;
      address: string;
      focus: string;
      hours: string;
      lightOrientation: string;
      roomSize: string;
    }
  >;
  colophonNote: string;
  footerColumns: [
    { heading: string; links: [string, string, string, string] },
    { heading: string; links: [string, string, string, string] },
    { heading: string; links: [string, string, string, string] },
  ];
  footer: string;
  copyrightLine: string;
}

export const EDITORIAL_ATELIER_COPY: LocalizedRecord<EditorialAtelierCopy> = {
  en: {
    issueLabel: "ISSUE N° 14 · KYOTO · COPENHAGEN · MILAN",
    navAriaLabel: "Editorial sections",
    navLinks: ["Monograph", "Craft", "Archive", "Ateliers"],
    inquiryCta: "Inquire",
    chapterEyebrow: "AUTUMN MONOGRAPH — FORM & MINERAL",
    headline: "Objects shaped by time and mineral quiet.",
    manifesto:
      "Maison Verlair crafts architectural vessels, botanical distillations, and timber furniture in measured annual editions—built to patina gracefully over decades.",
    exploreCta: "Read Chapter Archive",
    secondaryCta: "Explore Craft Process",
    plateCaption: "PLATE 01 — TRAVERTINE PLINTH & BRONZE ARCH",
    plateSubcaption: "SOLAR AZIMUTH 14° · NATURAL LIGHT STUDY",
    heroMetrics: [
      { value: "45", label: "Numbered annual editions" },
      { value: "4", label: "Unsealed natural minerals" },
      { value: "50 yr", label: "Measured patina horizon" },
    ],
    manifestoCoordLeft: "N° 14 — FORM & MINERAL",
    manifestoCoordRight: "FOLIO COORD · 35°00'N 135°46'E",
    manifestoEyebrow: "CURATORIAL MANIFESTO",
    pullQuote:
      "We refuse the disposable season. Every vessel is turned, cast, or joined to record fifty winters of daylight and touch.",
    quoteAttribution: "— H. VERLAIR, FOUNDING ARCHIVIST",
    manifestoColumns: [
      {
        title: "Unsealed Surfaces",
        body: "Synthetic lacquers arrest age but sever intimacy. By leaving limestone cavities open and timber oiled solely in mountain beeswax, every object registers the room it inhabits.",
      },
      {
        title: "Archival Continuity",
        body: "Each edition carries an engraved foundry coordinate and quarry stratum log so collectors and architects can trace raw matter back to its ridge or kiln.",
      },
    ],
    craftEyebrow: "ATELIER METHODOLOGY",
    craftTitle: "Four measured stages from raw quarry to stamped edition.",
    stagePrevLabel: "Previous Stage",
    stageNextLabel: "Next Stage",
    telemetryLabels: {
      origin: "WORKSHOP ORIGIN",
      tooling: "PRIMARY TOOLING",
      tolerance: "TOLERANCE",
      duration: "BENCH TIME",
    },
    stages: {
      quarry: {
        num: "01",
        title: "Quarry Extraction",
        subtitle: "Bed-plane selection & seasonal splitting",
        origin: "Tivoli Ridge, Lazio",
        tooling: "Wire saw & oak wedges",
        tolerance: "± 1.5 mm cleavage",
        duration: "18 Days",
        notes:
          "Blocks are extracted strictly along natural sedimentary veins during dry autumn weeks so internal water pressure never fractures porous limestone.",
        diagramLabel: "Diagram of geological strata and stone extraction",
      },
      lathe: {
        num: "02",
        title: "Diamond Lathe",
        subtitle: "Slow rotational hollowing under mist",
        origin: "Brera Turnery, Milan",
        tooling: "Monocrystalline diamond bit",
        tolerance: "± 0.15 mm wall",
        duration: "14 Hours",
        notes:
          "Cylinders turn at 180 rpm under mineral water mist, leaving fine concentric tool paths that soften rather than polish away raw grain.",
        diagramLabel: "Architectural schematic of lathe chuck and cylinder cross-section",
      },
      kiln: {
        num: "03",
        title: "Reduction Kiln",
        subtitle: "Low-oxygen carbonization & mineral bath",
        origin: "Nara Kiln, Kyoto",
        tooling: "Cedar charcoal hearth",
        tolerance: "680 °C ± 8 °C",
        duration: "72 Hours",
        notes:
          "Timber is briefly charred in pine-ash reduction chambers while silicon bronze rests in warm sulfur baths to seed an organic espresso oxide layer.",
        diagramLabel: "Cross-section diagram of reduction kiln thermal chambers",
      },
      stamping: {
        num: "04",
        title: "Hand Stamping",
        subtitle: "Cold-struck edition mark & beeswax buff",
        origin: "Indre By Bindery, Copenhagen",
        tooling: "Hardened brass hallmark punch",
        tolerance: "0.4 mm impression",
        duration: "6 Hours",
        notes:
          "Before entering its linen archival sleeve, each object receives a struck edition numeral, craftsman cipher, and final warm beeswax conditioning.",
        diagramLabel: "Schematic of brass hallmark punch and edition coordinate grid",
      },
    },
    archiveEyebrow: "CURATORIAL ARCHIVE",
    archiveTitle: "Four material studies from the current edition.",
    materialLabel: "MATERIAL",
    dimensionsLabel: "DIMENSIONS",
    yearLabel: "EDITION",
    provenanceLabel: "PROVENANCE",
    chapters: {
      I: {
        numeral: "I",
        title: "Roman Travertine Vessel",
        subtitle: "Hand-lathed porous limestone",
        material: "Unfilled Tivoli Travertine",
        dimensions: "280 × 190 × 190 mm",
        year: "Ed. 45 / 2026",
        provenance: "Quarry Bed IV, Lazio",
        essay:
          "Leaves open mineral cavities unsealed so oblique afternoon light settles unevenly across every turned meridian.",
        plateTag: "SPECIMEN PLATE I",
      },
      II: {
        numeral: "II",
        title: "Aged Bronze Incense Tray",
        subtitle: "Lost-wax cast architectural channel",
        material: "Brushed Silicon Bronze",
        dimensions: "340 × 68 × 24 mm",
        year: "Ed. 80 / 2026",
        provenance: "Fonderia Brera, Milan",
        essay:
          "Oxidation deepens organically along the milled ridge through daily botanical burning, shifting from amber copper to warm umber.",
        plateTag: "SPECIMEN PLATE II",
      },
      III: {
        numeral: "III",
        title: "Charred Cedar Reading Stool",
        subtitle: "Mortise-and-tenon joinery without metal",
        material: "Yoshino Cedar, Beeswax",
        dimensions: "420 × 310 × 440 mm",
        year: "Ed. 24 / 2026",
        provenance: "Mount Yoshino Timber Guild",
        essay:
          "Kiln-charred winter growth rings sealed in raw mountain beeswax balance dry warmth with quiet architectural permanence.",
        plateTag: "SPECIMEN PLATE III",
      },
      IV: {
        numeral: "IV",
        title: "Belgian Linen Acoustic Screen",
        subtitle: "Three-panel folding room divider",
        material: "Unbleached Belgian Flax, Ash",
        dimensions: "1440 × 32 × 1680 mm",
        year: "Ed. 18 / 2026",
        provenance: "Kortrijk Looms, Flanders",
        essay:
          "Heavy 640 gsm raw flax stretched over steam-bent ash stiles softens room reverberation while diffusing low north daylight.",
        plateTag: "SPECIMEN PLATE IV",
      },
    },
    patinaEyebrow: "MATERIAL & PATINA LIBRARY",
    patinaTitle: "Observe how unsealed matter deepens over a decade.",
    patinaYear0Label: "Year 0 · Fresh Studio",
    patinaYear10Label: "Year 10 · Natural Patina",
    patinaHexLabel: "TONAL READING",
    patinaFinishLabel: "SURFACE CHARACTER",
    patinaNotesLabel: "AGING OBSERVATION",
    materials: {
      travertine: {
        name: "Roman Travertine",
        origin: "Tivoli Quarry · Porous CaCO₃",
        year0: {
          toneLabel: "Warm Ivory Chalk · #E6DEC8",
          finish: "Dry honed matte, crisp mineral pores",
          note: "Freshly turned limestone displays pale bone veining and powdery open strata ready to absorb ambient warmth.",
        },
        year10: {
          toneLabel: "Honeyed Ochre · #C9BA9A",
          finish: "Satin rim burnish from hand contact",
          note: "A decade of air exposure and handling softens pore rims into a mellow parchment amber with deeper shadow hollows.",
        },
      },
      bronze: {
        name: "Silicon Bronze",
        origin: "Brera Foundry · CuSi₃ Alloy",
        year0: {
          toneLabel: "Raw Champagne Copper · #C48A5A",
          finish: "Linear radial brush, warm metallic sheen",
          note: "Freshly milled silicon bronze carries a luminous rose-gold warmth prior to atmospheric sulfur oxidation.",
        },
        year10: {
          toneLabel: "Deep Espresso Umber · #5B4132",
          finish: "Velvet oxide crust with bright touch edges",
          note: "Ten years of daily incense and touch forge a protective dark bronze patina while ridges stay burnished brass.",
        },
      },
      cedar: {
        name: "Charred Yoshino Cedar",
        origin: "Nara Forestry · Yakisugi Heartwood",
        year0: {
          toneLabel: "Soot Charcoal · #342E2A",
          finish: "Wire-brushed velvet grain & dry beeswax",
          note: "Immediately after kiln charring and brushing, dense winter ridges stand proud in crisp soot-black relief.",
        },
        year10: {
          toneLabel: "Burnished Chestnut · #5E4B3E",
          finish: "Lustrous wax polish along seat crest",
          note: "Seated friction and room sunlight gently wear soot tips back toward warm reddish cedar undertones.",
        },
      },
      linen: {
        name: "Belgian Raw Linen",
        origin: "Lys River Retted · 640 gsm Flax",
        year0: {
          toneLabel: "Unbleached Flax · #DDD3BE",
          finish: "Crisp slubbed plain weave",
          note: "Dew-retted stalks retain cool silver-oatmeal undertones and palpable tension across ash frames.",
        },
        year10: {
          toneLabel: "Sun-Bleached Alabaster · #EFE9DC",
          finish: "Supple draped weave, softened slubs",
          note: "Ten summers of diffused window light softly bleach outer fibers to pale museum parchment without losing tensile grain.",
        },
      },
    },
    journalEyebrow: "QUARTERLY DISPATCHES",
    journalTitle: "Field notes on mineral silence, joinery, and slow decay.",
    readDispatchLabel: "Read Excerpt",
    closeDispatchLabel: "Close Excerpt",
    dispatches: [
      {
        issue: "DISPATCH 041 · GEOLOGY",
        readTime: "7 MIN READ",
        title: "Why We Leave Tivoli Cavities Unfilled",
        summary:
          "Rejecting epoxy resin fillers allows natural acoustic absorption and authentic shadow relief across cut limestone.",
        author: "Elena Conti · Milan",
        excerpt:
          "Commercial stone yards routinely flood porous travertine with tinted polyester before a block ever reaches the lathe. Once sealed, the stone behaves like plastic under noon sun. Leaving those millimeter hollows intact preserves the quiet micro-shadows that give mineral architecture its pulse.",
      },
      {
        issue: "DISPATCH 042 · JOINERY",
        readTime: "9 MIN READ",
        title: "Dry Wedges & Seasonal Humidity in Kyoto",
        summary:
          "Designing wooden stools that breathe through monsoon summers without steel fasteners or synthetic glue.",
        author: "Kenji Takahashi · Kyoto",
        excerpt:
          "Between June rains and January frost, a cedar tenon swells and contracts by nearly a full millimeter. Rather than fighting seasonal movement with screws, our wedged through-tenons tighten naturally under load and can be tapped true after twenty years of service.",
      },
      {
        issue: "DISPATCH 043 · TEXTILES",
        readTime: "6 MIN READ",
        title: "Dew-Retted Flax as Acoustic Architecture",
        summary:
          "Measuring how heavy unbleached Belgian linen dampens hard plaster reflections in modern listening rooms.",
        author: "Astrid Lindholm · Copenhagen",
        excerpt:
          "In rooms stripped of heavy drapery, sound bounces sharply off concrete and glass. Stretching dual layers of 640-gram raw flax over an open ash cavity absorbs mid-frequency chatter while letting morning air pass freely through the weave.",
      },
    ],
    directoryEyebrow: "GLOBAL ATELIERS",
    directoryTitle: "Visit a physical listening and material room.",
    hoursLabel: "OPENING HOURS",
    focusLabel: "CURATORIAL FOCUS",
    slotLabel: "SELECT VIEWING TIME",
    appointmentBtn: "Request Private Viewing",
    appointmentConfirmed: "Private viewing request noted",
    conciergeRefLabel: "DOSSIER REF",
    timeSlots: [
      "11:00 · Morning Light",
      "14:30 · Afternoon Salon",
      "17:00 · Dusk Viewing",
    ],
    cities: {
      kyoto: {
        name: "Kyoto",
        atelierTitle: "Kyoto Atelier",
        address: "Nakagyo-ku, Sanjo-dori 48, Kyoto",
        focus: "Cedar joinery, raw paper acoustics, botanical essence bar",
        hours: "Wed – Sun, 11:00 – 18:30",
        lightOrientation: "North-East Courtyard Light",
        roomSize: "68 m² Timber Machiya",
      },
      copenhagen: {
        name: "Copenhagen",
        atelierTitle: "Copenhagen Atelier",
        address: "Bredgade 62, Indre By, København",
        focus: "Nordic limestone monoliths & natural daylight gallery",
        hours: "Tue – Sat, 10:30 – 18:00",
        lightOrientation: "High Baltic Skylight",
        roomSize: "94 m² Lime-Plaster Vault",
      },
      milan: {
        name: "Milan",
        atelierTitle: "Milan Atelier",
        address: "Via Solferino 19, Brera, Milano",
        focus: "Cast bronze editions & architectural study library",
        hours: "Tue – Sat, 11:00 – 19:00",
        lightOrientation: "Cloister Arcades · South-West",
        roomSize: "112 m² Palazzo Wing",
      },
    },
    colophonNote:
      "An independent design monograph publishing annual studies in stone, cast bronze, timber, and raw textiles.",
    footerColumns: [
      {
        heading: "Monograph",
        links: ["Curatorial Manifesto", "Four-Stage Craft", "Object Archive", "Patina Library"],
      },
      {
        heading: "Dispatches",
        links: ["Tivoli Cavities", "Kyoto Joinery", "Flanders Linen", "Back Issues"],
      },
      {
        heading: "Ateliers",
        links: ["Kyoto · Sanjo-dori", "Copenhagen · Bredgade", "Milan · Brera", "Private Concierge"],
      },
    ],
    footer: "Fictional editorial brand website for Design Codex (editorial-atelier).",
    copyrightLine: "MAISON VERLAIR · EDITION N° 14 · ARCHIVAL MONOGRAPH",
  },
  "zh-CN": {
    issueLabel: "第 14 辑 · 京都 · 哥本哈根 · 米兰",
    navAriaLabel: "刊物章节导航",
    navLinks: ["刊物序言", "造物工艺", "器物档案", "全球工坊"],
    inquiryCta: "预约品鉴",
    chapterEyebrow: "秋季专刊 — 器物与矿石之静",
    headline: "经由时间与矿物打磨的恒久器物。",
    manifesto:
      "Maison Verlair 以年度限量编号形式打造建筑感器皿、植物萃取香氛与实木家具，让材质在几十年日常使用中自然沉淀温润包浆。",
    exploreCta: "翻阅章节档案",
    secondaryCta: "探索造物流程",
    plateCaption: "图版 01 — 洞石基座与铸铜拱门器皿",
    plateSubcaption: "太阳方位角 14° · 自然采光静物研究",
    heroMetrics: [
      { value: "45", label: "年度限量编号作品" },
      { value: "4", label: "未封釉天然原矿材质" },
      { value: "50 年", label: "预设时间包浆跨度" },
    ],
    manifestoCoordLeft: "第 14 辑 — 器物与矿石",
    manifestoCoordRight: "档案坐标 · 35°00'N 135°46'E",
    manifestoEyebrow: "策展宣言",
    pullQuote:
      "我们拒绝随季即抛的流行制造。每一件器皿在车削、铸造或榫卯之初，便预留了记录五十载日光与抚触的余地。",
    quoteAttribution: "— H. VERLAIR，创始档案总监",
    manifestoColumns: [
      {
        title: "拒绝合成封层",
        body: "化工清漆虽能锁住出厂时的表面，却隔绝了人与物的对话。保留石灰华孔隙、仅以天然山蜡养护杉木，方能让器物真实记录所处空间的湿度与光影。",
      },
      {
        title: "可追溯的产区档案",
        body: "每件典藏器物皆手工敲印铸造坐标与采石岩层编号，令建筑师与藏家得以追溯原材诞生那座山脊或古窑。",
      },
    ],
    craftEyebrow: "工坊制造法",
    craftTitle: "从矿脉采石到手工敲印的四道严谨工序。",
    stagePrevLabel: "上一工序",
    stageNextLabel: "下一工序",
    telemetryLabels: {
      origin: "产区工坊",
      tooling: "核心工具",
      tolerance: "工艺公差",
      duration: "工时周期",
    },
    stages: {
      quarry: {
        num: "01",
        title: "矿脉采石",
        subtitle: "顺应沉积岩层理的秋季开料",
        origin: "拉齐奥 蒂沃利山脊",
        tooling: "金刚石绳锯与橡木楔",
        tolerance: "± 1.5 mm 解理面",
        duration: "18 天",
        notes:
          "仅在干燥秋季沿着天然水成沉积纹路开采毛坯块，避免内部含水压破坏多孔石灰华的原生微结构。",
        diagramLabel: "地质岩层与天然石块解理开采示意图",
      },
      lathe: {
        num: "02",
        title: "金刚石车削",
        subtitle: "水雾冷却下的低速旋转掏空",
        origin: "米兰 布雷拉车工坊",
        tooling: "单晶金刚石车刀",
        tolerance: "± 0.15 mm 壁厚",
        duration: "14 小时",
        notes:
          "石柱以每分钟 180 转在矿泉水雾下缓慢车削成形，刻意保留微细同心刀痕，而非过度抛光磨平天然肌理。",
        diagramLabel: "车床卡盘与石器壁厚截面图",
      },
      kiln: {
        num: "03",
        title: "还原窑烧",
        subtitle: "低氧碳化与矿物氧化浴",
        origin: "京都 奈良烧窑",
        tooling: "松炭低氧焖窑炉",
        tolerance: "680 °C ± 8 °C",
        duration: "72 小时",
        notes:
          "吉野杉木坯在松灰窑室轻度表面碳化；硅青铜则浸入温热天然硫磺矿物浴，诱发出深邃内敛的浓缩咖啡色氧化底膜。",
        diagramLabel: "还原窑热力学温区剖面示意图",
      },
      stamping: {
        num: "04",
        title: "手工敲印",
        subtitle: "冷锻编号钢印与蜂蜡收光",
        origin: "哥本哈根 内城装帧室",
        tooling: "淬火黄铜印模",
        tolerance: "0.4 mm 压痕深度",
        duration: "6 小时",
        notes:
          "在装入亚麻布档案袋前，每件成品底部均由工匠手工敲印年度限量编号与匠师暗记，并擦拭温热生蜂蜡。",
        diagramLabel: "黄铜印模与编号坐标网格图",
      },
    },
    archiveEyebrow: "策展材质档案",
    archiveTitle: "本季年度刊录的四组材质实验。",
    materialLabel: "核心材质",
    dimensionsLabel: "器物尺寸",
    yearLabel: "发行编号",
    provenanceLabel: "原材出处",
    chapters: {
      I: {
        numeral: "I",
        title: "罗马洞石静物花器",
        subtitle: "手工车削多孔天然石灰华",
        material: "未填孔蒂沃利白洞石",
        dimensions: "280 × 190 × 190 mm",
        year: "限量 45 件 / 2026",
        provenance: "意大利拉齐奥 4 号矿层",
        essay:
          "特意保留天然石材表面微小孔隙，让斜射的午后日光与空气随四季流转在石壁经线上留下柔和阴影。",
        plateTag: "典藏图版 I",
      },
      II: {
        numeral: "II",
        title: "手作氧化青铜香盘",
        subtitle: "失蜡法铸造建筑凹槽线香器",
        material: "拉丝硅青铜",
        dimensions: "340 × 68 × 24 mm",
        year: "限量 80 件 / 2026",
        provenance: "米兰 布雷拉铸造坊",
        essay:
          "随着植物线香日复一日燃烧，铜面沿切削棱线缓慢生成沉稳深棕氧化层，从浅琥珀铜渐变为厚重茶棕。",
        plateTag: "典藏图版 II",
      },
      III: {
        numeral: "III",
        title: "烧杉实木阅读矮凳",
        subtitle: "零五金传统榫卯结构",
        material: "吉野杉木、天然蜂蜡",
        dimensions: "420 × 310 × 440 mm",
        year: "限量 24 件 / 2026",
        provenance: "日本吉野山林木工坊",
        essay:
          "窑火轻炙后刷涂天然山蜡的冬轮木纹，在克制的建筑几何尺度中兼具刚性与温润触感。",
        plateTag: "典藏图版 III",
      },
      IV: {
        numeral: "IV",
        title: "比利时原麻声学屏风",
        subtitle: "三折建筑室内空间隔断",
        material: "未漂白比利时亚麻、白蜡木",
        dimensions: "1440 × 32 × 1680 mm",
        year: "限量 18 件 / 2026",
        provenance: "佛兰德斯 科特赖克织布坊",
        essay:
          "将 640 克重磅原麻张紧于蒸弯白蜡木框之上，柔和吸收室内生硬回声，同时柔化北向天光。",
        plateTag: "典藏图版 IV",
      },
    },
    patinaEyebrow: "材质与时光包浆库",
    patinaTitle: "观察未经封闭的原生材质如何在十年间悄然蜕变。",
    patinaYear0Label: "第 0 年 · 初成出窑",
    patinaYear10Label: "第 10 年 · 自然包浆",
    patinaHexLabel: "色相读数",
    patinaFinishLabel: "表面质感",
    patinaNotesLabel: "十年演进观察",
    materials: {
      travertine: {
        name: "罗马洞石",
        origin: "蒂沃利采石场 · 多孔碳酸钙",
        year0: {
          toneLabel: "暖象牙粉白 · #E6DEC8",
          finish: "干磨哑光，孔洞棱线清冽",
          note: "初车削完成的石灰华呈现浅骨白岩脉与干爽开放孔隙，静候空气与光线渗入。",
        },
        year10: {
          toneLabel: "蜂蜜赭黄 · #C9BA9A",
          finish: "手掌抚触边缘形成温润缎光",
          note: "十年空气氧化与抚摸令孔缘磨圆，色调沉稳为羊皮纸般的暖琥珀色，凹槽阴影愈加沉静。",
        },
      },
      bronze: {
        name: "硅青铜",
        origin: "布雷拉铸造坊 · CuSi₃ 合金",
        year0: {
          toneLabel: "浅香槟红铜 · #C48A5A",
          finish: "径向拉丝，微带暖金金属光",
          note: "刚加工完成的硅青铜散发柔和玫瑰金光泽，尚未与空气中的微量硫化物结合。",
        },
        year10: {
          toneLabel: "深焙褐棕 · #5B4132",
          finish: "丝绒般深褐氧化皮与亮铜棱角",
          note: "历经十年线香烟岚与手指摩挲，凹处沉淀出深褐色保护膜，高点棱线则愈擦愈亮。",
        },
      },
      cedar: {
        name: "烧杉实木",
        origin: "奈良林区 · 吉野杉芯材",
        year0: {
          toneLabel: "炭黑墨烟 · #342E2A",
          finish: "钢刷浮雕木纹与干性蜂蜡",
          note: "窑烧刷去软木质后，致密的冬季年轮脊线如浮雕般挺立，呈深沉炭黑色。",
        },
        year10: {
          toneLabel: "温润栗棕 · #5E4B3E",
          finish: "坐面棱脊泛出琥珀蜡光",
          note: "十年落座摩擦与散射日光让表层炭灰轻褪，渐渐透出底层杉木特有的暖红褐色。",
        },
      },
      linen: {
        name: "比利时原麻",
        origin: "利斯河露水沤麻 · 640 克重磅",
        year0: {
          toneLabel: "燕麦原麻 · #DDD3BE",
          finish: "挺括竹节平纹织造",
          note: "自然露水沤制保留了亚麻茎秆冷冽的银灰燕麦色调，张紧于木框上极具建筑张力。",
        },
        year10: {
          toneLabel: "日晒雪花白 · #EFE9DC",
          finish: "纤维蓬松柔顺，垂坠温和",
          note: "十年窗边柔和日光缓慢漂白表层亚麻纤维，渐变为博物馆档案纸般的浅米色而韧性不减。",
        },
      },
    },
    journalEyebrow: "季度刊物专稿",
    journalTitle: "关于矿石沉默、无五金木作与缓慢演化的田野随笔。",
    readDispatchLabel: "展开摘录",
    closeDispatchLabel: "收起摘录",
    dispatches: [
      {
        issue: "专稿 041 · 地质学",
        readTime: "7 分钟阅读",
        title: "为何我们坚持不填补蒂沃利洞石孔隙",
        summary: "拒绝环氧树脂填缝剂，才能保留切割石灰华的天然吸声性与微尺度阴影层次。",
        author: "Elena Conti · 米兰",
        excerpt:
          "商业石材厂习惯在荒料上车床前就用调色聚酯树脂灌满所有孔隙。一旦被塑料填死，石材在正午阳光下便失去了呼吸感。保留毫米级原生孔洞，正是石质建筑拥有静谧呼吸脉搏的关键。",
      },
      {
        issue: "专稿 042 · 传统木作",
        readTime: "9 分钟阅读",
        title: "京都梅雨与干木楔榫卯的季节呼吸",
        summary: "如何不使用一颗螺丝或化工胶水，设计出能随梅雨与冬霜自由伸缩的实木坐具。",
        author: "高桥健司 · 京都",
        excerpt:
          "在六月梅雨与一月寒霜之间，一块吉野杉木榫头的湿胀干缩可接近一毫米。与其用钢钉强行锁死导致开裂，不如借力打力——穿榫与反楔结构会在承重时自然咬合得愈发紧密。",
      },
      {
        issue: "专稿 043 · 声学织物",
        readTime: "6 分钟阅读",
        title: "露水沤麻作为建筑室内的声学缓冲层",
        summary: "实测重磅未漂白比利时亚麻如何柔化现代灰泥与玻璃空间中的生硬反射音。",
        author: "Astrid Lindholm · 哥本哈根",
        excerpt:
          "在去除了厚重窗帘的极简房间里，人声会在混凝土与玻璃之间剧烈反弹。将双层 640 克原麻绷于敞开的白蜡木框间，既可吸收中频杂音，又能让清晨微风穿织物而过。",
      },
    ],
    directoryEyebrow: "全球实体工坊",
    directoryTitle: "预约造访线下材质陈列与静思空间。",
    hoursLabel: "开放时间",
    focusLabel: "空间侧重",
    slotLabel: "选择品鉴时段",
    appointmentBtn: "申请私人预约",
    appointmentConfirmed: "已登记您的私人品鉴意向",
    conciergeRefLabel: "预约编号",
    timeSlots: ["11:00 · 晨光初照", "14:30 · 午后沙龙", "17:00 · 暮色静赏"],
    cities: {
      kyoto: {
        name: "京都",
        atelierTitle: "京都工坊",
        address: "京都市中京区三条通 48 号",
        focus: "吉野杉榫卯陈列、和纸声学空间与植物香氛吧台",
        hours: "周三至周日 11:00 – 18:30",
        lightOrientation: "东北向枯山水庭院采光",
        roomSize: "68 m² 町屋木构空间",
      },
      copenhagen: {
        name: "哥本哈根",
        atelierTitle: "哥本哈根工坊",
        address: "Bredgade 62, Indre By, 哥本哈根",
        focus: "北欧石灰石整石陈列与自然天光画廊",
        hours: "周二至周六 10:30 – 18:00",
        lightOrientation: "波罗的海高窗自然天光",
        roomSize: "94 m² 石灰泥拱顶展室",
      },
      milan: {
        name: "米兰",
        atelierTitle: "米兰工坊",
        address: "Via Solferino 19, Brera, 米兰",
        focus: "铸铜限量典藏系列与建筑设计图书馆",
        hours: "周二至周六 11:00 – 19:00",
        lightOrientation: "西南向修道院回廊采光",
        roomSize: "112 m² 历史府邸偏厅",
      },
    },
    colophonNote: "独立设计专刊与材质工坊，每年出版石材、铸铜、原木与未漂白织物的限量实作研究。",
    footerColumns: [
      {
        heading: "专刊目录",
        links: ["品牌策展宣言", "四道造物工序", "四件器物档案", "十年包浆库"],
      },
      {
        heading: "季度随笔",
        links: ["蒂沃利矿孔", "京都木楔榫卯", "佛兰德斯原麻", "往期期刊"],
      },
      {
        heading: "全球工坊",
        links: ["京都 · 三条通", "哥本哈根 · Bredgade", "米兰 · 布雷拉", "私人品鉴礼宾"],
      },
    ],
    footer: "Design Codex 原创虚构杂志感品牌官网（editorial-atelier 规范实现）。",
    copyrightLine: "MAISON VERLAIR · 第 14 辑 · 典藏专刊",
  },
  "zh-TW": {
    issueLabel: "第 14 輯 · 京都 · 哥本哈根 · 米蘭",
    navAriaLabel: "刊物章節導覽",
    navLinks: ["刊物序言", "造物工藝", "器物檔案", "全球工坊"],
    inquiryCta: "預約鑑賞",
    chapterEyebrow: "秋季專刊 — 器物與礦石之靜",
    headline: "經由時間與礦物打磨的恆久器物。",
    manifesto:
      "Maison Verlair 以年度限量編號形式打造建築感器皿、植物萃取香氛與實木家具，讓材質在數十年日常使用中自然沉澱溫潤光澤。",
    exploreCta: "翻閱章節檔案",
    secondaryCta: "探索造物流程",
    plateCaption: "圖版 01 — 洞石基座與鑄銅拱門器皿",
    plateSubcaption: "太陽方位角 14° · 自然採光靜物研究",
    heroMetrics: [
      { value: "45", label: "年度限量編號作品" },
      { value: "4", label: "未封釉天然原礦材質" },
      { value: "50 年", label: "預設時間包漿跨度" },
    ],
    manifestoCoordLeft: "第 14 輯 — 器物與礦石",
    manifestoCoordRight: "檔案座標 · 35°00'N 135°46'E",
    manifestoEyebrow: "策展宣言",
    pullQuote:
      "我們拒絕隨季即拋的流行製造。每一件器皿在車削、鑄造或榫卯之初，便預留了記錄五十載日光與撫觸的餘地。",
    quoteAttribution: "— H. VERLAIR，創始檔案總監",
    manifestoColumns: [
      {
        title: "拒絕合成封層",
        body: "化工清漆雖能鎖住出廠時的表面，卻隔絕了人與物的對話。保留石灰華孔隙、僅以天然山蠟養護杉木，方能讓器物真實記錄所處空間的濕度與光影。",
      },
      {
        title: "可追溯的產區檔案",
        body: "每件典藏器物皆手工敲印鑄造座標與採石岩層編號，令建築師與藏家得以追溯原材誕生那座山脊或古窯。",
      },
    ],
    craftEyebrow: "工坊製造法",
    craftTitle: "從礦脈採石到手工敲印的四道嚴謹工序。",
    stagePrevLabel: "上一工序",
    stageNextLabel: "下一工序",
    telemetryLabels: {
      origin: "產區工坊",
      tooling: "核心工具",
      tolerance: "工藝公差",
      duration: "工時週期",
    },
    stages: {
      quarry: {
        num: "01",
        title: "礦脈採石",
        subtitle: "順應沉積岩層理的秋季開料",
        origin: "拉齊奧 蒂沃利山脊",
        tooling: "金剛石繩鋸與橡木楔",
        tolerance: "± 1.5 mm 解理面",
        duration: "18 天",
        notes:
          "僅在乾燥秋季沿著天然水成沉積紋路開採毛坯塊，避免內部含水壓破壞多孔石灰華的原生微結構。",
        diagramLabel: "地質岩層與天然石塊解理開採示意圖",
      },
      lathe: {
        num: "02",
        title: "金剛石車削",
        subtitle: "水霧冷卻下的低速旋轉掏空",
        origin: "米蘭 布雷拉車工坊",
        tooling: "單晶金剛石車刀",
        tolerance: "± 0.15 mm 壁厚",
        duration: "14 小時",
        notes:
          "石柱以每分鐘 180 轉在礦泉水霧下緩慢車削成形，刻意保留微細同心刀痕，而非過度拋光磨平天然肌理。",
        diagramLabel: "車床卡盤與石器壁厚截面圖",
      },
      kiln: {
        num: "03",
        title: "還原窯燒",
        subtitle: "低氧碳化與礦物氧化浴",
        origin: "京都 奈良燒窯",
        tooling: "松炭低氧燜窯爐",
        tolerance: "680 °C ± 8 °C",
        duration: "72 小時",
        notes:
          "吉野杉木坯在松灰窯室輕度表面碳化；矽青銅則浸入溫熱天然硫磺礦物浴，誘發出深邃內斂的濃縮咖啡色氧化底膜。",
        diagramLabel: "還原窯熱力學溫區剖面示意圖",
      },
      stamping: {
        num: "04",
        title: "手工敲印",
        subtitle: "冷鍛編號鋼印與蜂蠟收光",
        origin: "哥本哈根 內城裝幀室",
        tooling: "淬火黃銅印模",
        tolerance: "0.4 mm 壓痕深度",
        duration: "6 小時",
        notes:
          "在裝入亞麻布檔案袋前，每件成品底部均由工匠手工敲印年度限量編號與匠師暗記，並擦拭溫熱生蜂蠟。",
        diagramLabel: "黃銅印模與編號座標網格圖",
      },
    },
    archiveEyebrow: "策展材質檔案",
    archiveTitle: "本季年度刊錄的四組材質實驗。",
    materialLabel: "核心材質",
    dimensionsLabel: "器物尺寸",
    yearLabel: "發行編號",
    provenanceLabel: "原材出處",
    chapters: {
      I: {
        numeral: "I",
        title: "羅馬洞石靜物花器",
        subtitle: "手工車削多孔天然石灰華",
        material: "未填孔蒂沃利白洞石",
        dimensions: "280 × 190 × 190 mm",
        year: "限量 45 件 / 2026",
        provenance: "義大利拉齊奧 4 號礦層",
        essay:
          "特意保留天然石材表面微小孔隙，讓斜射的午後日光與空氣隨四季流轉在石壁經線上留下柔和陰影。",
        plateTag: "典藏圖版 I",
      },
      II: {
        numeral: "II",
        title: "手作氧化青銅香盤",
        subtitle: "失蠟法鑄造建築凹槽線香器",
        material: "拉絲矽青銅",
        dimensions: "340 × 68 × 24 mm",
        year: "限量 80 件 / 2026",
        provenance: "米蘭 布雷拉鑄造坊",
        essay:
          "隨著植物線香日復一日燃燒，銅面沿切削稜線緩慢生成沉穩深棕氧化層，從淺琥珀銅漸變為厚重茶棕。",
        plateTag: "典藏圖版 II",
      },
      III: {
        numeral: "III",
        title: "燒杉實木閱讀矮凳",
        subtitle: "零五金傳統榫卯結構",
        material: "吉野杉木、天然蜂蠟",
        dimensions: "420 × 310 × 440 mm",
        year: "限量 24 件 / 2026",
        provenance: "日本吉野山林木工坊",
        essay:
          "窯火輕炙後刷塗天然山蠟的冬輪木紋，在克制的建築幾何尺度中兼具剛性與溫潤觸感。",
        plateTag: "典藏圖版 III",
      },
      IV: {
        numeral: "IV",
        title: "比利時原麻聲學屏風",
        subtitle: "三折建築室內空間隔斷",
        material: "未漂白比利時亞麻、白蠟木",
        dimensions: "1440 × 32 × 1680 mm",
        year: "限量 18 件 / 2026",
        provenance: "佛蘭德斯 科特賴克織布坊",
        essay:
          "將 640 克重磅原麻張緊於蒸彎白蠟木框之上，柔和吸收室內生硬回聲，同時柔化北向天光。",
        plateTag: "典藏圖版 IV",
      },
    },
    patinaEyebrow: "材質與時光包漿庫",
    patinaTitle: "觀察未經封閉的原生材質如何在十年間悄然蛻變。",
    patinaYear0Label: "第 0 年 · 初成出窯",
    patinaYear10Label: "第 10 年 · 自然包漿",
    patinaHexLabel: "色相讀數",
    patinaFinishLabel: "表面質感",
    patinaNotesLabel: "十年演進觀察",
    materials: {
      travertine: {
        name: "羅馬洞石",
        origin: "蒂沃利採石場 · 多孔碳酸鈣",
        year0: {
          toneLabel: "暖象牙粉白 · #E6DEC8",
          finish: "乾磨啞光，孔洞稜線清冽",
          note: "初車削完成的石灰華呈現淺骨白岩脈與乾爽開放孔隙，靜候空氣與光線滲入。",
        },
        year10: {
          toneLabel: "蜂蜜赭黃 · #C9BA9A",
          finish: "手掌撫觸邊緣形成溫潤緞光",
          note: "十年空氣氧化與撫摸令孔緣磨圓，色調沉穩為羊皮紙般的暖琥珀色，凹槽陰影愈加沉靜。",
        },
      },
      bronze: {
        name: "矽青銅",
        origin: "布雷拉鑄造坊 · CuSi₃ 合金",
        year0: {
          toneLabel: "淺香檳紅銅 · #C48A5A",
          finish: "徑向拉絲，微帶暖金金屬光",
          note: "剛加工完成的矽青銅散發柔和玫瑰金光澤，尚未與空氣中的微量硫化物結合。",
        },
        year10: {
          toneLabel: "深焙褐棕 · #5B4132",
          finish: "絲絨般深褐氧化皮與亮銅稜角",
          note: "歷經十年線香煙嵐與手指摩挲，凹處沉澱出深褐色保護膜，高點稜線則愈擦愈亮。",
        },
      },
      cedar: {
        name: "燒杉實木",
        origin: "奈良林區 · 吉野杉芯材",
        year0: {
          toneLabel: "炭黑墨煙 · #342E2A",
          finish: "鋼刷浮雕木紋與乾性蜂蠟",
          note: "窯燒刷去軟木質後，緻密的冬季年輪脊線如浮雕般挺立，呈深沉炭黑色。",
        },
        year10: {
          toneLabel: "溫潤栗棕 · #5E4B3E",
          finish: "坐面稜脊泛出琥珀蠟光",
          note: "十年落座摩擦與散射日光讓表層炭灰輕褪，漸漸透出底層杉木特有的暖紅褐色。",
        },
      },
      linen: {
        name: "比利時原麻",
        origin: "利斯河露水漚麻 · 640 克重磅",
        year0: {
          toneLabel: "燕麥原麻 · #DDD3BE",
          finish: "挺括竹節平紋織造",
          note: "自然露水漚製保留了亞麻莖稈冷冽的銀灰燕麥色調，張緊於木框上極具建築張力。",
        },
        year10: {
          toneLabel: "日曬雪花白 · #EFE9DC",
          finish: "纖維蓬鬆柔順，垂墜溫和",
          note: "十年窗邊柔和日光緩慢漂白表層亞麻纖維，漸變為博物館檔案紙般的淺米色而韌性不減。",
        },
      },
    },
    journalEyebrow: "季度刊物專稿",
    journalTitle: "關於礦石沉默、無五金木作與緩慢演化的田野隨筆。",
    readDispatchLabel: "展開摘錄",
    closeDispatchLabel: "收起摘錄",
    dispatches: [
      {
        issue: "專稿 041 · 地質學",
        readTime: "7 分鐘閱讀",
        title: "為何我們堅持不填補蒂沃利洞石孔隙",
        summary: "拒絕環氧樹脂填縫劑，才能保留切割石灰華的天然吸聲性與微尺度陰影層次。",
        author: "Elena Conti · 米蘭",
        excerpt:
          "商業石材廠習慣在荒料上車床前就用調色聚酯樹脂灌滿所有孔隙。一旦被塑膠填死，石材在正午陽光下便失去了呼吸感。保留毫米級原生孔洞，正是石質建築擁有靜謐呼吸脈搏的關鍵。",
      },
      {
        issue: "專稿 042 · 傳統木作",
        readTime: "9 分鐘閱讀",
        title: "京都梅雨與乾木楔榫卯的季節呼吸",
        summary: "如何不使用一顆螺絲或化工膠水，設計出能隨梅雨與冬霜自由伸縮的實木坐具。",
        author: "高橋健司 · 京都",
        excerpt:
          "在六月梅雨與一月寒霜之間，一塊吉野杉木榫頭的濕脹乾縮可接近一公釐。與其用鋼釘強行鎖死導致開裂，不如借力打力——穿榫與反楔結構會在承重時自然咬合得愈發緊密。",
      },
      {
        issue: "專稿 043 · 聲學織物",
        readTime: "6 分鐘閱讀",
        title: "露水漚麻作為建築室內的聲學緩衝層",
        summary: "實測重磅未漂白比利時亞麻如何柔化現代灰泥與玻璃空間中的生硬反射音。",
        author: "Astrid Lindholm · 哥本哈根",
        excerpt:
          "在去除了厚重窗簾的極簡房間裡，人聲會在混凝土與玻璃之間劇烈反彈。將雙層 640 克原麻繃於敞開的白蠟木框間，既可吸收中頻雜音，又能讓清晨微風穿織物而過。",
      },
    ],
    directoryEyebrow: "全球實體工坊",
    directoryTitle: "預約造訪線下材質陳列與靜思空間。",
    hoursLabel: "開放時間",
    focusLabel: "空間側重",
    slotLabel: "選擇鑑賞時段",
    appointmentBtn: "申請私人預約",
    appointmentConfirmed: "已登記您的私人鑑賞意向",
    conciergeRefLabel: "預約編號",
    timeSlots: ["11:00 · 晨光初照", "14:30 · 午後沙龍", "17:00 · 暮色靜賞"],
    cities: {
      kyoto: {
        name: "京都",
        atelierTitle: "京都工坊",
        address: "京都市中京區三條通 48 號",
        focus: "吉野杉榫卯陳列、和紙聲學空間與植物香氛吧台",
        hours: "週三至週日 11:00 – 18:30",
        lightOrientation: "東北向枯山水庭院採光",
        roomSize: "68 m² 町屋木構空間",
      },
      copenhagen: {
        name: "哥本哈根",
        atelierTitle: "哥本哈根工坊",
        address: "Bredgade 62, Indre By, 哥本哈根",
        focus: "北歐石灰石整石陳列與自然天光畫廊",
        hours: "週二至週六 10:30 – 18:00",
        lightOrientation: "波羅的海高窗自然天光",
        roomSize: "94 m² 石灰泥拱頂展室",
      },
      milan: {
        name: "米蘭",
        atelierTitle: "米蘭工坊",
        address: "Via Solferino 19, Brera, 米蘭",
        focus: "鑄銅限量典藏系列與建築設計圖書館",
        hours: "週二至週六 11:00 – 19:00",
        lightOrientation: "西南向修道院迴廊採光",
        roomSize: "112 m² 歷史府邸偏廳",
      },
    },
    colophonNote: "獨立設計專刊與材質工坊，每年出版石材、鑄銅、原木與未漂白織物的限量實作研究。",
    footerColumns: [
      {
        heading: "專刊目錄",
        links: ["品牌策展宣言", "四道造物工序", "四件器物檔案", "十年包漿庫"],
      },
      {
        heading: "季度隨筆",
        links: ["蒂沃利礦孔", "京都木楔榫卯", "佛蘭德斯原麻", "往期期刊"],
      },
      {
        heading: "全球工坊",
        links: ["京都 · 三條通", "哥本哈根 · Bredgade", "米蘭 · 布雷拉", "私人鑑賞禮賓"],
      },
    ],
    footer: "Design Codex 原創虛構雜誌感品牌官網（editorial-atelier 規範實作）。",
    copyrightLine: "MAISON VERLAIR · 第 14 輯 · 典藏專刊",
  },
  ja: {
    issueLabel: "ISSUE N° 14 · 京都 · コペンハーゲン · ミラノ",
    navAriaLabel: "エディトリアル・セクション",
    navLinks: ["モノグラフ", "製作工程", "アーカイブ", "アトリエ"],
    inquiryCta: "お問い合わせ",
    chapterEyebrow: "秋季特集 — 造形と鉱物の静寂",
    headline: "歳月と鉱物が形づくる静かな器。",
    manifesto:
      "Maison Verlair は建築的な器、植物蒸留のアロマ、無垢材家具を毎年の限定エディションとして制作し、数十年かけて育つ経年変化を設計しています。",
    exploreCta: "章アーカイブを読む",
    secondaryCta: "製作工程を見る",
    plateCaption: "図版 01 — トラバーチン台座とブロンズのアーチ",
    plateSubcaption: "太陽方位角 14° · 自然光スタディ",
    heroMetrics: [
      { value: "45", label: "年間シリアル限定数" },
      { value: "4", label: "無封孔の天然鉱物・素材" },
      { value: "50 年", label: "想定される経年変化" },
    ],
    manifestoCoordLeft: "N° 14 — 造形と鉱物",
    manifestoCoordRight: "座標記録 · 35°00'N 135°46'E",
    manifestoEyebrow: "キュレーション声明",
    pullQuote:
      "私たちは使い捨ての季節を拒む。すべての器は、五十年の冬と光の記憶を刻むために削り、鋳造し、組まれる。",
    quoteAttribution: "— H. VERLAIR，創設アーキビスト",
    manifestoColumns: [
      {
        title: "呼吸する無塗装の表面",
        body: "合成樹脂の塗膜は劣化を止める代わりに親密さを奪います。石灰岩の気孔を残し、山の蜜蝋のみで仕上げることで、空間の記憶が素材に宿ります。",
      },
      {
        title: "採石場から続く来歴",
        body: "すべての作品には鋳造座標と採石層番号が刻まれ、建築家や収集家が原石の尾根や窯元まで来歴を辿ることができます。",
      },
    ],
    craftEyebrow: "アトリエ製法",
    craftTitle: "採石から刻印まで、4 つの静かな製作工程。",
    stagePrevLabel: "前の工程",
    stageNextLabel: "次の工程",
    telemetryLabels: {
      origin: "制作拠点",
      tooling: "主要治具",
      tolerance: "加工精度",
      duration: "所要時間",
    },
    stages: {
      quarry: {
        num: "01",
        title: "採石場での切り出し",
        subtitle: "堆積層に沿った秋の採掘",
        origin: "ラツィオ州ティボリ",
        tooling: "ワイヤーソー・樫の木楔",
        tolerance: "± 1.5 mm 劈開面",
        duration: "18 日間",
        notes:
          "水分圧による微細な亀裂を防ぐため、空気が澄み乾燥する秋の数週間にのみ堆積面へ沿って原石を切り出します。",
        diagramLabel: "地質堆積層と原石切り出しの模式図",
      },
      lathe: {
        num: "02",
        title: "ダイヤモンド旋盤",
        subtitle: "鉱泉ミスト下での低速中ぐり",
        origin: "ミラノ・ブレラ旋盤工房",
        tooling: "単結晶ダイヤモンド刃",
        tolerance: "± 0.15 mm 肉厚",
        duration: "14 時間",
        notes:
          "毎分 180 回転の低速旋盤で水霧を当てながら削り出し、石の質感を消し去る鏡面研磨ではなく繊細な切削痕を残します。",
        diagramLabel: "旋盤チャックと円筒断面の建築図面",
      },
      kiln: {
        num: "03",
        title: "還元窯での焼成",
        subtitle: "低酸素炭化と硫黄鉱物浴",
        origin: "京都・奈良窯",
        tooling: "赤松炭の還元窯",
        tolerance: "680 °C ± 8 °C",
        duration: "72 時間",
        notes:
          "吉野杉は松灰の還元室で表面を軽く炭化させ、シリコンブロンズは温かな天然硫黄浴で深みのある酸化被膜を育てます。",
        diagramLabel: "還元窯の熱循環断面図",
      },
      stamping: {
        num: "04",
        title: "手打ち刻印",
        subtitle: "冷間打刻と蜜蝋の仕上げ磨き",
        origin: "コペンハーゲン製本室",
        tooling: "焼入れ真鍮刻印",
        tolerance: "0.4 mm 打刻深度",
        duration: "6 時間",
        notes:
          "未晒しリネンのアーカイブ袋に収める直前、エディション番号と職人印を手打ちし、温めた山蜜蝋をすり込みます。",
        diagramLabel: "真鍮ホールマーク刻印とグリッド配置図",
      },
    },
    archiveEyebrow: "キュレーション・アーカイブ",
    archiveTitle: "今号に収録された 4 つの素材研究。",
    materialLabel: "素材",
    dimensionsLabel: "寸法",
    yearLabel: "エディション",
    provenanceLabel: "来歴",
    chapters: {
      I: {
        numeral: "I",
        title: "ローマ・トラバーチン花器",
        subtitle: "無垢多孔質石灰岩の旋盤加工",
        material: "無充填ティボリ産トラバーチン",
        dimensions: "280 × 190 × 190 mm",
        year: "限定 45 点 / 2026",
        provenance: "ラツィオ州 第 IV 採掘層",
        essay:
          "石の自然な気孔を埋めずに残すことで、傾いた午後の光が旋盤の稜線に豊かな陰影を刻みます。",
        plateTag: "標本図版 I",
      },
      II: {
        numeral: "II",
        title: "経年変化ブロンズ香皿",
        subtitle: "ロストワックス鋳造の溝型香炉",
        material: "ヘアライン仕上げシリコンブロンズ",
        dimensions: "340 × 68 × 24 mm",
        year: "限定 80 点 / 2026",
        provenance: "ミラノ・ブレラ鋳造所",
        essay:
          "日々の薫香を重ねることで、エッジに沿って琥珀銅から深い茶褐色の酸化被膜が静かに育ちます。",
        plateTag: "標本図版 II",
      },
      III: {
        numeral: "III",
        title: "焼杉の読書スツール",
        subtitle: "金物不使用の伝統木組み",
        material: "吉野杉・天然蜜蝋仕上げ",
        dimensions: "420 × 310 × 440 mm",
        year: "限定 24 点 / 2026",
        provenance: "奈良県吉野林業組合",
        essay:
          "炭化させた冬目の木目に天然蜜蝋を擦り込み、建築的な剛性と手触りの温もりを両立しています。",
        plateTag: "標本図版 III",
      },
      IV: {
        numeral: "IV",
        title: "ベルギーリネン音響スクリーン",
        subtitle: "三連折りたたみ式パーテーション",
        material: "無漂白フラックスリネン・タモ材",
        dimensions: "1440 × 32 × 1680 mm",
        year: "限定 18 点 / 2026",
        provenance: "フランドル地方コルトレイク織元",
        essay:
          "640 gsm の厚手無漂白亜麻を曲げ木タモ枠に張り渡し、室内の反響音を和らげつつ北窓の光を拡散します。",
        plateTag: "標本図版 IV",
      },
    },
    patinaEyebrow: "素材・経年変化ライブラリー",
    patinaTitle: "封じ込めない素材が 10 年で描く豊かな変化。",
    patinaYear0Label: "0 年目 · 制作直後",
    patinaYear10Label: "10 年目 · 自然のエイジング",
    patinaHexLabel: "色調指標",
    patinaFinishLabel: "表面の質感",
    patinaNotesLabel: "経年観察ノート",
    materials: {
      travertine: {
        name: "ローマ・トラバーチン",
        origin: "ティボリ採石場 · 多孔質石灰岩",
        year0: {
          toneLabel: "ウォームアイボリー · #E6DEC8",
          finish: "ドライ水磨き、シャープな気孔縁",
          note: "削りたての石灰岩は淡い骨白色の縞模様と乾いた気孔を保ち、光を静かに吸い込みます。",
        },
        year10: {
          toneLabel: "ハニーオーカー · #C9BA9A",
          finish: "手の触れによって生まれるサテン光沢",
          note: "10 年の空気と接触が気孔の角を丸め、羊皮紙のような深い蜂蜜色へと変化します。",
        },
      },
      bronze: {
        name: "シリコンブロンズ",
        origin: "ブレラ鋳造所 · CuSi₃ 合金",
        year0: {
          toneLabel: "シャンパンカッパー · #C48A5A",
          finish: "放射状ヘアライン、暖かな金属光沢",
          note: "削り直後のシリコンブロンズは、酸化前の柔らかなローズゴールドの色味を帯びています。",
        },
        year10: {
          toneLabel: "ディープアンバー · #5B4132",
          finish: "ベルベット状の黒茶酸化皮膜",
          note: "10 年分の薫香と指先の摩擦が凹部に深い焦げ茶の保護層をつくり、稜線だけを鈍く輝かせます。",
        },
      },
      cedar: {
        name: "焼杉（吉野杉）",
        origin: "奈良林業 · 焼杉心材",
        year0: {
          toneLabel: "スートチャコール · #342E2A",
          finish: "うづくり仕上げと乾性蜜蝋",
          note: "焼成直後に軟らかい夏目を払い落とすことで、密な冬目の木理が墨色にくっきり浮かび上がります。",
        },
        year10: {
          toneLabel: "バーニッシュドチェスナット · #5E4B3E",
          finish: "座面稜線に育つ柔らかな蝋艶",
          note: "日々の使用による摩擦と柔らかな日差しで炭層が馴染み、杉本来の赤褐色がほのかに覗きます。",
        },
      },
      linen: {
        name: "ベルギー生リネン",
        origin: "レイエ川露晒し · 640 gsm 亜麻",
        year0: {
          toneLabel: "無漂白フラックス · #DDD3BE",
          finish: "張りのある節糸平織り",
          note: "自然露晒しで処理された亜麻糸は、冷ややかな銀灰色のオートミール調と緊張感を保ちます。",
        },
        year10: {
          toneLabel: "サンブリーチド・アラバスター · #EFE9DC",
          finish: "柔らかく馴染んだしなやかな織り目",
          note: "10 度の夏を越えた柔らかな窓光が表層の繊維を穏やかに漂白し、古文書のような白亜色へ落ち着きます。",
        },
      },
    },
    journalEyebrow: "季刊ジャーナル",
    journalTitle: "鉱物の静寂、木組み、そして緩やかな経年についての記録。",
    readDispatchLabel: "抜粋を読む",
    closeDispatchLabel: "抜粋を閉じる",
    dispatches: [
      {
        issue: "DISPATCH 041 · 地質学",
        readTime: "読了 7 分",
        title: "ティボリ石灰岩の気孔を埋めない理由",
        summary: "樹脂による目止めを排することで、天然の吸音性と豊かな微細陰影を守り抜く。",
        author: "Elena Conti · ミラノ",
        excerpt:
          "商業石材工場では旋盤にかける前に着色ポリエステルで気孔を塞いでしまいます。一度樹脂で固められた石は、昼の光の下でプラスチックのように振る舞います。ミリ単位の空隙こそ石に息吹を与えます。",
      },
      {
        issue: "DISPATCH 042 · 木工",
        readTime: "読了 9 分",
        title: "京都の梅雨と乾き木楔が呼吸する継ぎ手",
        summary: "金属ボルトや接着剤を使わず、四季の湿度変化と調和するスツール設計。",
        author: "高橋 健司 · 京都",
        excerpt:
          "六月の梅雨から一月の厳冬にかけて、杉材のホゾは一ミリ近く膨張と収縮を繰り返します。金属で締め付けて割れを招くのではなく、割り楔の構造によって荷重がかかるほど木組みが締まるのです。",
      },
      {
        issue: "DISPATCH 043 · 音響織物",
        readTime: "読了 6 分",
        title: "建築の吸音材としての露晒しベルギーリネン",
        summary: "無垢の漆喰やガラス張りの室内に生じる鋭い残響を重厚な亜麻布で和らげる。",
        author: "Astrid Lindholm · コペンハーゲン",
        excerpt:
          "重たいカーテンを排した現代の空間では、音がコンクリートとガラスで鋭く跳ね返ります。タモ材の中空枠に二層の 640g 生リネンを張ることで、中音域の雑味を吸い取りながら朝の空気を通します。",
      },
    ],
    directoryEyebrow: "グローバル・アトリエ",
    directoryTitle: "素材に触れる静謐なアトリエを訪問する。",
    hoursLabel: "営業時間",
    focusLabel: "展示テーマ",
    slotLabel: "鑑賞時間帯を選択",
    appointmentBtn: "プライベート鑑賞を予約",
    appointmentConfirmed: "予約リクエストを承りました",
    conciergeRefLabel: "予約番号",
    timeSlots: ["11:00 · 朝の自然光", "14:30 · 午後のサロン", "17:00 · 黄昏の静寂"],
    cities: {
      kyoto: {
        name: "京都",
        atelierTitle: "京都アトリエ",
        address: "京都市中京区三条通 48",
        focus: "吉野杉の木組み展示、和紙音響室、ボタニカルバー",
        hours: "水曜–日曜 11:00 – 18:30",
        lightOrientation: "北東向き坪庭の柔らかな光",
        roomSize: "68 m² 町家木造空間",
      },
      copenhagen: {
        name: "コペンハーゲン",
        atelierTitle: "コペンハーゲン・アトリエ",
        address: "Bredgade 62, København",
        focus: "北欧石灰岩モノリス＆自然光ギャラリー",
        hours: "火曜–土曜 10:30 – 18:00",
        lightOrientation: "バルト海からの高い天窓採光",
        roomSize: "94 m² ライムプラスター室",
      },
      milan: {
        name: "ミラノ",
        atelierTitle: "ミラノ・アトリエ",
        address: "Via Solferino 19, Brera, Milano",
        focus: "鋳造ブロンズ限定版＆建築資料ライブラリー",
        hours: "火曜–土曜 11:00 – 19:00",
        lightOrientation: "南西向き回廊の中庭光",
        roomSize: "112 m² パラッツォ翼棟",
      },
    },
    colophonNote: "石材・鋳造ブロンズ・無垢材・生リネンの年間限定研究を編纂する独立デザイン・モノグラフ。",
    footerColumns: [
      {
        heading: "モノグラフ",
        links: ["キュレーション声明", "4 段階の製作工程", "収蔵アーカイブ", "経年変化ライブラリー"],
      },
      {
        heading: "季刊記事",
        links: ["ティボリの気孔", "京都の割り楔継ぎ", "フランドル亜麻布", "バックナンバー"],
      },
      {
        heading: "アトリエ",
        links: ["京都・三条通", "コペンハーゲン・Bredgade", "ミラノ・ブレラ", "プライベート予約"],
      },
    ],
    footer: "Design Codex 向け架空ブランド公式サイト（editorial-atelier）。",
    copyrightLine: "MAISON VERLAIR · ISSUE N° 14 · ARCHIVAL MONOGRAPH",
  },
  ko: {
    issueLabel: "ISSUE N° 14 · 교토 · 코펜하겐 · 밀라노",
    navAriaLabel: "에디토리얼 섹션",
    navLinks: ["모노그래프", "제작 공정", "아카이브", "아틀리에"],
    inquiryCta: "문의하기",
    chapterEyebrow: "가을 모노그래프 — 형태와 광물",
    headline: "시간과 광물의 고요함이 빚은 오브제.",
    manifesto:
      "Maison Verlair는 세월이 흐를수록 자연스러운 에이징이 깊어지는 건축적 오브제와 목가구를 연간 한정 에디션으로 제작합니다.",
    exploreCta: "아카이브 열기",
    secondaryCta: "제작 공정 보기",
    plateCaption: "도판 01 — 트래버틴 플린스와 브론즈 아치",
    plateSubcaption: "태양 방위각 14° · 자연광 스터디",
    heroMetrics: [
      { value: "45", label: "연간 넘버링 에디션" },
      { value: "4", label: "무코팅 천연 광물 및 원단" },
      { value: "50 년", label: "설계된 파티나 시간 지평" },
    ],
    manifestoCoordLeft: "N° 14 — 형태와 광물",
    manifestoCoordRight: "아카이브 좌표 · 35°00'N 135°46'E",
    manifestoEyebrow: "큐레이터 선언",
    pullQuote:
      "우리는 한 철 소비되는 유행을 거부합니다. 모든 오브제는 50번의 겨울과 햇살, 손길의 흔적을 품도록 깎고 주조합니다.",
    quoteAttribution: "— H. VERLAIR, 창립 아키비스트",
    manifestoColumns: [
      {
        title: "밀봉하지 않은 물성",
        body: "합성 래커는 노화를 멈추지만 사물과의 친밀감을 끊습니다. 석회암 기공을 열어두고 산밀랍만으로 마감해 빛과 계절을 온전히 기록합니다.",
      },
      {
        title: "채석장부터 이어진 이력",
        body: "모든 에디션에는 주조 좌표와 채석 지층 기록이 각인되어 건축가와 컬렉터가 원석의 산지까지 추적할 수 있습니다.",
      },
    ],
    craftEyebrow: "아틀리에 공법",
    craftTitle: "원석 채굴부터 수작업 각인까지 네 단계의 공정.",
    stagePrevLabel: "이전 단계",
    stageNextLabel: "다음 단계",
    telemetryLabels: {
      origin: "작업지",
      tooling: "주요 도구",
      tolerance: "정밀 공차",
      duration: "작업 시간",
    },
    stages: {
      quarry: {
        num: "01",
        title: "채석장 원석 채굴",
        subtitle: "퇴적층 결을 따르는 가을 채석",
        origin: "라치오 티볼리 능선",
        tooling: "와이어 쏘 & 참나무 쐐기",
        tolerance: "± 1.5 mm 벽개면",
        duration: "18 일",
        notes:
          "내부 수분압으로 인한 미세 균열을 피하기 위해 공기가 건조한 가을철에만 자연 퇴적 결을 따라 블록을 떼어냅니다.",
        diagramLabel: "지질 층위 및 석재 채굴 단면도",
      },
      lathe: {
        num: "02",
        title: "다이아몬드 선반 가공",
        subtitle: "미스트 냉각 하 저속 회전 절삭",
        origin: "밀라노 브레라 선반실",
        tooling: "단결정 다이아몬드 바이트",
        tolerance: "± 0.15 mm 두께",
        duration: "14 시간",
        notes:
          "분당 180회전의 느린 속도로 광천수 미스트를 뿌리며 깎아내어 인위적 광택 대신 섬세한 동심원 결을 남깁니다.",
        diagramLabel: "선반 척과 원통 단면 설계도",
      },
      kiln: {
        num: "03",
        title: "환원 가마 소성",
        subtitle: "저산소 탄화 및 광물 산화 처리",
        origin: "교토 나라 가마",
        tooling: "적송 숯 환원 가마",
        tolerance: "680 °C ± 8 °C",
        duration: "72 시간",
        notes:
          "요시노 삼나무는 소나무 재 가마에서 표면을 얕게 탄화시키고, 실리콘 브론즈는 따뜻한 유황수에서 은은한 에스프레소 산화막을 입힙니다.",
        diagramLabel: "환원 가마 열 구배 단면도",
      },
      stamping: {
        num: "04",
        title: "수작업 홀마크 각인",
        subtitle: "냉간 타각 및 천연 밀랍 마무리",
        origin: "코펜하겐 인드레 비 제본실",
        tooling: "경화 황동 홀마크 펀치",
        tolerance: "0.4 mm 압인 깊이",
        duration: "6 시간",
        notes:
          "리넨 아카이브 파우치에 담기 전, 장인이 에디션 번호와 제작 인장을 직접 타각하고 따뜻한 생밀랍으로 표면을 정돈합니다.",
        diagramLabel: "황동 각인 펀치 및 번호 격자 도면",
      },
    },
    archiveEyebrow: "큐레이터 아카이브",
    archiveTitle: "이번 에디션에 담긴 네 가지 물성 연구.",
    materialLabel: "소재",
    dimensionsLabel: "규격",
    yearLabel: "에디션",
    provenanceLabel: "원산지",
    chapters: {
      I: {
        numeral: "I",
        title: "로만 트래버틴 화병",
        subtitle: "수작업 선반 가공 다공성 석회암",
        material: "티볼리 원석 트래버틴",
        dimensions: "280 × 190 × 190 mm",
        year: "45점 한정 / 2026",
        provenance: "라치오 채석 지층 IV",
        essay:
          "천연 기공을 메우지 않고 그대로 두어 오후의 사선 빛이 자오선을 따라 섬세한 음영을 드리웁니다.",
        plateTag: "표본 도판 I",
      },
      II: {
        numeral: "II",
        title: "에이징 브론즈 인센스 트레이",
        subtitle: "로스트 왁스 주조 건축 채널",
        material: "브러시드 실리콘 브론즈",
        dimensions: "340 × 68 × 24 mm",
        year: "80점 한정 / 2026",
        provenance: "밀라노 브레라 주조소",
        essay:
          "매일 향을 피우며 절삭된 능선을 따라 호박색 구리에서 짙은 엄버 브라운 파티나가 자연스레 쌓입니다.",
        plateTag: "표본 도판 II",
      },
      III: {
        numeral: "III",
        title: "탄화 삼나무 리딩 스툴",
        subtitle: "금속 없이 짜 맞춘 전통 장부 결합",
        material: "요시노 삼나무, 천연 밀랍",
        dimensions: "420 × 310 × 440 mm",
        year: "24점 한정 / 2026",
        provenance: "요시노 산림 목공 조합",
        essay:
          "가마에서 살짝 태운 겨울 나이테와 생밀랍 마감이 단정한 건축적 비례 속에 온기를 전합니다.",
        plateTag: "표본 도판 III",
      },
      IV: {
        numeral: "IV",
        title: "벨기에 생리넨 어쿠스틱 스크린",
        subtitle: "3단 접이식 공간 파티션",
        material: "무표백 벨기에 플랙스, 물푸레나무",
        dimensions: "1440 × 32 × 1680 mm",
        year: "18점 한정 / 2026",
        provenance: "플랑드르 코르트레이크 직조소",
        essay:
          "640 gsm 중량 무표백 아마를 스팀 벤딩한 물푸레나무 프레임에 팽팽히 엮어 실내 잔향을 부드럽게 흡수합니다.",
        plateTag: "표본 도판 IV",
      },
    },
    patinaEyebrow: "소재 & 에이징 파티나 라이브러리",
    patinaTitle: "밀봉하지 않은 원재료가 10년 동안 깊어지는 과정을 확인하세요.",
    patinaYear0Label: "0년 차 · 공방 출고",
    patinaYear10Label: "10년 차 · 자연 파티나",
    patinaHexLabel: "색조 지표",
    patinaFinishLabel: "표면 질감",
    patinaNotesLabel: "시간 경과 관찰",
    materials: {
      travertine: {
        name: "로만 트래버틴",
        origin: "티볼리 채석장 · 다공성 석회암",
        year0: {
          toneLabel: "웜 아이보리 초크 · #E6DEC8",
          finish: "건식 연마 매트, 또렷한 기공 모서리",
          note: "갓 가공된 석회암은 담백한 상아빛 결 무늬와 건조한 기공을 고스란히 드러냅니다.",
        },
        year10: {
          toneLabel: "허니 오커 · #C9BA9A",
          finish: "손길에 의해 둥글어진 새틴 광택",
          note: "10년의 공기와 손길이 기공 가장자리를 부드럽게 다듬어 양피지 같은 온화한 호박빛으로 깊어집니다.",
        },
      },
      bronze: {
        name: "실리콘 브론즈",
        origin: "브레라 주조소 · CuSi₃ 합금",
        year0: {
          toneLabel: "샴페인 코퍼 · #C48A5A",
          finish: "방사형 헤어라인 브러시",
          note: "산화 전 갓 밀링된 실리콘 브론즈는 은은한 로즈 골드 금속 광채를 띱니다.",
        },
        year10: {
          toneLabel: "딥 에스프레소 엄버 · #5B4132",
          finish: "벨벳 산화 피막 & 마모된 모서리 광택",
          note: "10년간 향 연기와 손길이 닿으며 오목한 홈에는 짙은 갈색 보호막이 생기고 능선만 은은하게 빛납니다.",
        },
      },
      cedar: {
        name: "탄화 요시노 삼나무",
        origin: "나라 임업 · 야키스기 심재",
        year0: {
          toneLabel: "수트 차콜 · #342E2A",
          finish: "와이어 브러시 나뭇결 & 건식 밀랍",
          note: "가마 탄화 직후 부드러운 여름 결을 털어내면 단단한 겨울 나이테가 먹빛 부조처럼 도드라집니다.",
        },
        year10: {
          toneLabel: "버니시드 체스트넛 · #5E4B3E",
          finish: "좌판 모서리에 배어나는 밀랍 광택",
          note: "오랜 착석 마찰과 자연광에 겉면 그을음이 잦아들며 삼나무 본연의 따뜻한 밤색이 배어납니다.",
        },
      },
      linen: {
        name: "벨기에 생리넨",
        origin: "레이어 강 이슬 침지 · 640 gsm 아마",
        year0: {
          toneLabel: "무표백 플랙스 · #DDD3BE",
          finish: "탄탄한 슬럽 평직 텍스처",
          note: "자연 이슬 침지로 얻은 시원한 오트밀 그레이 색조와 팽팽한 건축적 직조감을 유지합니다.",
        },
        year10: {
          toneLabel: "선 블리치드 알라바스터 · #EFE9DC",
          finish: "부드럽고 유연하게 길든 직물",
          note: "열 번의 여름을 거친 창가 햇살이 겉섬유를 서서히 탈색시켜 고문서 같은 미색으로 정돈됩니다.",
        },
      },
    },
    journalEyebrow: "계간 저널 디스패치",
    journalTitle: "광물의 침묵, 무금속 목공, 느린 시간에 관한 현장 기록.",
    readDispatchLabel: "발췌 읽기",
    closeDispatchLabel: "발췌 접기",
    dispatches: [
      {
        issue: "DISPATCH 041 · 지질학",
        readTime: "7분 소요",
        title: "티볼리 석회암의 기공을 메우지 않는 이유",
        summary: "에폭시 충전재를 배제해야 자연 흡음성과 돌 본연의 미세 음영을 지킬 수 있습니다.",
        author: "Elena Conti · 밀라노",
        excerpt:
          "상업 석재 가공장은 선반에 올리기 전부터 색을 섞은 폴리에스터 수지로 모든 기공을 메워버립니다. 수지로 막힌 돌은 한낮의 햇빛 아래 플라스틱처럼 보입니다. 밀리미터 단위의 빈틈을 남기는 것이야말로 돌에 숨결을 불어넣는 길입니다.",
      },
      {
        issue: "DISPATCH 042 · 목공 결합",
        readTime: "9분 소요",
        title: "교토의 장마와 숨 쉬는 건식 나무 쐐기",
        summary: "철물이나 합성 접착제 없이 장마철 습도와 겨울 건조를 견디는 가구 구조.",
        author: "다카하시 겐지 · 교토",
        excerpt:
          "6월 장마와 1월 한파 사이에서 삼나무 장부는 거의 1밀리미터 가까이 팽창하고 수축합니다. 나사못으로 억지로 묶어 갈라짐을 부르는 대신, 관통 장부와 나무 쐐기 구조는 하중이 실릴수록 오히려 더 단단히 맞물립니다.",
      },
      {
        issue: "DISPATCH 043 · 음향 직물",
        readTime: "6분 소요",
        title: "건축 실내 음향 완충재로서의 이슬 침지 아마",
        summary: "두꺼운 무표백 벨기에 리넨이 현대 회벽과 유리 공간의 날카로운 반향음을 누그러뜨립니다.",
        author: "Astrid Lindholm · 코펜하겐",
        excerpt:
          "무거운 커튼을 걷어낸 현대 공간에서는 소리가 콘크리트와 유리 사이에서 날카롭게 튕깁니다. 물푸레나무 프레임 위에 640g 생리넨을 이중으로 엮으면 중음역 울림은 흡수하면서 아침 공기는 자유롭게 통과시킵니다.",
      },
    ],
    directoryEyebrow: "글로벌 아틀리에",
    directoryTitle: "오프라인 물성 라운지를 예약 방문하세요.",
    hoursLabel: "운영 시간",
    focusLabel: "공간 테마",
    slotLabel: "방문 시간 선택",
    appointmentBtn: "프라이빗 뷰잉 신청",
    appointmentConfirmed: "프라이빗 뷰잉 요청이 접수되었습니다",
    conciergeRefLabel: "예약 번호",
    timeSlots: ["11:00 · 오전 자연광", "14:30 · 오후 살롱", "17:00 · 황혼 감상"],
    cities: {
      kyoto: {
        name: "교토",
        atelierTitle: "교토 아틀리에",
        address: "교토시 나카교구 산조도리 48",
        focus: "삼나무 가구 아카이브, 한지 음향실, 보태니컬 바",
        hours: "수 – 일, 11:00 – 18:30",
        lightOrientation: "북동향 안뜰 자연 채광",
        roomSize: "68 m² 마치야 목조 공간",
      },
      copenhagen: {
        name: "코펜하겐",
        atelierTitle: "코펜하겐 아틀리에",
        address: "Bredgade 62, København",
        focus: "북유럽 석회석 모놀리스 & 자연광 갤러리",
        hours: "화 – 토, 10:30 – 18:00",
        lightOrientation: "발트해 고창 자연광",
        roomSize: "94 m² 라임 플라스터 아치",
      },
      milan: {
        name: "밀라노",
        atelierTitle: "밀라노 아틀리에",
        address: "Via Solferino 19, Brera, Milano",
        focus: "주조 브론즈 한정판 & 건축 서재",
        hours: "화 – 토, 11:00 – 19:00",
        lightOrientation: "남서향 회랑 중정 채광",
        roomSize: "112 m² 팔라초 별관",
      },
    },
    colophonNote: "석재, 주조 브론즈, 목재, 천연 직물의 연간 한정 연구를 펴내는 독립 디자인 모노그래프.",
    footerColumns: [
      {
        heading: "모노그래프",
        links: ["큐레이터 선언", "4단계 제작 공정", "오브제 아카이브", "파티나 라이브러리"],
      },
      {
        heading: "계간 저널",
        links: ["티볼리 기공", "교토 목공 결합", "플랑드르 리넨", "지난 호 목록"],
      },
      {
        heading: "아틀리에",
        links: ["교토 · 산조도리", "코펜하겐 · Bredgade", "밀라노 · 브레라", "프라이빗 컨시어지"],
      },
    ],
    footer: "Design Codex용 가상 에디토리얼 브랜드 웹사이트 (editorial-atelier).",
    copyrightLine: "MAISON VERLAIR · ISSUE N° 14 · 아카이브 모노그래프",
  },
  es: {
    issueLabel: "NÚMERO 14 · KIOTO · COPENHAGUE · MILÁN",
    navAriaLabel: "Secciones editoriales",
    navLinks: ["Monografía", "Oficio", "Archivo", "Ateliers"],
    inquiryCta: "Consultar",
    chapterEyebrow: "MONOGRAFÍA DE OTOÑO — FORMA Y MINERAL",
    headline: "Objetos esculpidos por el tiempo y la quietud mineral.",
    manifesto:
      "Maison Verlair elabora vasijas arquitectónicas, destilaciones botánicas y mobiliario en ediciones anuales numeradas diseñadas para envejecer con serenidad.",
    exploreCta: "Leer archivo",
    secondaryCta: "Explorar proceso",
    plateCaption: "LÁMINA 01 — PLINTO DE TRAVERTINO Y ARCO DE BRONCE",
    plateSubcaption: "ACIMUT SOLAR 14° · ESTUDIO DE LUZ NATURAL",
    heroMetrics: [
      { value: "45", label: "Ediciones anuales numeradas" },
      { value: "4", label: "Minerales sin sellar" },
      { value: "50 años", label: "Horizonte de pátina" },
    ],
    manifestoCoordLeft: "N° 14 — FORMA Y MINERAL",
    manifestoCoordRight: "COORD. FOLIO · 35°00'N 135°46'E",
    manifestoEyebrow: "MANIFIESTO CURATORIAL",
    pullQuote:
      "Rechazamos la temporada desechable. Cada pieza se tornea, funde o ensambla para registrar cincuenta inviernos de luz y tacto.",
    quoteAttribution: "— H. VERLAIR, ARCHIVISTA FUNDADOR",
    manifestoColumns: [
      {
        title: "Superficies vivas sin sellar",
        body: "Los barnices sintéticos detienen el tiempo pero rompen la cercanía. Dejar abiertos los poros calizos permite que cada pieza registre el clima de la estancia.",
      },
      {
        title: "Continuidad de archivo",
        body: "Cada edición lleva coordenadas grabadas de fundición y estrato de cantera para trazar el origen exacto de la materia.",
      },
    ],
    craftEyebrow: "METODOLOGÍA DE ATELIER",
    craftTitle: "Cuatro etapas medidas desde la cantera hasta el sello manual.",
    stagePrevLabel: "Etapa anterior",
    stageNextLabel: "Etapa siguiente",
    telemetryLabels: {
      origin: "ORIGEN DEL TALLER",
      tooling: "HERRAMIENTA PRINCIPAL",
      tolerance: "TOLERANCIA",
      duration: "TIEMPO EN BANCO",
    },
    stages: {
      quarry: {
        num: "01",
        title: "Extracción en cantera",
        subtitle: "Corte estacional según vetas naturales",
        origin: "Cresta de Tívoli, Lacio",
        tooling: "Hilo diamantado y cuñas de roble",
        tolerance: "± 1,5 mm exfoliación",
        duration: "18 días",
        notes:
          "Los bloques se extraen en semanas secas de otoño siguiendo el plano sedimentario para evitar microfisuras.",
        diagramLabel: "Esquema de estratos geológicos y extracción en bloque",
      },
      lathe: {
        num: "02",
        title: "Torno de diamante",
        subtitle: "Vaciado lento bajo neblina mineral",
        origin: "Tornería Brera, Milán",
        tooling: "Punta de diamante monocristalino",
        tolerance: "± 0,15 mm pared",
        duration: "14 horas",
        notes:
          "El cilindro gira a 180 rpm conservando surcos concéntricos suaves en lugar de un pulido brillante industrial.",
        diagramLabel: "Diagrama técnico del torno y sección del cilindro",
      },
      kiln: {
        num: "03",
        title: "Horno de reducción",
        subtitle: "Carbonización controlada y baño mineral",
        origin: "Horno de Nara, Kioto",
        tooling: "Hogar de carbón de cedro",
        tolerance: "680 °C ± 8 °C",
        duration: "72 horas",
        notes:
          "La madera se tuesta brevemente en atmósfera reductora mientras el bronce reposa en baños templados de azufre.",
        diagramLabel: "Sección térmica de cámaras de horno de reducción",
      },
      stamping: {
        num: "04",
        title: "Estampado manual",
        subtitle: "Punzonado en frío y cera de abeja",
        origin: "Taller Indre By, Copenhague",
        tooling: "Punzón de latón templado",
        tolerance: "0,4 mm impronta",
        duration: "6 horas",
        notes:
          "Antes de guardarse en su funda de lino crudo, cada objeto recibe su numeral de edición y acondicionamiento en cera virgen.",
        diagramLabel: "Plano de punzón de latón y cuadrícula de numeración",
      },
    },
    archiveEyebrow: "ARCHIVO CURATORIAL",
    archiveTitle: "Cuatro estudios materiales de la edición actual.",
    materialLabel: "MATERIAL",
    dimensionsLabel: "DIMENSIONES",
    yearLabel: "EDICIÓN",
    provenanceLabel: "PROCEDENCIA",
    chapters: {
      I: {
        numeral: "I",
        title: "Vasija en travertino romano",
        subtitle: "Caliza porosa torneada a mano",
        material: "Travertino natural de Tívoli",
        dimensions: "280 × 190 × 190 mm",
        year: "Ed. 45 / 2026",
        provenance: "Estrato IV, Lacio",
        essay: "Preserva las cavidades abiertas de la piedra para capturar la luz rasante de la tarde.",
        plateTag: "LÁMINA DE ARCHIVO I",
      },
      II: {
        numeral: "II",
        title: "Bandeja de bronce envejecido",
        subtitle: "Fundición a la cera perdida",
        material: "Bronce silicio cepillado",
        dimensions: "340 × 68 × 24 mm",
        year: "Ed. 80 / 2026",
        provenance: "Fonderia Brera, Milán",
        essay: "La pátina se oscurece suavemente a lo largo del canal fresado con el uso botánico diario.",
        plateTag: "LÁMINA DE ARCHIVO II",
      },
      III: {
        numeral: "III",
        title: "Taburete de cedro carbonizado",
        subtitle: "Ensamble tradicional sin herrajes",
        material: "Cedro Yoshino, cera de abeja",
        dimensions: "420 × 310 × 440 mm",
        year: "Ed. 24 / 2026",
        provenance: "Gremio Monte Yoshino",
        essay: "Veta tostada al horno y sellada con cera cruda para una calidez arquitectónica serena.",
        plateTag: "LÁMINA DE ARCHIVO III",
      },
      IV: {
        numeral: "IV",
        title: "Biombo acústico en lino belga",
        subtitle: "Divisor plegable de tres hojas",
        material: "Lino belga crudo, fresno",
        dimensions: "1440 × 32 × 1680 mm",
        year: "Ed. 18 / 2026",
        provenance: "Telares de Kortrijk, Flandes",
        essay: "Lino de 640 gsm tensado sobre bastidores de fresno curvado que suaviza la reverberación y tamiza la luz.",
        plateTag: "LÁMINA DE ARCHIVO IV",
      },
    },
    patinaEyebrow: "BIBLIOTECA DE PÁTINA",
    patinaTitle: "Observa cómo madura la materia viva tras diez años.",
    patinaYear0Label: "Año 0 · Estudio reciente",
    patinaYear10Label: "Año 10 · Pátina natural",
    patinaHexLabel: "LECTURA TONAL",
    patinaFinishLabel: "CARÁCTER DE SUPERFICIE",
    patinaNotesLabel: "OBSERVACIÓN DE EDAD",
    materials: {
      travertine: {
        name: "Travertino romano",
        origin: "Cantera de Tívoli · CaCO₃ poroso",
        year0: {
          toneLabel: "Marfil cálido · #E6DEC8",
          finish: "Mate seco apomazado, poros vivos",
          note: "Recién torneado muestra vetas pálidas de hueso y cavidades secas listas para absorber la calidez del espacio.",
        },
        year10: {
          toneLabel: "Ocre miel · #C9BA9A",
          finish: "Bordes bruñidos por el tacto humano",
          note: "Diez años de aire y contacto redondean las aristas hacia un ámbar pergamino sereno.",
        },
      },
      bronze: {
        name: "Bronce silicio",
        origin: "Fundición Brera · Aleación CuSi₃",
        year0: {
          toneLabel: "Cobre champán · #C48A5A",
          finish: "Cepillado radial luminoso",
          note: "Antes de la oxidación atmosférica irradia una calidez rosada y limpia.",
        },
        year10: {
          toneLabel: "Tierra sombra · #5B4132",
          finish: "Óxido aterciopelado con aristas pulidas",
          note: "El uso diario consolida una pátina protectora oscura mientras las aristas brillan por el roce.",
        },
      },
      cedar: {
        name: "Cedro Yoshino carbonizado",
        origin: "Nara · Duramen Yakisugi",
        year0: {
          toneLabel: "Carbón mineral · #342E2A",
          finish: "Veta cepillada y cera virgen",
          note: "Los anillos invernales densos sobresalen en relieve negro aterciopelado.",
        },
        year10: {
          toneLabel: "Castaño bruñido · #5E4B3E",
          finish: "Pátina cerosa suave en crestas",
          note: "El uso cotidiano suaviza el hollín superficial dejando asomar el fondo rojizo del cedro.",
        },
      },
      linen: {
        name: "Lino crudo belga",
        origin: "Río Lys · Lino 640 gsm",
        year0: {
          toneLabel: "Lino avena crudo · #DDD3BE",
          finish: "Ligamento tafetán firme",
          note: "Conserva matices avena grisáceos y tensión arquitectónica sobre el fresno.",
        },
        year10: {
          toneLabel: "Alabastro solar · #EFE9DC",
          finish: "Trama flexible y suavizada",
          note: "Diez veranos de luz filtrada aclaran gradualmente las fibras hacia un blanco pergamino.",
        },
      },
    },
    journalEyebrow: "CRÓNICAS TRIMESTRALES",
    journalTitle: "Notas de campo sobre silencio mineral, ensambles y desgaste lento.",
    readDispatchLabel: "Leer extracto",
    closeDispatchLabel: "Cerrar extracto",
    dispatches: [
      {
        issue: "CRÓNICA 041 · GEOLOGÍA",
        readTime: "7 MIN LECTURA",
        title: "Por qué dejamos abiertos los poros de Tívoli",
        summary: "Prescindir de resinas epoxi preserva la absorción acústica y el relieve natural de sombra.",
        author: "Elena Conti · Milán",
        excerpt:
          "Los talleres comerciales sellan el travertino con poliéster teñido antes de cortarlo. Una vez sellada, la piedra reacciona como plástico bajo el sol. Mantener sus cavidades milimétricas conserva el pulso mineral de la pieza.",
      },
      {
        issue: "CRÓNICA 042 · EBANISTERÍA",
        readTime: "9 MIN LECTURA",
        title: "Cuñas secas y humedad estacional en Kioto",
        summary: "Taburetes de madera diseñados para respirar entre monzones sin un solo tornillo metálico.",
        author: "Kenji Takahashi · Kioto",
        excerpt:
          "Entre lluvias de junio y heladas de enero, una espiga de cedro varía casi un milímetro. En lugar de forzarla con acero, nuestras cuñas pasantes se ajustan de forma natural bajo el peso.",
      },
      {
        issue: "CRÓNICA 043 · TEXTILES",
        readTime: "6 MIN LECTURA",
        title: "Lino enriado al rocío como arquitectura acústica",
        summary: "Medición de absorción sonora en salas modernas con yeso duro y grandes ventanales.",
        author: "Astrid Lindholm · Copenhague",
        excerpt:
          "En estancias minimalistas sin cortinajes, el sonido rebota bruscamente. Tensar doble capa de lino de 640 gramos sobre fresno amortigua frecuencias medias sin bloquear la brisa.",
      },
    ],
    directoryEyebrow: "ATELIERS GLOBALES",
    directoryTitle: "Visita nuestras salas físicas de materia y silencio.",
    hoursLabel: "HORARIO",
    focusLabel: "ENFOQUE",
    slotLabel: "HORA DE VISITA",
    appointmentBtn: "Solicitar cita privada",
    appointmentConfirmed: "Solicitud de visita privada registrada",
    conciergeRefLabel: "REF. DOSSIER",
    timeSlots: ["11:00 · Luz de mañana", "14:30 · Salón de tarde", "17:00 · Crepúsculo"],
    cities: {
      kyoto: {
        name: "Kioto",
        atelierTitle: "Atelier de Kioto",
        address: "Nakagyo-ku, Sanjo-dori 48, Kioto",
        focus: "Carpintería en cedro, acústica en papel washi y barra botánica",
        hours: "Mié – Dom, 11:00 – 18:30",
        lightOrientation: "Patio noreste",
        roomSize: "68 m² Machiya de madera",
      },
      copenhagen: {
        name: "Copenhague",
        atelierTitle: "Atelier de Copenhague",
        address: "Bredgade 62, Indre By, Copenhague",
        focus: "Monolitos nórdicos y galería de luz natural",
        hours: "Mar – Sáb, 10:30 – 18:00",
        lightOrientation: "Lucernario báltico",
        roomSize: "94 m² Bóveda de cal",
      },
      milan: {
        name: "Milán",
        atelierTitle: "Atelier de Milán",
        address: "Via Solferino 19, Brera, Milán",
        focus: "Ediciones en bronce fundido y biblioteca de diseño",
        hours: "Mar – Sáb, 11:00 – 19:00",
        lightOrientation: "Claustro suroeste",
        roomSize: "112 m² Ala de palacio",
      },
    },
    colophonNote:
      "Monografía independiente que publica estudios anuales en piedra, bronce fundido, madera y textiles crudos.",
    footerColumns: [
      {
        heading: "Monografía",
        links: ["Manifiesto", "Proceso en 4 etapas", "Archivo de objetos", "Biblioteca de pátina"],
      },
      {
        heading: "Crónicas",
        links: ["Poros de Tívoli", "Ensambles de Kioto", "Lino de Flandes", "Ediciones pasadas"],
      },
      {
        heading: "Ateliers",
        links: ["Kioto · Sanjo-dori", "Copenhague · Bredgade", "Milán · Brera", "Cita privada"],
      },
    ],
    footer: "Sitio oficial editorial ficticio para Design Codex (editorial-atelier).",
    copyrightLine: "MAISON VERLAIR · NÚMERO 14 · MONOGRAFÍA DE ARCHIVO",
  },
  fr: {
    issueLabel: "NUMÉRO 14 · KYOTO · COPENHAGUE · MILAN",
    navAriaLabel: "Sections éditoriales",
    navLinks: ["Monographie", "Savoir-faire", "Archives", "Ateliers"],
    inquiryCta: "Contacter",
    chapterEyebrow: "MONOGRAPHIE D'AUTOMNE — FORME & MINÉRAL",
    headline: "Des objets façonnés par le temps et le silence minéral.",
    manifesto:
      "Maison Verlair conçoit des vases architecturaux, extraits botaniques et assises en bois massif en éditions annuelles numérotées pensées pour se patiner au fil des décennies.",
    exploreCta: "Explorer les archives",
    secondaryCta: "Découvrir le procédé",
    plateCaption: "PLANCHE 01 — SOCLE EN TRAVERTIN & ARCHE DE BRONZE",
    plateSubcaption: "AZIMUT SOLAIRE 14° · ÉTUDE DE LUMIÈRE",
    heroMetrics: [
      { value: "45", label: "Éditions annuelles numérotées" },
      { value: "4", label: "Matières brutes non scellées" },
      { value: "50 ans", label: "Horizon de patine mesuré" },
    ],
    manifestoCoordLeft: "N° 14 — FORME & MINÉRAL",
    manifestoCoordRight: "COORD. FOLIO · 35°00'N 135°46'E",
    manifestoEyebrow: "MANIFESTE CURATORIAL",
    pullQuote:
      "Nous refusons l'objet jetable. Chaque pièce est tournée, fondue ou assemblée pour enregistrer cinquante hivers de lumière et d'usage.",
    quoteAttribution: "— H. VERLAIR, ARCHIVISTE FONDATEUR",
    manifestoColumns: [
      {
        title: "Surfaces non scellées",
        body: "Les vernis synthétiques figent la matière et coupent le lien tactile. Laisser les cavités du calcaire ouvertes permet à chaque objet d'enregistrer l'atmosphère du lieu.",
      },
      {
        title: "Continuité archivistique",
        body: "Chaque édition porte des coordonnées de fonderie et de banc de carrière afin de relier l'objet à son paysage d'origine.",
      },
    ],
    craftEyebrow: "MÉTHODOLOGIE D'ATELIER",
    craftTitle: "Quatre étapes précises de la carrière au poinçon manuel.",
    stagePrevLabel: "Étape précédente",
    stageNextLabel: "Étape suivante",
    telemetryLabels: {
      origin: "ATELIER D'ORIGINE",
      tooling: "OUTILLAGE CLÉ",
      tolerance: "TOLÉRANCE",
      duration: "TEMPS D'ÉTABLI",
    },
    stages: {
      quarry: {
        num: "01",
        title: "Extraction en carrière",
        subtitle: "Débitage saisonnier selon les strates",
        origin: "Crête de Tivoli, Latium",
        tooling: "Fil diamanté & coins de chêne",
        tolerance: "± 1,5 mm clivage",
        duration: "18 Jours",
        notes:
          "Les blocs sont extraits durant les semaines sèches d'automne le long des strates naturelles pour préserver le calcaire poreux.",
        diagramLabel: "Schéma des strates géologiques et extraction",
      },
      lathe: {
        num: "02",
        title: "Tournage diamant",
        subtitle: "Évidement lent sous brume minérale",
        origin: "Tournerie Brera, Milan",
        tooling: "Outil diamant monocristallin",
        tolerance: "± 0,15 mm paroi",
        duration: "14 Heures",
        notes:
          "Le cylindre tourne à 180 tr/min en laissant de fines stries concentriques plutôt qu'un poli industriel.",
        diagramLabel: "Schéma technique du mandrin de tour et paroi",
      },
      kiln: {
        num: "03",
        title: "Four de réduction",
        subtitle: "Carbonisation douce et bain minéral",
        origin: "Four de Nara, Kyoto",
        tooling: "Foyer à charbon de cèdre",
        tolerance: "680 °C ± 8 °C",
        duration: "72 Heures",
        notes:
          "Le bois est brièvement brûlé en atmosphère réductrice tandis que le bronze reçoit une patine soufrée chaleureuse.",
        diagramLabel: "Coupe thermique du four de réduction",
      },
      stamping: {
        num: "04",
        title: "Poinçonnage à la main",
        subtitle: "Frappe à froid & cire d'abeille",
        origin: "Atelier Indre By, Copenhague",
        tooling: "Poinçon en laiton trempé",
        tolerance: "0,4 mm empreinte",
        duration: "6 Heures",
        notes:
          "Chaque œuvre reçoit son numéro d'édition frappé à la main avant d'être protégée à la cire d'abeille pure.",
        diagramLabel: "Plan du poinçon en laiton et grille de série",
      },
    },
    archiveEyebrow: "ARCHIVES CURATORIALES",
    archiveTitle: "Quatre études matérielles de la collection.",
    materialLabel: "MATIÈRE",
    dimensionsLabel: "DIMENSIONS",
    yearLabel: "ÉDITION",
    provenanceLabel: "PROVENANCE",
    chapters: {
      I: {
        numeral: "I",
        title: "Vase en travertin romain",
        subtitle: "Calcaire poreux tourné à la main",
        material: "Travertin brut de Tivoli",
        dimensions: "280 × 190 × 190 mm",
        year: "Éd. 45 / 2026",
        provenance: "Banc IV, Latium",
        essay: "Conserve les cavités minérales ouvertes afin de retenir les ombres obliques du soir.",
        plateTag: "PLANCHE SPÉCIMEN I",
      },
      II: {
        numeral: "II",
        title: "Porte-encens en bronze patiné",
        subtitle: "Fonte à la cire perdue",
        material: "Bronze silicium brossé",
        dimensions: "340 × 68 × 24 mm",
        year: "Éd. 80 / 2026",
        provenance: "Fonderia Brera, Milan",
        essay: "Une oxydation progressive enrichit la rigole centrale au fil des rituels quotidiens.",
        plateTag: "PLANCHE SPÉCIMEN II",
      },
      III: {
        numeral: "III",
        title: "Tabouret en cèdre brûlé",
        subtitle: "Assemblage tenon-mortaise sans métal",
        material: "Cèdre de Yoshino, cire d'abeille",
        dimensions: "420 × 310 × 440 mm",
        year: "Éd. 24 / 2026",
        provenance: "Guilde du Mont Yoshino",
        essay: "Bois noirci au four puis nourri à la cire brute pour une présence architecturale sereine.",
        plateTag: "PLANCHE SPÉCIMEN III",
      },
      IV: {
        numeral: "IV",
        title: "Paravent acoustique en lin belge",
        subtitle: "Cloison pliable à trois panneaux",
        material: "Lin belge écru, frêne",
        dimensions: "1440 × 32 × 1680 mm",
        year: "Éd. 18 / 2026",
        provenance: "Métiers de Courtrai, Flandre",
        essay: "Lin épais de 640 gsm tendu sur frêne cintré à la vapeur pour adoucir la réverbération.",
        plateTag: "PLANCHE SPÉCIMEN IV",
      },
    },
    patinaEyebrow: "BIBLIOTHÈQUE DES PATINES",
    patinaTitle: "Observez la métamorphose lente des matières brutes sur dix ans.",
    patinaYear0Label: "An 0 · Sortie d'atelier",
    patinaYear10Label: "An 10 · Patine naturelle",
    patinaHexLabel: "INDICE TONAL",
    patinaFinishLabel: "TOUCHER DE SURFACE",
    patinaNotesLabel: "OBSERVATION SUR 10 ANS",
    materials: {
      travertine: {
        name: "Travertin romain",
        origin: "Carrière de Tivoli · Calcaire poreux",
        year0: {
          toneLabel: "Craie ivoire · #E6DEC8",
          finish: "Adouci sec, alvéoles nettes",
          note: "Fraîchement tournée, la pierre révèle des veines os pâle et des pores ouverts prêts à capter la lumière.",
        },
        year10: {
          toneLabel: "Ocre miel · #C9BA9A",
          finish: "Arêtes satinées par le toucher",
          note: "Dix années de lumière et de contact adoucissent les arêtes vers un parchemin ambré.",
        },
      },
      bronze: {
        name: "Bronze silicium",
        origin: "Fonderie Brera · Alliage CuSi₃",
        year0: {
          toneLabel: "Cuivre champagne · #C48A5A",
          finish: "Brossage radial lumineux",
          note: "Avant l'oxydation naturelle, l'alliage dégage une chaleur rosée très douce.",
        },
        year10: {
          toneLabel: "Terre d'ombre · #5B4132",
          finish: "Oxyde velouté, reflets sur arêtes",
          note: "Les rituels d'encens forgent une patine sombre protectrice tout en polissant les crêtes.",
        },
      },
      cedar: {
        name: "Cèdre de Yoshino brûlé",
        origin: "Nara · Cœur Yakisugi",
        year0: {
          toneLabel: "Charbon de suie · #342E2A",
          finish: "Brossé profond & cire sèche",
          note: "Les cernes d'hiver denses se détachent en relief noir profond dès la sortie du four.",
        },
        year10: {
          toneLabel: "Châtaigne patinée · #5E4B3E",
          finish: "Lustre cireux doux sur l'assise",
          note: "L'usage quotidien estompe le noir de suie et laisse affleurer la nuance acajou du cœur.",
        },
      },
      linen: {
        name: "Lin écru belge",
        origin: "Rivière Lys · Lin 640 gsm",
        year0: {
          toneLabel: "Lin avoine écru · #DDD3BE",
          finish: "Toile flammée nerveuse",
          note: "Le rouissage à la rosée préserve des reflets avoine argentés et une tension nette.",
        },
        year10: {
          toneLabel: "Albâtre solaire · #EFE9DC",
          finish: "Tissage assoupli et apaisé",
          note: "Dix étés de lumière tamisée blanchissent naturellement la fibre vers un ton papier ancien.",
        },
      },
    },
    journalEyebrow: "CARNETS TRIMESTRIELS",
    journalTitle: "Notes de terrain sur le silence minéral et l'ébénisterie.",
    readDispatchLabel: "Lire l'extrait",
    closeDispatchLabel: "Fermer l'extrait",
    dispatches: [
      {
        issue: "CAHIER 041 · GÉOLOGIE",
        readTime: "7 MIN LECTURE",
        title: "Pourquoi laisser les pores de Tivoli ouverts",
        summary: "Refuser les résines époxy permet de préserver l'acoustique et la micro-ombre du calcaire.",
        author: "Elena Conti · Milan",
        excerpt:
          "Les négoces industriels comblent systématiquement le travertin au polyester teinté avant le tournage. Scellée ainsi, la pierre réagit comme du plastique. Préserver chaque alvéole garde le souffle silencieux de la roche.",
      },
      {
        issue: "CAHIER 042 · ÉBÉNISTERIE",
        readTime: "9 MIN LECTURE",
        title: "Coins secs et mousson d'été à Kyoto",
        summary: "Des assises en bois massif qui respirent sans vis métalliques ni colle synthétique.",
        author: "Kenji Takahashi · Kyoto",
        excerpt:
          "Entre les pluies de juin et le gel de janvier, un tenon de cèdre varie de près d'un millimètre. Plutôt que de bloquer ce mouvement par l'acier, nos chevilles fendues resserrent l'assemblage sous charge.",
      },
      {
        issue: "CAHIER 043 · TEXTILES",
        readTime: "6 MIN LECTURE",
        title: "Le lin roui à la rosée comme paroi acoustique",
        summary: "Mesurer l'absorption des fréquences moyennes dans les intérieurs minéraux.",
        author: "Astrid Lindholm · Copenhague",
        excerpt:
          "Dans les pièces épurées dépourvues de tentures, les sons rebondissent vivement. Tendre deux toiles de lin de 640 grammes sur cadre de frêne apaise la réverbération tout en laissant passer l'air du matin.",
      },
    ],
    directoryEyebrow: "ATELIERS DANS LE MONDE",
    directoryTitle: "Visitez nos salons d'écoute et de matière.",
    hoursLabel: "HORAIRES",
    focusLabel: "ORIENTATION",
    slotLabel: "CRÉNEAU DE VISITE",
    appointmentBtn: "Demander une visite privée",
    appointmentConfirmed: "Demande de visite privée enregistrée",
    conciergeRefLabel: "RÉF. DOSSIER",
    timeSlots: ["11h00 · Lumière du matin", "14h30 · Salon d'après-midi", "17h00 · Crépuscule"],
    cities: {
      kyoto: {
        name: "Kyoto",
        atelierTitle: "Atelier de Kyoto",
        address: "Nakagyo-ku, Sanjo-dori 48, Kyoto",
        focus: "Ébénisterie en cèdre, acoustique washi et comptoir botanique",
        hours: "Mer – Dim, 11h00 – 18h30",
        lightOrientation: "Cour nord-est",
        roomSize: "68 m² Machiya en bois",
      },
      copenhagen: {
        name: "Copenhague",
        atelierTitle: "Atelier de Copenhague",
        address: "Bredgade 62, København",
        focus: "Monolithes nordiques et galerie à lumière naturelle",
        hours: "Mar – Sam, 10h30 – 18h00",
        lightOrientation: "Verrière baltique",
        roomSize: "94 m² Voûte à la chaux",
      },
      milan: {
        name: "Milan",
        atelierTitle: "Atelier de Milan",
        address: "Via Solferino 19, Brera, Milano",
        focus: "Éditions en bronze coulé et bibliothèque d'architecture",
        hours: "Mar – Sam, 11h00 – 19h00",
        lightOrientation: "Cloître sud-ouest",
        roomSize: "112 m² Aile de palais",
      },
    },
    colophonNote:
      "Monographie indépendante publiant des études annuelles en pierre, bronze coulé, bois massif et lin écru.",
    footerColumns: [
      {
        heading: "Monographie",
        links: ["Manifeste", "Savoir-faire en 4 temps", "Archives d'objets", "Bibliothèque patines"],
      },
      {
        heading: "Cahiers",
        links: ["Alvéoles de Tivoli", "Menuiserie de Kyoto", "Lin des Flandres", "Anciens numéros"],
      },
      {
        heading: "Ateliers",
        links: ["Kyoto · Sanjo-dori", "Copenhague · Bredgade", "Milan · Brera", "Conciergerie privée"],
      },
    ],
    footer: "Site officiel éditorial fictif pour Design Codex (editorial-atelier).",
    copyrightLine: "MAISON VERLAIR · NUMÉRO 14 · MONOGRAPHIE D'ARCHIVE",
  },
  de: {
    issueLabel: "AUSGABE N° 14 · KYOTO · KOPENHAGEN · MAILAND",
    navAriaLabel: "Redaktionelle Bereiche",
    navLinks: ["Monografie", "Handwerk", "Archiv", "Ateliers"],
    inquiryCta: "Anfragen",
    chapterEyebrow: "HERBST-MONOGRAFIE — FORM & MINERAL",
    headline: "Objekte, geformt von Zeit und mineralischer Ruhe.",
    manifesto:
      "Maison Verlair fertigt architektonische Gefäße, botanische Essenzen und Massivholzmöbel in nummerierten Jahreseditionen für würdevolle Alterung.",
    exploreCta: "Archiv lesen",
    secondaryCta: "Handwerk entdecken",
    plateCaption: "TAFEL 01 — TRAVERTIN-SOCKEL & BRONZEBOGEN",
    plateSubcaption: "SONNENAZIMUT 14° · TAGESLICHTSTUDIE",
    heroMetrics: [
      { value: "45", label: "Nummerierte Jahreseditionen" },
      { value: "4", label: "Unversiegelte Naturmaterialien" },
      { value: "50 J.", label: "Geplanter Patina-Horizont" },
    ],
    manifestoCoordLeft: "N° 14 — FORM & MINERAL",
    manifestoCoordRight: "FOLIO KOORD. · 35°00'N 135°46'E",
    manifestoEyebrow: "KURATORISCHES MANIFEST",
    pullQuote:
      "Wir verweigern kurzlebige Saisons. Jedes Gefäß wird gedreht, gegossen oder verzapft, um fünfzig Winter aus Licht und Berührung festzuhalten.",
    quoteAttribution: "— H. VERLAIR, GRÜNDUNGSARCHIVAR",
    manifestoColumns: [
      {
        title: "Unversiegelte Oberflächen",
        body: "Synthetische Lacke frieren Materie ein und verhindern Nähe. Offene Kalksteinporen und reines Bergbienenwachs lassen jedes Objekt den Raum atmen.",
      },
      {
        title: "Archivalische Herkunft",
        body: "Jede Edition trägt eine gravierte Gießerei- und Steinbruchkoordinate zur lückenlosen Rückverfolgbarkeit.",
      },
    ],
    craftEyebrow: "ATELIER-METHODIK",
    craftTitle: "Vier präzise Schritte vom Steinbruch bis zur Punzierung.",
    stagePrevLabel: "Vorherige Stufe",
    stageNextLabel: "Nächste Stufe",
    telemetryLabels: {
      origin: "WERKSTATT-HERKUNFT",
      tooling: "HAUPTWERKZEUG",
      tolerance: "TOLERANZ",
      duration: "WERKBANKZEIT",
    },
    stages: {
      quarry: {
        num: "01",
        title: "Abbau im Steinbruch",
        subtitle: "Saisonale Spaltung entlang der Schichtung",
        origin: "Tivoli-Kamm, Latium",
        tooling: "Seilsäge & Eichenkeile",
        tolerance: "± 1,5 mm Spaltung",
        duration: "18 Tage",
        notes:
          "Blöcke werden ausschließlich in trockenen Herbstwochen entlang natürlicher Sedimentadern gelöst.",
        diagramLabel: "Schema geologischer Schichten und Blockgewinnung",
      },
      lathe: {
        num: "02",
        title: "Diamant-Drehbank",
        subtitle: "Langsames Ausdrehen unter Wassernebel",
        origin: "Brera Drechslerei, Mailand",
        tooling: "Monokristalliner Diamant",
        tolerance: "± 0,15 mm Wandstärke",
        duration: "14 Stunden",
        notes:
          "Bei 180 U/min entstehen feine konzentrische Drehspuren, statt das Korn glatt zu polieren.",
        diagramLabel: "Schnittzeichnung von Drehbankfutter und Gefäßwand",
      },
      kiln: {
        num: "03",
        title: "Reduktionsofen",
        subtitle: "Kontrollierte Verkohlung & Mineralbad",
        origin: "Nara Brennofen, Kyoto",
        tooling: "Zedernholzkohle-Kammer",
        tolerance: "680 °C ± 8 °C",
        duration: "72 Stunden",
        notes:
          "Holz wird sauerstoffarm geflämmt, während Siliziumbronze im warmen Schwefelbad eine tiefe Grundpatina ansetzt.",
        diagramLabel: "Thermisches Schnittbild der Reduktionskammern",
      },
      stamping: {
        num: "04",
        title: "Handpunzierung",
        subtitle: "Kaltprägung & Bienenwachs-Politur",
        origin: "Indre By Buchbinderei, Kopenhagen",
        tooling: "Gehärteter Messingstempel",
        tolerance: "0,4 mm Prägetiefe",
        duration: "6 Stunden",
        notes:
          "Vor dem Einlegen in Rohleinen erhält jedes Objekt seine geschlagene Nummer und eine Wachspflege.",
        diagramLabel: "Skizze des Messingstempels und Nummernrasters",
      },
    },
    archiveEyebrow: "KURATORISCHES ARCHIV",
    archiveTitle: "Vier Materialstudien der aktuellen Edition.",
    materialLabel: "MATERIAL",
    dimensionsLabel: "MASSE",
    yearLabel: "EDITION",
    provenanceLabel: "HERKUNFT",
    chapters: {
      I: {
        numeral: "I",
        title: "Römisches Travertin-Gefäß",
        subtitle: "Handgedrechselter poröser Kalkstein",
        material: "Unverfüllter Tivoli-Travertin",
        dimensions: "280 × 190 × 190 mm",
        year: "Ed. 45 / 2026",
        provenance: "Schicht IV, Latium",
        essay: "Offene Gesteinsporen bleiben bewusst unversiegelt und fangen streifendes Tageslicht ein.",
        plateTag: "TAFEL-EXEMPLAR I",
      },
      II: {
        numeral: "II",
        title: "Patiniertes Bronze-Räucherobjekt",
        subtitle: "Wachsausschmelzverfahren",
        material: "Gebürstete Siliziumbronze",
        dimensions: "340 × 68 × 24 mm",
        year: "Ed. 80 / 2026",
        provenance: "Fonderia Brera, Mailand",
        essay: "Durch täglichen Gebrauch vertieft sich die Patina entlang der gefrästen Rille.",
        plateTag: "TAFEL-EXEMPLAR II",
      },
      III: {
        numeral: "III",
        title: "Lesehocker aus geflämmter Zeder",
        subtitle: "Metallfreie Zapfenverbindung",
        material: "Yoshino-Zeder, Bienenwachs",
        dimensions: "420 × 310 × 440 mm",
        year: "Ed. 24 / 2026",
        provenance: "Yoshino-Holzzunft",
        essay: "Im Ofen veredelte Maserung trifft auf ruhige architektonische Proportionen.",
        plateTag: "TAFEL-EXEMPLAR III",
      },
      IV: {
        numeral: "IV",
        title: "Akustik-Paravent aus belgischem Leinen",
        subtitle: "Dreiteiliger Raumteiler",
        material: "Ungebleichter Flachs, Esche",
        dimensions: "1440 × 32 × 1680 mm",
        year: "Ed. 18 / 2026",
        provenance: "Weberei Kortrijk, Flandern",
        essay: "Schweres 640-g-Rohleinen auf dampfgebogener Esche dämpft Raumhall und streut Nordlicht.",
        plateTag: "TAFEL-EXEMPLAR IV",
      },
    },
    patinaEyebrow: "MATERIAL- & PATINA-BIBLIOTHEK",
    patinaTitle: "Beobachten Sie die Reifung unbehandelter Stoffe über zehn Jahre.",
    patinaYear0Label: "Jahr 0 · Frisch aus dem Atelier",
    patinaYear10Label: "Jahr 10 · Natürliche Patina",
    patinaHexLabel: "FARBWERT",
    patinaFinishLabel: "OBERFLÄCHENBILD",
    patinaNotesLabel: "ALTERUNGSBEOBACHTUNG",
    materials: {
      travertine: {
        name: "Römischer Travertin",
        origin: "Steinbruch Tivoli · Poröses CaCO₃",
        year0: {
          toneLabel: "Warmes Elfenbein · #E6DEC8",
          finish: "Trocken geschliffen, scharfe Poren",
          note: "Frisch gedrechselter Kalkstein zeigt blasse Maserung und trockene Öffnungen.",
        },
        year10: {
          toneLabel: "Honigocker · #C9BA9A",
          finish: "Seidiger Glanz durch Berührung",
          note: "Zehn Jahre Luftkontakt runden Kanten zu warmem Pergament-Bernstein ab.",
        },
      },
      bronze: {
        name: "Siliziumbronze",
        origin: "Gießerei Brera · CuSi₃-Legierung",
        year0: {
          toneLabel: "Champagner-Kupfer · #C48A5A",
          finish: "Feiner Radialschliff, metallisch warm",
          note: "Unmittelbar nach dem Fräsen schimmert ein zarter Roségoldton.",
        },
        year10: {
          toneLabel: "Espresso-Umbra · #5B4132",
          finish: "Samtige Oxidschicht, polierte Grate",
          note: "Täglicher Rauch und Berührung bilden eine schützende dunkelbraune Patina.",
        },
      },
      cedar: {
        name: "Geflämmte Yoshino-Zeder",
        origin: "Nara Forstwirtschaft · Yakisugi",
        year0: {
          toneLabel: "Ruß-Anthrazit · #342E2A",
          finish: "Gebürstete Maserung & Trockenwachs",
          note: "Dichte Winterjahresringe treten tiefschwarz als Relief hervor.",
        },
        year10: {
          toneLabel: "Polierte Kastanie · #5E4B3E",
          finish: "Sanfter Wachsglanz an Sitzkanten",
          note: "Reibung und Licht lassen den warmen Rotbraunton des Holzes durchscheinen.",
        },
      },
      linen: {
        name: "Belgisches Rohleinen",
        origin: "Leie-Tauröste · 640 gsm Flachs",
        year0: {
          toneLabel: "Ungebleichtes Haferleinen · #DDD3BE",
          finish: "Kräftige Leinwandbindung",
          note: "Tauröste bewahrt kühle Silbertöne und straffe Spannung über Eschenholz.",
        },
        year10: {
          toneLabel: "Sonnengebleichtes Alabaster · #EFE9DC",
          finish: "Geschmeidiges, weiches Gewebe",
          note: "Zehn Sommer sanften Fensterlichts hellen die Fasern pergamentartig auf.",
        },
      },
    },
    journalEyebrow: "QUARTALSBERICHTE",
    journalTitle: "Feldnotizen über mineralische Stille, Holzverbindungen und Reifung.",
    readDispatchLabel: "Auszug lesen",
    closeDispatchLabel: "Auszug schließen",
    dispatches: [
      {
        issue: "BERICHT 041 · GEOLOGIE",
        readTime: "7 MIN. LESEZEIT",
        title: "Warum Tivoli-Poren unverfüllt bleiben",
        summary: "Der Verzicht auf Epoxidharz bewahrt akustische Absorption und feine Schatten.",
        author: "Elena Conti · Mailand",
        excerpt:
          "Kommerzielle Steinwerke füllen Travertin vor dem Schnitt mit getöntem Polyester. Einmal versiegelt, wirkt der Stein in der Mittagssonne wie Kunststoff. Offene Millimeter-Hohlräume bewahren seinen Atem.",
      },
      {
        issue: "BERICHT 042 · HOLZBAU",
        readTime: "9 MIN. LESEZEIT",
        title: "Trockenkeile & Monsunfeuchte in Kyoto",
        summary: "Massivholzhocker ohne Stahlschrauben oder Kunstkleber.",
        author: "Kenji Takahashi · Kyoto",
        excerpt:
          "Zwischen Juniregen und Januarfrost arbeitet ein Zedernzapfen um fast einen Millimeter. Statt mit Schrauben zu sperren, ziehen sich unsere Keilzapfen unter Last selbst nach.",
      },
      {
        issue: "BERICHT 043 · TEXTIL",
        readTime: "6 MIN. LESEZEIT",
        title: "Tauröste-Flachs als Raumakustik",
        summary: "Wie schweres Rohleinen harten Nachhall in Putz- und Glasräumen dämpft.",
        author: "Astrid Lindholm · Kopenhagen",
        excerpt:
          "In minimalistischen Räumen ohne Vorhänge prallt Schall hart von Beton und Glas ab. Doppeltes 640-g-Leinen auf Eschenrahmen absorbiert Mitten und lässt Luft zirkulieren.",
      },
    ],
    directoryEyebrow: "WELTWEITE ATELIERS",
    directoryTitle: "Besuchen Sie unsere Material- und Klangräume.",
    hoursLabel: "ÖFFNUNGSZEITEN",
    focusLabel: "SCHWERPUNKT",
    slotLabel: "BESUCHSZEIT WÄHLEN",
    appointmentBtn: "Privattermin anfragen",
    appointmentConfirmed: "Anfrage für Privattermin vorgemerkt",
    conciergeRefLabel: "AKTENZEICHEN",
    timeSlots: ["11:00 · Morgenlicht", "14:30 · Nachmittagssalon", "17:00 · Dämmerung"],
    cities: {
      kyoto: {
        name: "Kyoto",
        atelierTitle: "Atelier Kyoto",
        address: "Nakagyo-ku, Sanjo-dori 48, Kyoto",
        focus: "Zedernholz-Handwerk, Washi-Akustik & botanische Essenzbar",
        hours: "Mi – So, 11:00 – 18:30",
        lightOrientation: "Nordost-Innenhoflicht",
        roomSize: "68 m² Machiya-Holzbau",
      },
      copenhagen: {
        name: "Kopenhagen",
        atelierTitle: "Atelier Kopenhagen",
        address: "Bredgade 62, København",
        focus: "Nordische Kalkstein-Monolithe & Tageslichtgalerie",
        hours: "Di – Sa, 10:30 – 18:00",
        lightOrientation: "Baltisches Oberlicht",
        roomSize: "94 m² Kalkputz-Gewölbe",
      },
      milan: {
        name: "Mailand",
        atelierTitle: "Atelier Mailand",
        address: "Via Solferino 19, Brera, Milano",
        focus: "Bronzeguss-Editionen & Architekturbibliothek",
        hours: "Di – Sa, 11:00 – 19:00",
        lightOrientation: "Südwest-Kreuzgang",
        roomSize: "112 m² Palazzo-Flügel",
      },
    },
    colophonNote:
      "Unabhängige Design-Monografie mit Jahresstudien aus Stein, Bronzeguss, Massivholz und Rohleinen.",
    footerColumns: [
      {
        heading: "Monografie",
        links: ["Manifest", "4-Stufen-Handwerk", "Objektarchiv", "Patina-Bibliothek"],
      },
      {
        heading: "Berichte",
        links: ["Tivoli-Poren", "Kyoto-Verzapfung", "Flandern-Leinen", "Ältere Ausgaben"],
      },
      {
        heading: "Ateliers",
        links: ["Kyoto · Sanjo-dori", "Kopenhagen · Bredgade", "Mailand · Brera", "Privat-Concierge"],
      },
    ],
    footer: "Fiktive Editorial-Markenwebsite für Design Codex (editorial-atelier).",
    copyrightLine: "MAISON VERLAIR · AUSGABE N° 14 · ARCHIV-MONOGRAFIE",
  },
};
