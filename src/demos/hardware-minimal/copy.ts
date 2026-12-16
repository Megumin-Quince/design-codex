import type { LocalizedRecord, LocalizedText } from "@/i18n/config";

export interface HardwareDemoCopy {
  navLinks: string[];
  buy: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  orderCta: string;
  exploreLink: string;
  finishLabel: string;
  bentoEyebrow: string;
  bentoTitle: string;
  cards: { stat: string; unit: string; title: string; desc: string }[];
  specsTitle: string;
  specs: [string, string][];
  closingTitle: string;
  closingDesc: string;
  closingCta: string;
  footer: string;
}

export const FINISH_LABELS: Record<string, LocalizedText> = {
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
    navLinks: ["Overview", "Acoustics", "Specs"],
    buy: "Order",
    eyebrow: "AURA S1 STUDIO",
    headline: "Pure acoustic precision.",
    subtitle:
      "Machined aerospace aluminum and custom 40mm beryllium transducers tuned for zero-coloration reference listening.",
    orderCta: "Order from $549",
    exploreLink: "Explore acoustics",
    finishLabel: "Finish",
    bentoEyebrow: "ENGINEERED TO THE MICRON",
    bentoTitle: "Every component serves silence.",
    cards: [
      {
        stat: "40 mm",
        unit: "Beryllium Dynamic Driver",
        title: "Reference clarity at any volume.",
        desc: "Ultra-stiff diaphragm geometry suppresses breakup modes past 44 kHz.",
      },
      {
        stat: "48 hr",
        unit: "Lossless USB-C & Spatial",
        title: "Built for uninterrupted sessions.",
        desc: "Dual-cell power architecture delivers a full studio week on a single charge.",
      },
      {
        stat: "-42 dB",
        unit: "Hybrid Adaptive Isolation",
        title: "Quiet without cabin pressure.",
        desc: "Six-microphone array samples ambient noise 48,000 times per second to preserve natural stage depth.",
      },
    ],
    specsTitle: "Technical Specifications",
    specs: [
      ["Transducer", "40 mm pure beryllium dynamic, neodymium N52 magnet"],
      ["Frequency Response", "5 Hz – 44,000 Hz (wired lossless)"],
      ["Total Harmonic Distortion", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["Materials", "CNC-milled 6061 aluminum, memory-foam acoustic cushions"],
      ["Connectivity", "USB-C 24-bit/192 kHz, Bluetooth 5.4 lossless codec"],
      ["Weight", "312 g without cable"],
    ],
    closingTitle: "Hear the mix as it left the room.",
    closingDesc:
      "Ships with balanced 4.4 mm studio cable and machined travel case.",
    closingCta: "Reserve Aura S1",
    footer:
      "Fictional reference hardware showcase for Design Codex (hardware-minimal).",
  },
  "zh-CN": {
    navLinks: ["概览", "声学架构", "技术规格"],
    buy: "选购",
    eyebrow: "AURA S1 监听系列",
    headline: "纯粹的声学精度。",
    subtitle:
      "航空级 CNC 精加工铝合金腔体，搭载定制 40mm 铍振膜动圈单元，只为呈现零音染的参考级听感。",
    orderCta: "立即预订 ¥3,999 起",
    exploreLink: "了解声学工程",
    finishLabel: "机身外观",
    bentoEyebrow: "微米级精密工程",
    bentoTitle: "每一处结构，只为服务纯粹声音。",
    cards: [
      {
        stat: "40 mm",
        unit: "纯铍振膜动圈单元",
        title: "全频段通透解析力。",
        desc: "高刚性轻量化振膜结构，将分割震动抑制至 44 kHz 以上。",
      },
      {
        stat: "48 hr",
        unit: "USB-C 无损与空间音频",
        title: "支撑全天候连续创作。",
        desc: "双电芯低功耗架构，单次充电即可满足整周混音工作。",
      },
      {
        stat: "-42 dB",
        unit: "混合自适应声学降噪",
        title: "深邃安静，毫无耳压感。",
        desc: "六麦克风阵列每秒采样环境声 48,000 次，完整保留自然声场深度。",
      },
    ],
    specsTitle: "技术规格",
    specs: [
      ["换能器单元", "40 mm 纯铍振膜动圈，N52 钕磁体驱动"],
      ["频响范围", "5 Hz – 44,000 Hz（有线无损模式）"],
      ["总谐波失真", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["机身材质", "CNC 6061 航空铝材，声学记忆棉耳罩"],
      ["连接接口", "USB-C 24-bit/192 kHz 直连，蓝牙 5.4 无损传输"],
      ["机身重量", "312 g（不含线缆）"],
    ],
    closingTitle: "听见作品离开录音室时的真实原貌。",
    closingDesc: "随附 4.4 mm 平衡监听线材与一体成型收纳盒。",
    closingCta: "预订 Aura S1",
    footer: "Design Codex 原创虚构硬件展示页（hardware-minimal 规范实现）。",
  },
  "zh-TW": {
    navLinks: ["概覽", "聲學架構", "技術規格"],
    buy: "選購",
    eyebrow: "AURA S1 監聽系列",
    headline: "純粹的聲學精度。",
    subtitle:
      "航太級 CNC 精加工鋁合金腔體，搭載客製化 40mm 鈹振膜動圈單體，只為呈現零音染的參考級聽感。",
    orderCta: "立即預訂 NT$17,900 起",
    exploreLink: "探索聲學工程",
    finishLabel: "機身外觀",
    bentoEyebrow: "微米級精密工程",
    bentoTitle: "每一處結構，只為服務純粹聲音。",
    cards: [
      {
        stat: "40 mm",
        unit: "純鈹振膜動圈單體",
        title: "全頻段通透解析力。",
        desc: "高剛性輕量化振膜結構，將分割震動抑制至 44 kHz 以上。",
      },
      {
        stat: "48 hr",
        unit: "USB-C 無損與空間音訊",
        title: "支撐全天候連續創作。",
        desc: "雙電芯低功耗架構，單次充電即可滿足整週混音工作。",
      },
      {
        stat: "-42 dB",
        unit: "混合自適應聲學降噪",
        title: "深邃安靜，毫無耳壓感。",
        desc: "六麥克風陣列每秒取樣環境音 48,000 次，完整保留自然音場深度。",
      },
    ],
    specsTitle: "技術規格",
    specs: [
      ["換能器單體", "40 mm 純鈹振膜動圈，N52 釹磁鐵驅動"],
      ["頻率響應", "5 Hz – 44,000 Hz（有線無損模式）"],
      ["總諧波失真", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["機身材質", "CNC 6061 航太鋁材，聲學記憶棉耳罩"],
      ["連接介面", "USB-C 24-bit/192 kHz 直連，藍牙 5.4 無損傳輸"],
      ["機身重量", "312 g（不含線材）"],
    ],
    closingTitle: "聽見作品離開錄音室時的真實原貌。",
    closingDesc: "隨附 4.4 mm 平衡監聽線材與一體成型收納盒。",
    closingCta: "預訂 Aura S1",
    footer: "Design Codex 原創虛構硬體展示頁（hardware-minimal 規範實作）。",
  },
  ja: {
    navLinks: ["概要", "音響設計", "仕様"],
    buy: "注文",
    eyebrow: "AURA S1 STUDIO",
    headline: "純粋な音響精度。",
    subtitle:
      "航空宇宙グレードの削り出しアルミニウムと専用 40mm ベリリウムドライバーを採用。色付けのないリファレンス再生を実現します。",
    orderCta: "¥84,800 から注文",
    exploreLink: "音響設計を見る",
    finishLabel: "仕上げ",
    bentoEyebrow: "ミクロン単位の精密設計",
    bentoTitle: "すべての部品が静寂のために。",
    cards: [
      {
        stat: "40 mm",
        unit: "ベリリウム・ダイナミックドライバー",
        title: "どの音量でも澄んだ解像度。",
        desc: "超高剛性振動板が 44 kHz を超える帯域まで分割振動を抑制します。",
      },
      {
        stat: "48 hr",
        unit: "ロスレス USB-C & 空間オーディオ",
        title: "途切れない制作セッションへ。",
        desc: "デュアルセル電源構造により、1 回の充電でスタジオ 1 週間分の稼働を実現。",
      },
      {
        stat: "-42 dB",
        unit: "ハイブリッド適応型遮音",
        title: "圧迫感のない深い静けさ。",
        desc: "6 マイクアレイが毎秒 48,000 回周囲音をサンプリングし、自然な音場を保ちます。",
      },
    ],
    specsTitle: "技術仕様",
    specs: [
      ["ドライバー", "40 mm 純ベリリウムダイナミック、ネオジム N52 マグネット"],
      ["周波数特性", "5 Hz – 44,000 Hz（有線ロスレス）"],
      ["全高調波歪率", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["素材", "CNC 加工 6061 アルミニウム、メモリーフォーム音響イヤーパッド"],
      ["接続", "USB-C 24-bit/192 kHz、Bluetooth 5.4 ロスレスコーデック"],
      ["質量", "312 g（ケーブル除く）"],
    ],
    closingTitle: "スタジオを出た瞬間のミックスをそのままに。",
    closingDesc: "4.4 mm バランスケーブルと削り出しトラベルケースを同梱。",
    closingCta: "Aura S1 を予約",
    footer: "Design Codex 向けの架空リファレンスハードウェア展示（hardware-minimal）。",
  },
  ko: {
    navLinks: ["개요", "음향 설계", "사양"],
    buy: "주문",
    eyebrow: "AURA S1 STUDIO",
    headline: "순수한 음향 정밀도.",
    subtitle:
      "항공우주 등급 CNC 알루미늄과 맞춤형 40mm 베릴륨 트랜스듀서로 착색 없는 레퍼런스 청취를 구현합니다.",
    orderCta: "₩749,000부터 주문",
    exploreLink: "음향 공학 살펴보기",
    finishLabel: "마감",
    bentoEyebrow: "마이크론 단위의 정밀 공학",
    bentoTitle: "모든 부품이 정적을 위해 존재합니다.",
    cards: [
      {
        stat: "40 mm",
        unit: "베릴륨 다이내믹 드라이버",
        title: "어떤 볼륨에서도 선명한 해상력.",
        desc: "초고강성 진동판 구조가 44 kHz 이상까지 분할 진동을 억제합니다.",
      },
      {
        stat: "48 hr",
        unit: "무손실 USB-C 및 공간 음향",
        title: "끊김 없는 작업 세션을 위한 설계.",
        desc: "듀얼 셀 전력 아키텍처로 한 번 충전 시 스튜디오 한 주를 소화합니다.",
      },
      {
        stat: "-42 dB",
        unit: "하이브리드 적응형 노이즈 차단",
        title: "이압 없는 깊은 고요함.",
        desc: "6개 마이크 배열이 초당 48,000회 주변 소음을 샘플링해 자연스러운 공간감을 유지합니다.",
      },
    ],
    specsTitle: "기술 사양",
    specs: [
      ["트랜스듀서", "40 mm 순수 베릴륨 다이내믹, 네오디뮴 N52 자석"],
      ["주파수 응답", "5 Hz – 44,000 Hz (유선 무손실)"],
      ["총 고조파 왜곡", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["소재", "CNC 가공 6061 알루미늄, 메모리폼 음향 이어쿠션"],
      ["연결", "USB-C 24-bit/192 kHz, Bluetooth 5.4 무손실 코덱"],
      ["무게", "312 g (케이블 제외)"],
    ],
    closingTitle: "스튜디오를 떠난 그대로의 믹스를 들으세요.",
    closingDesc: "4.4 mm 밸런스 스튜디오 케이블과 전용 트래블 케이스가 포함됩니다.",
    closingCta: "Aura S1 예약하기",
    footer: "Design Codex용 가상 레퍼런스 하드웨어 쇼케이스 (hardware-minimal).",
  },
  es: {
    navLinks: ["Resumen", "Acústica", "Especificaciones"],
    buy: "Pedir",
    eyebrow: "AURA S1 STUDIO",
    headline: "Precisión acústica pura.",
    subtitle:
      "Aluminio aeroespacial mecanizado y transductores de berilio de 40 mm calibrados para una escucha de referencia sin coloración.",
    orderCta: "Pedir desde 549 $",
    exploreLink: "Explorar acústica",
    finishLabel: "Acabado",
    bentoEyebrow: "INGENIERÍA AL MICRÓN",
    bentoTitle: "Cada componente sirve al silencio.",
    cards: [
      {
        stat: "40 mm",
        unit: "Driver dinámico de berilio",
        title: "Claridad de referencia a cualquier volumen.",
        desc: "El diafragma ultrarrígido suprime modos de ruptura más allá de los 44 kHz.",
      },
      {
        stat: "48 hr",
        unit: "USB-C sin pérdida y espacial",
        title: "Diseñado para sesiones ininterrumpidas.",
        desc: "La arquitectura de doble celda ofrece una semana entera de estudio por carga.",
      },
      {
        stat: "-42 dB",
        unit: "Aislamiento adaptativo híbrido",
        title: "Silencio sin presión en cabina.",
        desc: "Seis micrófonos muestrean el ruido ambiental 48.000 veces por segundo para preservar la escena natural.",
      },
    ],
    specsTitle: "Especificaciones técnicas",
    specs: [
      ["Transductor", "Dinámico de berilio puro de 40 mm, imán de neodimio N52"],
      ["Respuesta en frecuencia", "5 Hz – 44.000 Hz (cableado sin pérdida)"],
      ["Distorsión armónica total", "< 0,04 % @ 1 kHz / 100 dB SPL"],
      ["Materiales", "Aluminio 6061 CNC, almohadillas acústicas viscoelásticas"],
      ["Conectividad", "USB-C 24-bit/192 kHz, códec sin pérdida Bluetooth 5.4"],
      ["Peso", "312 g sin cable"],
    ],
    closingTitle: "Escucha la mezcla tal como salió del estudio.",
    closingDesc:
      "Incluye cable balanceado de 4,4 mm y estuche rígido mecanizado.",
    closingCta: "Reservar Aura S1",
    footer:
      "Muestra ficticia de hardware de referencia para Design Codex (hardware-minimal).",
  },
  fr: {
    navLinks: ["Aperçu", "Acoustique", "Spécifications"],
    buy: "Commander",
    eyebrow: "AURA S1 STUDIO",
    headline: "Précision acoustique pure.",
    subtitle:
      "Aluminium aérospatial usiné et transducteurs en béryllium de 40 mm réglés pour une écoute de référence sans coloration.",
    orderCta: "Commander dès 549 €",
    exploreLink: "Explorer l'acoustique",
    finishLabel: "Finition",
    bentoEyebrow: "USINÉ AU MICRON PRÈS",
    bentoTitle: "Chaque composant sert le silence.",
    cards: [
      {
        stat: "40 mm",
        unit: "Transducteur dynamique béryllium",
        title: "Clarté de référence à tout volume.",
        desc: "La membrane ultra-rigide supprime les ruptures de cône au-delà de 44 kHz.",
      },
      {
        stat: "48 hr",
        unit: "USB-C sans perte & spatial",
        title: "Conçu pour des sessions continues.",
        desc: "L'architecture double cellule offre une semaine complète de studio sur une seule charge.",
      },
      {
        stat: "-42 dB",
        unit: "Isolation adaptative hybride",
        title: "Le calme sans pression auriculaire.",
        desc: "Six microphones analysent le bruit ambiant 48 000 fois par seconde tout en préservant la scène sonore.",
      },
    ],
    specsTitle: "Caractéristiques techniques",
    specs: [
      ["Transducteur", "Dynamique béryllium pur 40 mm, aimant néodyme N52"],
      ["Réponse en fréquence", "5 Hz – 44 000 Hz (filaire sans perte)"],
      ["Distorsion harmonique totale", "< 0,04 % à 1 kHz / 100 dB SPL"],
      ["Matériaux", "Aluminium 6061 usiné CNC, coussinets à mémoire de forme"],
      ["Connectivité", "USB-C 24 bits/192 kHz, codec sans perte Bluetooth 5.4"],
      ["Poids", "312 g sans câble"],
    ],
    closingTitle: "Entendez le mixage tel qu'il a quitté le studio.",
    closingDesc: "Livré avec câble symétrique 4,4 mm et étui de voyage usiné.",
    closingCta: "Réserver Aura S1",
    footer:
      "Vitrine matérielle fictive de référence pour Design Codex (hardware-minimal).",
  },
  de: {
    navLinks: ["Überblick", "Akustik", "Daten"],
    buy: "Bestellen",
    eyebrow: "AURA S1 STUDIO",
    headline: "Reine akustische Präzision.",
    subtitle:
      "Gefrästes Luftfahrt-Aluminium und maßgeschneiderte 40-mm-Beryllium-Treiber, abgestimmt für unverfärbtes Referenzhören.",
    orderCta: "Ab 549 € bestellen",
    exploreLink: "Akustik entdecken",
    finishLabel: "Ausführung",
    bentoEyebrow: "AUF DEN MIKROMETER GEBAUT",
    bentoTitle: "Jede Komponente dient der Stille.",
    cards: [
      {
        stat: "40 mm",
        unit: "Dynamischer Beryllium-Treiber",
        title: "Referenzklarheit bei jeder Lautstärke.",
        desc: "Die ultrasteife Membran unterdrückt Partialschwingungen bis über 44 kHz.",
      },
      {
        stat: "48 hr",
        unit: "Verlustfreies USB-C & Spatial",
        title: "Gebaut für unterbrechungsfreie Sessions.",
        desc: "Die Doppelzellen-Architektur liefert eine volle Studiowoche mit einer Ladung.",
      },
      {
        stat: "-42 dB",
        unit: "Hybride adaptive Isolation",
        title: "Ruhe ohne Druckgefühl.",
        desc: "Sechs Mikrofone messen Umgebungsgeräusche 48.000-mal pro Sekunde und bewahren die natürliche Bühne.",
      },
    ],
    specsTitle: "Technische Daten",
    specs: [
      ["Wandler", "40 mm reines Beryllium dynamisch, Neodym-N52-Magnet"],
      ["Frequenzgang", "5 Hz – 44.000 Hz (kabelgebunden verlustfrei)"],
      ["Klirrfaktor (THD)", "< 0,04 % @ 1 kHz / 100 dB SPL"],
      ["Materialien", "CNC-gefrästes 6061-Aluminium, Memory-Foam-Ohrpolster"],
      ["Konnektivität", "USB-C 24-Bit/192 kHz, Bluetooth 5.4 Lossless-Codec"],
      ["Gewicht", "312 g ohne Kabel"],
    ],
    closingTitle: "Hören Sie den Mix, wie er das Studio verließ.",
    closingDesc:
      "Inklusive symmetrischem 4,4-mm-Studiokabel und gefrästem Reise-Etui.",
    closingCta: "Aura S1 reservieren",
    footer:
      "Fiktive Referenz-Hardware-Demo für Design Codex (hardware-minimal).",
  },
};
