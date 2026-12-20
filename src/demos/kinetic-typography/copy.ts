import type { LocalizedRecord } from "@/i18n/config";

export type KineticCardId = "cipher" | "splitFlap" | "wordSlot" | "torch";

export type SpeedKey = "slow" | "normal" | "fast";

export type AccentHex = "#38BDF8" | "#FBBF24" | "#CCFF00";

export interface KineticCardCopy {
  id: KineticCardId;
  index: string;
  title: string;
}

export interface KineticTypographyCopy {
  title: string;
  controlsAria: string;
  replayAll: string;
  speedLabel: string;
  speeds: Record<SpeedKey, string>;
  accentLabel: string;
  accentNames: Record<AccentHex, string>;
  copyCode: string;
  copied: string;
  showCode: string;
  hideCode: string;
  replay: string;
  play: string;
  pause: string;
  next: string;
  reset: string;
  autoSweep: string;
  slotPrefix: string;
  slotSuffix: string;
  slotWords: [string, string, string, string];
  torchWord: string;
  cipherPresets: [string, string, string];
  cards: [KineticCardCopy, KineticCardCopy, KineticCardCopy, KineticCardCopy];
}

export const KINETIC_TYPOGRAPHY_COPY: LocalizedRecord<KineticTypographyCopy> = {
  en: {
    title: "Kinetic Text & Split-Flap Kit",
    controlsAria: "Kinetic typography lab controls",
    replayAll: "Replay All",
    speedLabel: "Speed",
    speeds: { slow: "Slow", normal: "Normal", fast: "Fast" },
    accentLabel: "Accent",
    accentNames: {
      "#38BDF8": "Cyan",
      "#FBBF24": "Amber",
      "#CCFF00": "Volt",
    },
    copyCode: "Copy Code",
    copied: "Copied",
    showCode: "Code",
    hideCode: "Hide",
    replay: "Replay",
    play: "Play",
    pause: "Pause",
    next: "Step",
    reset: "Reset",
    autoSweep: "Auto",
    slotPrefix: "Craft",
    slotSuffix: "interfaces",
    slotWords: ["kinetic", "tactile", "razor-sharp", "memorable"],
    torchWord: "KINETIC",
    cipherPresets: ["DESIGN CODEX", "SIGNAL LOCK", "SHIP FASTER"],
    cards: [
      { id: "cipher", index: "01", title: "Cipher Scramble Decode" },
      { id: "splitFlap", index: "02", title: "Solari Split-Flap & Odometer" },
      { id: "wordSlot", index: "03", title: "Spring Word-Slot Cycler" },
      { id: "torch", index: "04", title: "Cursor Torch Chromatic Text" },
    ],
  },
  "zh-CN": {
    title: "动态字效与机械翻牌文字集",
    controlsAria: "动态字效实验室控制台",
    replayAll: "全部重播",
    speedLabel: "速度",
    speeds: { slow: "慢速", normal: "标准", fast: "快速" },
    accentLabel: "强调色",
    accentNames: {
      "#38BDF8": "电光青",
      "#FBBF24": "琥珀黄",
      "#CCFF00": "伏特绿",
    },
    copyCode: "复制代码",
    copied: "已复制",
    showCode: "源码",
    hideCode: "收起",
    replay: "重播",
    play: "播放",
    pause: "暂停",
    next: "切换",
    reset: "归零",
    autoSweep: "自动",
    slotPrefix: "打造",
    slotSuffix: "界面体验",
    slotWords: ["灵动", "细腻", "锋利", "难忘"],
    torchWord: "KINETIC",
    cipherPresets: ["DESIGN CODEX", "SIGNAL LOCK", "SHIP FASTER"],
    cards: [
      { id: "cipher", index: "01", title: "密文乱码解码" },
      { id: "splitFlap", index: "02", title: "Solari 机械翻牌与里程表" },
      { id: "wordSlot", index: "03", title: "弹性词槽轮播" },
      { id: "torch", index: "04", title: "光标聚光色散文字" },
    ],
  },
  "zh-TW": {
    title: "動態字效與機械翻牌文字集",
    controlsAria: "動態字效實驗室控制台",
    replayAll: "全部重播",
    speedLabel: "速度",
    speeds: { slow: "慢速", normal: "標準", fast: "快速" },
    accentLabel: "強調色",
    accentNames: {
      "#38BDF8": "電光青",
      "#FBBF24": "琥珀黃",
      "#CCFF00": "伏特綠",
    },
    copyCode: "複製程式碼",
    copied: "已複製",
    showCode: "原始碼",
    hideCode: "收合",
    replay: "重播",
    play: "播放",
    pause: "暫停",
    next: "切換",
    reset: "歸零",
    autoSweep: "自動",
    slotPrefix: "打造",
    slotSuffix: "介面體驗",
    slotWords: ["靈動", "細膩", "俐落", "難忘"],
    torchWord: "KINETIC",
    cipherPresets: ["DESIGN CODEX", "SIGNAL LOCK", "SHIP FASTER"],
    cards: [
      { id: "cipher", index: "01", title: "密文亂碼解碼" },
      { id: "splitFlap", index: "02", title: "Solari 機械翻牌與里程表" },
      { id: "wordSlot", index: "03", title: "彈性詞槽輪播" },
      { id: "torch", index: "04", title: "游標聚光色散文字" },
    ],
  },
  ja: {
    title: "キネティック文字＆フラップキット",
    controlsAria: "キネティック文字ラボ操作バー",
    replayAll: "すべて再生",
    speedLabel: "速度",
    speeds: { slow: "低速", normal: "標準", fast: "高速" },
    accentLabel: "アクセント",
    accentNames: {
      "#38BDF8": "シアン",
      "#FBBF24": "アンバー",
      "#CCFF00": "ボルト",
    },
    copyCode: "コピー",
    copied: "コピー済",
    showCode: "コード",
    hideCode: "閉じる",
    replay: "再生",
    play: "再生",
    pause: "停止",
    next: "次へ",
    reset: "初期化",
    autoSweep: "自動",
    slotPrefix: "創る",
    slotSuffix: "UI体験",
    slotWords: ["躍動的な", "繊細な", "鋭利な", "記憶に残る"],
    torchWord: "KINETIC",
    cipherPresets: ["DESIGN CODEX", "SIGNAL LOCK", "SHIP FASTER"],
    cards: [
      { id: "cipher", index: "01", title: "暗号スクランブル復号" },
      { id: "splitFlap", index: "02", title: "ソラーリ式フラップ＆オドメーター" },
      { id: "wordSlot", index: "03", title: "バネ式ワードスロット" },
      { id: "torch", index: "04", title: "カーソルトーチ色収差文字" },
    ],
  },
  ko: {
    title: "키네틱 텍스트 & 플립보드 키트",
    controlsAria: "키네틱 타이포그래피 컨트롤",
    replayAll: "전체 재생",
    speedLabel: "속도",
    speeds: { slow: "느림", normal: "보통", fast: "빠름" },
    accentLabel: "강조색",
    accentNames: {
      "#38BDF8": "시안",
      "#FBBF24": "앰버",
      "#CCFF00": "볼트",
    },
    copyCode: "코드 복사",
    copied: "복사됨",
    showCode: "코드",
    hideCode: "숨기기",
    replay: "재생",
    play: "재생",
    pause: "일시정지",
    next: "다음",
    reset: "초기화",
    autoSweep: "자동",
    slotPrefix: "만드는",
    slotSuffix: "인터페이스",
    slotWords: ["역동적인", "정교한", "날카로운", "선명한"],
    torchWord: "KINETIC",
    cipherPresets: ["DESIGN CODEX", "SIGNAL LOCK", "SHIP FASTER"],
    cards: [
      { id: "cipher", index: "01", title: "암호 스크램블 디코드" },
      { id: "splitFlap", index: "02", title: "솔라리 플립보드 & 오도미터" },
      { id: "wordSlot", index: "03", title: "스프링 단어 슬롯 순환" },
      { id: "torch", index: "04", title: "커서 토치 크로마틱 텍스트" },
    ],
  },
  es: {
    title: "Texto Cinético y Solapa Dividida",
    controlsAria: "Controles de tipografía cinética",
    replayAll: "Repetir todo",
    speedLabel: "Velocidad",
    speeds: { slow: "Lento", normal: "Normal", fast: "Rápido" },
    accentLabel: "Acento",
    accentNames: {
      "#38BDF8": "Cian",
      "#FBBF24": "Ámbar",
      "#CCFF00": "Voltio",
    },
    copyCode: "Copiar",
    copied: "Copiado",
    showCode: "Código",
    hideCode: "Ocultar",
    replay: "Repetir",
    play: "Reproducir",
    pause: "Pausar",
    next: "Paso",
    reset: "Reiniciar",
    autoSweep: "Auto",
    slotPrefix: "Crea",
    slotSuffix: "interfaces",
    slotWords: ["cinéticas", "táctiles", "precisas", "memorables"],
    torchWord: "KINETIC",
    cipherPresets: ["DESIGN CODEX", "SIGNAL LOCK", "SHIP FASTER"],
    cards: [
      { id: "cipher", index: "01", title: "Decodificación cifrada" },
      { id: "splitFlap", index: "02", title: "Panel Solari y odómetro" },
      { id: "wordSlot", index: "03", title: "Selector elástico de palabras" },
      { id: "torch", index: "04", title: "Texto cromático con reflector" },
    ],
  },
  fr: {
    title: "Typographie Cinétique & Volets",
    controlsAria: "Contrôles de typographie cinétique",
    replayAll: "Tout rejouer",
    speedLabel: "Vitesse",
    speeds: { slow: "Lent", normal: "Normal", fast: "Rapide" },
    accentLabel: "Accent",
    accentNames: {
      "#38BDF8": "Cyan",
      "#FBBF24": "Ambre",
      "#CCFF00": "Volt",
    },
    copyCode: "Copier",
    copied: "Copié",
    showCode: "Code",
    hideCode: "Masquer",
    replay: "Rejouer",
    play: "Lire",
    pause: "Pause",
    next: "Suivant",
    reset: "Zéro",
    autoSweep: "Auto",
    slotPrefix: "Créez",
    slotSuffix: "interfaces",
    slotWords: ["cinétiques", "tactiles", "nettes", "mémorables"],
    torchWord: "KINETIC",
    cipherPresets: ["DESIGN CODEX", "SIGNAL LOCK", "SHIP FASTER"],
    cards: [
      { id: "cipher", index: "01", title: "Déchiffrement aléatoire" },
      { id: "splitFlap", index: "02", title: "Volets Solari & odomètre" },
      { id: "wordSlot", index: "03", title: "Carrousel lexical à ressort" },
      { id: "torch", index: "04", title: "Texte chromatique projecteur" },
    ],
  },
  de: {
    title: "Kinetische Typo & Fallblatt-Kit",
    controlsAria: "Steuerung für kinetische Typografie",
    replayAll: "Alle abspielen",
    speedLabel: "Tempo",
    speeds: { slow: "Langsam", normal: "Normal", fast: "Schnell" },
    accentLabel: "Akzent",
    accentNames: {
      "#38BDF8": "Cyan",
      "#FBBF24": "Amber",
      "#CCFF00": "Volt",
    },
    copyCode: "Kopieren",
    copied: "Kopiert",
    showCode: "Code",
    hideCode: "Schließen",
    replay: "Replay",
    play: "Start",
    pause: "Pause",
    next: "Schritt",
    reset: "Reset",
    autoSweep: "Auto",
    slotPrefix: "Bau",
    slotSuffix: "Interfaces",
    slotWords: ["kinetische", "taktile", "präzise", "markante"],
    torchWord: "KINETIC",
    cipherPresets: ["DESIGN CODEX", "SIGNAL LOCK", "SHIP FASTER"],
    cards: [
      { id: "cipher", index: "01", title: "Cipher-Scramble-Decoder" },
      { id: "splitFlap", index: "02", title: "Solari-Fallblatt & Odometer" },
      { id: "wordSlot", index: "03", title: "Feder-Wortwechsler" },
      { id: "torch", index: "04", title: "Cursor-Lichtkegel-Text" },
    ],
  },
};
