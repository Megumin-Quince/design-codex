import type { LocalizedRecord } from "@/i18n/config";

export type ShaderMode = "prism" | "wireframe" | "solar";
export type HarmonicSpeed = "1x" | "2x" | "4x";
export type ChannelColor = "cyan" | "volt" | "coral" | "amber";
export type ScopeId = "hero" | "glsl" | "audio" | "tokens";

export interface SynthChannel {
  id: string;
  code: string;
  name: string;
  freq: string;
  color: ChannelColor;
}

export interface PipelinePass {
  id: string;
  name: string;
  ms: string;
  pct: number;
  detail: string;
}

export interface ScopeDeliverable {
  id: ScopeId;
  title: string;
  tag: string;
  desc: string;
  msCost: number;
  weeks: number;
}

export interface AwardItem {
  org: string;
  category: string;
  year: string;
}

export interface PrismKineticCopy {
  navAria: string;
  statusBadge: string;
  navLinks: [string, string, string, string];
  ctaNav: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  shaderLabel: string;
  shaderModes: Record<ShaderMode, string>;
  speedLabel: string;
  stageHint: string;
  tiltLabel: string;
  marqueeItems: [string, string, string, string];
  marqueeLowerItems: [string, string, string, string];
  synthEyebrow: string;
  synthTitle: string;
  synthSubtitle: string;
  synthScaleLabel: string;
  synthPulseBtn: string;
  synthPulseFiredLabel: string;
  synthChannels: [SynthChannel, SynthChannel, SynthChannel, SynthChannel];
  reelEyebrow: string;
  reelTitle: string;
  installations: {
    id: string;
    title: string;
    engine: string;
    fps: string;
    desc: string;
    metric: string;
  }[];
  pipelineEyebrow: string;
  pipelineTitle: string;
  pipelineSubtitle: string;
  pipelineTotalLabel: string;
  pipelineTotalValue: string;
  pipelinePasses: [PipelinePass, PipelinePass, PipelinePass, PipelinePass, PipelinePass];
  scopeEyebrow: string;
  scopeTitle: string;
  scopeSubtitle: string;
  scopeItems: [ScopeDeliverable, ScopeDeliverable, ScopeDeliverable, ScopeDeliverable];
  scopeBudgetLabel: string;
  scopeTimelineLabel: string;
  scopeFpsLabel: string;
  scopeWeekUnit: string;
  scopeLockBtn: string;
  scopeLockedBtn: string;
  awardsLabel: string;
  awards: [AwardItem, AwardItem, AwardItem, AwardItem];
  closingTitle: string;
  closingDesc: string;
  closingCta: string;
  footerColumns: { heading: string; links: [string, string, string, string] }[];
  footer: string;
}

export const PRISM_KINETIC_COPY: LocalizedRecord<PrismKineticCopy> = {
  en: {
    navAria: "Showcase navigation",
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["Optics", "Synthesizer", "Showreel", "Pipeline"],
    ctaNav: "Book Sprint",
    eyebrow: "HYPERION LAB // 026",
    headline: "KINETIC OPTICS AT FULL THROTTLE.",
    subtitle:
      "Pointer-reactive 3D perspective stages, rotating holographic foil edges, and precision frame telemetry—zero generic purple templates.",
    shaderLabel: "SHADER MODE",
    shaderModes: {
      prism: "01 / PRISM REFRACT",
      wireframe: "02 / VOLT WIREFRAME",
      solar: "03 / SOLAR FLUX",
    },
    speedLabel: "HARMONICS",
    stageHint: "MOVE POINTER ACROSS STAGE TO TILT",
    tiltLabel: "TILT",
    marqueeItems: [
      "HOLOGRAPHIC FOIL",
      "POINTER 3D TILT",
      "WEBGPU SHADERS",
      "ZERO AI CLICHÉS",
    ],
    marqueeLowerItems: [
      "120 FPS TELEMETRY",
      "CHROMATIC DISPERSION",
      "VOLT WIREFRAME",
      "DARKROOM CONTRAST",
    ],
    synthEyebrow: "OPTICAL HARMONIC SYNTHESIZER",
    synthTitle: "Scroll-expanded darkroom lattice.",
    synthSubtitle:
      "Scroll to widen the optical viewport, toggle harmonic frequency channels, and fire a chromatic shockwave across the vector grid.",
    synthScaleLabel: "VIEWPORT EXPANSION",
    synthPulseBtn: "Fire Shockwave Pulse",
    synthPulseFiredLabel: "SHOCKWAVE DISCHARGED",
    synthChannels: [
      { id: "ch1", code: "CH-01", name: "Sub-Grid Carrier", freq: "48 Hz", color: "cyan" },
      { id: "ch2", code: "CH-02", name: "Volt Harmonic", freq: "240 Hz", color: "volt" },
      { id: "ch3", code: "CH-03", name: "Coral Dispersion", freq: "1.4 kHz", color: "coral" },
      { id: "ch4", code: "CH-04", name: "Amber Transient", freq: "8.2 kHz", color: "amber" },
    ],
    reelEyebrow: "SELECTED INSTALLATIONS",
    reelTitle: "Interactive graphic engines built for spectacle.",
    installations: [
      {
        id: "01",
        title: "Chromatic Dispersion Stage",
        engine: "WebGPU Compute",
        fps: "120 FPS",
        desc: "Real-time multi-band spectral refraction splitting beams across 24 kinetic mirrors.",
        metric: "0.8 ms frame budget",
      },
      {
        id: "02",
        title: "Volt Wireframe Terrain",
        engine: "GLSL Vertex Mesh",
        fps: "120 FPS",
        desc: "Audio-synced vector contour lattice reacting instantaneously to low-frequency transients.",
        metric: "140K vertices",
      },
      {
        id: "03",
        title: "Solar Coral Particle Ribbon",
        engine: "Instanced SDF",
        fps: "90 FPS",
        desc: "Curved signed-distance trajectories traced with high-contrast coral and amber phosphors.",
        metric: "32K active splines",
      },
      {
        id: "04",
        title: "Sub-Pixel Type Collider",
        engine: "Kinetic SVG / CSS",
        fps: "120 FPS",
        desc: "GPU-composited outline typography colliding with zero layout reflow across viewports.",
        metric: "0 ms main-thread",
      },
    ],
    pipelineEyebrow: "GPU FRAME-BUDGET TELEMETRY",
    pipelineTitle: "1.60 ms total inside an 8.33 ms window.",
    pipelineSubtitle:
      "Every shader pass stays strictly bounded so 120 Hz motion never drops a frame on desktop or mobile.",
    pipelineTotalLabel: "PIPELINE SUM",
    pipelineTotalValue: "1.60 ms · 120 FPS",
    pipelinePasses: [
      { id: "vtx", name: "01 // Vertex Compute", ms: "0.28 ms", pct: 36, detail: "Instanced prism matrices" },
      { id: "sdf", name: "02 // SDF Raymarch", ms: "0.52 ms", pct: 68, detail: "Signed-distance caustic bounce" },
      { id: "spec", name: "03 // Spectral Split", ms: "0.44 ms", pct: 58, detail: "RGB refractive dispersion" },
      { id: "aa", name: "04 // Chromatic AA", ms: "0.22 ms", pct: 29, detail: "Sub-pixel edge anti-aliasing" },
      { id: "comp", name: "05 // Composite Present", ms: "0.14 ms", pct: 19, detail: "Zero-copy swapchain flip" },
    ],
    scopeEyebrow: "CREATIVE SPRINT CONFIGURATOR",
    scopeTitle: "Scope your kinetic launch build.",
    scopeSubtitle:
      "Toggle production deliverables below to calculate live GPU frame budget and estimated sprint duration.",
    scopeItems: [
      {
        id: "hero",
        title: "WebGPU Hero",
        tag: "CORE STAGE",
        desc: "Pointer-reactive 3D foil showcase with multi-plane parallax layers.",
        msCost: 0.65,
        weeks: 2,
      },
      {
        id: "glsl",
        title: "Custom GLSL",
        tag: "SHADER PASS",
        desc: "Bespoke chromatic dispersion and audio-reactive wireframe shaders.",
        msCost: 0.48,
        weeks: 2,
      },
      {
        id: "audio",
        title: "Spatial Audio",
        tag: "WEB AUDIO DSP",
        desc: "Harmonic transient analyzer syncing UI ticks and pulse shockwaves.",
        msCost: 0.27,
        weeks: 1,
      },
      {
        id: "tokens",
        title: "Design Tokens",
        tag: "SYSTEM SPEC",
        desc: "Darkroom CSS tokens, kinetic typography scale, and reduced-motion rules.",
        msCost: 0.2,
        weeks: 1,
      },
    ],
    scopeBudgetLabel: "Frame Budget",
    scopeTimelineLabel: "Estimated Sprint",
    scopeFpsLabel: "Frame Lock",
    scopeWeekUnit: "wks",
    scopeLockBtn: "Lock Sprint Spec",
    scopeLockedBtn: "Spec Armed // Ready",
    awardsLabel: "RECOGNITION // 2025–2026",
    awards: [
      { org: "Awwwards SOTD", category: "Creative Technology", year: "2026" },
      { org: "FWA", category: "WebGPU Experiment", year: "2026" },
      { org: "WebGPU Featured", category: "Real-Time Optics", year: "2025" },
      { org: "ShaderToy", category: "Hall of Fame Selection", year: "2025" },
    ],
    closingTitle: "READY TO SHIP UNFORGETTABLE MOTION?",
    closingDesc:
      "Built for studios, flagship campaigns, and creative engineering launches that refuse to look ordinary.",
    closingCta: "Start Kinetic Build",
    footerColumns: [
      {
        heading: "Hyperion Lab",
        links: ["Optics Stage", "Harmonic Synth", "Frame Telemetry", "Sprint Desk"],
      },
      {
        heading: "Engines",
        links: ["Prism Refract", "Volt Wireframe", "Solar Flux", "Instanced SDF"],
      },
      {
        heading: "Specs",
        links: ["120 FPS Budget", "Chromatic Palette", "3D Tilt Math", "Reduced Motion"],
      },
      {
        heading: "Design Codex",
        links: ["prism-kinetic Standard", "Color Tokens", "Typography Scale", "Overflow Clip"],
      },
    ],
    footer: "Fictional creative engineering showcase for Design Codex (prism-kinetic).",
  },
  "zh-CN": {
    navAria: "实验导航",
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["光学舞台", "谐波合成", "炫技作品", "性能管线"],
    ctaNav: "预约共创",
    eyebrow: "HYPERION LAB // 026 实验季",
    headline: "全速运转的炫彩流体光影。",
    subtitle:
      "光标跟随 3D 视差舞台、旋转全息箔片描边与毫秒级渲染遥测——以青绿荧光与激光珊瑚红重塑高能交互视觉。",
    shaderLabel: "着色器模式",
    shaderModes: {
      prism: "01 / 棱镜色散",
      wireframe: "02 / 荧光线框",
      solar: "03 / 太阳耀斑",
    },
    speedLabel: "谐波倍率",
    stageHint: "移动光标即可触发 3D 舞台倾斜",
    tiltLabel: "倾角",
    marqueeItems: [
      "全息渐变描边",
      "光标 3D 倾斜",
      "WEBGPU 着色器",
      "拒绝模板紫",
    ],
    marqueeLowerItems: [
      "120 FPS 帧率遥测",
      "光谱棱镜色散",
      "荧光矢量线框",
      "暗房极致对比度",
    ],
    synthEyebrow: "光学谐波合成器",
    synthTitle: "随滚动扩展的暗房光栅舞台。",
    synthSubtitle:
      "向下滚动放大视口尺度，开关四路谐波频段通道，并激发贯穿矢量网格的色散冲击波。",
    synthScaleLabel: "视口展开幅度",
    synthPulseBtn: "激发色散冲击波",
    synthPulseFiredLabel: "冲击波已释放",
    synthChannels: [
      { id: "ch1", code: "CH-01", name: "基频光栅载波", freq: "48 Hz", color: "cyan" },
      { id: "ch2", code: "CH-02", name: "荧光谐波倍频", freq: "240 Hz", color: "volt" },
      { id: "ch3", code: "CH-03", name: "珊瑚红光谱分散", freq: "1.4 kHz", color: "coral" },
      { id: "ch4", code: "CH-04", name: "琥珀高能瞬态", freq: "8.2 kHz", color: "amber" },
    ],
    reelEyebrow: "精选互动装置",
    reelTitle: "为极致视觉冲击而生的实时图形引擎。",
    installations: [
      {
        id: "01",
        title: "光谱棱镜色散舞台",
        engine: "WebGPU Compute",
        fps: "120 FPS",
        desc: "24 面动态折射镜面阵列，实时拆解多波段高饱和冷青与品红光束。",
        metric: "0.8 ms 单帧预算",
      },
      {
        id: "02",
        title: "荧光绿矢量化网格地形",
        engine: "GLSL Vertex Mesh",
        fps: "120 FPS",
        desc: "声画同步矢量等高线网格，毫秒级响应低频脉冲瞬态变化。",
        metric: "140K 实时顶点",
      },
      {
        id: "03",
        title: "激光珊瑚粒子光带",
        engine: "Instanced SDF",
        fps: "90 FPS",
        desc: "由有向距离场驱动的流光轨迹，在高纯黑底色上呈现锐利余辉。",
        metric: "32K 并发样条",
      },
      {
        id: "04",
        title: "亚像素描边动效大字",
        engine: "Kinetic SVG / CSS",
        fps: "120 FPS",
        desc: "全程 GPU 合成的实心与镂空字体碰撞带，零主线程重排卡顿。",
        metric: "0 ms 主线程开销",
      },
    ],
    pipelineEyebrow: "GPU 帧预算遥测",
    pipelineTitle: "8.33 ms 帧窗口内仅消耗 1.60 ms。",
    pipelineSubtitle:
      "每一道着色器管线都被严格控制在微秒级预算内，确保桌面与移动端稳定跑满 120 Hz。",
    pipelineTotalLabel: "管线总耗时",
    pipelineTotalValue: "1.60 ms · 120 FPS",
    pipelinePasses: [
      { id: "vtx", name: "01 // 顶点计算着色", ms: "0.28 ms", pct: 36, detail: "实例化棱镜矩阵" },
      { id: "sdf", name: "02 // SDF 光线步进", ms: "0.52 ms", pct: 68, detail: "有向距离场焦散反弹" },
      { id: "spec", name: "03 // 光谱色散通道", ms: "0.44 ms", pct: 58, detail: "RGB 实时折射拆分" },
      { id: "aa", name: "04 // 色度抗锯齿", ms: "0.22 ms", pct: 29, detail: "亚像素锐利边缘修复" },
      { id: "comp", name: "05 // 合成层输出", ms: "0.14 ms", pct: 19, detail: "零拷贝交换链呈现" },
    ],
    scopeEyebrow: "创意冲刺配置器",
    scopeTitle: "自由组合你的炫技交付模块。",
    scopeSubtitle: "勾选下方工程交付项，实时测算渲染帧预算负载与研发冲刺周期。",
    scopeItems: [
      {
        id: "hero",
        title: "WebGPU 主舞台",
        tag: "核心交互",
        desc: "带多层视差与全息箔片描边的光标跟随 3D 展示台。",
        msCost: 0.65,
        weeks: 2,
      },
      {
        id: "glsl",
        title: "定制 GLSL 着色器",
        tag: "光学算法",
        desc: "专属光谱色散与音频触发矢量线框实时着色管线。",
        msCost: 0.48,
        weeks: 2,
      },
      {
        id: "audio",
        title: "空间音频脉冲",
        tag: "WEB AUDIO DSP",
        desc: "谐波瞬态分析驱动的界面微反馈与冲击波响应。",
        msCost: 0.27,
        weeks: 1,
      },
      {
        id: "tokens",
        title: "暗房设计令牌",
        tag: "工程规范",
        desc: "全套极黑背景 Token、动能字阶与减弱动态安全降级。",
        msCost: 0.2,
        weeks: 1,
      },
    ],
    scopeBudgetLabel: "预估帧预算",
    scopeTimelineLabel: "冲刺周期",
    scopeFpsLabel: "目标帧率",
    scopeWeekUnit: "周",
    scopeLockBtn: "锁定研发规格",
    scopeLockedBtn: "规格已锁定 // 就绪",
    awardsLabel: "行业荣誉 // 2025–2026",
    awards: [
      { org: "Awwwards SOTD", category: "创意交互技术奖", year: "2026" },
      { org: "FWA", category: "WebGPU 前沿实验", year: "2026" },
      { org: "WebGPU Featured", category: "实时光学推荐", year: "2025" },
      { org: "ShaderToy", category: "名人堂精选作品", year: "2025" },
    ],
    closingTitle: "准备好打造令人过目难忘的视觉官网了吗？",
    closingDesc: "专为数字实验室、新品视觉秀场与高能游戏/创意品牌打造。",
    closingCta: "启动炫技构建",
    footerColumns: [
      {
        heading: "Hyperion Lab",
        links: ["光学 3D 舞台", "谐波合成器", "帧预算遥测", "预约冲刺台"],
      },
      {
        heading: "图形引擎",
        links: ["棱镜色散引擎", "荧光线框地形", "太阳耀斑粒子", "实例化 SDF"],
      },
      {
        heading: "技术规格",
        links: ["120 FPS 预算", "高饱和光谱", "3D 倾角公式", "减弱动态保护"],
      },
      {
        heading: "Design Codex",
        links: ["prism-kinetic 规范", "色彩设计令牌", "动能字阶体系", "溢出裁剪规则"],
      },
    ],
    footer: "Design Codex 原创虚构炫技视觉展示页（prism-kinetic 规范实现）。",
  },
  "zh-TW": {
    navAria: "實驗導覽",
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["光學舞台", "諧波合成", "炫技作品", "效能管線"],
    ctaNav: "預約共創",
    eyebrow: "HYPERION LAB // 026 實驗季",
    headline: "全速運轉的炫彩流體光影。",
    subtitle:
      "游標跟隨 3D 視差舞台、旋轉全息箔片描邊與毫秒級算圖遙測——以青綠螢光與雷射珊瑚紅重塑高能互動視覺。",
    shaderLabel: "著色器模式",
    shaderModes: {
      prism: "01 / 稜鏡色散",
      wireframe: "02 / 螢光線框",
      solar: "03 / 太陽耀斑",
    },
    speedLabel: "諧波倍率",
    stageHint: "移動游標即可觸發 3D 舞台傾斜",
    tiltLabel: "傾角",
    marqueeItems: [
      "全息漸變描邊",
      "游標 3D 傾斜",
      "WEBGPU 著色器",
      "拒絕模板紫",
    ],
    marqueeLowerItems: [
      "120 FPS 幀率遙測",
      "光譜稜鏡色散",
      "螢光向量線框",
      "暗房極致對比度",
    ],
    synthEyebrow: "光學諧波合成器",
    synthTitle: "隨捲動擴展的暗房光柵舞台。",
    synthSubtitle:
      "向下捲動放大視口尺度，開關四路諧波頻段通道，並激發貫穿向量網格的色散衝擊波。",
    synthScaleLabel: "視口展開幅度",
    synthPulseBtn: "激發色散衝擊波",
    synthPulseFiredLabel: "衝擊波已釋放",
    synthChannels: [
      { id: "ch1", code: "CH-01", name: "基頻光柵載波", freq: "48 Hz", color: "cyan" },
      { id: "ch2", code: "CH-02", name: "螢光諧波倍頻", freq: "240 Hz", color: "volt" },
      { id: "ch3", code: "CH-03", name: "珊瑚紅光譜分散", freq: "1.4 kHz", color: "coral" },
      { id: "ch4", code: "CH-04", name: "琥珀高能瞬態", freq: "8.2 kHz", color: "amber" },
    ],
    reelEyebrow: "精選互動裝置",
    reelTitle: "為極致視覺衝擊而生的即時圖形引擎。",
    installations: [
      {
        id: "01",
        title: "光譜稜鏡色散舞台",
        engine: "WebGPU Compute",
        fps: "120 FPS",
        desc: "24 面動態折射鏡面陣列，即時拆解多波段高飽和冷青與品紅光束。",
        metric: "0.8 ms 單幀預算",
      },
      {
        id: "02",
        title: "螢光綠向量化網格地形",
        engine: "GLSL Vertex Mesh",
        fps: "120 FPS",
        desc: "聲畫同步向量等高線網格，毫秒級響應低頻脈衝瞬態變化。",
        metric: "140K 即時頂點",
      },
      {
        id: "03",
        title: "雷射珊瑚粒子光帶",
        engine: "Instanced SDF",
        fps: "90 FPS",
        desc: "由有向距離場驅動的流光軌跡，在高純黑底色上呈現銳利餘暉。",
        metric: "32K 並發樣條",
      },
      {
        id: "04",
        title: "亞像素描邊動態大字",
        engine: "Kinetic SVG / CSS",
        fps: "120 FPS",
        desc: "全程 GPU 合成的實心與鏤空字體碰撞帶，零主執行緒重排卡頓。",
        metric: "0 ms 主執行緒開銷",
      },
    ],
    pipelineEyebrow: "GPU 幀預算遙測",
    pipelineTitle: "8.33 ms 幀視窗內僅消耗 1.60 ms。",
    pipelineSubtitle:
      "每一道著色器管線都被嚴格控制在微秒級預算內，確保桌面與行動端穩定跑滿 120 Hz。",
    pipelineTotalLabel: "管線總耗時",
    pipelineTotalValue: "1.60 ms · 120 FPS",
    pipelinePasses: [
      { id: "vtx", name: "01 // 頂點計算著色", ms: "0.28 ms", pct: 36, detail: "實例化稜鏡矩陣" },
      { id: "sdf", name: "02 // SDF 光線步進", ms: "0.52 ms", pct: 68, detail: "有向距離場焦散反彈" },
      { id: "spec", name: "03 // 光譜色散通道", ms: "0.44 ms", pct: 58, detail: "RGB 即時折射拆分" },
      { id: "aa", name: "04 // 色度抗鋸齒", ms: "0.22 ms", pct: 29, detail: "亞像素銳利邊緣修復" },
      { id: "comp", name: "05 // 合成層輸出", ms: "0.14 ms", pct: 19, detail: "零拷貝交換鏈呈現" },
    ],
    scopeEyebrow: "創意衝刺配置器",
    scopeTitle: "自由組合你的炫技交付模組。",
    scopeSubtitle: "勾選下方工程交付項，即時測算算圖幀預算負載與研發衝刺週期。",
    scopeItems: [
      {
        id: "hero",
        title: "WebGPU 主舞台",
        tag: "核心互動",
        desc: "帶多層視差與全息箔片描邊的游標跟隨 3D 展示台。",
        msCost: 0.65,
        weeks: 2,
      },
      {
        id: "glsl",
        title: "客製 GLSL 著色器",
        tag: "光學演算法",
        desc: "專屬光譜色散與音訊觸發向量線框即時著色管線。",
        msCost: 0.48,
        weeks: 2,
      },
      {
        id: "audio",
        title: "空間音訊脈衝",
        tag: "WEB AUDIO DSP",
        desc: "諧波瞬態分析驅動的介面微回饋與衝擊波響應。",
        msCost: 0.27,
        weeks: 1,
      },
      {
        id: "tokens",
        title: "暗房設計權杖",
        tag: "工程規範",
        desc: "全套極黑背景 Token、動能字階與減少動態安全降級。",
        msCost: 0.2,
        weeks: 1,
      },
    ],
    scopeBudgetLabel: "預估幀預算",
    scopeTimelineLabel: "衝刺週期",
    scopeFpsLabel: "目標幀率",
    scopeWeekUnit: "週",
    scopeLockBtn: "鎖定研發規格",
    scopeLockedBtn: "規格已鎖定 // 就緒",
    awardsLabel: "產業榮譽 // 2025–2026",
    awards: [
      { org: "Awwwards SOTD", category: "創意互動技術獎", year: "2026" },
      { org: "FWA", category: "WebGPU 前沿實驗", year: "2026" },
      { org: "WebGPU Featured", category: "即時光學推薦", year: "2025" },
      { org: "ShaderToy", category: "名人堂精選作品", year: "2025" },
    ],
    closingTitle: "準備好打造令人過目難忘的視覺官網了嗎？",
    closingDesc: "專為數位實驗室、新品視覺秀場與高能遊戲/創意品牌打造。",
    closingCta: "啟動炫技建置",
    footerColumns: [
      {
        heading: "Hyperion Lab",
        links: ["光學 3D 舞台", "諧波合成器", "幀預算遙測", "預約衝刺台"],
      },
      {
        heading: "圖形引擎",
        links: ["稜鏡色散引擎", "螢光線框地形", "太陽耀斑粒子", "實例化 SDF"],
      },
      {
        heading: "技術規格",
        links: ["120 FPS 預算", "高飽和光譜", "3D 傾角公式", "減少動態保護"],
      },
      {
        heading: "Design Codex",
        links: ["prism-kinetic 規範", "色彩設計權杖", "動能字階體系", "溢出裁切規則"],
      },
    ],
    footer: "Design Codex 原創虛構炫技視覺展示頁（prism-kinetic 規範實作）。",
  },
  ja: {
    navAria: "ショーケース案内",
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["光学ステージ", "シンセサイザー", "実績作品", "パイプライン"],
    ctaNav: "相談する",
    eyebrow: "HYPERION LAB // 026",
    headline: "フルスロットルの光学キネティック演出。",
    subtitle:
      "カーソル追従 3D パースペクティブ、回転ホログラム枠線、リアルタイムフレーム計測を融合したハイエンド演出標準。",
    shaderLabel: "シェーダーモード",
    shaderModes: {
      prism: "01 / プリズム屈折",
      wireframe: "02 / ワイヤーフレーム",
      solar: "03 / ソーラーフラックス",
    },
    speedLabel: "回転倍率",
    stageHint: "ステージ上でカーソルを動かして傾ける",
    tiltLabel: "傾き",
    marqueeItems: [
      "ホログラフィック境界",
      "ポインター 3D 傾き",
      "WEBGPU シェーダー",
      "脱・紫グラデ",
    ],
    marqueeLowerItems: [
      "120 FPS テレメトリ",
      "スペクトル分光",
      "ボルト・ワイヤー網",
      "暗室ハイコントラスト",
    ],
    synthEyebrow: "光学ハーモニック・シンセ",
    synthTitle: "スクロールで拡張する暗室格子。",
    synthSubtitle:
      "スクロールに連動して光学ビューポートが拡大。4 つの周波数チャンネルを切り替え、衝撃波パルスを発射できます。",
    synthScaleLabel: "ビューポート拡張",
    synthPulseBtn: "ショックウェーブ発射",
    synthPulseFiredLabel: "パルス照射完了",
    synthChannels: [
      { id: "ch1", code: "CH-01", name: "サブグリッド搬送波", freq: "48 Hz", color: "cyan" },
      { id: "ch2", code: "CH-02", name: "ボルト倍音", freq: "240 Hz", color: "volt" },
      { id: "ch3", code: "CH-03", name: "コーラル分散", freq: "1.4 kHz", color: "coral" },
      { id: "ch4", code: "CH-04", name: "アンバー過渡", freq: "8.2 kHz", color: "amber" },
    ],
    reelEyebrow: "厳選インスタレーション",
    reelTitle: "圧倒的な視覚体験のためのリアルタイム描画エンジン。",
    installations: [
      {
        id: "01",
        title: "クロマティック分光ステージ",
        engine: "WebGPU Compute",
        fps: "120 FPS",
        desc: "24 面の可動プリズムミラーが多波長光束をリアルタイム分光。",
        metric: "0.8 ms フレーム予算",
      },
      {
        id: "02",
        title: "ボルト・ワイヤー地形メッシュ",
        engine: "GLSL Vertex Mesh",
        fps: "120 FPS",
        desc: "音声の低域トランジェントに即応する高密度ベクター等高線。",
        metric: "140K 頂点",
      },
      {
        id: "03",
        title: "ソーラー・コーラル軌跡",
        engine: "Instanced SDF",
        fps: "90 FPS",
        desc: "距離場演算による鮮烈なコーラル＆アンバーの光跡トレース。",
        metric: "32K スプライン",
      },
      {
        id: "04",
        title: "キネティック・アウトライン文字",
        engine: "Kinetic SVG / CSS",
        fps: "120 FPS",
        desc: "GPU コンポジットのみで滑らかに流れるソリッド＆縁取りタイポ。",
        metric: "0 ms メイン負荷",
      },
    ],
    pipelineEyebrow: "GPU フレーム予算計測",
    pipelineTitle: "8.33 ms 枠に対して合計わずか 1.60 ms。",
    pipelineSubtitle:
      "すべてのシェーダーパスを厳格な予算内に収め、デスクトップでもモバイルでも 120 Hz を維持します。",
    pipelineTotalLabel: "合計処理時間",
    pipelineTotalValue: "1.60 ms · 120 FPS",
    pipelinePasses: [
      { id: "vtx", name: "01 // 頂点コンピュート", ms: "0.28 ms", pct: 36, detail: "インスタンスプリズム行列" },
      { id: "sdf", name: "02 // SDF レイマーチ", ms: "0.52 ms", pct: 68, detail: "距離場コースティック反射" },
      { id: "spec", name: "03 // スペクトル分割", ms: "0.44 ms", pct: 58, detail: "RGB リアルタイム屈折分散" },
      { id: "aa", name: "04 // クロマティック AA", ms: "0.22 ms", pct: 29, detail: "サブピクセル輪郭補正" },
      { id: "comp", name: "05 // コンポジット出力", ms: "0.14 ms", pct: 19, detail: "ゼロコピー画面提示" },
    ],
    scopeEyebrow: "スプリント構成シミュレータ",
    scopeTitle: "キネティック開発スコープを設計。",
    scopeSubtitle:
      "必要な成果物を切り替えると、フレーム予算と推定スプリント期間がリアルタイムに算出されます。",
    scopeItems: [
      {
        id: "hero",
        title: "WebGPU ヒーロー",
        tag: "コアステージ",
        desc: "多層パララックスを備えたポインター反応型 3D ホログラム舞台。",
        msCost: 0.65,
        weeks: 2,
      },
      {
        id: "glsl",
        title: "カスタム GLSL",
        tag: "シェーダーパス",
        desc: "専用スペクトル色収差と音声同期ワイヤーフレーム描画。",
        msCost: 0.48,
        weeks: 2,
      },
      {
        id: "audio",
        title: "空間オーディオ",
        tag: "WEB AUDIO DSP",
        desc: "倍音トランジェント解析による UI パルス同期と衝撃波演出。",
        msCost: 0.27,
        weeks: 1,
      },
      {
        id: "tokens",
        title: "デザイントークン",
        tag: "システム仕様",
        desc: "ダークルーム CSS トークン、キネティック文字組と視差軽減対応。",
        msCost: 0.2,
        weeks: 1,
      },
    ],
    scopeBudgetLabel: "フレーム予算",
    scopeTimelineLabel: "推定スプリント",
    scopeFpsLabel: "ターゲット FPS",
    scopeWeekUnit: "週間",
    scopeLockBtn: "構成を確定する",
    scopeLockedBtn: "構成確定 // 準備完了",
    awardsLabel: "受賞・選出実績 // 2025–2026",
    awards: [
      { org: "Awwwards SOTD", category: "Creative Technology", year: "2026" },
      { org: "FWA", category: "WebGPU Experiment", year: "2026" },
      { org: "WebGPU Featured", category: "Real-Time Optics", year: "2025" },
      { org: "ShaderToy", category: "Hall of Fame Selection", year: "2025" },
    ],
    closingTitle: "記憶に残るキネティック体験を実装しよう。",
    closingDesc: "クリエイティブスタジオ、キャンペーン、WebGPU デモ向けに設計。",
    closingCta: "ビルドを開始",
    footerColumns: [
      {
        heading: "Hyperion Lab",
        links: ["光学 3D ステージ", "倍音シンセ", "フレーム計測", "スプリント予約"],
      },
      {
        heading: "エンジン",
        links: ["プリズム屈折", "ボルト・ワイヤー", "ソーラーフラックス", "Instanced SDF"],
      },
      {
        heading: "技術仕様",
        links: ["120 FPS 予算", "クロマティック配色", "3D 傾き計算", "視差軽減ルール"],
      },
      {
        heading: "Design Codex",
        links: ["prism-kinetic 仕様", "カラートークン", "タイポグラフィ", "Overflow Clip"],
      },
    ],
    footer: "Design Codex 向け架空エンジニアリング展示（prism-kinetic）。",
  },
  ko: {
    navAria: "쇼케이스 내비게이션",
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["옵틱스", "신시사이저", "쇼릴", "파이프라인"],
    ctaNav: "프로젝트 문의",
    eyebrow: "HYPERION LAB // 026",
    headline: "최고 출력의 크로매틱 키네틱.",
    subtitle:
      "포인터에 반응하는 3D 원근 스테이지, 회전하는 홀로그램 보더, 실시간 프레임 텔레메트리를 결합했습니다.",
    shaderLabel: "셰이더 모드",
    shaderModes: {
      prism: "01 / 프리즘 굴절",
      wireframe: "02 / 볼트 와이어프레임",
      solar: "03 / 솔라 플럭스",
    },
    speedLabel: "배속",
    stageHint: "스테이지 위로 포인터를 움직여 기울여 보세요",
    tiltLabel: "기울기",
    marqueeItems: [
      "홀로그램 포일",
      "포인터 3D 틸트",
      "WEBGPU 셰이더",
      "보라색 클리셰 배제",
    ],
    marqueeLowerItems: [
      "120 FPS 텔레메트리",
      "크로매틱 분산",
      "볼트 와이어프레임",
      "다크룸 고대비",
    ],
    synthEyebrow: "광학 하모닉 신시사이저",
    synthTitle: "스크롤에 따라 확장되는 다크룸 격자.",
    synthSubtitle:
      "스크롤하여 광학 뷰포트를 넓히고, 4개 주파수 채널을 토글하며 벡터 격자 전체로 충격파를 발사하세요.",
    synthScaleLabel: "뷰포트 확장률",
    synthPulseBtn: "충격파 펄스 발사",
    synthPulseFiredLabel: "충격파 방출 완료",
    synthChannels: [
      { id: "ch1", code: "CH-01", name: "서브 그리드 캐리어", freq: "48 Hz", color: "cyan" },
      { id: "ch2", code: "CH-02", name: "볼트 하모닉", freq: "240 Hz", color: "volt" },
      { id: "ch3", code: "CH-03", name: "코랄 스펙트럼 분산", freq: "1.4 kHz", color: "coral" },
      { id: "ch4", code: "CH-04", name: "앰버 트랜지언트", freq: "8.2 kHz", color: "amber" },
    ],
    reelEyebrow: "주요 인스톨레이션",
    reelTitle: "시각적 압도감을 위해 설계된 실시간 그래픽 엔진.",
    installations: [
      {
        id: "01",
        title: "크로매틱 분산 스테이지",
        engine: "WebGPU Compute",
        fps: "120 FPS",
        desc: "24개의 키네틱 미러가 실시간 스펙트럼 광선을 정교하게 분해합니다.",
        metric: "0.8 ms 프레임 예산",
      },
      {
        id: "02",
        title: "볼트 와이어프레임 지형",
        engine: "GLSL Vertex Mesh",
        fps: "120 FPS",
        desc: "저주파 오디오 트랜지언트에 즉각 반응하는 벡터 등고선 격자.",
        metric: "140K 정점",
      },
      {
        id: "03",
        title: "솔라 코랄 파티클 리본",
        engine: "Instanced SDF",
        fps: "90 FPS",
        desc: "고대비 코랄과 앰버 발광 궤적을 그리는 인스턴스드 거리장 엔진.",
        metric: "32K 스플라인",
      },
      {
        id: "04",
        title: "키네틱 아웃라인 타이포",
        engine: "Kinetic SVG / CSS",
        fps: "120 FPS",
        desc: "레이아웃 재계산 없이 GPU 합성만으로 구동되는 대형 타이포 밴드.",
        metric: "0 ms 메인 스레드",
      },
    ],
    pipelineEyebrow: "GPU 프레임 예산 텔레메트리",
    pipelineTitle: "8.33 ms 프레임 창에서 총 1.60 ms만 사용.",
    pipelineSubtitle:
      "모든 셰이더 패스를 엄격한 예산 안에 가둬 데스크톱과 모바일 모두에서 120 Hz를 유지합니다.",
    pipelineTotalLabel: "파이프라인 합계",
    pipelineTotalValue: "1.60 ms · 120 FPS",
    pipelinePasses: [
      { id: "vtx", name: "01 // 버텍스 컴퓨트", ms: "0.28 ms", pct: 36, detail: "인스턴스드 프리즘 행렬" },
      { id: "sdf", name: "02 // SDF 레이마칭", ms: "0.52 ms", pct: 68, detail: "거리장 커스틱 반사" },
      { id: "spec", name: "03 // 스펙트럼 분할", ms: "0.44 ms", pct: 58, detail: "RGB 굴절 분산" },
      { id: "aa", name: "04 // 크로매틱 AA", ms: "0.22 ms", pct: 29, detail: "서브픽셀 안티앨리어싱" },
      { id: "comp", name: "05 // 컴포지트 출력", ms: "0.14 ms", pct: 19, detail: "제로카피 스왑체인" },
    ],
    scopeEyebrow: "스프린트 범위 구성기",
    scopeTitle: "키네틱 런치 빌드를 설계하세요.",
    scopeSubtitle:
      "결과물 모듈을 토글하면 예상 GPU 프레임 예산과 스프린트 기간이 실시간 계산됩니다.",
    scopeItems: [
      {
        id: "hero",
        title: "WebGPU 히어로",
        tag: "코어 스테이지",
        desc: "다층 패럴랙스가 적용된 포인터 반응형 3D 홀로그램 무대.",
        msCost: 0.65,
        weeks: 2,
      },
      {
        id: "glsl",
        title: "커스텀 GLSL",
        tag: "셰이더 패스",
        desc: "맞춤형 색수차 분산 및 오디오 동기화 와이어프레임 셰이더.",
        msCost: 0.48,
        weeks: 2,
      },
      {
        id: "audio",
        title: "공간 음향 연동",
        tag: "WEB AUDIO DSP",
        desc: "하모닉 트랜지언트 분석으로 UI 펄스와 충격파를 동기화합니다.",
        msCost: 0.27,
        weeks: 1,
      },
      {
        id: "tokens",
        title: "디자인 토큰",
        tag: "시스템 규격",
        desc: "다크룸 CSS 토큰, 키네틱 타이포그래피 및 모션 축소 규칙.",
        msCost: 0.2,
        weeks: 1,
      },
    ],
    scopeBudgetLabel: "프레임 예산",
    scopeTimelineLabel: "예상 스프린트",
    scopeFpsLabel: "목표 주사율",
    scopeWeekUnit: "주",
    scopeLockBtn: "스프린트 사양 확정",
    scopeLockedBtn: "사양 확정됨 // 준비 완료",
    awardsLabel: "수상 및 선정 // 2025–2026",
    awards: [
      { org: "Awwwards SOTD", category: "Creative Technology", year: "2026" },
      { org: "FWA", category: "WebGPU Experiment", year: "2026" },
      { org: "WebGPU Featured", category: "Real-Time Optics", year: "2025" },
      { org: "ShaderToy", category: "Hall of Fame Selection", year: "2025" },
    ],
    closingTitle: "잊을 수 없는 모션 웹을 선보일 준비가 되셨나요?",
    closingDesc: "크리에이티브 스튜디오와 플래그십 캠페인 웹사이트를 위해 설계되었습니다.",
    closingCta: "키네틱 빌드 시작",
    footerColumns: [
      {
        heading: "Hyperion Lab",
        links: ["옵틱스 3D 무대", "하모닉 신스", "프레임 텔레메트리", "스프린트 데스크"],
      },
      {
        heading: "엔진",
        links: ["프리즘 굴절", "볼트 와이어프레임", "솔라 플럭스", "인스턴스드 SDF"],
      },
      {
        heading: "스펙",
        links: ["120 FPS 예산", "크로매틱 팔레트", "3D 틸트 수식", "모션 축소 대응"],
      },
      {
        heading: "Design Codex",
        links: ["prism-kinetic 규격", "컬러 토큰", "타이포 스케일", "오버플로우 클립"],
      },
    ],
    footer: "Design Codex용 가상 크리에이티브 쇼케이스 (prism-kinetic).",
  },
  es: {
    navAria: "Navegación del showcase",
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["Óptica", "Sintetizador", "Showreel", "Pipeline"],
    ctaNav: "Reservar sprint",
    eyebrow: "HYPERION LAB // 026",
    headline: "ÓPTICA CINÉTICA A MÁXIMA POTENCIA.",
    subtitle:
      "Escenario 3D reactivo al puntero, bordes holográficos rotatorios y telemetría de fotogramas sin plantillas moradas genéricas.",
    shaderLabel: "MODO SHADER",
    shaderModes: {
      prism: "01 / PRISMA REFRACT",
      wireframe: "02 / MALLA VOLT",
      solar: "03 / FLUJO SOLAR",
    },
    speedLabel: "ARMÓNICOS",
    stageHint: "MUEVE EL PUNTERO PARA INCLINAR LA ESCENA",
    tiltLabel: "INCL.",
    marqueeItems: [
      "BORDE HOLOGRÁFICO",
      "INCLINACIÓN 3D",
      "SHADERS WEBGPU",
      "CERO CLICHÉS",
    ],
    marqueeLowerItems: [
      "TELEMETRÍA 120 FPS",
      "DISPERSIÓN CROMÁTICA",
      "MALLA VECTORIAL VOLT",
      "CONTRASTE OSCURO",
    ],
    synthEyebrow: "SINTETIZADOR ARMÓNICO ÓPTICO",
    synthTitle: "Retícula expansible por scroll.",
    synthSubtitle:
      "Desplázate para ampliar el visor óptico, conmutar los 4 canales armónicos y disparar pulsos cromáticos.",
    synthScaleLabel: "EXPANSIÓN DEL VISOR",
    synthPulseBtn: "Disparar onda de choque",
    synthPulseFiredLabel: "ONDA DISPARADA",
    synthChannels: [
      { id: "ch1", code: "CH-01", name: "Portadora sub-rejilla", freq: "48 Hz", color: "cyan" },
      { id: "ch2", code: "CH-02", name: "Armónico Volt", freq: "240 Hz", color: "volt" },
      { id: "ch3", code: "CH-03", name: "Dispersión coral", freq: "1.4 kHz", color: "coral" },
      { id: "ch4", code: "CH-04", name: "Transitorio ámbar", freq: "8.2 kHz", color: "amber" },
    ],
    reelEyebrow: "INSTALACIONES DESTACADAS",
    reelTitle: "Motores gráficos interactivos hechos para deslumbrar.",
    installations: [
      {
        id: "01",
        title: "Escenario de dispersión cromática",
        engine: "WebGPU Compute",
        fps: "120 FPS",
        desc: "Refracción espectral multibanda en tiempo real sobre 24 espejos cinéticos.",
        metric: "0.8 ms por fotograma",
      },
      {
        id: "02",
        title: "Terreno vectorial Volt",
        engine: "GLSL Vertex Mesh",
        fps: "120 FPS",
        desc: "Malla de contorno sincronizada con transitorios de audio de baja frecuencia.",
        metric: "140K vértices",
      },
      {
        id: "03",
        title: "Cinta de partículas coral",
        engine: "Instanced SDF",
        fps: "90 FPS",
        desc: "Trayectorias de distancia firmada con trazos luminosos coral y ámbar.",
        metric: "32K curvas activas",
      },
      {
        id: "04",
        title: "Colisionador tipográfico GPU",
        engine: "Kinetic SVG / CSS",
        fps: "120 FPS",
        desc: "Tipografía contorneada compuesta en GPU con cero bloqueos de diseño.",
        metric: "0 ms hilo principal",
      },
    ],
    pipelineEyebrow: "TELEMETRÍA DE PRESUPUESTO GPU",
    pipelineTitle: "1,60 ms totales dentro de una ventana de 8,33 ms.",
    pipelineSubtitle:
      "Cada pasada de shader opera bajo presupuesto estricto para sostener 120 Hz constantes.",
    pipelineTotalLabel: "SUMA DEL PIPELINE",
    pipelineTotalValue: "1.60 ms · 120 FPS",
    pipelinePasses: [
      { id: "vtx", name: "01 // Cómputo de vértices", ms: "0.28 ms", pct: 36, detail: "Matrices de prisma instanciadas" },
      { id: "sdf", name: "02 // Raymarch SDF", ms: "0.52 ms", pct: 68, detail: "Rebote cáustico de distancia" },
      { id: "spec", name: "03 // División espectral", ms: "0.44 ms", pct: 58, detail: "Dispersión refractiva RGB" },
      { id: "aa", name: "04 // AA cromático", ms: "0.22 ms", pct: 29, detail: "Suavizado subpíxel" },
      { id: "comp", name: "05 // Presentación final", ms: "0.14 ms", pct: 19, detail: "Volcado swapchain directo" },
    ],
    scopeEyebrow: "CONFIGURADOR DE SPRINT",
    scopeTitle: "Arma tu lanzamiento cinético.",
    scopeSubtitle:
      "Activa entregables de ingeniería para estimar el presupuesto por fotograma y el calendario.",
    scopeItems: [
      {
        id: "hero",
        title: "Hero WebGPU",
        tag: "ESCENA BASE",
        desc: "Escenario 3D reactivo al puntero con capas de paralaje múltiples.",
        msCost: 0.65,
        weeks: 2,
      },
      {
        id: "glsl",
        title: "GLSL a medida",
        tag: "PASADA SHADER",
        desc: "Dispersión cromática personalizada y mallas reactivas al audio.",
        msCost: 0.48,
        weeks: 2,
      },
      {
        id: "audio",
        title: "Audio espacial",
        tag: "WEB AUDIO DSP",
        desc: "Analizador de transitorios sincronizado con pulsos de interfaz.",
        msCost: 0.27,
        weeks: 1,
      },
      {
        id: "tokens",
        title: "Design Tokens",
        tag: "ESPECIFICACIÓN",
        desc: "Tokens oscuros de laboratorio, escala cinética y movimiento reducido.",
        msCost: 0.2,
        weeks: 1,
      },
    ],
    scopeBudgetLabel: "Presupuesto GPU",
    scopeTimelineLabel: "Sprint estimado",
    scopeFpsLabel: "Bloqueo FPS",
    scopeWeekUnit: "sem",
    scopeLockBtn: "Fijar especificación",
    scopeLockedBtn: "Especificación fijada",
    awardsLabel: "RECONOCIMIENTOS // 2025–2026",
    awards: [
      { org: "Awwwards SOTD", category: "Creative Technology", year: "2026" },
      { org: "FWA", category: "WebGPU Experiment", year: "2026" },
      { org: "WebGPU Featured", category: "Real-Time Optics", year: "2025" },
      { org: "ShaderToy", category: "Hall of Fame Selection", year: "2025" },
    ],
    closingTitle: "¿LISTO PARA LANZAR MOTION INOLVIDABLE?",
    closingDesc: "Diseñado para estudios creativos, campañas insignia y demos WebGPU.",
    closingCta: "Iniciar build cinético",
    footerColumns: [
      {
        heading: "Hyperion Lab",
        links: ["Escenario óptico", "Sintetizador", "Telemetría GPU", "Configurador"],
      },
      {
        heading: "Motores",
        links: ["Prism Refract", "Volt Wireframe", "Solar Flux", "Instanced SDF"],
      },
      {
        heading: "Especificación",
        links: ["Presupuesto 120 FPS", "Paleta cromática", "Matemática 3D", "Movimiento reducido"],
      },
      {
        heading: "Design Codex",
        links: ["Estándar prism-kinetic", "Tokens de color", "Escala tipográfica", "Overflow Clip"],
      },
    ],
    footer: "Showcase ficticio de ingeniería creativa para Design Codex (prism-kinetic).",
  },
  fr: {
    navAria: "Navigation du showcase",
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["Optique", "Synthétiseur", "Showreel", "Pipeline"],
    ctaNav: "Démarrer",
    eyebrow: "HYPERION LAB // 026",
    headline: "OPTIQUE CINÉTIQUE PLEIN RÉGIME.",
    subtitle:
      "Scène 3D réactive au pointeur, bordures holographiques rotatives et télémétrie en direct — sans dégradés violets génériques.",
    shaderLabel: "MODE SHADER",
    shaderModes: {
      prism: "01 / PRISME OPTIQUE",
      wireframe: "02 / TRAME VOLT",
      solar: "03 / FLUX SOLAIRE",
    },
    speedLabel: "HARMONIQUES",
    stageHint: "DÉPLACEZ LE CURSEUR SUR LA SCÈNE",
    tiltLabel: "INCL.",
    marqueeItems: [
      "BORDURE HOLOGRAPHIQUE",
      "INCLINAISON 3D",
      "SHADERS WEBGPU",
      "ZÉRO CLICHÉ IA",
    ],
    marqueeLowerItems: [
      "TÉLÉMÉTRIE 120 FPS",
      "DISPERSION CHROMATIQUE",
      "TRAME VECTORIELLE VOLT",
      "CONTRASTE CHAMBRE NOIRE",
    ],
    synthEyebrow: "SYNTHÉTISEUR HARMONIQUE OPTIQUE",
    synthTitle: "Treillis chambre noire extensible au défilement.",
    synthSubtitle:
      "Faites défiler pour élargir la fenêtre optique, basculez les 4 canaux fréquentiels et déclenchez une onde chromatique.",
    synthScaleLabel: "EXPANSION VUE",
    synthPulseBtn: "Déclencher l'onde de choc",
    synthPulseFiredLabel: "IMPULSION ÉMISE",
    synthChannels: [
      { id: "ch1", code: "CH-01", name: "Porteuse sous-grille", freq: "48 Hz", color: "cyan" },
      { id: "ch2", code: "CH-02", name: "Harmonique Volt", freq: "240 Hz", color: "volt" },
      { id: "ch3", code: "CH-03", name: "Dispersion corail", freq: "1.4 kHz", color: "coral" },
      { id: "ch4", code: "CH-04", name: "Transitoire ambre", freq: "8.2 kHz", color: "amber" },
    ],
    reelEyebrow: "INSTALLATIONS SÉLECTIONNÉES",
    reelTitle: "Moteurs graphiques temps réel conçus pour le spectacle.",
    installations: [
      {
        id: "01",
        title: "Scène de dispersion chromatique",
        engine: "WebGPU Compute",
        fps: "120 FPS",
        desc: "Réfraction spectrale multibande en temps réel à travers 24 miroirs cinétiques.",
        metric: "0.8 ms par image",
      },
      {
        id: "02",
        title: "Relief filaire Volt",
        engine: "GLSL Vertex Mesh",
        fps: "120 FPS",
        desc: "Maillage vectoriel synchronisé aux transitoires audio basse fréquence.",
        metric: "140K sommets",
      },
      {
        id: "03",
        title: "Ruban de particules corail",
        engine: "Instanced SDF",
        fps: "90 FPS",
        desc: "Trajectoires à champs de distance signés aux reflets corail et ambre.",
        metric: "32K courbes actives",
      },
      {
        id: "04",
        title: "Bandeau typographique GPU",
        engine: "Kinetic SVG / CSS",
        fps: "120 FPS",
        desc: "Typographie pleine et évidée animée sur GPU sans aucun recalcul de mise en page.",
        metric: "0 ms thread principal",
      },
    ],
    pipelineEyebrow: "TÉLÉMÉTRIE BUDGET GPU",
    pipelineTitle: "1,60 ms au total dans une fenêtre de 8,33 ms.",
    pipelineSubtitle:
      "Chaque passe shader respecte un budget strict pour verrouiller 120 Hz sur ordinateur comme sur mobile.",
    pipelineTotalLabel: "SOMME PIPELINE",
    pipelineTotalValue: "1.60 ms · 120 FPS",
    pipelinePasses: [
      { id: "vtx", name: "01 // Calcul sommets", ms: "0.28 ms", pct: 36, detail: "Matrices prisme instanciées" },
      { id: "sdf", name: "02 // Raymarch SDF", ms: "0.52 ms", pct: 68, detail: "Rebond caustique distance" },
      { id: "spec", name: "03 // Séparation spectrale", ms: "0.44 ms", pct: 58, detail: "Dispersion réfractive RVB" },
      { id: "aa", name: "04 // Anticrénelage chroma", ms: "0.22 ms", pct: 29, detail: "Lissage sous-pixel" },
      { id: "comp", name: "05 // Composition finale", ms: "0.14 ms", pct: 19, detail: "Présentation swapchain directe" },
    ],
    scopeEyebrow: "CONFIGURATEUR DE SPRINT",
    scopeTitle: "Assemblez votre build cinétique.",
    scopeSubtitle:
      "Activez les livrables souhaités pour calculer le budget GPU temps réel et la durée du sprint.",
    scopeItems: [
      {
        id: "hero",
        title: "Hero WebGPU",
        tag: "SCÈNE CŒUR",
        desc: "Scène 3D réactive au pointeur avec couches de parallaxe multiples.",
        msCost: 0.65,
        weeks: 2,
      },
      {
        id: "glsl",
        title: "GLSL sur mesure",
        tag: "PASSE SHADER",
        desc: "Dispersion chromatique dédiée et maillages réactifs à l'audio.",
        msCost: 0.48,
        weeks: 2,
      },
      {
        id: "audio",
        title: "Audio spatial",
        tag: "WEB AUDIO DSP",
        desc: "Analyseur d'harmoniques synchronisant impulsions et ondes de choc.",
        msCost: 0.27,
        weeks: 1,
      },
      {
        id: "tokens",
        title: "Design Tokens",
        tag: "NORME SYSTÈME",
        desc: "Jetons chambre noire, échelle cinétique et règles de mouvement réduit.",
        msCost: 0.2,
        weeks: 1,
      },
    ],
    scopeBudgetLabel: "Budget image",
    scopeTimelineLabel: "Durée estimée",
    scopeFpsLabel: "Verrouillage FPS",
    scopeWeekUnit: "sem.",
    scopeLockBtn: "Verrouiller le périmètre",
    scopeLockedBtn: "Périmètre prêt // Verrouillé",
    awardsLabel: "DISTINCTIONS // 2025–2026",
    awards: [
      { org: "Awwwards SOTD", category: "Creative Technology", year: "2026" },
      { org: "FWA", category: "WebGPU Experiment", year: "2026" },
      { org: "WebGPU Featured", category: "Real-Time Optics", year: "2025" },
      { org: "ShaderToy", category: "Hall of Fame Selection", year: "2025" },
    ],
    closingTitle: "PRÊT À EXPÉDIER UN MOTION INOUBLIABLE ?",
    closingDesc: "Pensé pour les studios créatifs, lancements phares et démos WebGPU.",
    closingCta: "Lancer le build cinétique",
    footerColumns: [
      {
        heading: "Hyperion Lab",
        links: ["Scène optique", "Synthétiseur", "Télémétrie GPU", "Configurateur"],
      },
      {
        heading: "Moteurs",
        links: ["Prism Refract", "Volt Wireframe", "Solar Flux", "Instanced SDF"],
      },
      {
        heading: "Spécifications",
        links: ["Budget 120 FPS", "Palette spectrale", "Maths 3D", "Mouvement réduit"],
      },
      {
        heading: "Design Codex",
        links: ["Norme prism-kinetic", "Jetons couleur", "Échelle typo", "Overflow Clip"],
      },
    ],
    footer: "Vitrine fictive d'ingénierie créative pour Design Codex (prism-kinetic).",
  },
  de: {
    navAria: "Showcase-Navigation",
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["Optik", "Synthesizer", "Showreel", "Pipeline"],
    ctaNav: "Projekt starten",
    eyebrow: "HYPERION LAB // 026",
    headline: "KINETISCHE OPTIK UNTER VOLLLAST.",
    subtitle:
      "Mausreaktive 3D-Bühne, rotierende Hologramm-Kanten und Echtzeit-Frame-Telemetrie – ganz ohne generische Lila-Verläufe.",
    shaderLabel: "SHADER-MODUS",
    shaderModes: {
      prism: "01 / PRISMA-BRECHUNG",
      wireframe: "02 / VOLT-DRAHTGITTER",
      solar: "03 / SOLAR-FLUX",
    },
    speedLabel: "HARMONIK",
    stageHint: "ZEIGER ZUM NEIGEN ÜBER DIE BÜHNE BEWEGEN",
    tiltLabel: "NEIG.",
    marqueeItems: [
      "HOLOGRAMM-RAHMUNG",
      "3D-NEIGUNG",
      "WEBGPU-SHADER",
      "KEINE KLISCHEES",
    ],
    marqueeLowerItems: [
      "120-FPS-TELEMETRIE",
      "CHROMATISCHE DISPERSION",
      "VOLT-DRAHTGITTER",
      "DUNKELKAMMER-KONTRAST",
    ],
    synthEyebrow: "OPTISCHER HARMONIK-SYNTHESIZER",
    synthTitle: "Per Scroll expandierendes Gitter.",
    synthSubtitle:
      "Scrollen Sie zur Erweiterung des optischen Ansichtsfensters, schalten Sie 4 Frequenzkanäle und lösen Sie Schockwellen aus.",
    synthScaleLabel: "VIEWPORT-EXPANSION",
    synthPulseBtn: "Schockwelle auslösen",
    synthPulseFiredLabel: "IMPULS ABGEGEBEN",
    synthChannels: [
      { id: "ch1", code: "CH-01", name: "Sub-Gitter-Träger", freq: "48 Hz", color: "cyan" },
      { id: "ch2", code: "CH-02", name: "Volt-Oberwelle", freq: "240 Hz", color: "volt" },
      { id: "ch3", code: "CH-03", name: "Korallen-Dispersion", freq: "1.4 kHz", color: "coral" },
      { id: "ch4", code: "CH-04", name: "Amber-Transient", freq: "8.2 kHz", color: "amber" },
    ],
    reelEyebrow: "AUSGEWÄHLTE INSTALLATIONEN",
    reelTitle: "Interaktive Grafik-Engines für maximale Wirkung.",
    installations: [
      {
        id: "01",
        title: "Chromatische Dispersions-Bühne",
        engine: "WebGPU Compute",
        fps: "120 FPS",
        desc: "Spektrale Echtzeit-Lichtbrechung über 24 kinetisch gekoppelte Spiegel.",
        metric: "0.8 ms Frame-Budget",
      },
      {
        id: "02",
        title: "Volt-Wireframe-Terrain",
        engine: "GLSL Vertex Mesh",
        fps: "120 FPS",
        desc: "Audiosynchrones Höhenlinien-Gitter mit sofortiger Reaktion auf Bass-Transienten.",
        metric: "140K Vertices",
      },
      {
        id: "03",
        title: "Solar-Korallen-Partikelband",
        engine: "Instanced SDF",
        fps: "90 FPS",
        desc: "Gezeichnete Distanzfeld-Kurven in scharfem Korallenrot und Bernstein.",
        metric: "32K aktive Splines",
      },
      {
        id: "04",
        title: "GPU-Typo-Laufband",
        engine: "Kinetic SVG / CSS",
        fps: "120 FPS",
        desc: "Flüssig animierte Outline-Typografie auf GPU-Ebene ohne Layout-Reflow.",
        metric: "0 ms Hauptthread",
      },
    ],
    pipelineEyebrow: "GPU-FRAME-BUDGET-TELEMETRIE",
    pipelineTitle: "1,60 ms gesamt im 8,33-ms-Fenster.",
    pipelineSubtitle:
      "Jeder Shader-Pass bleibt streng im Budget, sodass 120 Hz auf Desktop und Mobilgeräten stabil laufen.",
    pipelineTotalLabel: "PIPELINE-SUMME",
    pipelineTotalValue: "1.60 ms · 120 FPS",
    pipelinePasses: [
      { id: "vtx", name: "01 // Vertex-Compute", ms: "0.28 ms", pct: 36, detail: "Instanzierte Prismenmatrizen" },
      { id: "sdf", name: "02 // SDF-Raymarch", ms: "0.52 ms", pct: 68, detail: "Distanzfeld-Kaustik" },
      { id: "spec", name: "03 // Spektraltrennung", ms: "0.44 ms", pct: 58, detail: "RGB-Lichtbrechung" },
      { id: "aa", name: "04 // Chromatisches AA", ms: "0.22 ms", pct: 29, detail: "Subpixel-Kantenglättung" },
      { id: "comp", name: "05 // Composite Present", ms: "0.14 ms", pct: 19, detail: "Zero-Copy-Swapchain" },
    ],
    scopeEyebrow: "KREATIV-SPRINT-KONFIGURATOR",
    scopeTitle: "Stellen Sie Ihren Kinetik-Build zusammen.",
    scopeSubtitle:
      "Schalten Sie Liefermodule um, um Frame-Budget und geschätzte Sprint-Dauer live zu berechnen.",
    scopeItems: [
      {
        id: "hero",
        title: "WebGPU Hero",
        tag: "KERNBÜHNE",
        desc: "Zeigerreaktive 3D-Folienbühne mit mehrschichtigen Parallax-Ebenen.",
        msCost: 0.65,
        weeks: 2,
      },
      {
        id: "glsl",
        title: "Custom GLSL",
        tag: "SHADER-PASS",
        desc: "Maßgeschneiderte Dispersion und audiosynchrone Drahtgitter-Shader.",
        msCost: 0.48,
        weeks: 2,
      },
      {
        id: "audio",
        title: "Spatial Audio",
        tag: "WEB AUDIO DSP",
        desc: "Harmonischer Transienten-Analyzer für UI-Pulse und Schockwellen.",
        msCost: 0.27,
        weeks: 1,
      },
      {
        id: "tokens",
        title: "Design Tokens",
        tag: "SYSTEM-SPEC",
        desc: "Dunkelkammer-CSS-Tokens, Kinetik-Typo und Reduced-Motion-Schutz.",
        msCost: 0.2,
        weeks: 1,
      },
    ],
    scopeBudgetLabel: "Frame-Budget",
    scopeTimelineLabel: "Geschätzter Sprint",
    scopeFpsLabel: "Ziel-Framerate",
    scopeWeekUnit: "Wo.",
    scopeLockBtn: "Sprint-Spec fixieren",
    scopeLockedBtn: "Spec bereit // Fixiert",
    awardsLabel: "AUSZEICHNUNGEN // 2025–2026",
    awards: [
      { org: "Awwwards SOTD", category: "Creative Technology", year: "2026" },
      { org: "FWA", category: "WebGPU Experiment", year: "2026" },
      { org: "WebGPU Featured", category: "Real-Time Optics", year: "2025" },
      { org: "ShaderToy", category: "Hall of Fame Selection", year: "2025" },
    ],
    closingTitle: "BEREIT FÜR UNVERGESSLICHE BEWEGUNG?",
    closingDesc: "Entwickelt für Kreativstudios, Kampagnen und WebGPU-Showcases.",
    closingCta: "Kinetik-Build starten",
    footerColumns: [
      {
        heading: "Hyperion Lab",
        links: ["Optik-Bühne", "Harmonik-Synth", "Frame-Telemetrie", "Sprint-Konfigurator"],
      },
      {
        heading: "Engines",
        links: ["Prism Refract", "Volt Wireframe", "Solar Flux", "Instanced SDF"],
      },
      {
        heading: "Spezifikation",
        links: ["120-FPS-Budget", "Spektralfarben", "3D-Neigungsmathe", "Reduced Motion"],
      },
      {
        heading: "Design Codex",
        links: ["prism-kinetic Standard", "Farb-Tokens", "Typo-Skala", "Overflow Clip"],
      },
    ],
    footer: "Fiktiver Creative-Engineering-Showcase für Design Codex (prism-kinetic).",
  },
};
