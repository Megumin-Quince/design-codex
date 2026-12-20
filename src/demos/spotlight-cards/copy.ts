import type { LocalizedRecord } from "@/i18n/config";

export type GlowLevel = "low" | "med" | "high";
export type BeamSpeed = "1x" | "2x" | "pause";
export type SpotlightAccentHex = "#38BDF8" | "#A78BFA" | "#CCFF00" | "#FB7185";
export type SpotlightCardId =
  | "proximity-trio"
  | "holo-foil"
  | "laser-beam"
  | "xray-lens";

export interface SpotlightCopy {
  title: string;
  controlsAria: string;
  accentLabel: string;
  accentNames: Record<SpotlightAccentHex, string>;
  glowLabel: string;
  glowLevels: Record<GlowLevel, string>;
  resetTilt: string;
  resetDone: string;
  copyCode: string;
  copied: string;
  copyAriaPrefix: string;
  codeToggle: string;
  cards: {
    proximityTrio: {
      index: string;
      title: string;
      items: [
        { label: string; value: string; chip: string },
        { label: string; value: string; chip: string },
        { label: string; value: string; chip: string }
      ];
    };
    holoFoil: {
      index: string;
      title: string;
      passLabel: string;
      edition: string;
      holder: string;
      flipAria: string;
      frontHint: string;
      backTitle: string;
      backSpecs: [
        { label: string; value: string },
        { label: string; value: string },
        { label: string; value: string },
        { label: string; value: string }
      ];
    };
    laserBeam: {
      index: string;
      title: string;
      liveBadge: string;
      metricLabel: string;
      metricValue: string;
      regionChip: string;
      latencyChip: string;
      speeds: Record<BeamSpeed, string>;
    };
    xrayLens: {
      index: string;
      title: string;
      sliderAria: string;
      lensLabel: string;
      uiTitle: string;
      uiMetricLabel: string;
      uiAction: string;
      uiToggleLabel: string;
      uiNav: [string, string, string];
    };
  };
}

export const SPOTLIGHT_CARDS_COPY: LocalizedRecord<SpotlightCopy> = {
  en: {
    title: "3D Glare & Spotlight Cards",
    controlsAria: "Spotlight card lab controls",
    accentLabel: "Accent",
    accentNames: {
      "#38BDF8": "Cyan",
      "#A78BFA": "Violet",
      "#CCFF00": "Volt",
      "#FB7185": "Rose",
    },
    glowLabel: "Glow",
    glowLevels: {
      low: "Low",
      med: "Med",
      high: "High",
    },
    resetTilt: "Reset Tilt",
    resetDone: "Reset",
    copyCode: "Copy Code",
    copied: "Copied",
    copyAriaPrefix: "Copy HTML and CSS for",
    codeToggle: "HTML / CSS",
    cards: {
      proximityTrio: {
        index: "01",
        title: "Proximity Glow Trio",
        items: [
          { label: "Compute", value: "128 vCPU", chip: "CLUSTER A" },
          { label: "Latency", value: "11.4 ms", chip: "P99 EDGE" },
          { label: "Uptime", value: "99.99%", chip: "GLOBAL" },
        ],
      },
      holoFoil: {
        index: "02",
        title: "3D Holographic Foil Card",
        passLabel: "CODEX PASS",
        edition: "ED. 04",
        holder: "OPTICAL SPEC",
        flipAria: "Flip 3D holographic card",
        frontHint: "Click to flip",
        backTitle: "PASS MANIFEST",
        backSpecs: [
          { label: "HASH", value: "9F4A·2C8E" },
          { label: "ISSUED", value: "2026-12" },
          { label: "NODE", value: "TYO-04" },
          { label: "STATUS", value: "VERIFIED" },
        ],
      },
      laserBeam: {
        index: "03",
        title: "Rotating Laser Border Beam",
        liveBadge: "LIVE SLA",
        metricLabel: "Throughput",
        metricValue: "99.98%",
        regionChip: "us-west-2",
        latencyChip: "14ms",
        speeds: {
          "1x": "1x",
          "2x": "2x",
          pause: "Pause",
        },
      },
      xrayLens: {
        index: "04",
        title: "Optical X-Ray Blueprint Lens",
        sliderAria: "Sweep X-ray blueprint lens horizontally",
        lensLabel: "X-RAY",
        uiTitle: "Revenue Pulse",
        uiMetricLabel: "MRR",
        uiAction: "Export",
        uiToggleLabel: "Live Feed",
        uiNav: ["Overview", "Tokens", "Grid"],
      },
    },
  },
  "zh-CN": {
    title: "3D 聚光灯与全息卡片集",
    controlsAria: "聚光灯卡片实验栏",
    accentLabel: "强调色",
    accentNames: {
      "#38BDF8": "青蓝",
      "#A78BFA": "幻紫",
      "#CCFF00": "电光绿",
      "#FB7185": "玫红",
    },
    glowLabel: "光强",
    glowLevels: {
      low: "弱",
      med: "中",
      high: "强",
    },
    resetTilt: "重置倾角",
    resetDone: "已重置",
    copyCode: "复制代码",
    copied: "已复制",
    copyAriaPrefix: "复制 HTML 与 CSS：",
    codeToggle: "HTML / CSS",
    cards: {
      proximityTrio: {
        index: "01",
        title: "跨卡相邻聚光三联卡",
        items: [
          { label: "算力", value: "128 vCPU", chip: "集群 A" },
          { label: "延迟", value: "11.4 ms", chip: "P99 边缘" },
          { label: "可用性", value: "99.99%", chip: "全球节点" },
        ],
      },
      holoFoil: {
        index: "02",
        title: "3D 全息彩虹反光翻转卡",
        passLabel: "CODEX PASS",
        edition: "ED. 04",
        holder: "光学规范卡",
        flipAria: "翻转 3D 全息卡片",
        frontHint: "点击翻转",
        backTitle: "通行证摘要",
        backSpecs: [
          { label: "校验", value: "9F4A·2C8E" },
          { label: "签发", value: "2026-12" },
          { label: "节点", value: "TYO-04" },
          { label: "状态", value: "已认证" },
        ],
      },
      laserBeam: {
        index: "03",
        title: "旋转激光描边卡片",
        liveBadge: "实时 SLA",
        metricLabel: "吞吐稳定率",
        metricValue: "99.98%",
        regionChip: "us-west-2",
        latencyChip: "14ms",
        speeds: {
          "1x": "1x",
          "2x": "2x",
          pause: "暂停",
        },
      },
      xrayLens: {
        index: "04",
        title: "光学 X 光蓝图透视镜",
        sliderAria: "水平拖动 X 光蓝图透视镜",
        lensLabel: "X-RAY",
        uiTitle: "营收脉搏",
        uiMetricLabel: "MRR",
        uiAction: "导出",
        uiToggleLabel: "实时流",
        uiNav: ["总览", "令牌", "网格"],
      },
    },
  },
  "zh-TW": {
    title: "3D 聚光燈與全息卡片集",
    controlsAria: "聚光燈卡片實驗列",
    accentLabel: "強調色",
    accentNames: {
      "#38BDF8": "青藍",
      "#A78BFA": "幻紫",
      "#CCFF00": "電光綠",
      "#FB7185": "玫紅",
    },
    glowLabel: "光強",
    glowLevels: {
      low: "弱",
      med: "中",
      high: "強",
    },
    resetTilt: "重設傾角",
    resetDone: "已重設",
    copyCode: "複製程式碼",
    copied: "已複製",
    copyAriaPrefix: "複製 HTML 與 CSS：",
    codeToggle: "HTML / CSS",
    cards: {
      proximityTrio: {
        index: "01",
        title: "跨卡相鄰聚光三聯卡",
        items: [
          { label: "算力", value: "128 vCPU", chip: "叢集 A" },
          { label: "延遲", value: "11.4 ms", chip: "P99 邊緣" },
          { label: "可用性", value: "99.99%", chip: "全球節點" },
        ],
      },
      holoFoil: {
        index: "02",
        title: "3D 全息虹光翻轉卡",
        passLabel: "CODEX PASS",
        edition: "ED. 04",
        holder: "光學規範卡",
        flipAria: "翻轉 3D 全息卡片",
        frontHint: "點擊翻轉",
        backTitle: "通行證摘要",
        backSpecs: [
          { label: "校驗", value: "9F4A·2C8E" },
          { label: "簽發", value: "2026-12" },
          { label: "節點", value: "TYO-04" },
          { label: "狀態", value: "已認證" },
        ],
      },
      laserBeam: {
        index: "03",
        title: "旋轉雷射描邊卡片",
        liveBadge: "即時 SLA",
        metricLabel: "吞吐穩定率",
        metricValue: "99.98%",
        regionChip: "us-west-2",
        latencyChip: "14ms",
        speeds: {
          "1x": "1x",
          "2x": "2x",
          pause: "暫停",
        },
      },
      xrayLens: {
        index: "04",
        title: "光學 X 光藍圖透視鏡",
        sliderAria: "水平拖曳 X 光藍圖透視鏡",
        lensLabel: "X-RAY",
        uiTitle: "營收脈動",
        uiMetricLabel: "MRR",
        uiAction: "匯出",
        uiToggleLabel: "即時流",
        uiNav: ["總覽", "令牌", "網格"],
      },
    },
  },
  ja: {
    title: "3D グレア＆スポットライトカード",
    controlsAria: "スポットライト実験バー",
    accentLabel: "アクセント",
    accentNames: {
      "#38BDF8": "シアン",
      "#A78BFA": "バイオレット",
      "#CCFF00": "ボルト",
      "#FB7185": "ローズ",
    },
    glowLabel: "発光",
    glowLevels: {
      low: "弱",
      med: "中",
      high: "強",
    },
    resetTilt: "傾きリセット",
    resetDone: "初期化済",
    copyCode: "コードコピー",
    copied: "コピー済",
    copyAriaPrefix: "HTML/CSSをコピー：",
    codeToggle: "HTML / CSS",
    cards: {
      proximityTrio: {
        index: "01",
        title: "プロキシミティ発光トリオ",
        items: [
          { label: "計算資源", value: "128 vCPU", chip: "CLUSTER A" },
          { label: "遅延", value: "11.4 ms", chip: "P99 EDGE" },
          { label: "稼働率", value: "99.99%", chip: "GLOBAL" },
        ],
      },
      holoFoil: {
        index: "02",
        title: "3D ホログラフィック反転カード",
        passLabel: "CODEX PASS",
        edition: "ED. 04",
        holder: "OPTICAL SPEC",
        flipAria: "3Dホログラフィックカードを反転",
        frontHint: "クリックで反転",
        backTitle: "パス仕様",
        backSpecs: [
          { label: "ハッシュ", value: "9F4A·2C8E" },
          { label: "発行", value: "2026-12" },
          { label: "ノード", value: "TYO-04" },
          { label: "状態", value: "検証済" },
        ],
      },
      laserBeam: {
        index: "03",
        title: "回転レーザーボーダービーム",
        liveBadge: "LIVE SLA",
        metricLabel: "安定率",
        metricValue: "99.98%",
        regionChip: "us-west-2",
        latencyChip: "14ms",
        speeds: {
          "1x": "1x",
          "2x": "2x",
          pause: "停止",
        },
      },
      xrayLens: {
        index: "04",
        title: "光学X線ブループリントレンズ",
        sliderAria: "X線ブループリントレンズを水平に移動",
        lensLabel: "X-RAY",
        uiTitle: "収益パルス",
        uiMetricLabel: "MRR",
        uiAction: "出力",
        uiToggleLabel: "ライブ",
        uiNav: ["概要", "トークン", "グリッド"],
      },
    },
  },
  ko: {
    title: "3D 글레어 & 스포트라이트 카드",
    controlsAria: "스포트라이트 실험 제어 바",
    accentLabel: "액센트",
    accentNames: {
      "#38BDF8": "시안",
      "#A78BFA": "바이올렛",
      "#CCFF00": "볼트",
      "#FB7185": "로즈",
    },
    glowLabel: "발광",
    glowLevels: {
      low: "약",
      med: "중",
      high: "강",
    },
    resetTilt: "기울기 초기화",
    resetDone: "초기화됨",
    copyCode: "코드 복사",
    copied: "복사됨",
    copyAriaPrefix: "HTML 및 CSS 복사:",
    codeToggle: "HTML / CSS",
    cards: {
      proximityTrio: {
        index: "01",
        title: "근접 발광 트리오 카드",
        items: [
          { label: "컴퓨트", value: "128 vCPU", chip: "CLUSTER A" },
          { label: "지연 시간", value: "11.4 ms", chip: "P99 EDGE" },
          { label: "가동률", value: "99.99%", chip: "GLOBAL" },
        ],
      },
      holoFoil: {
        index: "02",
        title: "3D 홀로그래픽 포일 카드",
        passLabel: "CODEX PASS",
        edition: "ED. 04",
        holder: "OPTICAL SPEC",
        flipAria: "3D 홀로그래픽 카드 뒤집기",
        frontHint: "클릭하여 뒤집기",
        backTitle: "패스 요약",
        backSpecs: [
          { label: "해시", value: "9F4A·2C8E" },
          { label: "발급", value: "2026-12" },
          { label: "노드", value: "TYO-04" },
          { label: "상태", value: "인증됨" },
        ],
      },
      laserBeam: {
        index: "03",
        title: "회전 레이저 보더 빔",
        liveBadge: "LIVE SLA",
        metricLabel: "처리 안정성",
        metricValue: "99.98%",
        regionChip: "us-west-2",
        latencyChip: "14ms",
        speeds: {
          "1x": "1x",
          "2x": "2x",
          pause: "일시정지",
        },
      },
      xrayLens: {
        index: "04",
        title: "광학 X-레이 블루프린트 렌즈",
        sliderAria: "X-레이 블루프린트 렌즈를 가로로 이동",
        lensLabel: "X-RAY",
        uiTitle: "수익 펄스",
        uiMetricLabel: "MRR",
        uiAction: "내보내기",
        uiToggleLabel: "실시간",
        uiNav: ["개요", "토큰", "그리드"],
      },
    },
  },
  es: {
    title: "Tarjetas 3D Spotlight y Brillo",
    controlsAria: "Controles de tarjetas spotlight",
    accentLabel: "Acento",
    accentNames: {
      "#38BDF8": "Cian",
      "#A78BFA": "Violeta",
      "#CCFF00": "Volt",
      "#FB7185": "Rosa",
    },
    glowLabel: "Brillo",
    glowLevels: {
      low: "Bajo",
      med: "Medio",
      high: "Alto",
    },
    resetTilt: "Resetear 3D",
    resetDone: "Listo",
    copyCode: "Copiar código",
    copied: "Copiado",
    copyAriaPrefix: "Copiar HTML y CSS de",
    codeToggle: "HTML / CSS",
    cards: {
      proximityTrio: {
        index: "01",
        title: "Trío de brillo por proximidad",
        items: [
          { label: "Cómputo", value: "128 vCPU", chip: "CLÚSTER A" },
          { label: "Latencia", value: "11.4 ms", chip: "P99 EDGE" },
          { label: "Disponibilidad", value: "99.99%", chip: "GLOBAL" },
        ],
      },
      holoFoil: {
        index: "02",
        title: "Tarjeta holográfica 3D",
        passLabel: "CODEX PASS",
        edition: "ED. 04",
        holder: "OPTICAL SPEC",
        flipAria: "Voltear tarjeta holográfica 3D",
        frontHint: "Clic para voltear",
        backTitle: "RESUMEN DEL PASE",
        backSpecs: [
          { label: "HASH", value: "9F4A·2C8E" },
          { label: "EMISIÓN", value: "2026-12" },
          { label: "NODO", value: "TYO-04" },
          { label: "ESTADO", value: "ACTIVO" },
        ],
      },
      laserBeam: {
        index: "03",
        title: "Borde láser giratorio",
        liveBadge: "SLA VIVO",
        metricLabel: "Rendimiento",
        metricValue: "99.98%",
        regionChip: "us-west-2",
        latencyChip: "14ms",
        speeds: {
          "1x": "1x",
          "2x": "2x",
          pause: "Pausa",
        },
      },
      xrayLens: {
        index: "04",
        title: "Lente óptica de plano X-Ray",
        sliderAria: "Deslizar lente X-Ray horizontalmente",
        lensLabel: "X-RAY",
        uiTitle: "Pulso de ingresos",
        uiMetricLabel: "MRR",
        uiAction: "Exportar",
        uiToggleLabel: "En vivo",
        uiNav: ["Vista", "Tokens", "Rejilla"],
      },
    },
  },
  fr: {
    title: "Cartes 3D Spotlight et Reflet",
    controlsAria: "Contrôles des cartes spotlight",
    accentLabel: "Accent",
    accentNames: {
      "#38BDF8": "Cyan",
      "#A78BFA": "Violet",
      "#CCFF00": "Volt",
      "#FB7185": "Rose",
    },
    glowLabel: "Halo",
    glowLevels: {
      low: "Bas",
      med: "Moyen",
      high: "Fort",
    },
    resetTilt: "Réinit. 3D",
    resetDone: "Réinit.",
    copyCode: "Copier le code",
    copied: "Copié",
    copyAriaPrefix: "Copier HTML et CSS pour",
    codeToggle: "HTML / CSS",
    cards: {
      proximityTrio: {
        index: "01",
        title: "Trio à halo de proximité",
        items: [
          { label: "Calcul", value: "128 vCPU", chip: "CLUSTER A" },
          { label: "Latence", value: "11.4 ms", chip: "P99 EDGE" },
          { label: "Dispo.", value: "99.99%", chip: "GLOBAL" },
        ],
      },
      holoFoil: {
        index: "02",
        title: "Carte holographique 3D",
        passLabel: "CODEX PASS",
        edition: "ED. 04",
        holder: "OPTICAL SPEC",
        flipAria: "Retourner la carte holographique 3D",
        frontHint: "Cliquer pour retourner",
        backTitle: "FICHE DU PASS",
        backSpecs: [
          { label: "HASH", value: "9F4A·2C8E" },
          { label: "ÉMIS", value: "2026-12" },
          { label: "NŒUD", value: "TYO-04" },
          { label: "STATUT", value: "VÉRIFIÉ" },
        ],
      },
      laserBeam: {
        index: "03",
        title: "Faisceau laser orbital",
        liveBadge: "SLA ACTIF",
        metricLabel: "Fiabilité",
        metricValue: "99.98%",
        regionChip: "us-west-2",
        latencyChip: "14ms",
        speeds: {
          "1x": "1x",
          "2x": "2x",
          pause: "Pause",
        },
      },
      xrayLens: {
        index: "04",
        title: "Loupe optique blueprint X-Ray",
        sliderAria: "Déplacer la loupe X-Ray horizontalement",
        lensLabel: "X-RAY",
        uiTitle: "Flux revenus",
        uiMetricLabel: "MRR",
        uiAction: "Exporter",
        uiToggleLabel: "Direct",
        uiNav: ["Aperçu", "Tokens", "Grille"],
      },
    },
  },
  de: {
    title: "3D-Glare- & Spotlight-Karten",
    controlsAria: "Steuerleiste für Spotlight-Karten",
    accentLabel: "Akzent",
    accentNames: {
      "#38BDF8": "Cyan",
      "#A78BFA": "Violett",
      "#CCFF00": "Volt",
      "#FB7185": "Rosé",
    },
    glowLabel: "Glow",
    glowLevels: {
      low: "Tief",
      med: "Mittel",
      high: "Stark",
    },
    resetTilt: "Tilt zurücksetzen",
    resetDone: "Reset",
    copyCode: "Code kopieren",
    copied: "Kopiert",
    copyAriaPrefix: "HTML und CSS kopieren für",
    codeToggle: "HTML / CSS",
    cards: {
      proximityTrio: {
        index: "01",
        title: "Proximity-Glow-Trio",
        items: [
          { label: "Compute", value: "128 vCPU", chip: "CLUSTER A" },
          { label: "Latenz", value: "11.4 ms", chip: "P99 EDGE" },
          { label: "Uptime", value: "99.99%", chip: "GLOBAL" },
        ],
      },
      holoFoil: {
        index: "02",
        title: "3D-Holografie-Foil-Karte",
        passLabel: "CODEX PASS",
        edition: "ED. 04",
        holder: "OPTICAL SPEC",
        flipAria: "3D-Holografie-Karte wenden",
        frontHint: "Klicken zum Wenden",
        backTitle: "PASS-DETAILS",
        backSpecs: [
          { label: "HASH", value: "9F4A·2C8E" },
          { label: "DATUM", value: "2026-12" },
          { label: "NODE", value: "TYO-04" },
          { label: "STATUS", value: "GEPRÜFT" },
        ],
      },
      laserBeam: {
        index: "03",
        title: "Rotierender Laser-Border-Beam",
        liveBadge: "LIVE SLA",
        metricLabel: "Stabilität",
        metricValue: "99.98%",
        regionChip: "us-west-2",
        latencyChip: "14ms",
        speeds: {
          "1x": "1x",
          "2x": "2x",
          pause: "Pause",
        },
      },
      xrayLens: {
        index: "04",
        title: "Optische X-Ray-Blueprint-Lupe",
        sliderAria: "X-Ray-Blueprint-Lupe horizontal bewegen",
        lensLabel: "X-RAY",
        uiTitle: "Umsatzpuls",
        uiMetricLabel: "MRR",
        uiAction: "Export",
        uiToggleLabel: "Live",
        uiNav: ["Übersicht", "Tokens", "Raster"],
      },
    },
  },
};
