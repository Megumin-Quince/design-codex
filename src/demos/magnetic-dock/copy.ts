import type { LocalizedRecord } from "@/i18n/config";

export type PhysicsPreset = "crisp" | "bouncy" | "viscous";
export type DockAccentHex = "#38BDF8" | "#A78BFA" | "#CCFF00" | "#FBBF24";
export type IslandState = "idle" | "audio" | "timer" | "sync";
export type MagneticCardId =
  | "gaussian-dock"
  | "dynamic-island"
  | "magnetic-buttons"
  | "radial-menu";

export interface MagneticDockCopy {
  title: string;
  controlsAria: string;
  physicsLabel: string;
  presets: Record<PhysicsPreset, string>;
  accentLabel: string;
  accentNames: Record<DockAccentHex, string>;
  copyCode: string;
  copied: string;
  copyAriaPrefix: string;
  codeToggle: string;
  cards: {
    gaussianDock: {
      index: string;
      title: string;
      navAria: string;
      activeLabel: string;
      apps: [string, string, string, string, string, string, string];
    };
    dynamicIsland: {
      index: string;
      title: string;
      modesAria: string;
      modes: Record<IslandState, string>;
      idleStatus: string;
      audioTrack: string;
      audioArtist: string;
      timerLabel: string;
      timerStart: string;
      timerPause: string;
      timerReset: string;
      syncLabel: string;
      syncDone: string;
      syncRestart: string;
    };
    magneticButtons: {
      index: string;
      title: string;
      primary: string;
      outline: string;
      iconAria: string;
      clicksLabel: string;
    };
    radialMenu: {
      index: string;
      title: string;
      triggerOpenAria: string;
      triggerCloseAria: string;
      lastActionLabel: string;
      idleAction: string;
      actions: [string, string, string, string, string];
    };
  };
}

export const MAGNETIC_DOCK_COPY: LocalizedRecord<MagneticDockCopy> = {
  en: {
    title: "Magnetic Dock & Radial Menus",
    controlsAria: "Magnetic dock physics controls",
    physicsLabel: "Physics",
    presets: {
      crisp: "Crisp",
      bouncy: "Bouncy",
      viscous: "Viscous",
    },
    accentLabel: "Accent",
    accentNames: {
      "#38BDF8": "Cyan",
      "#A78BFA": "Violet",
      "#CCFF00": "Volt",
      "#FBBF24": "Amber",
    },
    copyCode: "Copy Code",
    copied: "Copied",
    copyAriaPrefix: "Copy HTML and CSS for",
    codeToggle: "HTML / CSS",
    cards: {
      gaussianDock: {
        index: "01",
        title: "Gaussian Magnification Dock",
        navAria: "Interactive magnification dock",
        activeLabel: "Active",
        apps: [
          "Explore",
          "Code",
          "Terminal",
          "Layers",
          "Music",
          "Messages",
          "Settings",
        ],
      },
      dynamicIsland: {
        index: "02",
        title: "Morphing Dynamic Island",
        modesAria: "Dynamic Island states",
        modes: {
          idle: "Idle",
          audio: "Audio",
          timer: "Timer",
          sync: "Sync",
        },
        idleStatus: "Ready",
        audioTrack: "Midnight Pulse",
        audioArtist: "Synth FM",
        timerLabel: "Focus",
        timerStart: "Start timer",
        timerPause: "Pause timer",
        timerReset: "Reset timer",
        syncLabel: "Cloud Sync",
        syncDone: "Synced",
        syncRestart: "Restart sync",
      },
      magneticButtons: {
        index: "03",
        title: "Magnetic Pull Buttons",
        primary: "Launch",
        outline: "Inspect",
        iconAria: "Open magnetic link",
        clicksLabel: "pulses",
      },
      radialMenu: {
        index: "04",
        title: "Orbital Radial Quick Menu",
        triggerOpenAria: "Open radial menu",
        triggerCloseAria: "Close radial menu",
        lastActionLabel: "Selected",
        idleAction: "None",
        actions: ["Search", "Share", "Bookmark", "Layers", "Boost"],
      },
    },
  },
  "zh-CN": {
    title: "磁吸浮动程序坞与径向菜单",
    controlsAria: "磁吸程序坞物理控制栏",
    physicsLabel: "物理",
    presets: {
      crisp: "清脆",
      bouncy: "弹跳",
      viscous: "粘滞",
    },
    accentLabel: "强调色",
    accentNames: {
      "#38BDF8": "青蓝",
      "#A78BFA": "幻紫",
      "#CCFF00": "电光绿",
      "#FBBF24": "琥珀",
    },
    copyCode: "复制代码",
    copied: "已复制",
    copyAriaPrefix: "复制 HTML 与 CSS：",
    codeToggle: "HTML / CSS",
    cards: {
      gaussianDock: {
        index: "01",
        title: "高斯放大浮动程序坞",
        navAria: "高斯放大程序坞",
        activeLabel: "当前",
        apps: ["探索", "代码", "终端", "图层", "音乐", "消息", "设置"],
      },
      dynamicIsland: {
        index: "02",
        title: "四态流体变形灵动岛",
        modesAria: "灵动岛状态切换",
        modes: {
          idle: "待机",
          audio: "音频",
          timer: "计时",
          sync: "同步",
        },
        idleStatus: "就绪",
        audioTrack: "午夜脉冲",
        audioArtist: "Synth FM",
        timerLabel: "专注",
        timerStart: "开始计时",
        timerPause: "暂停计时",
        timerReset: "重置计时",
        syncLabel: "云端同步",
        syncDone: "已完成",
        syncRestart: "重新同步",
      },
      magneticButtons: {
        index: "03",
        title: "磁吸弹性牵引按钮",
        primary: "立即启动",
        outline: "检视节点",
        iconAria: "打开磁吸快捷图标",
        clicksLabel: "次触发",
      },
      radialMenu: {
        index: "04",
        title: "轨道径向快捷菜单",
        triggerOpenAria: "展开径向菜单",
        triggerCloseAria: "收起径向菜单",
        lastActionLabel: "当前动作",
        idleAction: "未选择",
        actions: ["搜索", "分享", "收藏", "图层", "加速"],
      },
    },
  },
  "zh-TW": {
    title: "磁吸浮動程式塢與徑向選單",
    controlsAria: "磁吸程式塢物理控制列",
    physicsLabel: "物理",
    presets: {
      crisp: "俐落",
      bouncy: "彈跳",
      viscous: "黏滯",
    },
    accentLabel: "強調色",
    accentNames: {
      "#38BDF8": "青藍",
      "#A78BFA": "幻紫",
      "#CCFF00": "電光綠",
      "#FBBF24": "琥珀",
    },
    copyCode: "複製程式碼",
    copied: "已複製",
    copyAriaPrefix: "複製 HTML 與 CSS：",
    codeToggle: "HTML / CSS",
    cards: {
      gaussianDock: {
        index: "01",
        title: "高斯放大浮動程式塢",
        navAria: "高斯放大程式塢",
        activeLabel: "目前",
        apps: ["探索", "程式", "終端", "圖層", "音樂", "訊息", "設定"],
      },
      dynamicIsland: {
        index: "02",
        title: "四態流體變形動態島",
        modesAria: "動態島狀態切換",
        modes: {
          idle: "待機",
          audio: "音訊",
          timer: "計時",
          sync: "同步",
        },
        idleStatus: "就緒",
        audioTrack: "午夜脈動",
        audioArtist: "Synth FM",
        timerLabel: "專注",
        timerStart: "開始計時",
        timerPause: "暫停計時",
        timerReset: "重設計時",
        syncLabel: "雲端同步",
        syncDone: "已完成",
        syncRestart: "重新同步",
      },
      magneticButtons: {
        index: "03",
        title: "磁吸彈性牽引按鈕",
        primary: "立即啟動",
        outline: "檢視節點",
        iconAria: "開啟磁吸快捷圖示",
        clicksLabel: "次觸發",
      },
      radialMenu: {
        index: "04",
        title: "軌道徑向快捷選單",
        triggerOpenAria: "展開徑向選單",
        triggerCloseAria: "收合徑向選單",
        lastActionLabel: "目前動作",
        idleAction: "未選擇",
        actions: ["搜尋", "分享", "收藏", "圖層", "加速"],
      },
    },
  },
  ja: {
    title: "マグネティック・ドック＆ラジアルメニュー",
    controlsAria: "物理プリセット制御バー",
    physicsLabel: "物理",
    presets: {
      crisp: "キレ",
      bouncy: "弾む",
      viscous: "粘性",
    },
    accentLabel: "アクセント",
    accentNames: {
      "#38BDF8": "シアン",
      "#A78BFA": "バイオレット",
      "#CCFF00": "ボルト",
      "#FBBF24": "アンバー",
    },
    copyCode: "コードコピー",
    copied: "コピー済",
    copyAriaPrefix: "HTML/CSSをコピー：",
    codeToggle: "HTML / CSS",
    cards: {
      gaussianDock: {
        index: "01",
        title: "ガウス拡大ドック",
        navAria: "ガウス拡大ドック",
        activeLabel: "起動中",
        apps: ["探索", "コード", "端末", "レイヤー", "音楽", "連絡", "設定"],
      },
      dynamicIsland: {
        index: "02",
        title: "変形ダイナミックアイランド",
        modesAria: "アイランド状態切替",
        modes: {
          idle: "待機",
          audio: "波形",
          timer: "計測",
          sync: "同期",
        },
        idleStatus: "待機中",
        audioTrack: "Midnight Pulse",
        audioArtist: "Synth FM",
        timerLabel: "集中",
        timerStart: "開始",
        timerPause: "一時停止",
        timerReset: "リセット",
        syncLabel: "クラウド同期",
        syncDone: "完了",
        syncRestart: "再同期",
      },
      magneticButtons: {
        index: "03",
        title: "マグネティック追従ボタン",
        primary: "起動する",
        outline: "詳細表示",
        iconAria: "リンクを開く",
        clicksLabel: "回操作",
      },
      radialMenu: {
        index: "04",
        title: "オービタルラジアルメニュー",
        triggerOpenAria: "ラジアルメニューを開く",
        triggerCloseAria: "ラジアルメニューを閉じる",
        lastActionLabel: "選択",
        idleAction: "なし",
        actions: ["検索", "共有", "保存", "レイヤー", "高速"],
      },
    },
  },
  ko: {
    title: "마그네틱 독 & 방사형 메뉴",
    controlsAria: "마그네틱 독 물리 제어 바",
    physicsLabel: "물리",
    presets: {
      crisp: "민첩",
      bouncy: "탄성",
      viscous: "점성",
    },
    accentLabel: "액센트",
    accentNames: {
      "#38BDF8": "시안",
      "#A78BFA": "바이올렛",
      "#CCFF00": "볼트",
      "#FBBF24": "앰버",
    },
    copyCode: "코드 복사",
    copied: "복사됨",
    copyAriaPrefix: "HTML 및 CSS 복사:",
    codeToggle: "HTML / CSS",
    cards: {
      gaussianDock: {
        index: "01",
        title: "가우시안 확대 플로팅 독",
        navAria: "가우시안 확대 독",
        activeLabel: "활성",
        apps: ["탐색", "코드", "터미널", "레이어", "음악", "메시지", "설정"],
      },
      dynamicIsland: {
        index: "02",
        title: "변형 다이내믹 아일랜드",
        modesAria: "다이내믹 아일랜드 상태",
        modes: {
          idle: "대기",
          audio: "오디오",
          timer: "타이머",
          sync: "동기화",
        },
        idleStatus: "준비",
        audioTrack: "Midnight Pulse",
        audioArtist: "Synth FM",
        timerLabel: "집중",
        timerStart: "타이머 시작",
        timerPause: "일시정지",
        timerReset: "초기화",
        syncLabel: "클라우드 동기화",
        syncDone: "완료",
        syncRestart: "다시 동기화",
      },
      magneticButtons: {
        index: "03",
        title: "마그네틱 당김 버튼",
        primary: "실행",
        outline: "검사",
        iconAria: "마그네틱 링크 열기",
        clicksLabel: "회 클릭",
      },
      radialMenu: {
        index: "04",
        title: "오비탈 방사형 퀵 메뉴",
        triggerOpenAria: "방사형 메뉴 열기",
        triggerCloseAria: "방사형 메뉴 닫기",
        lastActionLabel: "선택됨",
        idleAction: "없음",
        actions: ["검색", "공유", "북마크", "레이어", "부스트"],
      },
    },
  },
  es: {
    title: "Dock Magnético y Menús Radiales",
    controlsAria: "Controles de física del dock",
    physicsLabel: "Física",
    presets: {
      crisp: "Rápida",
      bouncy: "Elástica",
      viscous: "Viscosa",
    },
    accentLabel: "Acento",
    accentNames: {
      "#38BDF8": "Cian",
      "#A78BFA": "Violeta",
      "#CCFF00": "Volt",
      "#FBBF24": "Ámbar",
    },
    copyCode: "Copiar código",
    copied: "Copiado",
    copyAriaPrefix: "Copiar HTML y CSS de",
    codeToggle: "HTML / CSS",
    cards: {
      gaussianDock: {
        index: "01",
        title: "Dock de ampliación gaussiana",
        navAria: "Dock interactivo de ampliación",
        activeLabel: "Activo",
        apps: [
          "Explorar",
          "Código",
          "Terminal",
          "Capas",
          "Música",
          "Mensajes",
          "Ajustes",
        ],
      },
      dynamicIsland: {
        index: "02",
        title: "Dynamic Island adaptable",
        modesAria: "Estados de Dynamic Island",
        modes: {
          idle: "Reposo",
          audio: "Audio",
          timer: "Timer",
          sync: "Sync",
        },
        idleStatus: "Listo",
        audioTrack: "Midnight Pulse",
        audioArtist: "Synth FM",
        timerLabel: "Foco",
        timerStart: "Iniciar",
        timerPause: "Pausar",
        timerReset: "Reiniciar",
        syncLabel: "Sincronizando",
        syncDone: "Sincronizado",
        syncRestart: "Reiniciar sync",
      },
      magneticButtons: {
        index: "03",
        title: "Botones de arrastre magnético",
        primary: "Lanzar",
        outline: "Explorar",
        iconAria: "Abrir enlace magnético",
        clicksLabel: "pulsos",
      },
      radialMenu: {
        index: "04",
        title: "Menú radial orbital",
        triggerOpenAria: "Abrir menú radial",
        triggerCloseAria: "Cerrar menú radial",
        lastActionLabel: "Acción",
        idleAction: "Ninguna",
        actions: ["Buscar", "Compartir", "Guardar", "Capas", "Impulsar"],
      },
    },
  },
  fr: {
    title: "Dock Magnétique et Menus Radiaux",
    controlsAria: "Contrôles physiques du dock",
    physicsLabel: "Physique",
    presets: {
      crisp: "Vif",
      bouncy: "Rebond",
      viscous: "Visqueux",
    },
    accentLabel: "Accent",
    accentNames: {
      "#38BDF8": "Cyan",
      "#A78BFA": "Violet",
      "#CCFF00": "Volt",
      "#FBBF24": "Ambre",
    },
    copyCode: "Copier le code",
    copied: "Copié",
    copyAriaPrefix: "Copier HTML et CSS pour",
    codeToggle: "HTML / CSS",
    cards: {
      gaussianDock: {
        index: "01",
        title: "Dock à grossissement gaussien",
        navAria: "Dock interactif à grossissement",
        activeLabel: "Actif",
        apps: [
          "Explorer",
          "Code",
          "Terminal",
          "Calques",
          "Musique",
          "Messages",
          "Réglages",
        ],
      },
      dynamicIsland: {
        index: "02",
        title: "Dynamic Island fluide",
        modesAria: "États de Dynamic Island",
        modes: {
          idle: "Repos",
          audio: "Audio",
          timer: "Minuteur",
          sync: "Sync",
        },
        idleStatus: "Prêt",
        audioTrack: "Midnight Pulse",
        audioArtist: "Synth FM",
        timerLabel: "Focus",
        timerStart: "Démarrer",
        timerPause: "Pause",
        timerReset: "Réinit.",
        syncLabel: "Synchro Cloud",
        syncDone: "Synchronisé",
        syncRestart: "Relancer",
      },
      magneticButtons: {
        index: "03",
        title: "Boutons magnétiques tactiles",
        primary: "Lancer",
        outline: "Inspecter",
        iconAria: "Ouvrir le lien magnétique",
        clicksLabel: "clics",
      },
      radialMenu: {
        index: "04",
        title: "Menu radial orbital rapide",
        triggerOpenAria: "Ouvrir le menu radial",
        triggerCloseAria: "Fermer le menu radial",
        lastActionLabel: "Choix",
        idleAction: "Aucun",
        actions: ["Chercher", "Partager", "Favori", "Calques", "Boost"],
      },
    },
  },
  de: {
    title: "Magnetisches Dock & Radial-Menüs",
    controlsAria: "Physik-Steuerleiste für Dock",
    physicsLabel: "Physik",
    presets: {
      crisp: "Direkt",
      bouncy: "Federnd",
      viscous: "Viskos",
    },
    accentLabel: "Akzent",
    accentNames: {
      "#38BDF8": "Cyan",
      "#A78BFA": "Violett",
      "#CCFF00": "Volt",
      "#FBBF24": "Bernstein",
    },
    copyCode: "Code kopieren",
    copied: "Kopiert",
    copyAriaPrefix: "HTML und CSS kopieren für",
    codeToggle: "HTML / CSS",
    cards: {
      gaussianDock: {
        index: "01",
        title: "Gauß-Vergrößerungsdock",
        navAria: "Interaktives Vergrößerungsdock",
        activeLabel: "Aktiv",
        apps: [
          "Entdecken",
          "Code",
          "Terminal",
          "Ebenen",
          "Musik",
          "Nachrichten",
          "Optionen",
        ],
      },
      dynamicIsland: {
        index: "02",
        title: "Morphing Dynamic Island",
        modesAria: "Dynamic-Island-Zustände",
        modes: {
          idle: "Ruhe",
          audio: "Audio",
          timer: "Timer",
          sync: "Sync",
        },
        idleStatus: "Bereit",
        audioTrack: "Midnight Pulse",
        audioArtist: "Synth FM",
        timerLabel: "Fokus",
        timerStart: "Starten",
        timerPause: "Pausieren",
        timerReset: "Reset",
        syncLabel: "Cloud-Sync",
        syncDone: "Synchron",
        syncRestart: "Neu starten",
      },
      magneticButtons: {
        index: "03",
        title: "Magnetische Pull-Buttons",
        primary: "Starten",
        outline: "Prüfen",
        iconAria: "Magnetischen Link öffnen",
        clicksLabel: "Impulse",
      },
      radialMenu: {
        index: "04",
        title: "Orbitales Radial-Menü",
        triggerOpenAria: "Radial-Menü öffnen",
        triggerCloseAria: "Radial-Menü schließen",
        lastActionLabel: "Aktion",
        idleAction: "Keine",
        actions: ["Suche", "Teilen", "Merken", "Ebenen", "Boost"],
      },
    },
  },
};
