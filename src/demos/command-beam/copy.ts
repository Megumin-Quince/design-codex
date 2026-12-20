import type { LocalizedRecord } from "@/i18n/config";

export type BeamCardId = "beams" | "palette" | "orbit" | "prompt";

export type BeamSpeedKey = "slow" | "normal" | "fast";

export type BeamAccentHex = "#38BDF8" | "#34D399" | "#A78BFA";

export type CommandGroupKey = "navigation" | "actions" | "tokens";

export type CommandActionId =
  | "navHome"
  | "navGallery"
  | "actCopy"
  | "actReplay"
  | "actDrawer"
  | "tokColors"
  | "tokExport";

export type PromptPresetId = "refactor" | "audit" | "tokens";

export type SatelliteId =
  | "cpu"
  | "layers"
  | "sparkles"
  | "terminal"
  | "palette"
  | "globe"
  | "zap";

export interface CommandItemCopy {
  id: CommandActionId;
  group: CommandGroupKey;
  label: string;
  shortcut: string;
}

export interface BeamCardCopy {
  id: BeamCardId;
  index: string;
  title: string;
}

export interface CommandBeamCopy {
  title: string;
  controlsAria: string;
  speedLabel: string;
  speeds: Record<BeamSpeedKey, string>;
  accentLabel: string;
  accentNames: Record<BeamAccentHex, string>;
  copyCode: string;
  copied: string;
  showCode: string;
  hideCode: string;
  coreLabel: string;
  nodes: {
    spec: string;
    tokens: string;
    code: string;
    cursor: string;
    claude: string;
    web: string;
  };
  searchPlaceholder: string;
  noResults: string;
  executedPrefix: string;
  groups: Record<CommandGroupKey, string>;
  commands: CommandItemCopy[];
  pause: string;
  resume: string;
  innerRing: string;
  outerRing: string;
  satellites: Record<SatelliteId, string>;
  promptPlaceholder: string;
  sendLabel: string;
  thinkingLabel: string;
  readyLabel: string;
  outputToggle: string;
  presets: Record<
    PromptPresetId,
    { label: string; prompt: string; chips: [string, string, string] }
  >;
  cards: [BeamCardCopy, BeamCardCopy, BeamCardCopy, BeamCardCopy];
}

export const COMMAND_BEAM_COPY: LocalizedRecord<CommandBeamCopy> = {
  en: {
    title: "Command Palette & Signal Beams",
    controlsAria: "Command beam lab controls",
    speedLabel: "Beam Speed",
    speeds: { slow: "Slow", normal: "Normal", fast: "Fast" },
    accentLabel: "Accent",
    accentNames: {
      "#38BDF8": "Sky",
      "#34D399": "Emerald",
      "#A78BFA": "Violet",
    },
    copyCode: "Copy Code",
    copied: "Copied",
    showCode: "Code",
    hideCode: "Hide",
    coreLabel: "AI Core",
    nodes: {
      spec: "Spec",
      tokens: "Tokens",
      code: "Code",
      cursor: "Cursor",
      claude: "Claude",
      web: "Web",
    },
    searchPlaceholder: "Type a command...",
    noResults: "No matching command",
    executedPrefix: "Executed",
    groups: {
      navigation: "Navigation",
      actions: "Actions",
      tokens: "Tokens",
    },
    commands: [
      { id: "navHome", group: "navigation", label: "Go to Home", shortcut: "G H" },
      { id: "navGallery", group: "navigation", label: "Open Style Gallery", shortcut: "G S" },
      { id: "actCopy", group: "actions", label: "Copy Snippet", shortcut: "⌘ C" },
      { id: "actReplay", group: "actions", label: "Replay Pulse", shortcut: "⌘ R" },
      { id: "actDrawer", group: "actions", label: "Toggle Code Drawer", shortcut: "⌘ D" },
      { id: "tokColors", group: "tokens", label: "Inspect Color Tokens", shortcut: "T C" },
      { id: "tokExport", group: "tokens", label: "Export CSS Variables", shortcut: "T E" },
    ],
    pause: "Pause",
    resume: "Resume",
    innerRing: "INNER",
    outerRing: "OUTER",
    satellites: {
      cpu: "Engine",
      layers: "Tokens",
      sparkles: "Agents",
      terminal: "CLI",
      palette: "Themes",
      globe: "Edge",
      zap: "Stream",
    },
    promptPlaceholder: "Ask AI to refine tokens...",
    sendLabel: "Run prompt",
    thinkingLabel: "Thinking",
    readyLabel: "Ready",
    outputToggle: "Output",
    presets: {
      refactor: {
        label: "Refactor",
        prompt: "Refactor beam SVG rails to shared tokens",
        chips: ["3 paths", "CSS vars", "0 errors"],
      },
      audit: {
        label: "Audit",
        prompt: "Audit ⌘K keyboard focus and ARIA roles",
        chips: ["AA contrast", "Tab trap OK", "ARIA valid"],
      },
      tokens: {
        label: "Tokens",
        prompt: "Extract active accent & motion timing tokens",
        chips: ["39 vars", "dark scheme", "ready"],
      },
    },
    cards: [
      { id: "beams", index: "01", title: "Animated Signal Beams Hub" },
      { id: "palette", index: "02", title: "Live ⌘K Fuzzy Command Launcher" },
      { id: "orbit", index: "03", title: "Orbiting Constellation" },
      { id: "prompt", index: "04", title: "Morphing AI Prompt Bar" },
    ],
  },
  "zh-CN": {
    title: "⌘K 命令面板与流光拓扑连线",
    controlsAria: "流光连线控制台",
    speedLabel: "流光速度",
    speeds: { slow: "慢速", normal: "标准", fast: "快速" },
    accentLabel: "强调色",
    accentNames: {
      "#38BDF8": "天穹蓝",
      "#34D399": "翡翠绿",
      "#A78BFA": "电光紫",
    },
    copyCode: "复制代码",
    copied: "已复制",
    showCode: "源码",
    hideCode: "收起",
    coreLabel: "AI 核心",
    nodes: {
      spec: "Spec",
      tokens: "Tokens",
      code: "Code",
      cursor: "Cursor",
      claude: "Claude",
      web: "Web",
    },
    searchPlaceholder: "输入命令关键字...",
    noResults: "未找到匹配命令",
    executedPrefix: "已执行",
    groups: {
      navigation: "导航",
      actions: "操作",
      tokens: "令牌",
    },
    commands: [
      { id: "navHome", group: "navigation", label: "返回首页", shortcut: "G H" },
      { id: "navGallery", group: "navigation", label: "打开风格图库", shortcut: "G S" },
      { id: "actCopy", group: "actions", label: "复制代码片段", shortcut: "⌘ C" },
      { id: "actReplay", group: "actions", label: "重播脉冲动画", shortcut: "⌘ R" },
      { id: "actDrawer", group: "actions", label: "展开代码抽屉", shortcut: "⌘ D" },
      { id: "tokColors", group: "tokens", label: "检查色彩令牌", shortcut: "T C" },
      { id: "tokExport", group: "tokens", label: "导出 CSS 变量", shortcut: "T E" },
    ],
    pause: "暂停",
    resume: "继续",
    innerRing: "内环",
    outerRing: "外环",
    satellites: {
      cpu: "核心引擎",
      layers: "设计令牌",
      sparkles: "智能体",
      terminal: "命令行",
      palette: "主题配色",
      globe: "边缘节点",
      zap: "流式通道",
    },
    promptPlaceholder: "输入 AI 指令调整令牌...",
    sendLabel: "执行指令",
    thinkingLabel: "思考中",
    readyLabel: "已完成",
    outputToggle: "结果",
    presets: {
      refactor: {
        label: "重构",
        prompt: "将流光连线 SVG 轨道提取为共享变量",
        chips: ["3 条路径", "CSS 变量", "0 错误"],
      },
      audit: {
        label: "审计",
        prompt: "检查 ⌘K 面板键盘焦点与 ARIA 语义",
        chips: ["AA 对比度", "焦点合规", "ARIA 就绪"],
      },
      tokens: {
        label: "令牌",
        prompt: "提取当前强调色与动效时长令牌",
        chips: ["39 个变量", "暗色模式", "可导出"],
      },
    },
    cards: [
      { id: "beams", index: "01", title: "流光拓扑连线枢纽" },
      { id: "palette", index: "02", title: "可交互 ⌘K 模糊命令面板" },
      { id: "orbit", index: "03", title: "反向双轨旋转星群" },
      { id: "prompt", index: "04", title: "发光变形 AI 输入栏" },
    ],
  },
  "zh-TW": {
    title: "⌘K 命令面板與流光拓撲連線",
    controlsAria: "流光連線控制台",
    speedLabel: "流光速度",
    speeds: { slow: "慢速", normal: "標準", fast: "快速" },
    accentLabel: "強調色",
    accentNames: {
      "#38BDF8": "天穹藍",
      "#34D399": "翡翠綠",
      "#A78BFA": "電光紫",
    },
    copyCode: "複製程式碼",
    copied: "已複製",
    showCode: "原始碼",
    hideCode: "收合",
    coreLabel: "AI 核心",
    nodes: {
      spec: "Spec",
      tokens: "Tokens",
      code: "Code",
      cursor: "Cursor",
      claude: "Claude",
      web: "Web",
    },
    searchPlaceholder: "輸入命令關鍵字...",
    noResults: "找不到符合命令",
    executedPrefix: "已執行",
    groups: {
      navigation: "導覽",
      actions: "操作",
      tokens: "權杖",
    },
    commands: [
      { id: "navHome", group: "navigation", label: "返回首頁", shortcut: "G H" },
      { id: "navGallery", group: "navigation", label: "開啟風格圖庫", shortcut: "G S" },
      { id: "actCopy", group: "actions", label: "複製程式碼片段", shortcut: "⌘ C" },
      { id: "actReplay", group: "actions", label: "重播脈衝動畫", shortcut: "⌘ R" },
      { id: "actDrawer", group: "actions", label: "展開原始碼抽屜", shortcut: "⌘ D" },
      { id: "tokColors", group: "tokens", label: "檢視色彩權杖", shortcut: "T C" },
      { id: "tokExport", group: "tokens", label: "匯出 CSS 變數", shortcut: "T E" },
    ],
    pause: "暫停",
    resume: "繼續",
    innerRing: "內環",
    outerRing: "外環",
    satellites: {
      cpu: "核心引擎",
      layers: "設計權杖",
      sparkles: "智慧體",
      terminal: "命令列",
      palette: "主題配色",
      globe: "邊緣節點",
      zap: "串流通道",
    },
    promptPlaceholder: "輸入 AI 指令調整權杖...",
    sendLabel: "執行指令",
    thinkingLabel: "思考中",
    readyLabel: "已完成",
    outputToggle: "結果",
    presets: {
      refactor: {
        label: "重構",
        prompt: "將流光連線 SVG 軌道抽離為共用變數",
        chips: ["3 條路徑", "CSS 變數", "0 錯誤"],
      },
      audit: {
        label: "稽核",
        prompt: "檢查 ⌘K 面板鍵盤焦點與 ARIA 語意",
        chips: ["AA 對比度", "焦點合規", "ARIA 就緒"],
      },
      tokens: {
        label: "權杖",
        prompt: "擷取目前強調色與動態時長權杖",
        chips: ["39 個變數", "暗色模式", "可匯出"],
      },
    },
    cards: [
      { id: "beams", index: "01", title: "流光拓撲連線樞紐" },
      { id: "palette", index: "02", title: "可互動 ⌘K 模糊命令面板" },
      { id: "orbit", index: "03", title: "反向雙軌旋轉星群" },
      { id: "prompt", index: "04", title: "發光變形 AI 輸入欄" },
    ],
  },
  ja: {
    title: "⌘K コマンド＆シグナルビーム",
    controlsAria: "シグナルビーム操作バー",
    speedLabel: "ビーム速度",
    speeds: { slow: "低速", normal: "標準", fast: "高速" },
    accentLabel: "アクセント",
    accentNames: {
      "#38BDF8": "スカイ",
      "#34D399": "エメラルド",
      "#A78BFA": "バイオレット",
    },
    copyCode: "コピー",
    copied: "コピー済",
    showCode: "コード",
    hideCode: "閉じる",
    coreLabel: "AI コア",
    nodes: {
      spec: "Spec",
      tokens: "Tokens",
      code: "Code",
      cursor: "Cursor",
      claude: "Claude",
      web: "Web",
    },
    searchPlaceholder: "コマンドを検索...",
    noResults: "一致するコマンドがありません",
    executedPrefix: "実行完了",
    groups: {
      navigation: "ナビゲーション",
      actions: "アクション",
      tokens: "トークン",
    },
    commands: [
      { id: "navHome", group: "navigation", label: "ホームへ移動", shortcut: "G H" },
      { id: "navGallery", group: "navigation", label: "ギャラリーを開く", shortcut: "G S" },
      { id: "actCopy", group: "actions", label: "スニペットをコピー", shortcut: "⌘ C" },
      { id: "actReplay", group: "actions", label: "パルスを再生", shortcut: "⌘ R" },
      { id: "actDrawer", group: "actions", label: "コード表示切替", shortcut: "⌘ D" },
      { id: "tokColors", group: "tokens", label: "カラートークン確認", shortcut: "T C" },
      { id: "tokExport", group: "tokens", label: "CSS変数書出し", shortcut: "T E" },
    ],
    pause: "一時停止",
    resume: "再開",
    innerRing: "内周",
    outerRing: "外周",
    satellites: {
      cpu: "エンジン",
      layers: "トークン",
      sparkles: "エージェント",
      terminal: "CLI",
      palette: "テーマ",
      globe: "エッジ",
      zap: "ストリーム",
    },
    promptPlaceholder: "AIにトークン調整を依頼...",
    sendLabel: "実行",
    thinkingLabel: "思考中",
    readyLabel: "完了",
    outputToggle: "出力",
    presets: {
      refactor: {
        label: "最適化",
        prompt: "SVGビーム軌道を共通変数へ整理",
        chips: ["3 経路", "CSS変数", "エラー 0"],
      },
      audit: {
        label: "監査",
        prompt: "⌘K キーボード操作とARIAを検証",
        chips: ["AA コントラスト", "フォーカス正常", "ARIA 有効"],
      },
      tokens: {
        label: "トークン",
        prompt: "現在のアクセントと速度変数を抽出",
        chips: ["39 変数", "ダーク対応", "出力可能"],
      },
    },
    cards: [
      { id: "beams", index: "01", title: "シグナルビーム接続ハブ" },
      { id: "palette", index: "02", title: "ライブ ⌘K ファジー検索" },
      { id: "orbit", index: "03", title: "逆回転オービット星座" },
      { id: "prompt", index: "04", title: "変形 AI プロンプトバー" },
    ],
  },
  ko: {
    title: "⌘K 커맨드 팔레트 & 시그널 빔",
    controlsAria: "시그널 빔 컨트롤 바",
    speedLabel: "빔 속도",
    speeds: { slow: "느림", normal: "보통", fast: "빠름" },
    accentLabel: "강조색",
    accentNames: {
      "#38BDF8": "스카이",
      "#34D399": "에메랄드",
      "#A78BFA": "바이올렛",
    },
    copyCode: "코드 복사",
    copied: "복사됨",
    showCode: "코드",
    hideCode: "숨기기",
    coreLabel: "AI 코어",
    nodes: {
      spec: "Spec",
      tokens: "Tokens",
      code: "Code",
      cursor: "Cursor",
      claude: "Claude",
      web: "Web",
    },
    searchPlaceholder: "명령어 검색...",
    noResults: "일치하는 명령어 없음",
    executedPrefix: "실행됨",
    groups: {
      navigation: "이동",
      actions: "액션",
      tokens: "토큰",
    },
    commands: [
      { id: "navHome", group: "navigation", label: "홈으로 이동", shortcut: "G H" },
      { id: "navGallery", group: "navigation", label: "스타일 갤러리 열기", shortcut: "G S" },
      { id: "actCopy", group: "actions", label: "스니펫 복사", shortcut: "⌘ C" },
      { id: "actReplay", group: "actions", label: "펄스 다시 재생", shortcut: "⌘ R" },
      { id: "actDrawer", group: "actions", label: "코드 서랍 토글", shortcut: "⌘ D" },
      { id: "tokColors", group: "tokens", label: "컬러 토큰 검사", shortcut: "T C" },
      { id: "tokExport", group: "tokens", label: "CSS 변수 내보내기", shortcut: "T E" },
    ],
    pause: "일시정지",
    resume: "재개",
    innerRing: "내궤도",
    outerRing: "외궤도",
    satellites: {
      cpu: "엔진",
      layers: "토큰",
      sparkles: "에이전트",
      terminal: "CLI",
      palette: "테마",
      globe: "엣지",
      zap: "스트림",
    },
    promptPlaceholder: "AI에게 토큰 조정 요청...",
    sendLabel: "실행",
    thinkingLabel: "처리 중",
    readyLabel: "완료",
    outputToggle: "결과",
    presets: {
      refactor: {
        label: "리팩터",
        prompt: "SVG 빔 레일을 공통 토큰으로 분리",
        chips: ["3개 경로", "CSS 변수", "오류 0"],
      },
      audit: {
        label: "감사",
        prompt: "⌘K 키보드 포커스 및 ARIA 점검",
        chips: ["AA 대비", "포커스 정상", "ARIA 유효"],
      },
      tokens: {
        label: "토큰",
        prompt: "현재 강조색 및 모션 토큰 추출",
        chips: ["39개 변수", "다크 모드", "준비됨"],
      },
    },
    cards: [
      { id: "beams", index: "01", title: "애니메이션 시그널 빔 허브" },
      { id: "palette", index: "02", title: "라이브 ⌘K 퍼지 런처" },
      { id: "orbit", index: "03", title: "역회전 궤도 별자리" },
      { id: "prompt", index: "04", title: "모핑 AI 프롬프트 바" },
    ],
  },
  es: {
    title: "Paleta de Comandos y Haces de Señal",
    controlsAria: "Controles de haces de señal",
    speedLabel: "Velocidad",
    speeds: { slow: "Lento", normal: "Normal", fast: "Rápido" },
    accentLabel: "Acento",
    accentNames: {
      "#38BDF8": "Cielo",
      "#34D399": "Esmeralda",
      "#A78BFA": "Violeta",
    },
    copyCode: "Copiar",
    copied: "Copiado",
    showCode: "Código",
    hideCode: "Ocultar",
    coreLabel: "Núcleo IA",
    nodes: {
      spec: "Spec",
      tokens: "Tokens",
      code: "Code",
      cursor: "Cursor",
      claude: "Claude",
      web: "Web",
    },
    searchPlaceholder: "Buscar comando...",
    noResults: "Sin coincidencias",
    executedPrefix: "Ejecutado",
    groups: {
      navigation: "Navegación",
      actions: "Acciones",
      tokens: "Tokens",
    },
    commands: [
      { id: "navHome", group: "navigation", label: "Ir al inicio", shortcut: "G H" },
      { id: "navGallery", group: "navigation", label: "Abrir galería", shortcut: "G S" },
      { id: "actCopy", group: "actions", label: "Copiar código", shortcut: "⌘ C" },
      { id: "actReplay", group: "actions", label: "Repetir pulso", shortcut: "⌘ R" },
      { id: "actDrawer", group: "actions", label: "Alternar panel", shortcut: "⌘ D" },
      { id: "tokColors", group: "tokens", label: "Ver tokens de color", shortcut: "T C" },
      { id: "tokExport", group: "tokens", label: "Exportar variables CSS", shortcut: "T E" },
    ],
    pause: "Pausar",
    resume: "Reanudar",
    innerRing: "INTERIOR",
    outerRing: "EXTERIOR",
    satellites: {
      cpu: "Motor",
      layers: "Tokens",
      sparkles: "Agentes",
      terminal: "CLI",
      palette: "Temas",
      globe: "Red",
      zap: "Flujo",
    },
    promptPlaceholder: "Pide ajustar tokens...",
    sendLabel: "Enviar",
    thinkingLabel: "Pensando",
    readyLabel: "Listo",
    outputToggle: "Salida",
    presets: {
      refactor: {
        label: "Refactor",
        prompt: "Extraer rutas SVG a variables compartidas",
        chips: ["3 rutas", "vars CSS", "0 errores"],
      },
      audit: {
        label: "Auditoría",
        prompt: "Revisar foco teclado ⌘K y ARIA",
        chips: ["contraste AA", "foco OK", "ARIA válido"],
      },
      tokens: {
        label: "Tokens",
        prompt: "Exportar acento y tiempos actuales",
        chips: ["39 vars", "modo oscuro", "listo"],
      },
    },
    cards: [
      { id: "beams", index: "01", title: "Hub de haces de señal" },
      { id: "palette", index: "02", title: "Lanzador difuso ⌘K en vivo" },
      { id: "orbit", index: "03", title: "Constelación orbital" },
      { id: "prompt", index: "04", title: "Barra de prompt IA morfológica" },
    ],
  },
  fr: {
    title: "Palette de Commandes & Faisceaux",
    controlsAria: "Contrôles des faisceaux",
    speedLabel: "Vitesse",
    speeds: { slow: "Lent", normal: "Normal", fast: "Rapide" },
    accentLabel: "Accent",
    accentNames: {
      "#38BDF8": "Ciel",
      "#34D399": "Émeraude",
      "#A78BFA": "Violet",
    },
    copyCode: "Copier",
    copied: "Copié",
    showCode: "Code",
    hideCode: "Masquer",
    coreLabel: "Cœur IA",
    nodes: {
      spec: "Spec",
      tokens: "Tokens",
      code: "Code",
      cursor: "Cursor",
      claude: "Claude",
      web: "Web",
    },
    searchPlaceholder: "Rechercher une commande...",
    noResults: "Aucun résultat",
    executedPrefix: "Exécuté",
    groups: {
      navigation: "Navigation",
      actions: "Actions",
      tokens: "Jetons",
    },
    commands: [
      { id: "navHome", group: "navigation", label: "Aller à l'accueil", shortcut: "G H" },
      { id: "navGallery", group: "navigation", label: "Ouvrir la galerie", shortcut: "G S" },
      { id: "actCopy", group: "actions", label: "Copier l'extrait", shortcut: "⌘ C" },
      { id: "actReplay", group: "actions", label: "Rejouer le flux", shortcut: "⌘ R" },
      { id: "actDrawer", group: "actions", label: "Ouvrir le code", shortcut: "⌘ D" },
      { id: "tokColors", group: "tokens", label: "Voir les couleurs", shortcut: "T C" },
      { id: "tokExport", group: "tokens", label: "Exporter en CSS", shortcut: "T E" },
    ],
    pause: "Pause",
    resume: "Reprendre",
    innerRing: "INTERNE",
    outerRing: "EXTERNE",
    satellites: {
      cpu: "Moteur",
      layers: "Jetons",
      sparkles: "Agents",
      terminal: "CLI",
      palette: "Thèmes",
      globe: "Réseau",
      zap: "Flux",
    },
    promptPlaceholder: "Demander à l'IA d'ajuster...",
    sendLabel: "Exécuter",
    thinkingLabel: "Analyse",
    readyLabel: "Prêt",
    outputToggle: "Sortie",
    presets: {
      refactor: {
        label: "Refactor",
        prompt: "Factoriser les rails SVG en jetons",
        chips: ["3 trajets", "vars CSS", "0 erreur"],
      },
      audit: {
        label: "Audit",
        prompt: "Vérifier le focus ⌘K et ARIA",
        chips: ["contraste AA", "focus OK", "ARIA valide"],
      },
      tokens: {
        label: "Jetons",
        prompt: "Extraire l'accent et les durées",
        chips: ["39 vars", "sombre", "prêt"],
      },
    },
    cards: [
      { id: "beams", index: "01", title: "Hub de faisceaux lumineux" },
      { id: "palette", index: "02", title: "Lanceur flou ⌘K en direct" },
      { id: "orbit", index: "03", title: "Constellation orbitale" },
      { id: "prompt", index: "04", title: "Barre de prompt IA morphing" },
    ],
  },
  de: {
    title: "Befehlspalette & Signalstrahlen",
    controlsAria: "Signalstrahl-Steuerung",
    speedLabel: "Tempo",
    speeds: { slow: "Langsam", normal: "Normal", fast: "Schnell" },
    accentLabel: "Akzent",
    accentNames: {
      "#38BDF8": "Sky",
      "#34D399": "Smaragd",
      "#A78BFA": "Violett",
    },
    copyCode: "Kopieren",
    copied: "Kopiert",
    showCode: "Code",
    hideCode: "Schließen",
    coreLabel: "KI-Kern",
    nodes: {
      spec: "Spec",
      tokens: "Tokens",
      code: "Code",
      cursor: "Cursor",
      claude: "Claude",
      web: "Web",
    },
    searchPlaceholder: "Befehl suchen...",
    noResults: "Kein Treffer",
    executedPrefix: "Ausgeführt",
    groups: {
      navigation: "Navigation",
      actions: "Aktionen",
      tokens: "Tokens",
    },
    commands: [
      { id: "navHome", group: "navigation", label: "Zur Startseite", shortcut: "G H" },
      { id: "navGallery", group: "navigation", label: "Galerie öffnen", shortcut: "G S" },
      { id: "actCopy", group: "actions", label: "Snippet kopieren", shortcut: "⌘ C" },
      { id: "actReplay", group: "actions", label: "Puls abspielen", shortcut: "⌘ R" },
      { id: "actDrawer", group: "actions", label: "Code umschalten", shortcut: "⌘ D" },
      { id: "tokColors", group: "tokens", label: "Farbtokens prüfen", shortcut: "T C" },
      { id: "tokExport", group: "tokens", label: "CSS exportieren", shortcut: "T E" },
    ],
    pause: "Pause",
    resume: "Weiter",
    innerRing: "INNEN",
    outerRing: "AUSSEN",
    satellites: {
      cpu: "Engine",
      layers: "Tokens",
      sparkles: "Agenten",
      terminal: "CLI",
      palette: "Themes",
      globe: "Edge",
      zap: "Stream",
    },
    promptPlaceholder: "KI nach Tokens fragen...",
    sendLabel: "Starten",
    thinkingLabel: "Rechnet",
    readyLabel: "Bereit",
    outputToggle: "Ausgabe",
    presets: {
      refactor: {
        label: "Refactor",
        prompt: "SVG-Strahlen auf gemeinsame Tokens umstellen",
        chips: ["3 Pfade", "CSS-Vars", "0 Fehler"],
      },
      audit: {
        label: "Audit",
        prompt: "⌘K-Tastaturfokus und ARIA prüfen",
        chips: ["AA-Kontrast", "Fokus OK", "ARIA gültig"],
      },
      tokens: {
        label: "Tokens",
        prompt: "Aktive Akzent- & Zeit-Tokens extrahieren",
        chips: ["39 Vars", "Dark Mode", "bereit"],
      },
    },
    cards: [
      { id: "beams", index: "01", title: "Animierter Signalstrahl-Hub" },
      { id: "palette", index: "02", title: "Live-⌘K-Befehlsstarter" },
      { id: "orbit", index: "03", title: "Umlaufende Konstellation" },
      { id: "prompt", index: "04", title: "Morphende KI-Eingabeleiste" },
    ],
  },
};
