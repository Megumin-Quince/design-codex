import type { LocalizedRecord, LocalizedText } from "@/i18n/config";

export type FinishId = "titanium" | "obsidian" | "sand";
export type AncModeId = "anc" | "bypass" | "transparency";
export type CurvePinId = "subbass" | "mid" | "treble";
export type CableId = "usbc" | "balanced";

export interface ExplodeChapter {
  num: string;
  pill: string;
  title: string;
  subtitle: string;
  specBadge: string;
  desc: string;
}

export interface HardwareDemoCopy {
  navAria: string;
  navLinks: [string, string, string, string];
  buy: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  orderCta: string;
  exploreLink: string;
  finishLabel: string;
  scrollPrompt: string;
  explodeEyebrow: string;
  explodeTitle: string;
  explodeSubtitle: string;
  explodeProgressLabel: string;
  explodeChapters: [ExplodeChapter, ExplodeChapter, ExplodeChapter, ExplodeChapter];
  ancEyebrow: string;
  ancTitle: string;
  ancSubtitle: string;
  ancAmbientLabel: string;
  ancOutputLabel: string;
  ancSpectrumTitle: string;
  ancModes: Record<
    AncModeId,
    {
      label: string;
      badge: string;
      reduction: string;
      desc: string;
      bars: [number, number, number, number, number];
    }
  >;
  ancFreqLabels: [string, string, string, string, string];
  bentoEyebrow: string;
  bentoTitle: string;
  cards: [
    { stat: string; unit: string; title: string; desc: string },
    { stat: string; unit: string; title: string; desc: string },
    { stat: string; unit: string; title: string; desc: string },
    { stat: string; unit: string; title: string; desc: string },
    { stat: string; unit: string; title: string; desc: string },
    { stat: string; unit: string; title: string; desc: string },
  ];
  curveEyebrow: string;
  curveTitle: string;
  curveSubtitle: string;
  curveReferenceLabel: string;
  curveMeasuredLabel: string;
  curvePins: Record<
    CurvePinId,
    { label: string; freq: string; delta: string; title: string; desc: string }
  >;
  compareEyebrow: string;
  compareTitle: string;
  models: [
    {
      id: string;
      name: string;
      tag: string;
      price: string;
      summary: string;
      highlights: [string, string, string, string];
    },
    {
      id: string;
      name: string;
      tag: string;
      price: string;
      summary: string;
      highlights: [string, string, string, string];
    },
  ];
  specsTitle: string;
  specs: [string, string][];
  orderEyebrow: string;
  orderTitle: string;
  orderSubtitle: string;
  cableLabel: string;
  cables: Record<CableId, { label: string; detail: string; priceDelta: string }>;
  engravingToggleLabel: string;
  engravingPlaceholder: string;
  engravingHelper: string;
  engravingDefaultText: string;
  engravingPreviewLabel: string;
  boxTitle: string;
  boxItems: [string, string, string, string, string];
  totalLabel: string;
  orderTotals: Record<CableId, string>;
  closingCta: string;
  reservedLabel: string;
  footerColumns: { heading: string; links: [string, string, string, string] }[];
  footerLegal: string;
}

export const FINISH_LABELS: Record<FinishId, LocalizedText> = {
  titanium: {
    en: "Natural Titanium",
    "zh-CN": "原色钛金属",
    "zh-TW": "原色鈦金屬",
    ja: "ナチュラルチタニウム",
    ko: "내추럴 티타늄",
    es: "Titanio natural",
    fr: "Titane naturel",
    de: "Titan Natur",
  },
  obsidian: {
    en: "Obsidian Matte",
    "zh-CN": "曜石哑光黑",
    "zh-TW": "曜石霧面黑",
    ja: "オブシディアンマット",
    ko: "옵시디언 매트",
    es: "Obsidiana mate",
    fr: "Obsidienne mat",
    de: "Obsidian Matt",
  },
  sand: {
    en: "Warm Anodized Sand",
    "zh-CN": "星光暖砂",
    "zh-TW": "星光暖砂",
    ja: "ウォームアルマイトサンド",
    ko: "웜 아노다이즈드 샌드",
    es: "Arena anodizada cálida",
    fr: "Sable anodisé chaud",
    de: "Warmes Sand-Eloxal",
  },
};

export const HARDWARE_COPY: LocalizedRecord<HardwareDemoCopy> = {
  en: {
    navAria: "Product sections",
    navLinks: ["Overview", "Architecture", "Acoustics", "Specs"],
    buy: "Order",
    eyebrow: "AURA S1 STUDIO",
    headline: "Pure acoustic precision.",
    subtitle:
      "Machined aerospace aluminum and custom 40mm beryllium transducers tuned for zero-coloration reference listening.",
    orderCta: "Order from $549",
    exploreLink: "Explore architecture",
    finishLabel: "Finish",
    scrollPrompt: "Scroll to explore internal architecture",
    explodeEyebrow: "EXPLODED ACOUSTIC STACK",
    explodeTitle: "Four layers machined to vanish.",
    explodeSubtitle:
      "Scroll through the isometric assembly or jump directly to any mechanical subsystem.",
    explodeProgressLabel: "EXPLOSION AXIS",
    explodeChapters: [
      {
        num: "01",
        pill: "01 CNC Outer Shell",
        title: "CNC Outer Shell",
        subtitle: "5-axis milled 6061 aluminum",
        specBadge: "0.02 mm tolerance",
        desc: "Zero-resonance unibody acoustic cup milled from solid billet aluminum with micro-perforated pressure relief grille.",
      },
      {
        num: "02",
        pill: "02 40mm Beryllium Driver",
        title: "40mm Beryllium Driver",
        subtitle: "Pure vapor-deposited dome",
        specBadge: "5 Hz – 44 kHz",
        desc: "Ultra-stiff diaphragm coupled with an N52 neodymium ring magnet suppresses breakup modes well past audible range.",
      },
      {
        num: "03",
        pill: "03 H3-X Spatial Silicon",
        title: "H3-X Spatial Silicon",
        subtitle: "48 kHz adaptive DSP core",
        specBadge: "6-mic beamforming",
        desc: "Dedicated dual-core acoustic processor runs phase-inverted isolation and 6-axis head tracking at sub-millisecond latency.",
      },
      {
        num: "04",
        pill: "04 Zero-Pressure Cushion",
        title: "Zero-Pressure Cushion",
        subtitle: "Acoustic memory-foam seal",
        specBadge: "0.38 N/cm²",
        desc: "Graduated density viscoelastic foam and breathable knit wrap maintain an even low-frequency seal over long sessions.",
      },
    ],
    ancEyebrow: "ACTIVE ISOLATION LAB",
    ancTitle: "Silence without cabin pressure.",
    ancSubtitle:
      "Inspect how the H3-X processor shapes opposing phase curves in real time across three listening modes.",
    ancAmbientLabel: "Ambient Noise",
    ancOutputLabel: "Compensated Studio Signal",
    ancSpectrumTitle: "Attenuation across octave bands",
    ancModes: {
      anc: {
        label: "-42 dB Adaptive ANC",
        badge: "ACTIVE CANCELLATION",
        reduction: "-42 dB",
        desc: "Six microphones sample cabin rumble 48,000 times per second, generating mirror-phase cancellation while leaving vocal transients untouched.",
        bars: [94, 88, 78, 66, 52],
      },
      bypass: {
        label: "0 dB Reference Bypass",
        badge: "PURE PASSIVE PATH",
        reduction: "-18 dB passive",
        desc: "All active DSP filtering disengages so the 40mm beryllium transducer receives an uncolored direct-wire analog or USB-C signal.",
        bars: [22, 26, 32, 46, 58],
      },
      transparency: {
        label: "Vocal Transparency",
        badge: "PHASE-ALIGNED PASS",
        reduction: "0 dB natural",
        desc: "External studio conversation passes through with zero metallic comb filtering so you can cue musicians without removing the headset.",
        bars: [16, 12, 8, 10, 14],
      },
    },
    ancFreqLabels: ["63 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"],
    bentoEyebrow: "ENGINEERED TO THE MICRON",
    bentoTitle: "Every component serves silence.",
    cards: [
      {
        stat: "40 mm",
        unit: "Beryllium Driver",
        title: "Reference clarity at any SPL.",
        desc: "Rigid piston behavior eliminates cone breakup past 44 kHz.",
      },
      {
        stat: "48 hr",
        unit: "Dual-Cell Battery",
        title: "A studio week per charge.",
        desc: "Symmetric left-right cell balance keeps weight centered.",
      },
      {
        stat: "6-Mic",
        unit: "Beamforming Array",
        title: "48 kHz ambient sampling.",
        desc: "Isolated feedforward and feedback capsules prevent wind hiss.",
      },
      {
        stat: "24/192",
        unit: "USB-C Lossless DAC",
        title: "Bit-perfect wired pipeline.",
        desc: "Integrated 24-bit/192 kHz DAC charges while monitoring.",
      },
      {
        stat: "312 g",
        unit: "Ergonomic Curve",
        title: "Balanced headband geometry.",
        desc: "Spring-steel core distributes clamp pressure evenly.",
      },
      {
        stat: "6-Axis",
        unit: "Spatial Gyro",
        title: "Sub-millisecond head lock.",
        desc: "Tracks micro-rotations to anchor stereo and Dolby stems.",
      },
    ],
    curveEyebrow: "STUDIO FREQUENCY RESPONSE",
    curveTitle: "Flat where decisions are made.",
    curveSubtitle:
      "Select a calibration marker along the 5 Hz – 44 kHz sweep to inspect measured harmonic tolerance.",
    curveReferenceLabel: "Studio Target",
    curveMeasuredLabel: "AURA S1 Measured",
    curvePins: {
      subbass: {
        label: "Sub-Bass",
        freq: "5 – 60 Hz",
        delta: "+1.8 dB",
        title: "Controlled sub-octave extension",
        desc: "Tuned rear acoustic chamber maintains linear 20 Hz weight without masking kick-drum transients or mid-bass warmth.",
      },
      mid: {
        label: "Reference Mid",
        freq: "250 Hz – 3 kHz",
        delta: "±0.4 dB",
        title: "Zero-coloration vocal & snare body",
        desc: "Matched transducer pairing holds midrange deviation within 0.4 dB so reverb tails and vocal placement translate accurately.",
      },
      treble: {
        label: "Air Treble",
        freq: "8 – 44 kHz",
        delta: "-0.3 dB",
        title: "Beryllium speed without sibilance",
        desc: "Micro-etched acoustic damper tames 9 kHz ear-canal resonance while extending harmonic air cleanly to 44 kHz.",
      },
    },
    compareEyebrow: "STUDIO LINEUP",
    compareTitle: "Choose your reference configuration.",
    models: [
      {
        id: "s1",
        name: "AURA S1",
        tag: "WIRELESS + USB-C",
        price: "$549",
        summary: "Reference studio monitoring with adaptive -42 dB isolation for studio and travel.",
        highlights: [
          "40mm pure beryllium drivers",
          "-42 dB Adaptive ANC + H3-X DSP",
          "USB-C 24-bit/192 kHz & BT 5.4",
          "48-hour dual-cell endurance",
        ],
      },
      {
        id: "s1-mastering",
        name: "AURA S1 Mastering",
        tag: "OPEN-VENT REFERENCE",
        price: "$799",
        summary: "Hand-matched driver pairs calibrated to 0.2 dB tolerance with balanced studio cabling.",
        highlights: [
          "0.2 dB hand-matched driver pair",
          "Semi-open precision acoustic vent",
          "4.4mm balanced OFC & XLR adapter",
          "Individual laser calibration chart",
        ],
      },
    ],
    specsTitle: "Technical Specifications",
    specs: [
      ["Transducer", "40 mm pure beryllium dynamic, N52 neodymium ring magnet"],
      ["Frequency Response", "5 Hz – 44,000 Hz (wired lossless USB-C / analog)"],
      ["Total Harmonic Distortion", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["Acoustic Architecture", "CNC-milled 6061 aluminum sealed cup with relief port"],
      ["Processing Silicon", "Dual-core H3-X acoustic DSP, 48 kHz ANC sampling"],
      ["Microphone Array", "6-mic hybrid beamforming + wind-guard mesh"],
      ["Wired Audio", "USB-C 24-bit/192 kHz DAC, 3.5 mm / 4.4 mm passive bypass"],
      ["Wireless Codec", "Bluetooth 5.4 lossless, multipoint studio switching"],
      ["Battery & Charge", "48 hr playback; 10 min USB-C charge for 6 hr"],
      ["Weight", "312 g without cable"],
    ],
    orderEyebrow: "CONFIGURE & RESERVE",
    orderTitle: "Tailored to your bench.",
    orderSubtitle:
      "Select finish, studio cable termination, and optional CNC laser engraving etched onto the left yoke.",
    cableLabel: "Studio Cable",
    cables: {
      usbc: {
        label: "USB-C Lossless (1.5 m)",
        detail: "Braided 24-bit/192 kHz shielded digital interconnect",
        priceDelta: "Included",
      },
      balanced: {
        label: "4.4mm Balanced OFC (2.0 m)",
        detail: "Pentaconn gold-plated studio reference cable + 6.35mm adapter",
        priceDelta: "+ $60",
      },
    },
    engravingToggleLabel: "Custom Laser Engraving (Free)",
    engravingPlaceholder: "Up to 14 characters",
    engravingHelper: "Etched onto the anodized left yoke in 0.1 mm precision type.",
    engravingDefaultText: "STUDIO 01",
    engravingPreviewLabel: "YOKE LASER PREVIEW",
    boxTitle: "What’s in the Box",
    boxItems: [
      "AURA S1 Studio Headphones",
      "Machined Hard-Shell Travel Case",
      "Selected Studio Interconnect Cable",
      "3.5mm to 6.35mm Threaded Studio Adapter",
      "Microfiber Acoustic Care Cloth",
    ],
    totalLabel: "Configuration Total",
    orderTotals: {
      usbc: "$549",
      balanced: "$609",
    },
    closingCta: "Reserve Aura S1",
    reservedLabel: "Configuration Reserved — Ships in 24h",
    footerColumns: [
      {
        heading: "Hardware",
        links: ["AURA S1 Studio", "AURA S1 Mastering", "Replacement Cushions", "Balanced Cables"],
      },
      {
        heading: "Acoustics",
        links: ["Beryllium Transducer", "H3-X Spatial DSP", "Frequency Whitepaper", "Calibration Lab"],
      },
      {
        heading: "Support",
        links: ["Warranty & Care", "Firmware Updates", "USB-C Driver Guide", "Studio Trials"],
      },
      {
        heading: "Design Codex",
        links: ["hardware-minimal Spec", "Color Tokens", "Typography Scale", "Motion Guidelines"],
      },
    ],
    footerLegal: "Fictional reference hardware showcase for Design Codex (hardware-minimal).",
  },
  "zh-CN": {
    navAria: "产品导航",
    navLinks: ["概览", "内部结构", "声学实验室", "技术规格"],
    buy: "选购",
    eyebrow: "AURA S1 监听系列",
    headline: "纯粹的声学精度。",
    subtitle:
      "航空级 CNC 精加工铝合金腔体，搭载定制 40mm 铍振膜动圈单元，只为呈现零音染的参考级听感。",
    orderCta: "¥3,999 起预订",
    exploreLink: "探索内部架构",
    finishLabel: "机身外观",
    scrollPrompt: "向下滚动拆解声学结构",
    explodeEyebrow: "轴测拆解结构",
    explodeTitle: "四层精密结构，隐于纯粹声场。",
    explodeSubtitle: "随页面滚动渐进拆解四层核心组件，或直接点击章节快速定位。",
    explodeProgressLabel: "拆解进度",
    explodeChapters: [
      {
        num: "01",
        pill: "01 CNC 外壳腔体",
        title: "CNC 外壳腔体",
        subtitle: "五轴精铣 6061 航空铝",
        specBadge: "0.02 mm 公差",
        desc: "整块铝锭一体切削成型的零谐振腔体，配合微孔泄压声学格栅消除背波反射。",
      },
      {
        num: "02",
        pill: "02 40mm 铍振膜单元",
        title: "40mm 铍振膜单元",
        subtitle: "气相沉积纯铍球顶",
        specBadge: "5 Hz – 44 kHz",
        desc: "高刚性轻量化振膜与 N52 钕磁环耦合，将分割震动抑制至远超人耳听觉上限。",
      },
      {
        num: "03",
        pill: "03 H3-X 空间芯片",
        title: "H3-X 空间芯片",
        subtitle: "48 kHz 自适应算力核心",
        specBadge: "六麦波束成形",
        desc: "双核专用声学处理器以亚毫秒级延迟运行反相降噪与六轴头部姿态追踪。",
      },
      {
        num: "04",
        pill: "04 零压感声学耳垫",
        title: "零压感声学耳垫",
        subtitle: "梯度密度记忆棉密封",
        specBadge: "0.38 N/cm²",
        desc: "声学记忆海绵搭配透气微织物表层，长时间混音也能保持稳定贴合与低频气密性。",
      },
    ],
    ancEyebrow: "主动降噪示波实验室",
    ancTitle: "深邃安静，毫无耳压感。",
    ancSubtitle: "切换三种声学工作模式，实时观测 H3-X 芯片对波形与各频段衰减的调控。",
    ancAmbientLabel: "外部环境噪声",
    ancOutputLabel: "补偿后监听信号",
    ancSpectrumTitle: "倍频程降噪衰减分布",
    ancModes: {
      anc: {
        label: "-42 dB 自适应降噪",
        badge: "主动反相消噪",
        reduction: "-42 dB",
        desc: "六麦克风阵列每秒采样环境噪声 48,000 次，精准消除低频轰鸣并保留人声与乐器瞬态。",
        bars: [94, 88, 78, 66, 52],
      },
      bypass: {
        label: "0 dB 参考直通",
        badge: "纯物理直通通路",
        reduction: "-18 dB 被动隔音",
        desc: "完全旁路数字处理链路，让 40mm 铍振膜单元直接接收无音染的有线无损信号。",
        bars: [22, 26, 32, 46, 58],
      },
      transparency: {
        label: "人声通透模式",
        badge: "相位对齐拾音",
        reduction: "0 dB 自然通透",
        desc: "以零梳状滤波失真的方式透传棚内对话，无需摘下耳机即可与乐手流畅沟通。",
        bars: [16, 12, 8, 10, 14],
      },
    },
    ancFreqLabels: ["63 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"],
    bentoEyebrow: "微米级精密工程",
    bentoTitle: "每一处结构，只为服务纯粹声音。",
    cards: [
      {
        stat: "40 mm",
        unit: "纯铍振膜单元",
        title: "全频段通透解析力。",
        desc: "高刚性活塞运动将分割震动抑制至 44 kHz 以上。",
      },
      {
        stat: "48 hr",
        unit: "双电芯续航架构",
        title: "单次充电支撑整周创作。",
        desc: "左右腔体对称电池配重，重心自然贴合头顶。",
      },
      {
        stat: "6-Mic",
        unit: "混合麦阵采样",
        title: "每秒 48,000 次环境捕捉。",
        desc: "前馈与反馈双腔隔离结构有效隔绝风噪嘶声。",
      },
      {
        stat: "24/192",
        unit: "USB-C 无损解码",
        title: "比特级准确有线直连。",
        desc: "内置 24-bit/192 kHz DAC，边监听边补电。",
      },
      {
        stat: "312 g",
        unit: "人体工学头梁",
        title: "均衡分布夹持力曲线。",
        desc: "弹性钢芯头梁减少局部压迫，全天佩戴依旧轻盈。",
      },
      {
        stat: "6-Axis",
        unit: "空间姿态陀螺仪",
        title: "亚毫秒级声场锁定。",
        desc: "实时追踪细微头部转动，稳固锚定杜比全景声像。",
      },
    ],
    curveEyebrow: "监听频响曲线",
    curveTitle: "在关键频段保持绝对坦诚。",
    curveSubtitle: "点击 5 Hz – 44 kHz 频响曲线上的三个调音锚点，查看实测偏差指标。",
    curveReferenceLabel: "参考目标曲线",
    curveMeasuredLabel: "AURA S1 实测响应",
    curvePins: {
      subbass: {
        label: "极低频",
        freq: "5 – 60 Hz",
        delta: "+1.8 dB",
        title: "克制而深沉的下潜延伸",
        desc: "调谐后腔容积确保 20 Hz 极低频质感饱满，同时不掩盖底鼓瞬态与中低频清晰度。",
      },
      mid: {
        label: "参考中频",
        freq: "250 Hz – 3 kHz",
        delta: "±0.4 dB",
        title: "零音染的人声与军鼓结像",
        desc: "严格配对的动圈单元将中频波动控制在 0.4 dB 以内，精准还原混响尾音与声像层次。",
      },
      treble: {
        label: "空气高频",
        freq: "8 – 44 kHz",
        delta: "-0.3 dB",
        title: "兼顾瞬态速度与顺滑泛音",
        desc: "微蚀刻声学阻尼片抚平 9 kHz 耳道谐振峰，让高频泛音自然延伸至 44 kHz。",
      },
    },
    compareEyebrow: "监听系列对比",
    compareTitle: "选择适合你的参考设备。",
    models: [
      {
        id: "s1",
        name: "AURA S1",
        tag: "无线降噪 + USB-C",
        price: "¥3,999",
        summary: "兼顾录音棚参考监听与差旅便携的 -42 dB 自适应降噪旗舰。",
        highlights: [
          "40mm 纯铍振膜动圈单元",
          "-42 dB 自适应降噪 + H3-X 芯片",
          "USB-C 24-bit/192 kHz 与蓝牙 5.4",
          "48 小时双电芯超长续航",
        ],
      },
      {
        id: "s1-mastering",
        name: "AURA S1 Mastering",
        tag: "半开放母带版",
        price: "¥5,699",
        summary: "手工配对 0.2 dB 公差单元，搭载半开放背腔泄压与平衡线材。",
        highlights: [
          "0.2 dB 手工精密配对单元",
          "半开放式声学背压平衡微孔",
          "4.4mm 平衡 OFC 线与卡农转接头",
          "附带独立序列号频响校准证书",
        ],
      },
    ],
    specsTitle: "技术规格",
    specs: [
      ["换能器单元", "40 mm 纯铍振膜动圈，N52 钕磁体环形驱动"],
      ["频响范围", "5 Hz – 44,000 Hz（有线无损模式）"],
      ["总谐波失真", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["声学腔体", "CNC 6061 航空铝材封闭腔体与泄压微孔"],
      ["处理芯片", "双核 H3-X 声学 DSP，48 kHz 降噪采样"],
      ["麦克风阵列", "6 麦克风混合波束成形，防风噪金属网罩"],
      ["有线接口", "USB-C 24-bit/192 kHz 解码，3.5 mm / 4.4 mm 直通"],
      ["无线编码", "Bluetooth 5.4 无损传输，双设备快速切换"],
      ["电池与快充", "48 小时续航；USB-C 充电 10 分钟可用 6 小时"],
      ["机身重量", "312 g（不含线缆）"],
    ],
    orderEyebrow: "定制与预订",
    orderTitle: "按你的工作台需求定制。",
    orderSubtitle: "选择机身阳极氧化外观、监听线缆规格，并可在左侧转轴免费激光镌刻专属印记。",
    cableLabel: "监听线缆",
    cables: {
      usbc: {
        label: "USB-C 无损线缆 (1.5 m)",
        detail: "编织屏蔽线，支持 24-bit/192 kHz 数字直连",
        priceDelta: "标准配置",
      },
      balanced: {
        label: "4.4mm 平衡无氧铜线 (2.0 m)",
        detail: "Pentaconn 镀金平衡插头 + 6.35mm 螺纹转接头",
        priceDelta: "+ ¥420",
      },
    },
    engravingToggleLabel: "免费定制激光镌刻",
    engravingPlaceholder: "最多输入 14 个字符",
    engravingHelper: "以 0.1 mm 精度蚀刻于左侧阳极氧化金属转轴。",
    engravingDefaultText: "STUDIO 01",
    engravingPreviewLabel: "转轴镌刻实时预览",
    boxTitle: "包装清单",
    boxItems: [
      "AURA S1 监听头戴耳机",
      "一体成型硬质旅行收纳盒",
      "所选规格监听连接线缆",
      "3.5mm 转 6.35mm 镀金螺纹插头",
      "超细纤维声学擦拭布",
    ],
    totalLabel: "配置总计",
    orderTotals: {
      usbc: "¥3,999",
      balanced: "¥4,419",
    },
    closingCta: "预订 Aura S1",
    reservedLabel: "配置已锁定 — 24 小时内发出",
    footerColumns: [
      {
        heading: "硬件产品",
        links: ["AURA S1 监听版", "AURA S1 母带版", "替换记忆棉耳垫", "平衡监听线缆"],
      },
      {
        heading: "声学工程",
        links: ["纯铍动圈单元", "H3-X 空间算力", "声学白皮书", "频响校准实验室"],
      },
      {
        heading: "服务支持",
        links: ["质保与维护", "固件更新日志", "USB-C 驱动说明", "录音室试听预约"],
      },
      {
        heading: "Design Codex",
        links: ["hardware-minimal 规范", "色彩设计令牌", "字号层级体系", "动效设计准则"],
      },
    ],
    footerLegal: "Design Codex 原创虚构硬件展示页（hardware-minimal 规范实现）。",
  },
  "zh-TW": {
    navAria: "產品導覽",
    navLinks: ["概覽", "內部結構", "聲學實驗室", "技術規格"],
    buy: "選購",
    eyebrow: "AURA S1 監聽系列",
    headline: "純粹的聲學精度。",
    subtitle:
      "航太級 CNC 精加工鋁合金腔體，搭載客製化 40mm 鈹振膜動圈單體，只為呈現零音染的參考級聽感。",
    orderCta: "NT$17,900 起預訂",
    exploreLink: "探索內部架構",
    finishLabel: "機身外觀",
    scrollPrompt: "向下捲動拆解聲學結構",
    explodeEyebrow: "軸測拆解結構",
    explodeTitle: "四層精密結構，隱於純粹聲場。",
    explodeSubtitle: "隨頁面捲動漸進拆解四層核心組件，或直接點擊章節快速定位。",
    explodeProgressLabel: "拆解進度",
    explodeChapters: [
      {
        num: "01",
        pill: "01 CNC 外殼腔體",
        title: "CNC 外殼腔體",
        subtitle: "五軸精銑 6061 航太鋁",
        specBadge: "0.02 mm 公差",
        desc: "整塊鋁錠一體切削成型的零諧振腔體，配合微孔洩壓聲學格柵消除背波反射。",
      },
      {
        num: "02",
        pill: "02 40mm 鈹振膜單體",
        title: "40mm 鈹振膜單體",
        subtitle: "氣相沉積純鈹球頂",
        specBadge: "5 Hz – 44 kHz",
        desc: "高剛性輕量化振膜與 N52 釹磁環耦合，將分割震動抑制至遠超人耳聽覺上限。",
      },
      {
        num: "03",
        pill: "03 H3-X 空間晶片",
        title: "H3-X 空間晶片",
        subtitle: "48 kHz 自適應算力核心",
        specBadge: "六麥波束成形",
        desc: "雙核專用聲學處理器以亞毫秒級延遲運行反相降噪與六軸頭部姿態追蹤。",
      },
      {
        num: "04",
        pill: "04 零壓感聲學耳墊",
        title: "零壓感聲學耳墊",
        subtitle: "梯度密度記憶棉密封",
        specBadge: "0.38 N/cm²",
        desc: "聲學記憶海綿搭配透氣微織物表層，長時間混音也能保持穩定貼合與低頻氣密性。",
      },
    ],
    ancEyebrow: "主動降噪示波實驗室",
    ancTitle: "深邃安靜，毫無耳壓感。",
    ancSubtitle: "切換三種聲學工作模式，即時觀測 H3-X 晶片對波形與各頻段衰減的調控。",
    ancAmbientLabel: "外部環境噪音",
    ancOutputLabel: "補償後監聽訊號",
    ancSpectrumTitle: "倍頻程降噪衰減分佈",
    ancModes: {
      anc: {
        label: "-42 dB 自適應降噪",
        badge: "主動反相消噪",
        reduction: "-42 dB",
        desc: "六麥克風陣列每秒取樣環境噪音 48,000 次，精準消除低頻轟鳴並保留人聲與樂器瞬態。",
        bars: [94, 88, 78, 66, 52],
      },
      bypass: {
        label: "0 dB 參考直通",
        badge: "純物理直通通路",
        reduction: "-18 dB 被動隔音",
        desc: "完全旁路數位處理鏈路，讓 40mm 鈹振膜單體直接接收無音染的有線無損訊號。",
        bars: [22, 26, 32, 46, 58],
      },
      transparency: {
        label: "人聲通透模式",
        badge: "相位對齊拾音",
        reduction: "0 dB 自然通透",
        desc: "以零梳狀濾波失真的方式透傳棚內對話，無需摘下耳機即可與樂手流暢溝通。",
        bars: [16, 12, 8, 10, 14],
      },
    },
    ancFreqLabels: ["63 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"],
    bentoEyebrow: "微米級精密工程",
    bentoTitle: "每一處結構，只為服務純粹聲音。",
    cards: [
      {
        stat: "40 mm",
        unit: "純鈹振膜單體",
        title: "全頻段通透解析力。",
        desc: "高剛性活塞運動將分割震動抑制至 44 kHz 以上。",
      },
      {
        stat: "48 hr",
        unit: "雙電芯續航架構",
        title: "單次充電支撐整週創作。",
        desc: "左右腔體對稱電池配重，重心自然貼合頭頂。",
      },
      {
        stat: "6-Mic",
        unit: "混合麥陣取樣",
        title: "每秒 48,000 次環境捕捉。",
        desc: "前饋與反饋雙腔隔離結構有效隔絕風噪嘶聲。",
      },
      {
        stat: "24/192",
        unit: "USB-C 無損解碼",
        title: "位元級準確有線直連。",
        desc: "內建 24-bit/192 kHz DAC，邊監聽邊補電。",
      },
      {
        stat: "312 g",
        unit: "人體工學頭樑",
        title: "均衡分佈夾持力曲線。",
        desc: "彈性鋼芯頭樑減少局部壓迫，全天配戴依舊輕盈。",
      },
      {
        stat: "6-Axis",
        unit: "空間姿態陀螺儀",
        title: "亞毫秒級聲場鎖定。",
        desc: "即時追蹤細微頭部轉動，穩固錨定杜比全景聲像。",
      },
    ],
    curveEyebrow: "監聽頻響曲線",
    curveTitle: "在關鍵頻段保持絕對坦誠。",
    curveSubtitle: "點擊 5 Hz – 44 kHz 頻響曲線上的三個調音錨點，查看實測偏差指標。",
    curveReferenceLabel: "參考目標曲線",
    curveMeasuredLabel: "AURA S1 實測響應",
    curvePins: {
      subbass: {
        label: "極低頻",
        freq: "5 – 60 Hz",
        delta: "+1.8 dB",
        title: "克制而深沉的下潛延伸",
        desc: "調諧後腔容積確保 20 Hz 極低頻質感飽滿，同時不掩蓋底鼓瞬態與中低頻清晰度。",
      },
      mid: {
        label: "參考中頻",
        freq: "250 Hz – 3 kHz",
        delta: "±0.4 dB",
        title: "零音染的人聲與小鼓結像",
        desc: "嚴格配對的動圈單體將中頻波動控制在 0.4 dB 以內，精準還原殘響尾音與聲像層次。",
      },
      treble: {
        label: "空氣高頻",
        freq: "8 – 44 kHz",
        delta: "-0.3 dB",
        title: "兼顧瞬態速度與順滑泛音",
        desc: "微蝕刻聲學阻尼片撫平 9 kHz 耳道諧振峰，讓高頻泛音自然延伸至 44 kHz。",
      },
    },
    compareEyebrow: "監聽系列對比",
    compareTitle: "選擇適合你的參考設備。",
    models: [
      {
        id: "s1",
        name: "AURA S1",
        tag: "無線降噪 + USB-C",
        price: "NT$17,900",
        summary: "兼顧錄音室參考監聽與差旅便攜的 -42 dB 自適應降噪旗艦。",
        highlights: [
          "40mm 純鈹振膜動圈單體",
          "-42 dB 自適應降噪 + H3-X 晶片",
          "USB-C 24-bit/192 kHz 與藍牙 5.4",
          "48 小時雙電芯超長續航",
        ],
      },
      {
        id: "s1-mastering",
        name: "AURA S1 Mastering",
        tag: "半開放母帶版",
        price: "NT$25,900",
        summary: "手工配對 0.2 dB 公差單體，搭載半開放背腔洩壓與平衡線材。",
        highlights: [
          "0.2 dB 手工精密配對單體",
          "半開放式聲學背壓平衡微孔",
          "4.4mm 平衡 OFC 線與 XLR 轉接頭",
          "附帶獨立序號頻響校準證書",
        ],
      },
    ],
    specsTitle: "技術規格",
    specs: [
      ["換能器單體", "40 mm 純鈹振膜動圈，N52 釹磁鐵環形驅動"],
      ["頻率響應", "5 Hz – 44,000 Hz（有線無損模式）"],
      ["總諧波失真", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["聲學腔體", "CNC 6061 航太鋁材封閉腔體與洩壓微孔"],
      ["處理晶片", "雙核 H3-X 聲學 DSP，48 kHz 降噪取樣"],
      ["麥克風陣列", "6 麥克風混合波束成形，防風噪金屬網罩"],
      ["有線介面", "USB-C 24-bit/192 kHz 解碼，3.5 mm / 4.4 mm 直通"],
      ["無線編碼", "Bluetooth 5.4 無損傳輸，雙設備快速切換"],
      ["電池與快充", "48 小時續航；USB-C 充電 10 分鐘可用 6 小時"],
      ["機身重量", "312 g（不含線材）"],
    ],
    orderEyebrow: "客製與預訂",
    orderTitle: "依你的工作台需求客製。",
    orderSubtitle: "選擇機身陽極氧化外觀、監聽線纜規格，並可在左側轉軸免費雷射鐫刻專屬印記。",
    cableLabel: "監聽線纜",
    cables: {
      usbc: {
        label: "USB-C 無損線纜 (1.5 m)",
        detail: "編織屏蔽線，支援 24-bit/192 kHz 數位直連",
        priceDelta: "標準配置",
      },
      balanced: {
        label: "4.4mm 平衡無氧銅線 (2.0 m)",
        detail: "Pentaconn 鍍金平衡插頭 + 6.35mm 螺紋轉接頭",
        priceDelta: "+ NT$1,900",
      },
    },
    engravingToggleLabel: "免費客製雷射鐫刻",
    engravingPlaceholder: "最多輸入 14 個字元",
    engravingHelper: "以 0.1 mm 精度蝕刻於左側陽極氧化金屬轉軸。",
    engravingDefaultText: "STUDIO 01",
    engravingPreviewLabel: "轉軸鐫刻即時預覽",
    boxTitle: "包裝內容",
    boxItems: [
      "AURA S1 監聽頭戴耳機",
      "一體成型硬質旅行收納盒",
      "所選規格監聽連接線纜",
      "3.5mm 轉 6.35mm 鍍金螺紋插頭",
      "超細纖維聲學擦拭布",
    ],
    totalLabel: "配置總計",
    orderTotals: {
      usbc: "NT$17,900",
      balanced: "NT$19,800",
    },
    closingCta: "預訂 Aura S1",
    reservedLabel: "配置已鎖定 — 24 小時內寄出",
    footerColumns: [
      {
        heading: "硬體產品",
        links: ["AURA S1 監聽版", "AURA S1 母帶版", "替換記憶棉耳墊", "平衡監聽線纜"],
      },
      {
        heading: "聲學工程",
        links: ["純鈹動圈單體", "H3-X 空間算力", "聲學白皮書", "頻響校準實驗室"],
      },
      {
        heading: "服務支援",
        links: ["保固與維護", "韌體更新日誌", "USB-C 驅動說明", "錄音室試聽預約"],
      },
      {
        heading: "Design Codex",
        links: ["hardware-minimal 規範", "色彩設計權杖", "字級階層體系", "動態設計準則"],
      },
    ],
    footerLegal: "Design Codex 原創虛構硬體展示頁（hardware-minimal 規範實作）。",
  },
  ja: {
    navAria: "製品セクション",
    navLinks: ["概要", "内部構造", "音響ラボ", "技術仕様"],
    buy: "注文",
    eyebrow: "AURA S1 STUDIO",
    headline: "純粋な音響精度。",
    subtitle:
      "航空宇宙グレードの削り出しアルミニウムと専用 40mm ベリリウムドライバーを採用。色付けのないリファレンス再生を実現します。",
    orderCta: "¥84,800 から注文",
    exploreLink: "内部構造を見る",
    finishLabel: "仕上げ",
    scrollPrompt: "スクロールして内部構造を分解",
    explodeEyebrow: "アイソメトリック分解構造",
    explodeTitle: "消えるために削り出された 4 つの層。",
    explodeSubtitle: "スクロールで 4 層を連続分解するか、チャプターを選択して確認できます。",
    explodeProgressLabel: "分解軸",
    explodeChapters: [
      {
        num: "01",
        pill: "01 CNC アウターシェル",
        title: "CNC アウターシェル",
        subtitle: "5 軸加工 6061 アルミニウム",
        specBadge: "0.02 mm 公差",
        desc: "無垢材から削り出した無共振ユニボディハウジングと微細パンチング減圧グリル。",
      },
      {
        num: "02",
        pill: "02 40mm ベリリウム",
        title: "40mm ベリリウムドライバー",
        subtitle: "純ベリリウム蒸着振動板",
        specBadge: "5 Hz – 44 kHz",
        desc: "超高剛性ドームと N52 ネオジムリング磁石により、可聴域外まで分割振動を抑制します。",
      },
      {
        num: "03",
        pill: "03 H3-X 空間チップ",
        title: "H3-X 空間シリコン",
        subtitle: "48 kHz 適応型 DSP コア",
        specBadge: "6 マイクアレイ",
        desc: "専用デュアルコア音響プロセッサが逆位相ノイズ低減と 6 軸ヘッドトラッキングを低遅延で実行。",
      },
      {
        num: "04",
        pill: "04 ゼロ圧クッション",
        title: "ゼロプレッシャークッション",
        subtitle: "音響メモリーフォーム密封",
        specBadge: "0.38 N/cm²",
        desc: "段階密度メモリーフォームと通気性ニットが長時間の作業でも均等な低域密閉を保ちます。",
      },
    ],
    ancEyebrow: "アクティブ遮音ラボ",
    ancTitle: "圧迫感のない深い静けさ。",
    ancSubtitle: "3 つのモードを切り替え、H3-X プロセッサの位相補正波形をリアルタイムで確認。",
    ancAmbientLabel: "周囲の騒音",
    ancOutputLabel: "補正後スタジオ信号",
    ancSpectrumTitle: "帯域別減衰スペクトラム",
    ancModes: {
      anc: {
        label: "-42 dB 適応型 ANC",
        badge: "アクティブ消音",
        reduction: "-42 dB",
        desc: "6 マイクが毎秒 48,000 回環境音を解析し、ボーカルの立ち上がりを損なわず騒音のみを相殺。",
        bars: [94, 88, 78, 66, 52],
      },
      bypass: {
        label: "0 dB リファレンスバイパス",
        badge: "ピュアパッシブ経路",
        reduction: "-18 dB パッシブ遮音",
        desc: "すべての DSP 処理をバイパスし、40mm ベリリウム振動板へ無着色のアナログ／USB-C 信号を直結。",
        bars: [22, 26, 32, 46, 58],
      },
      transparency: {
        label: "ボーカル外音取り込み",
        badge: "位相整合パス",
        reduction: "0 dB ナチュラル",
        desc: "コムフィルタリングによる金属質な響きを抑え、ヘッドホンを着けたまま自然な会話が可能です。",
        bars: [16, 12, 8, 10, 14],
      },
    },
    ancFreqLabels: ["63 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"],
    bentoEyebrow: "ミクロン単位の精密設計",
    bentoTitle: "すべての部品が静寂のために。",
    cards: [
      {
        stat: "40 mm",
        unit: "ベリリウムドライバー",
        title: "どの音量でも澄んだ解像度。",
        desc: "44 kHz を超える帯域まで分割振動を抑制します。",
      },
      {
        stat: "48 hr",
        unit: "デュアルセル電池",
        title: "1 回の充電で 1 週間稼働。",
        desc: "左右均等配置により頭頂部への偏りを解消。",
      },
      {
        stat: "6-Mic",
        unit: "ビームフォーミング",
        title: "毎秒 48,000 回サンプリング。",
        desc: "風切り音を遮断する独立ポート構造を採用。",
      },
      {
        stat: "24/192",
        unit: "USB-C ロスレス DAC",
        title: "ビットパーフェクト有線接続。",
        desc: "24-bit/192 kHz 再生と同時に急速充電に対応。",
      },
      {
        stat: "312 g",
        unit: "エルゴノミック曲線",
        title: "均一な側圧バランス設計。",
        desc: "スプリングスチール芯材が長時間の疲労を軽減。",
      },
      {
        stat: "6-Axis",
        unit: "空間ジャイロ",
        title: "サブミリ秒の頭位追従。",
        desc: "微細な頭の動きを捉え空間定位を固定します。",
      },
    ],
    curveEyebrow: "スタジオ周波数特性",
    curveTitle: "判断を下す帯域で、限りなくフラット。",
    curveSubtitle: "5 Hz – 44 kHz カーブ上の 3 つのチューニングピンを選択して実測精度を確認できます。",
    curveReferenceLabel: "スタジオ基準目標",
    curveMeasuredLabel: "AURA S1 実測値",
    curvePins: {
      subbass: {
        label: "サブベース",
        freq: "5 – 60 Hz",
        delta: "+1.8 dB",
        title: "引き締まった超低域の伸び",
        desc: "専用音響チェンバーが 20 Hz の量感を保ちながら、キックの輪郭や中低域を濁らせません。",
      },
      mid: {
        label: "リファレンス中域",
        freq: "250 Hz – 3 kHz",
        delta: "±0.4 dB",
        title: "無着色のボーカルとスネア定位",
        desc: "選別ペアドライバーにより中域偏差を 0.4 dB 以内に抑制し、リバーブの減衰を正確に描写。",
      },
      treble: {
        label: "エアートレブル",
        freq: "8 – 44 kHz",
        delta: "-0.3 dB",
        title: "刺さりのない高域の抜け",
        desc: "微細ダンパーが 9 kHz 付近の耳道共振を抑えつつ、44 kHz まで倍音の空気感を伸ばします。",
      },
    },
    compareEyebrow: "モデル比較",
    compareTitle: "制作環境に最適なモデルを選択。",
    models: [
      {
        id: "s1",
        name: "AURA S1",
        tag: "ワイヤレス + USB-C",
        price: "¥84,800",
        summary: "スタジオモニター品質と -42 dB 遮音を両立したリファレンス機。",
        highlights: [
          "40mm 純ベリリウムドライバー",
          "-42 dB 適応型 ANC + H3-X DSP",
          "USB-C 24-bit/192 kHz & BT 5.4",
          "48 時間デュアルセル駆動",
        ],
      },
      {
        id: "s1-mastering",
        name: "AURA S1 Mastering",
        tag: "セミオープン・マスタリング",
        price: "¥119,800",
        summary: "0.2 dB 公差で手作業ペアリングされた開放型ベント・バランス仕様。",
        highlights: [
          "0.2 dB 精度の厳選ペアユニット",
          "精密セミオープン音響ベント構造",
          "4.4mm バランス OFC ケーブル同梱",
          "個別シリアル周波数測定証明書付き",
        ],
      },
    ],
    specsTitle: "技術仕様",
    specs: [
      ["ドライバー", "40 mm 純ベリリウムダイナミック、N52 リングマグネット"],
      ["周波数特性", "5 Hz – 44,000 Hz（有線ロスレス USB-C / アナログ）"],
      ["全高調波歪率", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["音響構造", "CNC 6061 アルミニウム密閉カップ＆減圧ポート"],
      ["処理シリコン", "デュアルコア H3-X 音響 DSP（48 kHz 解析）"],
      ["マイク配列", "6 マイクハイブリッド・ビームフォーミング"],
      ["有線接続", "USB-C 24-bit/192 kHz DAC、3.5 mm / 4.4 mm パッシブ"],
      ["無線コーデック", "Bluetooth 5.4 ロスレス、マルチポイント切替"],
      ["バッテリー", "連続 48 時間再生／10 分充電で 6 時間稼働"],
      ["質量", "312 g（ケーブル除く）"],
    ],
    orderEyebrow: "構成・予約",
    orderTitle: "デスクに合わせてカスタマイズ。",
    orderSubtitle: "仕上げ、スタジオケーブル、無料のレーザー刻印（左ヨーク部）を選択できます。",
    cableLabel: "スタジオケーブル",
    cables: {
      usbc: {
        label: "USB-C ロスレスケーブル (1.5 m)",
        detail: "24-bit/192 kHz 対応編組シールドケーブル",
        priceDelta: "標準付属",
      },
      balanced: {
        label: "4.4mm バランス OFC (2.0 m)",
        detail: "Pentaconn 金メッキプラグ + 6.35mm 変換アダプター",
        priceDelta: "+ ¥8,800",
      },
    },
    engravingToggleLabel: "カスタムレーザー刻印（無料）",
    engravingPlaceholder: "最大 14 文字",
    engravingHelper: "左アルマイトヨークへ 0.1 mm 精度で刻印されます。",
    engravingDefaultText: "STUDIO 01",
    engravingPreviewLabel: "ヨーク刻印プレビュー",
    boxTitle: "同梱物",
    boxItems: [
      "AURA S1 Studio ヘッドホン本体",
      "削り出しハードシェル・トラベルケース",
      "選択済みスタジオ接続ケーブル",
      "3.5mm → 6.35mm ネジ式変換プラグ",
      "マイクロファイバー音響クロス",
    ],
    totalLabel: "構成合計",
    orderTotals: {
      usbc: "¥84,800",
      balanced: "¥93,600",
    },
    closingCta: "Aura S1 を予約",
    reservedLabel: "予約構成を確定済み — 24時間以内に発送",
    footerColumns: [
      {
        heading: "ハードウェア",
        links: ["AURA S1 Studio", "AURA S1 Mastering", "交換用イヤーパッド", "バランスケーブル"],
      },
      {
        heading: "音響工学",
        links: ["ベリリウム振動板", "H3-X 空間チップ", "音響ホワイトペーパー", "校正ラボ"],
      },
      {
        heading: "サポート",
        links: ["保証とケア", "ファームウェア更新", "USB-C 接続ガイド", "スタジオ試聴"],
      },
      {
        heading: "Design Codex",
        links: ["hardware-minimal 仕様", "カラートークン", "タイポグラフィ", "モーション規約"],
      },
    ],
    footerLegal: "Design Codex 向けの架空リファレンスハードウェア展示（hardware-minimal）。",
  },
  ko: {
    navAria: "제품 탐색",
    navLinks: ["개요", "내부 구조", "음향 연구소", "기술 사양"],
    buy: "주문",
    eyebrow: "AURA S1 STUDIO",
    headline: "순수한 음향 정밀도.",
    subtitle:
      "항공우주 등급 CNC 알루미늄과 맞춤형 40mm 베릴륨 트랜스듀서로 착색 없는 레퍼런스 청취를 구현합니다.",
    orderCta: "₩749,000부터 주문",
    exploreLink: "내부 설계 보기",
    finishLabel: "마감",
    scrollPrompt: "스크롤하여 내부 구조 분해 보기",
    explodeEyebrow: "분해 음향 아키텍처",
    explodeTitle: "소리를 위해 사라지는 네 개의 레이어.",
    explodeSubtitle: "스크롤해 등각 분해도를 탐색하거나 챕터 버튼을 눌러 바로 이동하세요.",
    explodeProgressLabel: "분해 축",
    explodeChapters: [
      {
        num: "01",
        pill: "01 CNC 외부 셸",
        title: "CNC 외부 셸",
        subtitle: "5축 정밀 가공 6061 알루미늄",
        specBadge: "0.02 mm 공차",
        desc: "통알루미늄을 절삭해 만든 무공진 일체형 컵과 미세 타공 감압 그릴 구조.",
      },
      {
        num: "02",
        pill: "02 40mm 베릴륨 드라이버",
        title: "40mm 베릴륨 드라이버",
        subtitle: "증착 순수 베릴륨 돔",
        specBadge: "5 Hz – 44 kHz",
        desc: "초고강성 진동판과 N52 네오디뮴 링 자석의 결합으로 가청 대역 너머까지 분할 진동을 억제합니다.",
      },
      {
        num: "03",
        pill: "03 H3-X 공간 실리콘",
        title: "H3-X 공간 실리콘",
        subtitle: "48 kHz 적응형 DSP 코어",
        specBadge: "6-마이크 빔포밍",
        desc: "전용 듀얼 코어 프로세서가 역위상 소음 상쇄와 6축 헤드 트래킹을 1ms 미만 지연으로 처리합니다.",
      },
      {
        num: "04",
        pill: "04 무압력 이어쿠션",
        title: "무압력 이어쿠션",
        subtitle: "음향 메모리폼 밀폐",
        specBadge: "0.38 N/cm²",
        desc: "단계별 밀도의 점탄성 폼과 통기성 니트 소재가 장시간 세션에서도 균일한 저역 밀폐를 유지합니다.",
      },
    ],
    ancEyebrow: "액티브 차단 오실로스코프",
    ancTitle: "이압 없는 깊은 고요함.",
    ancSubtitle: "세 가지 청취 모드를 전환하며 H3-X 프로세서의 실시간 위상 보정 파형을 확인하세요.",
    ancAmbientLabel: "주변 소음",
    ancOutputLabel: "보정된 스튜디오 신호",
    ancSpectrumTitle: "대역별 감쇠 스펙트럼",
    ancModes: {
      anc: {
        label: "-42 dB 적응형 ANC",
        badge: "능동 소음 상쇄",
        reduction: "-42 dB",
        desc: "6개 마이크가 초당 48,000회 주변 소음을 측정해 보컬 트랜지언트 손상 없이 저역 럼블을 제거합니다.",
        bars: [94, 88, 78, 66, 52],
      },
      bypass: {
        label: "0 dB 레퍼런스 바이패스",
        badge: "순수 패시브 경로",
        reduction: "-18 dB 패시브",
        desc: "모든 DSP 연산을 우회해 40mm 베릴륨 드라이버에 무착색 유선 아날로그/USB-C 신호를 직접 전달합니다.",
        bars: [22, 26, 32, 46, 58],
      },
      transparency: {
        label: "보컬 트랜스페어런시",
        badge: "위상 정렬 패스",
        reduction: "0 dB 자연 투과",
        desc: "콤 필터링 왜곡 없이 외부 대화를 자연스럽게 전달해 헤드폰을 벗지 않고도 소통할 수 있습니다.",
        bars: [16, 12, 8, 10, 14],
      },
    },
    ancFreqLabels: ["63 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"],
    bentoEyebrow: "마이크론 단위의 정밀 공학",
    bentoTitle: "모든 부품이 정적을 위해 존재합니다.",
    cards: [
      {
        stat: "40 mm",
        unit: "베릴륨 드라이버",
        title: "어떤 볼륨에서도 선명한 해상력.",
        desc: "44 kHz 이상까지 분할 진동을 완벽히 억제합니다.",
      },
      {
        stat: "48 hr",
        unit: "듀얼 셀 배터리",
        title: "한 번 충전으로 일주일 작업.",
        desc: "좌우 대칭 배터리 배치로 무게 중심을 유지합니다.",
      },
      {
        stat: "6-Mic",
        unit: "빔포밍 배열",
        title: "초당 48,000회 정밀 샘플링.",
        desc: "독립 덕트 설계로 바람 소음 유입을 차단합니다.",
      },
      {
        stat: "24/192",
        unit: "USB-C 무손실 DAC",
        title: "비트 퍼펙트 유선 파이프라인.",
        desc: "24-bit/192 kHz 모니터링과 동시 충전을 지원합니다.",
      },
      {
        stat: "312 g",
        unit: "인체공학 곡선",
        title: "균등한 장력 분산 헤드밴드.",
        desc: "스프링 스틸 코어가 정수리 압박을 최소화합니다.",
      },
      {
        stat: "6-Axis",
        unit: "공간 자이로",
        title: "초저지연 헤드 트래킹.",
        desc: "미세한 움직임까지 포착해 공간 음상을 고정합니다.",
      },
    ],
    curveEyebrow: "스튜디오 주파수 응답",
    curveTitle: "결정을 내리는 대역의 절대적 평탄함.",
    curveSubtitle: "5 Hz – 44 kHz 곡선 위의 3개 캘리브레이션 핀을 클릭해 정밀도를 확인하세요.",
    curveReferenceLabel: "스튜디오 타겟",
    curveMeasuredLabel: "AURA S1 실측",
    curvePins: {
      subbass: {
        label: "서브 베이스",
        freq: "5 – 60 Hz",
        delta: "+1.8 dB",
        title: "절제된 초저역 확장",
        desc: "후면 음향 챔버 설계로 20 Hz 무게감을 유지하면서도 킥 드럼과 중저역을 가리지 않습니다.",
      },
      mid: {
        label: "레퍼런스 중역",
        freq: "250 Hz – 3 kHz",
        delta: "±0.4 dB",
        title: "무착색 보컬 및 스네어 정위",
        desc: "정밀 페어링으로 중역 편차를 0.4 dB 이내로 묶어 리버브 잔향을 투명하게 전달합니다.",
      },
      treble: {
        label: "에어 고역",
        freq: "8 – 44 kHz",
        delta: "-0.3 dB",
        title: "치찰음 없는 베릴륨 스피드",
        desc: "미세 에칭 댐퍼가 9 kHz 공진을 다듬고 44 kHz까지 자연스러운 배음을 확장합니다.",
      },
    },
    compareEyebrow: "모델 라인업",
    compareTitle: "작업 환경에 맞는 구성을 선택하세요.",
    models: [
      {
        id: "s1",
        name: "AURA S1",
        tag: "무선 + USB-C",
        price: "₩749,000",
        summary: "스튜디오 레퍼런스 모니터링과 -42 dB 적응형 차단을 결합한 올라운더.",
        highlights: [
          "40mm 순수 베릴륨 드라이버",
          "-42 dB 적응형 ANC + H3-X DSP",
          "USB-C 24-bit/192 kHz & BT 5.4",
          "48시간 듀얼 셀 배터리",
        ],
      },
      {
        id: "s1-mastering",
        name: "AURA S1 Mastering",
        tag: "세미 오픈 레퍼런스",
        price: "₩1,090,000",
        summary: "0.2 dB 오차 내로 수작업 매칭된 페어 유닛과 밸런스드 스튜디오 케이블 구성.",
        highlights: [
          "0.2 dB 수작업 매칭 드라이버 페어",
          "세미 오픈 정밀 음향 벤트 구조",
          "4.4mm 밸런스 OFC & XLR 어댑터",
          "개별 일련번호 주파수 교정 인증서",
        ],
      },
    ],
    specsTitle: "기술 사양",
    specs: [
      ["트랜스듀서", "40 mm 순수 베릴륨 다이내믹, N52 네오디뮴 링 자석"],
      ["주파수 응답", "5 Hz – 44,000 Hz (유선 무손실 USB-C / 아날로그)"],
      ["총 고조파 왜곡", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["음향 구조", "CNC 6061 알루미늄 밀폐 컵 및 감압 포트"],
      ["연산 실리콘", "듀얼 코어 H3-X 음향 DSP, 48 kHz ANC 샘플링"],
      ["마이크 배열", "6-마이크 하이브리드 빔포밍, 방풍 메쉬"],
      ["유선 오디오", "USB-C 24-bit/192 kHz DAC, 3.5 mm / 4.4 mm 패시브"],
      ["무선 코덱", "Bluetooth 5.4 무손실, 멀티포인트 스튜디오 전환"],
      ["배터리 및 충전", "48시간 재생 / 10분 USB-C 충전 시 6시간 사용"],
      ["무게", "312 g (케이블 제외)"],
    ],
    orderEyebrow: "맞춤 구성 및 예약",
    orderTitle: "작업실에 맞춘 정밀 주문.",
    orderSubtitle: "마감 색상과 스튜디오 케이블을 고르고 왼쪽 요크에 무료 레이저 각인을 추가하세요.",
    cableLabel: "스튜디오 케이블",
    cables: {
      usbc: {
        label: "USB-C 무손실 케이블 (1.5 m)",
        detail: "24-bit/192 kHz 지원 차폐 브레이드 인터커넥트",
        priceDelta: "기본 포함",
      },
      balanced: {
        label: "4.4mm 밸런스 OFC (2.0 m)",
        detail: "Pentaconn 금도금 플러그 + 6.35mm 어댑터",
        priceDelta: "+ ₩79,000",
      },
    },
    engravingToggleLabel: "무료 커스텀 레이저 각인",
    engravingPlaceholder: "최대 14자 입력",
    engravingHelper: "왼쪽 아노다이징 금속 요크에 0.1 mm 정밀도로 각인됩니다.",
    engravingDefaultText: "STUDIO 01",
    engravingPreviewLabel: "요크 각인 실시간 미리보기",
    boxTitle: "구성품",
    boxItems: [
      "AURA S1 Studio 헤드폰 본체",
      "CNC 하드 셸 트래블 케이스",
      "선택한 스튜디오 인터커넥트 케이블",
      "3.5mm → 6.35mm 나사식 스튜디오 어댑터",
      "극세사 음향 관리 클로스",
    ],
    totalLabel: "구성 합계",
    orderTotals: {
      usbc: "₩749,000",
      balanced: "₩828,000",
    },
    closingCta: "Aura S1 예약하기",
    reservedLabel: "구성 예약 완료 — 24시간 내 출고",
    footerColumns: [
      {
        heading: "하드웨어",
        links: ["AURA S1 Studio", "AURA S1 Mastering", "교체용 이어쿠션", "밸런스 케이블"],
      },
      {
        heading: "음향 공학",
        links: ["베릴륨 트랜스듀서", "H3-X 공간 DSP", "주파수 백서", "캘리브레이션 랩"],
      },
      {
        heading: "고객 지원",
        links: ["보증 및 케어", "펌웨어 업데이트", "USB-C 드라이버 안내", "스튜디오 청음"],
      },
      {
        heading: "Design Codex",
        links: ["hardware-minimal 규격", "컬러 토큰", "타이포그래피 스케일", "모션 가이드"],
      },
    ],
    footerLegal: "Design Codex용 가상 레퍼런스 하드웨어 쇼케이스 (hardware-minimal).",
  },
  es: {
    navAria: "Secciones del producto",
    navLinks: ["Resumen", "Arquitectura", "Acústica", "Especificaciones"],
    buy: "Pedir",
    eyebrow: "AURA S1 STUDIO",
    headline: "Precisión acústica pura.",
    subtitle:
      "Aluminio aeroespacial mecanizado y transductores de berilio de 40 mm calibrados para una escucha de referencia sin coloración.",
    orderCta: "Pedir desde 549 $",
    exploreLink: "Explorar arquitectura",
    finishLabel: "Acabado",
    scrollPrompt: "Desplázate para explorar la arquitectura interna",
    explodeEyebrow: "DESPIECE ACÚSTICO",
    explodeTitle: "Cuatro capas mecanizadas para desaparecer.",
    explodeSubtitle:
      "Desplázate por la vista isométrica o selecciona un capítulo para aislar cada subsistema.",
    explodeProgressLabel: "EJE DE DESPIECE",
    explodeChapters: [
      {
        num: "01",
        pill: "01 Carcasa CNC",
        title: "Carcasa exterior CNC",
        subtitle: "Aluminio 6061 fresado en 5 ejes",
        specBadge: "Tolerancia 0,02 mm",
        desc: "Copa acústica monobloque sin resonancias mecanizada desde bloque sólido con rejilla microperforada.",
      },
      {
        num: "02",
        pill: "02 Driver Berilio 40mm",
        title: "Driver de berilio de 40 mm",
        subtitle: "Cúpula pura por deposición",
        specBadge: "5 Hz – 44 kHz",
        desc: "Diafragma ultrarrígido con imán anular N52 que suprime modos de ruptura muy por encima del umbral audible.",
      },
      {
        num: "03",
        pill: "03 Silicio H3-X",
        title: "Silicio espacial H3-X",
        subtitle: "Núcleo DSP adaptativo 48 kHz",
        specBadge: "6 micrófonos",
        desc: "Procesador acústico de doble núcleo que ejecuta cancelación de fase y seguimiento cefálico en menos de 1 ms.",
      },
      {
        num: "04",
        pill: "04 Almohadilla sin presión",
        title: "Almohadilla sin presión",
        subtitle: "Sello viscoelástico acústico",
        specBadge: "0,38 N/cm²",
        desc: "Espuma de densidad graduada y tejido transpirable que mantienen un sellado lineal en largas sesiones.",
      },
    ],
    ancEyebrow: "LABORATORIO DE AISLAMIENTO",
    ancTitle: "Silencio sin presión en cabina.",
    ancSubtitle:
      "Observa cómo el chip H3-X moldea curvas de fase opuestas en tiempo real en tres modos.",
    ancAmbientLabel: "Ruido ambiental",
    ancOutputLabel: "Señal de estudio compensada",
    ancSpectrumTitle: "Atenuación por bandas de octava",
    ancModes: {
      anc: {
        label: "-42 dB ANC Adaptativo",
        badge: "CANCELACIÓN ACTIVA",
        reduction: "-42 dB",
        desc: "Seis micrófonos muestrean el entorno 48.000 veces por segundo eliminando graves sin alterar transitorios vocales.",
        bars: [94, 88, 78, 66, 52],
      },
      bypass: {
        label: "0 dB Bypass Referencia",
        badge: "RUTA PASIVA PURA",
        reduction: "-18 dB pasivo",
        desc: "Desactiva todo filtrado DSP para que el transductor de berilio reciba señal analógica o USB-C directa.",
        bars: [22, 26, 32, 46, 58],
      },
      transparency: {
        label: "Transparencia Vocal",
        badge: "PASO EN FASE",
        reduction: "0 dB natural",
        desc: "Permite escuchar voces en cabina sin coloración metálica ni filtro de peine.",
        bars: [16, 12, 8, 10, 14],
      },
    },
    ancFreqLabels: ["63 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"],
    bentoEyebrow: "INGENIERÍA AL MICRÓN",
    bentoTitle: "Cada componente sirve al silencio.",
    cards: [
      {
        stat: "40 mm",
        unit: "Driver de berilio",
        title: "Claridad de referencia.",
        desc: "Comportamiento pistónico puro más allá de los 44 kHz.",
      },
      {
        stat: "48 hr",
        unit: "Batería doble celda",
        title: "Toda la semana en estudio.",
        desc: "Celdas simétricas mantienen el peso equilibrado.",
      },
      {
        stat: "6-Mic",
        unit: "Matriz direccional",
        title: "Muestreo a 48 kHz.",
        desc: "Cápsulas aisladas previenen el siseo del viento.",
      },
      {
        stat: "24/192",
        unit: "DAC USB-C sin pérdida",
        title: "Ruta cableada bit-perfect.",
        desc: "DAC de 24 bits/192 kHz con carga simultánea.",
      },
      {
        stat: "312 g",
        unit: "Curva ergonómica",
        title: "Presión uniforme de diadema.",
        desc: "Núcleo de acero elástico para jornadas continuas.",
      },
      {
        stat: "6-Axis",
        unit: "Giroscopio espacial",
        title: "Bloqueo submilisegundo.",
        desc: "Ancla pistas estéreo y Dolby con precisión.",
      },
    ],
    curveEyebrow: "RESPUESTA DE FRECUENCIA",
    curveTitle: "Plana donde se toman las decisiones.",
    curveSubtitle:
      "Pulsa un punto de calibración en el barrido de 5 Hz – 44 kHz para inspeccionar su tolerancia.",
    curveReferenceLabel: "Objetivo estudio",
    curveMeasuredLabel: "Medición AURA S1",
    curvePins: {
      subbass: {
        label: "Sub-graves",
        freq: "5 – 60 Hz",
        delta: "+1,8 dB",
        title: "Extensión suboctava controlada",
        desc: "Cámara acústica calibrada que conserva peso a 20 Hz sin enmascarar el ataque del bombo.",
      },
      mid: {
        label: "Medios referencia",
        freq: "250 Hz – 3 kHz",
        delta: "±0,4 dB",
        title: "Voces y cajas sin coloración",
        desc: "Emparejamiento dentro de 0,4 dB para juzgar colas de reverberación con fidelidad absoluta.",
      },
      treble: {
        label: "Agudos aire",
        freq: "8 – 44 kHz",
        delta: "-0,3 dB",
        title: "Velocidad del berilio sin sibilancia",
        desc: "Amortiguador micrograbado controla la resonancia en 9 kHz y extiende el aire hasta 44 kHz.",
      },
    },
    compareEyebrow: "GAMA DE ESTUDIO",
    compareTitle: "Elige tu configuración de referencia.",
    models: [
      {
        id: "s1",
        name: "AURA S1",
        tag: "INALÁMBRICO + USB-C",
        price: "549 $",
        summary: "Monitoreo de referencia con aislamiento adaptativo de -42 dB para estudio y viaje.",
        highlights: [
          "Drivers de berilio puro 40 mm",
          "ANC adaptativo -42 dB + H3-X",
          "USB-C 24-bit/192 kHz y BT 5.4",
          "48 horas de autonomía doble celda",
        ],
      },
      {
        id: "s1-mastering",
        name: "AURA S1 Mastering",
        tag: "REFERENCIA SEMIABIERTA",
        price: "799 $",
        summary: "Pares emparejados a mano a 0,2 dB con ventilación abierta y cableado balanceado.",
        highlights: [
          "Par emparejado a 0,2 dB",
          "Ventilación acústica semiabierta",
          "Cable balanceado 4,4 mm y adaptador XLR",
          "Gráfica individual de calibración láser",
        ],
      },
    ],
    specsTitle: "Especificaciones técnicas",
    specs: [
      ["Transductor", "Dinámico de berilio puro 40 mm, imán anular N52"],
      ["Respuesta en frecuencia", "5 Hz – 44.000 Hz (cableado sin pérdida)"],
      ["Distorsión armónica", "< 0,04 % @ 1 kHz / 100 dB SPL"],
      ["Arquitectura acústica", "Copa sellada en aluminio 6061 CNC con alivio"],
      ["Silicio de proceso", "DSP acústico H3-X doble núcleo, muestreo 48 kHz"],
      ["Matriz de micrófonos", "6 micrófonos híbridos con malla antiviento"],
      ["Audio por cable", "DAC USB-C 24 bits/192 kHz, bypass 3,5 / 4,4 mm"],
      ["Códec inalámbrico", "Bluetooth 5.4 sin pérdida multipunto"],
      ["Batería y carga", "48 h de reproducción; 10 min USB-C para 6 h"],
      ["Peso", "312 g sin cable"],
    ],
    orderEyebrow: "CONFIGURAR Y RESERVAR",
    orderTitle: "A medida de tu mesa de mezcla.",
    orderSubtitle:
      "Elige acabado, terminación de cable y grabado láser opcional gratuito en la horquilla izquierda.",
    cableLabel: "Cable de estudio",
    cables: {
      usbc: {
        label: "USB-C sin pérdida (1,5 m)",
        detail: "Interconexión trenzada apantallada 24-bit/192 kHz",
        priceDelta: "Incluido",
      },
      balanced: {
        label: "OFC balanceado 4,4 mm (2,0 m)",
        detail: "Conector Pentaconn dorado + adaptador 6,35 mm",
        priceDelta: "+ 60 $",
      },
    },
    engravingToggleLabel: "Grabado láser personalizado (Gratis)",
    engravingPlaceholder: "Hasta 14 caracteres",
    engravingHelper: "Grabado con precisión de 0,1 mm en la horquilla izquierda.",
    engravingDefaultText: "STUDIO 01",
    engravingPreviewLabel: "VISTA LÁSER EN HORQUILLA",
    boxTitle: "Contenido de la caja",
    boxItems: [
      "Auriculares AURA S1 Studio",
      "Estuche rígido mecanizado de viaje",
      "Cable de interconexión seleccionado",
      "Adaptador roscado de 3,5 mm a 6,35 mm",
      "Paño de microfibra acústica",
    ],
    totalLabel: "Total configurado",
    orderTotals: {
      usbc: "549 $",
      balanced: "609 $",
    },
    closingCta: "Reservar Aura S1",
    reservedLabel: "Configuración reservada — Envío en 24 h",
    footerColumns: [
      {
        heading: "Hardware",
        links: ["AURA S1 Studio", "AURA S1 Mastering", "Almohadillas de repuesto", "Cables balanceados"],
      },
      {
        heading: "Acústica",
        links: ["Transductor de berilio", "DSP espacial H3-X", "Informe técnico", "Laboratorio"],
      },
      {
        heading: "Soporte",
        links: ["Garantía y cuidado", "Actualizaciones firmware", "Guía USB-C", "Pruebas en estudio"],
      },
      {
        heading: "Design Codex",
        links: ["Estándar hardware-minimal", "Tokens de color", "Escala tipográfica", "Guía de movimiento"],
      },
    ],
    footerLegal: "Muestra ficticia de hardware de referencia para Design Codex (hardware-minimal).",
  },
  fr: {
    navAria: "Sections du produit",
    navLinks: ["Aperçu", "Architecture", "Acoustique", "Spécifications"],
    buy: "Commander",
    eyebrow: "AURA S1 STUDIO",
    headline: "Précision acoustique pure.",
    subtitle:
      "Aluminium aérospatial usiné et transducteurs en béryllium de 40 mm réglés pour une écoute de référence sans coloration.",
    orderCta: "Commander dès 549 €",
    exploreLink: "Explorer l'architecture",
    finishLabel: "Finition",
    scrollPrompt: "Faites défiler pour révéler l'architecture interne",
    explodeEyebrow: "VUE ÉCLATÉE ACOUSTIQUE",
    explodeTitle: "Quatre couches usinées pour s'effacer.",
    explodeSubtitle:
      "Faites défiler la vue isométrique ou cliquez sur un chapitre pour isoler chaque module.",
    explodeProgressLabel: "AXE D'ÉCLATEMENT",
    explodeChapters: [
      {
        num: "01",
        pill: "01 Coque CNC",
        title: "Coque externe CNC",
        subtitle: "Aluminium 6061 usiné 5 axes",
        specBadge: "Tolérance 0,02 mm",
        desc: "Chambre monobloc sans résonance usinée dans la masse avec grille de décompression microperforée.",
      },
      {
        num: "02",
        pill: "02 Transducteur 40mm",
        title: "Transducteur béryllium 40 mm",
        subtitle: "Dôme pur déposé en phase vapeur",
        specBadge: "5 Hz – 44 kHz",
        desc: "Membrane ultra-rigide couplée à un aimant annulaire N52 supprimant toute rupture de cône au-delà de l'audible.",
      },
      {
        num: "03",
        pill: "03 Silicium H3-X",
        title: "Silicium spatial H3-X",
        subtitle: "Cœur DSP adaptatif 48 kHz",
        specBadge: "6 microphones",
        desc: "Processeur double cœur assurant l'annulation de phase et le suivi crânien 6 axes sous la milliseconde.",
      },
      {
        num: "04",
        pill: "04 Coussinet zéro pression",
        title: "Coussinet zéro pression",
        subtitle: "Joint acoustique à mémoire",
        specBadge: "0,38 N/cm²",
        desc: "Mousse viscoélastique à densité graduée et maille respirante garantissant une étanchéité constante.",
      },
    ],
    ancEyebrow: "LABORATOIRE D'ISOLATION",
    ancTitle: "Le calme sans pression auriculaire.",
    ancSubtitle:
      "Observez le processeur H3-X façonner les ondes d'opposition de phase en temps réel selon trois modes.",
    ancAmbientLabel: "Bruit ambiant",
    ancOutputLabel: "Signal studio compensé",
    ancSpectrumTitle: "Atténuation par bandes d'octave",
    ancModes: {
      anc: {
        label: "-42 dB ANC Adaptatif",
        badge: "ANNULATION ACTIVE",
        reduction: "-42 dB",
        desc: "Six microphones échantillonnent l'environnement 48 000 fois/s pour effacer le grondement sans altérer les voix.",
        bars: [94, 88, 78, 66, 52],
      },
      bypass: {
        label: "0 dB Bypass Référence",
        badge: "TRAJET PASSIF PUR",
        reduction: "-18 dB passif",
        desc: "Désactive tout traitement DSP afin d'alimenter directement le béryllium 40 mm en signal analogique ou USB-C.",
        bars: [22, 26, 32, 46, 58],
      },
      transparency: {
        label: "Transparence Vocale",
        badge: "PASSAGE EN PHASE",
        reduction: "0 dB naturel",
        desc: "Restitue les échanges en studio sans effet de peigne métallique pour diriger les prises sans retirer le casque.",
        bars: [16, 12, 8, 10, 14],
      },
    },
    ancFreqLabels: ["63 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"],
    bentoEyebrow: "USINÉ AU MICRON PRÈS",
    bentoTitle: "Chaque composant sert le silence.",
    cards: [
      {
        stat: "40 mm",
        unit: "Transducteur béryllium",
        title: "Clarté de référence.",
        desc: "Comportement pistonique rigide jusqu'à 44 kHz.",
      },
      {
        stat: "48 hr",
        unit: "Batterie double cellule",
        title: "Une semaine par charge.",
        desc: "Répartition symétrique gauche-droite sans fatigue.",
      },
      {
        stat: "6-Mic",
        unit: "Matrice directionnelle",
        title: "Échantillonnage 48 kHz.",
        desc: "Chambres isolées bloquant tout souffle du vent.",
      },
      {
        stat: "24/192",
        unit: "DAC USB-C sans perte",
        title: "Liaison filaire bit-perfect.",
        desc: "Convertisseur 24 bits/192 kHz avec charge active.",
      },
      {
        stat: "312 g",
        unit: "Courbe ergonomique",
        title: "Arceau à tension équilibrée.",
        desc: "Âme en acier ressort répartissant l'appui uniformément.",
      },
      {
        stat: "6-Axis",
        unit: "Gyroscope spatial",
        title: "Verrouillage sub-milliseconde.",
        desc: "Suit chaque micro-mouvement pour ancrer le mix.",
      },
    ],
    curveEyebrow: "RÉPONSE EN FRÉQUENCE",
    curveTitle: "Linéaire là où tout se décide.",
    curveSubtitle:
      "Sélectionnez un repère sur la courbe 5 Hz – 44 kHz pour vérifier la tolérance mesurée.",
    curveReferenceLabel: "Cible studio",
    curveMeasuredLabel: "Mesure AURA S1",
    curvePins: {
      subbass: {
        label: "Infra-basses",
        freq: "5 – 60 Hz",
        delta: "+1,8 dB",
        title: "Extension sous-octave maîtrisée",
        desc: "Chambre arrière accordée préservant le poids à 20 Hz sans masquer l'attaque de grosse caisse.",
      },
      mid: {
        label: "Médiums référence",
        freq: "250 Hz – 3 kHz",
        delta: "±0,4 dB",
        title: "Voix et caisse claire sans coloration",
        desc: "Appairage à 0,4 dB garantissant une lecture fidèle des queues de réverbération.",
      },
      treble: {
        label: "Aigus aériens",
        freq: "8 – 44 kHz",
        delta: "-0,3 dB",
        title: "Rapidité du béryllium sans sibilance",
        desc: "Amortisseur micro-gravé lissant le pic à 9 kHz tout en ouvrant les harmoniques jusqu'à 44 kHz.",
      },
    },
    compareEyebrow: "GAMME STUDIO",
    compareTitle: "Choisissez votre configuration de référence.",
    models: [
      {
        id: "s1",
        name: "AURA S1",
        tag: "SANS FIL + USB-C",
        price: "549 €",
        summary: "Écoute studio de référence avec isolation adaptative -42 dB en régie comme en déplacement.",
        highlights: [
          "Transducteurs béryllium pur 40 mm",
          "ANC adaptatif -42 dB + DSP H3-X",
          "USB-C 24 bits/192 kHz & BT 5.4",
          "Autonomie double cellule 48 h",
        ],
      },
      {
        id: "s1-mastering",
        name: "AURA S1 Mastering",
        tag: "RÉFÉRENCE SEMI-OUVERTE",
        price: "799 €",
        summary: "Paires appairées à la main à 0,2 dB avec évent semi-ouvert et câblage symétrique.",
        highlights: [
          "Appairage manuel à 0,2 dB",
          "Évent acoustique semi-ouvert",
          "Câble symétrique 4,4 mm & XLR",
          "Certificat individuel de calibration",
        ],
      },
    ],
    specsTitle: "Caractéristiques techniques",
    specs: [
      ["Transducteur", "Dynamique béryllium pur 40 mm, aimant annulaire N52"],
      ["Réponse en fréquence", "5 Hz – 44 000 Hz (filaire sans perte)"],
      ["Distorsion harmonique", "< 0,04 % à 1 kHz / 100 dB SPL"],
      ["Architecture acoustique", "Coque fermée aluminium 6061 CNC avec évent"],
      ["Processeur", "DSP acoustique H3-X double cœur, 48 kHz"],
      ["Réseau micro", "6 micros beamforming hybrides avec grille anti-vent"],
      ["Audio filaire", "DAC USB-C 24 bits/192 kHz, bypass 3,5 / 4,4 mm"],
      ["Codec sans fil", "Bluetooth 5.4 sans perte multipoint"],
      ["Batterie et charge", "48 h d'écoute ; 10 min USB-C pour 6 h"],
      ["Poids", "312 g sans câble"],
    ],
    orderEyebrow: "CONFIGURER ET RÉSERVER",
    orderTitle: "Adapté à votre console.",
    orderSubtitle:
      "Sélectionnez la finition, le câble studio et la gravure laser offerte sur l'étrier gauche.",
    cableLabel: "Câble studio",
    cables: {
      usbc: {
        label: "USB-C sans perte (1,5 m)",
        detail: "Câble tressé blindé 24 bits/192 kHz",
        priceDelta: "Inclus",
      },
      balanced: {
        label: "OFC symétrique 4,4 mm (2,0 m)",
        detail: "Fiche Pentaconn dorée + adaptateur 6,35 mm",
        priceDelta: "+ 60 €",
      },
    },
    engravingToggleLabel: "Gravure laser personnalisée (Offerte)",
    engravingPlaceholder: "14 caractères max",
    engravingHelper: "Gravé au micron sur l'étrier anodisé gauche.",
    engravingDefaultText: "STUDIO 01",
    engravingPreviewLabel: "APERÇU GRAVURE ÉTRIER",
    boxTitle: "Contenu du coffret",
    boxItems: [
      "Casque AURA S1 Studio",
      "Étui rigide usiné de transport",
      "Câble studio sélectionné",
      "Adaptateur fileté 3,5 mm vers 6,35 mm",
      "Chiffon acoustique microfibre",
    ],
    totalLabel: "Total configuré",
    orderTotals: {
      usbc: "549 €",
      balanced: "609 €",
    },
    closingCta: "Réserver Aura S1",
    reservedLabel: "Configuration réservée — Expédition sous 24 h",
    footerColumns: [
      {
        heading: "Matériel",
        links: ["AURA S1 Studio", "AURA S1 Mastering", "Coussinets de rechange", "Câbles symétriques"],
      },
      {
        heading: "Acoustique",
        links: ["Transducteur béryllium", "DSP spatial H3-X", "Livre blanc", "Labo de calibration"],
      },
      {
        heading: "Assistance",
        links: ["Garantie & entretien", "Mises à jour firmware", "Guide USB-C", "Essais en studio"],
      },
      {
        heading: "Design Codex",
        links: ["Norme hardware-minimal", "Jetons couleur", "Échelle typographique", "Règles de mouvement"],
      },
    ],
    footerLegal: "Vitrine matérielle fictive de référence pour Design Codex (hardware-minimal).",
  },
  de: {
    navAria: "Produktbereiche",
    navLinks: ["Überblick", "Architektur", "Akustik", "Daten"],
    buy: "Bestellen",
    eyebrow: "AURA S1 STUDIO",
    headline: "Reine akustische Präzision.",
    subtitle:
      "Gefrästes Luftfahrt-Aluminium und maßgeschneiderte 40-mm-Beryllium-Treiber, abgestimmt für unverfärbtes Referenzhören.",
    orderCta: "Ab 549 € bestellen",
    exploreLink: "Architektur entdecken",
    finishLabel: "Ausführung",
    scrollPrompt: "Scrollen für Explosionsansicht",
    explodeEyebrow: "EXPLOSIONSZEICHNUNG",
    explodeTitle: "Vier Schichten, gefräst bis zur Unhörbarkeit.",
    explodeSubtitle:
      "Scrollen Sie durch die isometrische Baugruppe oder springen Sie direkt zu einer Baugruppe.",
    explodeProgressLabel: "EXPLOSIONSACHSE",
    explodeChapters: [
      {
        num: "01",
        pill: "01 CNC-Außenschale",
        title: "CNC-Außenschale",
        subtitle: "5-Achs-gefrästes 6061-Aluminium",
        specBadge: "0,02 mm Toleranz",
        desc: "Resonanzfreie Unibody-Kapsel aus vollem Block gefräst mit mikroperforiertem Entlastungsgitter.",
      },
      {
        num: "02",
        pill: "02 40mm Beryllium-Treiber",
        title: "40-mm-Beryllium-Treiber",
        subtitle: "Bedampfte Rein-Beryllium-Kalotte",
        specBadge: "5 Hz – 44 kHz",
        desc: "Ultrasteife Membran mit N52-Neodym-Ringmagnet unterdrückt Partialschwingungen weit über den Hörbereich hinaus.",
      },
      {
        num: "03",
        pill: "03 H3-X Spatial-Silizium",
        title: "H3-X Spatial-Silizium",
        subtitle: "Adaptiver 48-kHz-DSP-Kern",
        specBadge: "6-Mikrofon-Array",
        desc: "Dedizierter Dual-Core-Audioprozessor berechnet Gegenphasen-Isolation und 6-Achs-Headtracking unter 1 ms.",
      },
      {
        num: "04",
        pill: "04 Druckfreies Polster",
        title: "Druckfreies Polster",
        subtitle: "Akustische Memory-Foam-Dichtung",
        specBadge: "0,38 N/cm²",
        desc: "Abgestufter viskoelastischer Schaumstoff mit atmungsaktivem Gewebe hält linearen Bassdruck über Stunden.",
      },
    ],
    ancEyebrow: "AKTIVES ISOLATIONSLABOR",
    ancTitle: "Ruhe ohne Druckgefühl.",
    ancSubtitle:
      "Verfolgen Sie in Echtzeit, wie der H3-X-Chip in drei Modi Gegenphasen-Kurven formt.",
    ancAmbientLabel: "Umgebungsgeräusch",
    ancOutputLabel: "Kompensiertes Studiosignal",
    ancSpectrumTitle: "Dämpfung nach Oktavbändern",
    ancModes: {
      anc: {
        label: "-42 dB Adaptives ANC",
        badge: "AKTIVE AUSLÖSCHUNG",
        reduction: "-42 dB",
        desc: "Sechs Mikrofone messen 48.000-mal pro Sekunde den Schall und löschen Tieftonbrummen ohne Transientenverlust.",
        bars: [94, 88, 78, 66, 52],
      },
      bypass: {
        label: "0 dB Referenz-Bypass",
        badge: "REINER PASSIVPFAD",
        reduction: "-18 dB passiv",
        desc: "Umgeht jedes DSP-Filter, sodass der 40-mm-Beryllium-Treiber direkt analog oder per USB-C angesteuert wird.",
        bars: [22, 26, 32, 46, 58],
      },
      transparency: {
        label: "Stimmen-Transparenz",
        badge: "PHASENKOHÄRENT",
        reduction: "0 dB natürlich",
        desc: "Überträgt Studiogespräche ohne Kammfilter-Verfärbung, damit Sie ohne Absetzen kommunizieren.",
        bars: [16, 12, 8, 10, 14],
      },
    },
    ancFreqLabels: ["63 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"],
    bentoEyebrow: "AUF DEN MIKROMETER GEBAUT",
    bentoTitle: "Jede Komponente dient der Stille.",
    cards: [
      {
        stat: "40 mm",
        unit: "Beryllium-Treiber",
        title: "Referenzklarheit bei jedem Pegel.",
        desc: "Kolbenförmige Bewegung ohne Aufbrechen über 44 kHz.",
      },
      {
        stat: "48 hr",
        unit: "Doppelzellen-Akku",
        title: "Eine Studiowoche pro Ladung.",
        desc: "Symmetrische Zellen halten den Schwerpunkt zentriert.",
      },
      {
        stat: "6-Mic",
        unit: "Beamforming-Array",
        title: "48-kHz-Umgebungsanalyse.",
        desc: "Getrennte Kammern verhindern Windrauschen.",
      },
      {
        stat: "24/192",
        unit: "USB-C Lossless DAC",
        title: "Bitgenauer Kabelpfad.",
        desc: "24-Bit/192-kHz-Wandler lädt während des Monitorings.",
      },
      {
        stat: "312 g",
        unit: "Ergonomie-Kurve",
        title: "Ausbalancierter Bügeldruck.",
        desc: "Federstahlkern verteilt die Auflage gleichmäßig.",
      },
      {
        stat: "6-Axis",
        unit: "Spatial-Gyroskop",
        title: "Sub-Millisekunden-Tracking.",
        desc: "Fixiert Stereo- und Dolby-Stems exakt im Raum.",
      },
    ],
    curveEyebrow: "STUDIO-FREQUENZGANG",
    curveTitle: "Linear, wo Entscheidungen fallen.",
    curveSubtitle:
      "Wählen Sie einen Kalibrierungspunkt auf der 5-Hz- bis 44-kHz-Kurve zur Detailprüfung.",
    curveReferenceLabel: "Studio-Zielkurve",
    curveMeasuredLabel: "AURA S1 Messwert",
    curvePins: {
      subbass: {
        label: "Sub-Bass",
        freq: "5 – 60 Hz",
        delta: "+1,8 dB",
        title: "Kontrollierte Suboktav-Tiefe",
        desc: "Abgestimmtes Rückvolumen bewahrt Schub bis 20 Hz, ohne Kick-Transienten zu verdecken.",
      },
      mid: {
        label: "Referenz-Mitten",
        freq: "250 Hz – 3 kHz",
        delta: "±0,4 dB",
        title: "Unverfärbte Stimmen und Snare",
        desc: "Selektierte Treiberpaare halten die Mittenabweichung unter 0,4 dB für präzise Hallbeurteilung.",
      },
      treble: {
        label: "Air-Höhen",
        freq: "8 – 44 kHz",
        delta: "-0,3 dB",
        title: "Beryllium-Schnelligkeit ohne Schärfe",
        desc: "Mikrogeätzter Dämpfer glättet 9-kHz-Resonanzen und öffnet Obertöne sauber bis 44 kHz.",
      },
    },
    compareEyebrow: "MODELLVERGLEICH",
    compareTitle: "Wählen Sie Ihre Referenz.",
    models: [
      {
        id: "s1",
        name: "AURA S1",
        tag: "KABELLOS + USB-C",
        price: "549 €",
        summary: "Referenz-Monitoring mit adaptiver -42-dB-Isolation für Studio und Reise.",
        highlights: [
          "40-mm-Rein-Beryllium-Treiber",
          "-42 dB Adaptives ANC + H3-X DSP",
          "USB-C 24-Bit/192 kHz & BT 5.4",
          "48 Stunden Doppelzellen-Laufzeit",
        ],
      },
      {
        id: "s1-mastering",
        name: "AURA S1 Mastering",
        tag: "HALBOFFENE REFERENZ",
        price: "799 €",
        summary: "Handselektierte 0,2-dB-Paare mit halboffener Belüftung und symmetrischem Kabel.",
        highlights: [
          "Auf 0,2 dB handselektiertes Paar",
          "Halboffene Präzisions-Belüftung",
          "Symmetrisches 4,4-mm-OFC & XLR",
          "Individuelles Laser-Kalibrierzertifikat",
        ],
      },
    ],
    specsTitle: "Technische Daten",
    specs: [
      ["Wandler", "40 mm reines Beryllium dynamisch, N52-Ringmagnet"],
      ["Frequenzgang", "5 Hz – 44.000 Hz (kabelgebunden verlustfrei)"],
      ["Klirrfaktor (THD)", "< 0,04 % @ 1 kHz / 100 dB SPL"],
      ["Akustikgehäuse", "CNC-gefrästes 6061-Aluminium mit Entlastungsport"],
      ["Rechenkern", "Dual-Core H3-X Audio-DSP, 48-kHz-Abtastung"],
      ["Mikrofon-Array", "6 hybride Beamforming-Kapseln mit Windschutz"],
      ["Kabel-Audio", "USB-C 24-Bit/192 kHz DAC, 3,5 mm / 4,4 mm Bypass"],
      ["Funk-Codec", "Bluetooth 5.4 Lossless, Multipoint-Umschaltung"],
      ["Akku & Laden", "48 Std. Laufzeit; 10 Min. USB-C für 6 Std."],
      ["Gewicht", "312 g ohne Kabel"],
    ],
    orderEyebrow: "KONFIGURIEREN & RESERVIEREN",
    orderTitle: "Maßgeschneidert für Ihr Pult.",
    orderSubtitle:
      "Wählen Sie Ausführung, Studiokabel und kostenlose Lasergravur auf dem linken Bügelgelenk.",
    cableLabel: "Studiokabel",
    cables: {
      usbc: {
        label: "USB-C Lossless (1,5 m)",
        detail: "Geschirmtes Textilkabel bis 24-Bit/192 kHz",
        priceDelta: "Inklusive",
      },
      balanced: {
        label: "4,4 mm Symmetrisch OFC (2,0 m)",
        detail: "Vergoldeter Pentaconn-Stecker + 6,35-mm-Adapter",
        priceDelta: "+ 60 €",
      },
    },
    engravingToggleLabel: "Eigene Lasergravur (Kostenlos)",
    engravingPlaceholder: "Bis zu 14 Zeichen",
    engravingHelper: "Mit 0,1 mm Präzision auf dem linken Eloxal-Bügel graviert.",
    engravingDefaultText: "STUDIO 01",
    engravingPreviewLabel: "BÜGEL-GRAVUR-VORSCHAU",
    boxTitle: "Lieferumfang",
    boxItems: [
      "AURA S1 Studio Kopfhörer",
      "Gefrästes Hartschalen-Reiseetui",
      "Gewähltes Studio-Anschlusskabel",
      "3,5-mm- auf 6,35-mm-Schraubadapter",
      "Mikrofaser-Akustiktuch",
    ],
    totalLabel: "Konfigurationssumme",
    orderTotals: {
      usbc: "549 €",
      balanced: "609 €",
    },
    closingCta: "Aura S1 reservieren",
    reservedLabel: "Konfiguration reserviert — Versand in 24 Std.",
    footerColumns: [
      {
        heading: "Hardware",
        links: ["AURA S1 Studio", "AURA S1 Mastering", "Ersatz-Ohrpolster", "Symmetrische Kabel"],
      },
      {
        heading: "Akustik",
        links: ["Beryllium-Wandler", "H3-X Spatial-DSP", "Whitepaper", "Kalibrierlabor"],
      },
      {
        heading: "Support",
        links: ["Garantie & Pflege", "Firmware-Updates", "USB-C-Treiber", "Studio-Tests"],
      },
      {
        heading: "Design Codex",
        links: ["hardware-minimal Standard", "Farb-Tokens", "Typo-Skala", "Motion-Leitlinien"],
      },
    ],
    footerLegal: "Fiktive Referenz-Hardware-Demo für Design Codex (hardware-minimal).",
  },
};
