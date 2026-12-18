import type { LocalizedRecord } from "@/i18n/config";

export type DropProductId = "icons" | "synth" | "zine";
export type LicenseTierId = "indie" | "studio";

export interface NeoBrutalistCopy {
  navLinks: [string, string, string];
  navCta: string;
  sticker: string;
  headline: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  simTitle: string;
  dropLabel: string;
  tierLabel: string;
  grossLabel: string;
  payoutLabel: string;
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
  bentoTitle: string;
  cards: [
    { badge: string; stat: string; title: string; desc: string; bg: "yellow" | "mint" | "white" },
    { badge: string; stat: string; title: string; desc: string; bg: "yellow" | "mint" | "white" },
    { badge: string; stat: string; title: string; desc: string; bg: "yellow" | "mint" | "white" },
  ];
  closingTitle: string;
  closingCta: string;
  footer: string;
}

export const NEO_BRUTALIST_COPY: LocalizedRecord<NeoBrutalistCopy> = {
  en: {
    navLinks: ["Drops", "Calculator", "Manifesto"],
    navCta: "Start Selling",
    sticker: "95% CREATOR PAYOUT",
    headline: "SHIP DIGITAL DROPS WITH ZERO BLUR.",
    subtitle:
      "Exposed 2px ink borders, punchy Sunburst Yellow & Signal Mint blocks, and hard offset shadows that press down like mechanical keys.",
    primaryCta: "Launch Your Store",
    secondaryCta: "Explore Drops",
    simTitle: "INSTANT PAYOUT SIMULATOR",
    dropLabel: "SELECT DIGITAL DROP",
    tierLabel: "LICENSE TIER",
    grossLabel: "CHECKOUT PRICE",
    payoutLabel: "YOU KEEP (95%)",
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
    bentoTitle: "Why makers ditch blurry SaaS templates.",
    cards: [
      {
        badge: "ZERO BLUR",
        stat: "4px 4px 0",
        title: "Hard Ink Offset Shadows",
        desc: "Every interactive control shifts +2px on click—tactile feedback you immediately feel.",
        bg: "yellow",
      },
      {
        badge: "INSTANT",
        stat: "95%",
        title: "Creator-First Economics",
        desc: "Transparent ledger breakdown with instant settlement across 140+ currencies.",
        bg: "mint",
      },
      {
        badge: "AAA CONTRAST",
        stat: "2px",
        title: "Unambiguous Structure",
        desc: "Stark #111111 ink lines frame archival cream cards with unmistakable visual energy.",
        bg: "white",
      },
    ],
    closingTitle: "READY TO MAKE SOMETHING UNMISTAKABLE?",
    closingCta: "Open Kraftwerk Drop",
    footer: "Fictional neo-brutalist showcase for Design Codex (neo-brutalist).",
  },
  "zh-CN": {
    navLinks: ["精选发售", "收益模拟", "设计宣言"],
    navCta: "立即开店",
    sticker: "95% 创作者分成",
    headline: "告别朦胧模糊，用硬核撞色卖爆数字作品。",
    subtitle:
      "锐利 2px 纯黑描边、亮黄与薄荷绿大色块碰撞、零模糊硬投影与实体按键下沉反馈——专为独立创作者市集与潮流活动打造。",
    primaryCta: "发布你的作品",
    secondaryCta: "浏览热门发售",
    simTitle: "实时收益计算器",
    dropLabel: "选择数字商品",
    tierLabel: "授权版本",
    grossLabel: "买家结账金额",
    payoutLabel: "创作者实得 (95%)",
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
        assets: "180 组硬件采样的工程与音色包",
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
        badge: "高对比",
        stat: "2px",
        title: "一眼难忘的海报构图",
        desc: "#111111 黑框线框住奶白与明黄大色块，在信息流里瞬间脱颖而出。",
        bg: "white",
      },
    ],
    closingTitle: "准备好打造辨识度拉满的潮流页面了吗？",
    closingCta: "开启 Kraftwerk 发售",
    footer: "Design Codex 原创虚构新野兽派潮流展示页（neo-brutalist 规范实现）。",
  },
  "zh-TW": {
    navLinks: ["精選發售", "收益模擬", "設計宣言"],
    navCta: "立即開店",
    sticker: "95% 創作者分潤",
    headline: "告別朦朧模糊，用硬核撞色賣爆數位作品。",
    subtitle:
      "銳利 2px 純黑描邊、亮黃與薄荷綠大色塊碰撞、零模糊硬陰影與實體按鍵下沉回饋——專為獨立創作者市集與潮流活動打造。",
    primaryCta: "發布你的作品",
    secondaryCta: "瀏覽熱門發售",
    simTitle: "即時收益計算器",
    dropLabel: "選擇數位商品",
    tierLabel: "授權版本",
    grossLabel: "買家結帳金額",
    payoutLabel: "創作者實得 (95%)",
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
        badge: "高對比",
        stat: "2px",
        title: "一眼難忘的海報構圖",
        desc: "#111111 黑框線鎖住奶白與明黃大色塊，在資訊流裡瞬間跳出。",
        bg: "white",
      },
    ],
    closingTitle: "準備好打造辨識度滿點的潮流頁面了嗎？",
    closingCta: "開啟 Kraftwerk 發售",
    footer: "Design Codex 原創虛構新野獸派潮流展示頁（neo-brutalist 規範實作）。",
  },
  ja: {
    navLinks: ["ドロップ", "収益試算", "マニフェスト"],
    navCta: "出品する",
    sticker: "95% クリエイター還元",
    headline: "ぼかしゼロでデジタル作品を売ろう。",
    subtitle:
      "くっきりとした 2px 黒枠線、サンバーストイエロー＆ミントの大胆な配色、押し心地のあるハードシャドウ。",
    primaryCta: "ストアを開設",
    secondaryCta: "ドロップを見る",
    simTitle: "リアルタイム収益シミュレーター",
    dropLabel: "デジタル商品を選択",
    tierLabel: "ライセンス",
    grossLabel: "販売価格",
    payoutLabel: "手取り額 (95%)",
    buyDropCta: "購入ボタンを試す",
    purchasedCta: "カートに追加完了!",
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
        badge: "高コントラスト",
        stat: "2px",
        title: "記憶に残るポスター構成",
        desc: "#111111 の太線が紙面のような情報ブロックを力強く整理。",
        bg: "white",
      },
    ],
    closingTitle: "埋もれないデジタルストアを作ろう。",
    closingCta: "Kraftwerk を開く",
    footer: "Design Codex 向け架空ネオブルータリズム展示（neo-brutalist）。",
  },
  ko: {
    navLinks: ["드롭", "수익 계산기", "매니페스토"],
    navCta: "판매 시작",
    sticker: "95% 크리에이터 정산",
    headline: "흐릿함 없이 디지털 에셋을 판매하세요.",
    subtitle:
      "선명한 2px 잉크 외곽선, 옐로우와 민트 컬러 블록, 누르면 물리적으로 들어가는 하드 오프셋 섀도.",
    primaryCta: "스토어 열기",
    secondaryCta: "인기 드롭 보기",
    simTitle: "즉시 정산 시뮬레이터",
    dropLabel: "디지털 드롭 선택",
    tierLabel: "라이선스 등급",
    grossLabel: "결제 금액",
    payoutLabel: "창작자 실수령 (95%)",
    buyDropCta: "버튼 클릭감 테스트",
    purchasedCta: "장바구니에 담김!",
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
        desc: "140개 이상의 통화로 수수료 없이 깔끔하게 정산됩니다.",
        bg: "mint",
      },
      {
        badge: "고대비",
        stat: "2px",
        title: "단번에 시선을 사로잡는 구조",
        desc: "#111111 잉크 테두리가 포스터 같은 리듬을 만들어 줍니다.",
        bg: "white",
      },
    ],
    closingTitle: "분명한 개성을 지닌 스토어를 시작할까요?",
    closingCta: "Kraftwerk 시작하기",
    footer: "Design Codex용 가상 네오 브루탈리즘 쇼케이스 (neo-brutalist).",
  },
  es: {
    navLinks: ["Lanzamientos", "Calculadora", "Manifiesto"],
    navCta: "Vender ya",
    sticker: "95% PARA EL CREADOR",
    headline: "VENDE PRODUCTOS DIGITALES SIN DIFUMINADOS.",
    subtitle:
      "Bordes de tinta de 2px, bloques amarillo solar y menta señal con sombras sólidas de pulsación mecánica.",
    primaryCta: "Abrir tienda",
    secondaryCta: "Ver packs",
    simTitle: "SIMULADOR DE INGRESOS",
    dropLabel: "ELIGE UN PRODUCTO",
    tierLabel: "LICENCIA",
    grossLabel: "PRECIO DE VENTA",
    payoutLabel: "GANAS (95%)",
    buyDropCta: "PROBAR BOTÓN TÁCTIL",
    purchasedCta: "¡AÑADIDO!",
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
        badge: "CONTRASTE AAA",
        stat: "2px",
        title: "Estructura de cartel",
        desc: "Contornos #111111 sobre crema de archivo con personalidad inconfundible.",
        bg: "white",
      },
    ],
    closingTitle: "¿LISTO PARA CREAR ALGO INCONFUNDIBLE?",
    closingCta: "Abrir Kraftwerk",
    footer: "Showcase neobrutalista ficticio para Design Codex (neo-brutalist).",
  },
  fr: {
    navLinks: ["Drops", "Calculateur", "Manifeste"],
    navCta: "Vendre",
    sticker: "95% POUR LE CRÉATEUR",
    headline: "VENDEZ VOS CRÉATIONS SANS FLOU SUPERFLU.",
    subtitle:
      "Contours d'encre nets de 2px, aplats jaune soleil et menthe signal, et ombres portées franches à effet mécanique.",
    primaryCta: "Lancer sa boutique",
    secondaryCta: "Explorer",
    simTitle: "SIMULATEUR DE REVENUS",
    dropLabel: "CHOISIR UN PACK",
    tierLabel: "LICENCE",
    grossLabel: "PRIX CLIENT",
    payoutLabel: "VOUS GARDEZ (95%)",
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
        badge: "CONTRASTE AAA",
        stat: "2px",
        title: "Lisibilité d'affiche suisse",
        desc: "Traits #111111 affirmés sur papier crème pour une signature visuelle forte.",
        bg: "white",
      },
    ],
    closingTitle: "PRÊT À SORTIR DU LOT ?",
    closingCta: "Ouvrir Kraftwerk",
    footer: "Vitrine néo-brutaliste fictive pour Design Codex (neo-brutalist).",
  },
  de: {
    navLinks: ["Drops", "Rechner", "Manifest"],
    navCta: "Loslegen",
    sticker: "95% FÜR CREATOR",
    headline: "VERKAUFE DIGITALE DROPS OHNE WEICHZEICHNER.",
    subtitle:
      "Harte 2px-Konturen, Sonnengelb & Signalmint und scharfe Offset-Schatten mit mechanischem Klickgefühl.",
    primaryCta: "Shop starten",
    secondaryCta: "Drops ansehen",
    simTitle: "AUSZAHLUNGS-SIMULATOR",
    dropLabel: "DIGITALES PRODUKT",
    tierLabel: "LIZENZ",
    grossLabel: "VERKAUFSPREIS",
    payoutLabel: "DEIN ANTEIL (95%)",
    buyDropCta: "KLICK-EFFEKT TESTEN",
    purchasedCta: "IM WARENKORB!",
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
        badge: "AAA-KONTRAST",
        stat: "2px",
        title: "Unverwechselbare Plakat-Logik",
        desc: "Scharfe #111111-Linien geben cremefarbenen Karten sofortige Präsenz.",
        bg: "white",
      },
    ],
    closingTitle: "BEREIT FÜR ETWAS UNVERWECHSELBARES?",
    closingCta: "Kraftwerk öffnen",
    footer: "Fiktiver Neo-Brutalismus-Showcase für Design Codex (neo-brutalist).",
  },
};
