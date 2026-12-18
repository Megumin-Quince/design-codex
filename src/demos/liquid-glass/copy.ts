import type { LocalizedRecord } from "@/i18n/config";

export type BackdropSceneId = "alpine" | "coral" | "fjord";
export type WorkspaceTabId = "focus" | "audio" | "continuity";
export type RefractionPreset = "35" | "65" | "100";

export interface LiquidGlassCopy {
  navLinks: [string, string, string];
  downloadCta: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  sceneLabel: string;
  scenes: Record<BackdropSceneId, string>;
  shellTitle: string;
  shellStatus: string;
  workspaceTabs: Record<WorkspaceTabId, string>;
  workspaceContent: Record<
    WorkspaceTabId,
    {
      badge: string;
      title: string;
      desc: string;
      metricLabel: string;
      metricValue: string;
      subItems: [string, string, string];
    }
  >;
  controlsTitle: string;
  refractionLabel: string;
  specularToggle: string;
  dimmingToggle: string;
  bentoEyebrow: string;
  bentoTitle: string;
  cards: [
    { stat: string; unit: string; title: string; desc: string },
    { stat: string; unit: string; title: string; desc: string },
    { stat: string; unit: string; title: string; desc: string },
  ];
  closingTitle: string;
  closingDesc: string;
  closingCta: string;
  footer: string;
}

export const LIQUID_GLASS_COPY: LocalizedRecord<LiquidGlassCopy> = {
  en: {
    navLinks: ["Optical Engine", "Control Center", "Architecture"],
    downloadCta: "Download 2.6",
    eyebrow: "LUMEN OS 2.6 · OPTICAL MATERIAL SYSTEM",
    headline: "Interfaces that breathe daylight.",
    subtitle:
      "Suspended translucent glass lenses with specular inner rim highlights, concentric squircle radii, and adaptive ambient refraction.",
    sceneLabel: "Ambient Backdrop",
    scenes: {
      alpine: "Alpine Sky",
      coral: "Coral Dawn",
      fjord: "Fjord Mist",
    },
    shellTitle: "Spatial Control Deck",
    shellStatus: "OPTICAL LAYER ACTIVE",
    workspaceTabs: {
      focus: "Focus Studio",
      audio: "Spatial Audio",
      continuity: "Continuity",
    },
    workspaceContent: {
      focus: {
        badge: "CALM SESSION",
        title: "Deep Work Lens",
        desc: "Suppresses peripheral notifications while keeping live translucent typography razor-sharp over ambient orbs.",
        metricLabel: "Blur Density",
        metricValue: "28 px · 185% Sat",
        subItems: ["Calendar Dimmed", "Do Not Disturb", "Display Warmth 4800K"],
      },
      audio: {
        badge: "360° SOUNDSTAGE",
        title: "Head-Tracked Acoustic Sphere",
        desc: "Places virtual studio monitors inside physical space with zero-latency binaural phase alignment.",
        metricLabel: "Phase Latency",
        metricValue: "2.4 ms · Lossless",
        subItems: ["Directivity Wide", "Sub-Bass Lock", "Room Calibration On"],
      },
      continuity: {
        badge: "PROXIMITY HANDOFF",
        title: "Instant Glass Clipboard",
        desc: "Transfers live canvases, vectors, and audio stems across nearby displays inside a unified optical surface.",
        metricLabel: "Mesh Link",
        metricValue: "UWB · 1.8 Gbps",
        subItems: ["Studio Display Linked", "Pocket Audio Synced", "Pointer Bridge Active"],
      },
    },
    controlsTitle: "Live Lens Calibration",
    refractionLabel: "Refraction Depth",
    specularToggle: "Dynamic Specular Rim",
    dimmingToggle: "Ambient Depth Dimming",
    bentoEyebrow: "CONCENTRIC GEOMETRY",
    bentoTitle: "Every curve follows optical physics.",
    cards: [
      {
        stat: "R + P",
        unit: "Concentric Squircle Math",
        title: "Outer radius equals inner radius plus padding.",
        desc: "32px floating shells nest 24px control panes and 16px tiles with unbroken optical parallelism.",
      },
      {
        stat: "1.5 px",
        unit: "Dual Specular Rim",
        title: "Inner caustic highlights define glass thickness.",
        desc: "Top 92% white rim light paired with soft lower bounce creates crisp layering without heavy dark drop shadows.",
      },
      {
        stat: "11.4:1",
        unit: "AAA Slate Legibility",
        title: "High-contrast typography over fluid light.",
        desc: "Translucent glass tint remains >= 52% bright so deep slate ink #0B1324 stays effortless to read.",
      },
    ],
    closingTitle: "Bring spatial clarity to your next desktop product.",
    closingDesc: "Available for macOS 15+, Vision Spatial SDK, and Web GPU CSS baselines.",
    closingCta: "Get Lumen SDK 2.6",
    footer: "Fictional spatial OS showcase for Design Codex (liquid-glass).",
  },
  "zh-CN": {
    navLinks: ["光学引擎", "控制中心", "同心架构"],
    downloadCta: "下载 2.6",
    eyebrow: "LUMEN OS 2.6 · 液态光学材质系统",
    headline: "会呼吸天光的液态玻璃界面。",
    subtitle:
      "灵感源自苹果空间系统的高通透光学玻璃层：融合双层镜面内高光描边、严格同心超椭圆圆角与实时环境光折射。",
    sceneLabel: "环境光场",
    scenes: {
      alpine: "阿尔卑斯晴空",
      coral: "珊瑚破晓",
      fjord: "北欧峡湾",
    },
    shellTitle: "空间控制中枢",
    shellStatus: "光学折射已启用",
    workspaceTabs: {
      focus: "专注空间",
      audio: "空间音频",
      continuity: "跨端接力",
    },
    workspaceContent: {
      focus: {
        badge: "沉浸专注",
        title: "零干扰工作透镜",
        desc: "柔和虚化周围高光光晕，同时保持前景深石板字体与控件边缘清晰锐利。",
        metricLabel: "模糊与饱和",
        metricValue: "28 px · 185% 饱和",
        subItems: ["日程通知已折叠", "沉浸免打扰开启", "护眼色温 4800K"],
      },
      audio: {
        badge: "360° 声场",
        title: "头部追踪空间声学球",
        desc: "以超低延迟双耳声学定位，将监听音箱自然悬浮于物理空间四周。",
        metricLabel: "空间延迟",
        metricValue: "2.4 ms · 无损音频",
        subItems: ["宽声场指向", "低频驻波锁止", "房间声学已校准"],
      },
      continuity: {
        badge: "近场接力",
        title: "跨屏液态剪贴板",
        desc: "在同一套透明玻璃桌面下，随手将矢量画布、音频轨与窗口滑入相邻屏幕。",
        metricLabel: "超宽带互联",
        metricValue: "UWB · 1.8 Gbps",
        subItems: ["工作站显示器已连", "随身耳机接力中", "跨屏指针同步开启"],
      },
    },
    controlsTitle: "实时透镜校准",
    refractionLabel: "玻璃折射深度",
    specularToggle: "动态镜面内高光",
    dimmingToggle: "环境景深压暗",
    bentoEyebrow: "同心圆角几何学",
    bentoTitle: "每一条弧线都遵循光学规律。",
    cards: [
      {
        stat: "R + P",
        unit: "严格同心公式",
        title: "外圆角始终等于内圆角加上内边距。",
        desc: "32px 外壳套嵌 24px 面板与 16px 子卡片，保证多层透明叠加时视觉曲率完全平行。",
      },
      {
        stat: "1.5 px",
        unit: "双层镜面描边",
        title: "内嵌高光勾勒真实的玻璃厚度。",
        desc: "顶部 92% 亮度白光内沿搭配底部柔光折射，无需浓重黑灰阴影也能浮现立体层次。",
      },
      {
        stat: "11.4:1",
        unit: "AAA 级字体对比度",
        title: "光影流动之上文字依然锐利可读。",
        desc: "玻璃层保持 >= 52% 通透白底，确保 #0B1324 深石板文字在任意光场下清晰耐读。",
      },
    ],
    closingTitle: "把空间级通透质感带入你的下一款产品。",
    closingDesc: "提供完整的 CSS Tokens、双层描边公式与多视口交互标准。",
    closingCta: "获取 Lumen 设计套件",
    footer: "Design Codex 原创虚构空间系统展示页（liquid-glass 规范实现）。",
  },
  "zh-TW": {
    navLinks: ["光學引擎", "控制中心", "同心架構"],
    downloadCta: "下載 2.6",
    eyebrow: "LUMEN OS 2.6 · 液態光學材質系統",
    headline: "會呼吸天光的液態玻璃介面。",
    subtitle:
      "靈感源自蘋果空間系統的高通透光學玻璃層：融合雙層鏡面內高光描邊、嚴格同心超橢圓圓角與即時環境光折射。",
    sceneLabel: "環境光場",
    scenes: {
      alpine: "阿爾卑斯晴空",
      coral: "珊瑚破曉",
      fjord: "北歐峽灣",
    },
    shellTitle: "空間控制中樞",
    shellStatus: "光學折射已啟用",
    workspaceTabs: {
      focus: "專注空間",
      audio: "空間音訊",
      continuity: "跨端接力",
    },
    workspaceContent: {
      focus: {
        badge: "沉浸專注",
        title: "零干擾工作透鏡",
        desc: "柔和虛化周圍高光光暈，同時保持前景深石板字體與控制項邊緣清晰銳利。",
        metricLabel: "模糊與飽和",
        metricValue: "28 px · 185% 飽和",
        subItems: ["行事曆通知已折疊", "沉浸勿擾模式開啟", "護眼色溫 4800K"],
      },
      audio: {
        badge: "360° 聲場",
        title: "頭部追蹤空間聲學球",
        desc: "以超低延遲雙耳聲學定位，將監聽喇叭自然懸浮於物理空間四周。",
        metricLabel: "空間延遲",
        metricValue: "2.4 ms · 無損音訊",
        subItems: ["寬聲場指向", "低頻駐波鎖定", "空間聲學已校準"],
      },
      continuity: {
        badge: "近場接力",
        title: "跨螢幕液態剪貼簿",
        desc: "在同一套透明玻璃桌面下，隨手將向量畫布、音軌與視窗滑入相鄰螢幕。",
        metricLabel: "超寬頻互聯",
        metricValue: "UWB · 1.8 Gbps",
        subItems: ["工作站顯示器已連", "隨身耳機接力中", "跨螢幕游標同步開啟"],
      },
    },
    controlsTitle: "即時透鏡校準",
    refractionLabel: "玻璃折射深度",
    specularToggle: "動態鏡面內高光",
    dimmingToggle: "環境景深壓暗",
    bentoEyebrow: "同心圓角幾何學",
    bentoTitle: "每一條弧線都遵循光學規律。",
    cards: [
      {
        stat: "R + P",
        unit: "嚴格同心公式",
        title: "外圓角始終等於內圓角加上內距。",
        desc: "32px 外殼套嵌 24px 面板與 16px 子卡片，保證多層透明疊加時視覺曲率完全平行。",
      },
      {
        stat: "1.5 px",
        unit: "雙層鏡面描邊",
        title: "內嵌高光勾勒真實的玻璃厚度。",
        desc: "頂部 92% 亮度白光內沿搭配底部柔光折射，無需濃重黑灰陰影也能浮現立體層次。",
      },
      {
        stat: "11.4:1",
        unit: "AAA 級字體對比度",
        title: "光影流動之上文字依然銳利可讀。",
        desc: "玻璃層保持 >= 52% 通透白底，確保 #0B1324 深石板文字在任意光場下清晰耐讀。",
      },
    ],
    closingTitle: "把空間級通透質感帶入你的下一款產品。",
    closingDesc: "提供完整的 CSS Tokens、雙層描邊公式與多視窗互動標準。",
    closingCta: "取得 Lumen 設計套件",
    footer: "Design Codex 原創虛構空間系統展示頁（liquid-glass 規範實作）。",
  },
  ja: {
    navLinks: ["光学エンジン", "コントロール", "同心設計"],
    downloadCta: "2.6 入手",
    eyebrow: "LUMEN OS 2.6 · 光学マテリアルシステム",
    headline: "自然光を呼吸するリキッドグラス UI。",
    subtitle:
      "高い透過率を誇る光学ガラス、鏡面ハイライトの縁取り、同心スクワークル角丸、環境光に応じて変化する屈折レイヤー。",
    sceneLabel: "環境光シーン",
    scenes: {
      alpine: "アルプスの晴空",
      coral: "コーラル夜明け",
      fjord: "フィヨルド霧",
    },
    shellTitle: "空間コントロールデッキ",
    shellStatus: "光学レイヤー稼働中",
    workspaceTabs: {
      focus: "集中スタジオ",
      audio: "空間オーディオ",
      continuity: "連係・共有",
    },
    workspaceContent: {
      focus: {
        badge: "集中モード",
        title: "ディープワーク・レンズ",
        desc: "背後の光を柔らかに透過させながら、文字と操作系の視認性をくっきりと保ちます。",
        metricLabel: "ブラー密度",
        metricValue: "28 px · 彩度 185%",
        subItems: ["予定通知を抑制", "おやすみモードON", "色温度 4800K"],
      },
      audio: {
        badge: "360° 音場",
        title: "ヘッドトラッキング空間音響",
        desc: "ゼロ遅延のバイノーラル定位により、仮想モニタースピーカーを実空間に配置します。",
        metricLabel: "位相遅延",
        metricValue: "2.4 ms · ロスレス",
        subItems: ["ワイド指向性", "サブベース補正", "ルーム計測完了"],
      },
      continuity: {
        badge: "近接ハンドオフ",
        title: "シームレス・クリップボード",
        desc: "透明なガラスウィンドウ越しに、ベクター要素や音声を近くの画面へ即座に転送。",
        metricLabel: "メッシュ帯域",
        metricValue: "UWB · 1.8 Gbps",
        subItems: ["Studio Display 接続", "イヤホン自動切替", "ポインター共有中"],
      },
    },
    controlsTitle: "リアルタイム光学調整",
    refractionLabel: "屈折の深さ",
    specularToggle: "鏡面リムハイライト",
    dimmingToggle: "背景の奥行き減光",
    bentoEyebrow: "同心円角の幾何学",
    bentoTitle: "すべての曲線は光学法則に従う。",
    cards: [
      {
        stat: "R + P",
        unit: "同心スクワークル",
        title: "外側の角丸は「内側の角丸 + 余白」で算出。",
        desc: "32px シェル内に 24px パネルと 16px タイルを配置し、途切れのない平行曲率を実現。",
      },
      {
        stat: "1.5 px",
        unit: "二重スペキュラリム",
        title: "内周ハイライトがガラスの厚みを描く。",
        desc: "上縁 92% の白光ハイライトと柔らかな下縁の反射により、重い黒影なしで立体感を演出。",
      },
      {
        stat: "11.4:1",
        unit: "AAA 級文字コントラスト",
        title: "揺らめく光の上でも読みやすい文字。",
        desc: "52% 以上の高透過明度 tint により、#0B1324 の文字がどの環境光でも鮮明に保たれます。",
      },
    ],
    closingTitle: "次世代プロダクトに空間的な透明感を。",
    closingDesc: "macOS・空間 SDK・WebGPU CSS 向けの完全な設計標準一式を提供。",
    closingCta: "Lumen SDK 2.6 を取得",
    footer: "Design Codex 向け架空空間 OS ショーケース（liquid-glass）。",
  },
  ko: {
    navLinks: ["광학 엔진", "제어 센터", "동심 구조"],
    downloadCta: "2.6 다운로드",
    eyebrow: "LUMEN OS 2.6 · 광학 머티리얼 시스템",
    headline: "자연광이 숨 쉬는 리퀴드 글래스.",
    subtitle:
      "반투명 광학 유리 레이어, 이중 스페큘러 내부 림 하이라이트, 동심원 스퀘어클 곡률과 실시간 환경광 굴절을 결합했습니다.",
    sceneLabel: "환경 광원",
    scenes: {
      alpine: "알파인 스카이",
      coral: "코랄 여명",
      fjord: "피오르드 미스트",
    },
    shellTitle: "스페이셜 컨트롤 데크",
    shellStatus: "광학 레이어 활성",
    workspaceTabs: {
      focus: "포커스 스튜디오",
      audio: "공간 음향",
      continuity: "연속성",
    },
    workspaceContent: {
      focus: {
        badge: "딥 포커스",
        title: "무방해 워크 렌즈",
        desc: "주변 알림을 부드럽게 가라앉히고, 투명 유리 위 타이포그래피의 선명도를 유지합니다.",
        metricLabel: "블러 밀도",
        metricValue: "28 px · 채도 185%",
        subItems: ["캘린더 알림 축소", "방해 금지 활성", "색온도 4800K"],
      },
      audio: {
        badge: "360° 사운드스테이지",
        title: "헤드 트래킹 음향 스피어",
        desc: "초저지연 바이노럴 위상 정렬로 가상 스튜디오 모니터를 공간에 배치합니다.",
        metricLabel: "위상 지연",
        metricValue: "2.4 ms · 무손실",
        subItems: ["와이드 지향성", "서브베이스 록", "공간 보정 완료"],
      },
      continuity: {
        badge: "근접 핸드오프",
        title: "인스턴트 글래스 클립보드",
        desc: "통합 광학 표면 위에서 주변 기기 화면으로 캔버스와 오디오 스템을 즉시 전달합니다.",
        metricLabel: "메시 링크",
        metricValue: "UWB · 1.8 Gbps",
        subItems: ["스튜디오 디스플레이 연결", "이어폰 자동 전환", "포인터 브리지 활성"],
      },
    },
    controlsTitle: "실시간 렌즈 보정",
    refractionLabel: "굴절 깊이",
    specularToggle: "동적 스페큘러 림",
    dimmingToggle: "주변 심도 디밍",
    bentoEyebrow: "동심원 기하학",
    bentoTitle: "모든 곡선은 광학 물리학을 따릅니다.",
    cards: [
      {
        stat: "R + P",
        unit: "동심원 스퀘어클",
        title: "외부 반경 = 내부 반경 + 패딩.",
        desc: "32px 셸 안에 24px 카드와 16px 타일을 배치해 시각적 평행감을 유지합니다.",
      },
      {
        stat: "1.5 px",
        unit: "이중 반사 테두리",
        title: "내부 하이라이트가 유리의 두께를 만듭니다.",
        desc: "상단 92% 화이트 림과 은은한 하단 반사광으로 무거운 그림자 없이 입체감을 구현합니다.",
      },
      {
        stat: "11.4:1",
        unit: "AAA 가독성",
        title: "흐르는 빛 위에서도 선명한 텍스트.",
        desc: "유리 틴트 밝기를 52% 이상 유지해 #0B1324 슬레이트 잉크가 또렷하게 보입니다.",
      },
    ],
    closingTitle: "다음 데스크톱 제품에 공간적 명료함을 더하세요.",
    closingDesc: "완전한 CSS 토큰과 다중 뷰포트 인터랙티브 규격으로 제공됩니다.",
    closingCta: "Lumen SDK 2.6 받기",
    footer: "Design Codex용 가상 공간 OS 쇼케이스 (liquid-glass).",
  },
  es: {
    navLinks: ["Motor óptico", "Centro de control", "Arquitectura"],
    downloadCta: "Descargar 2.6",
    eyebrow: "LUMEN OS 2.6 · SISTEMA ÓPTICO",
    headline: "Interfaces que respiran luz natural.",
    subtitle:
      "Lentes de vidrio translúcido con brillos especulares interiores, radios concéntricos tipo squircle y refracción ambiental adaptativa.",
    sceneLabel: "Fondo ambiental",
    scenes: {
      alpine: "Cielo alpino",
      coral: "Alba coral",
      fjord: "Bruma nórdica",
    },
    shellTitle: "Panel espacial de control",
    shellStatus: "CAPA ÓPTICA ACTIVA",
    workspaceTabs: {
      focus: "Estudio Focus",
      audio: "Audio espacial",
      continuity: "Continuidad",
    },
    workspaceContent: {
      focus: {
        badge: "SESIÓN CALMA",
        title: "Lente de concentración",
        desc: "Atenúa distracciones periféricas manteniendo nítida la tipografía sobre el cristal translúcido.",
        metricLabel: "Densidad óptica",
        metricValue: "28 px · 185% sat.",
        subItems: ["Calendario oculto", "No molestar activo", "Temperatura 4800K"],
      },
      audio: {
        badge: "ESCENA 360°",
        title: "Esfera acústica dinámica",
        desc: "Ubica monitores virtuales en el espacio físico con alineación binaural de mínima latencia.",
        metricLabel: "Latencia de fase",
        metricValue: "2.4 ms · Sin pérdida",
        subItems: ["Amplitud estéreo", "Control subgrave", "Sala calibrada"],
      },
      continuity: {
        badge: "TRASPASO DIRECTO",
        title: "Portapapeles óptico",
        desc: "Mueve lienzos y pistas de audio entre pantallas cercanas dentro de una misma superficie vítrea.",
        metricLabel: "Enlace UWB",
        metricValue: "UWB · 1.8 Gbps",
        subItems: ["Monitor conectado", "Audio sincronizado", "Puntero compartido"],
      },
    },
    controlsTitle: "Calibración óptica en vivo",
    refractionLabel: "Profundidad de refracción",
    specularToggle: "Borde especular dinámico",
    dimmingToggle: "Atenuación ambiental",
    bentoEyebrow: "GEOMETRÍA CONCÉNTRICA",
    bentoTitle: "Cada curva sigue la física óptica.",
    cards: [
      {
        stat: "R + P",
        unit: "Fórmula concéntrica",
        title: "El radio exterior equivale al interior más el margen.",
        desc: "Marcos de 32px anidan tarjetas de 24px y módulos de 16px con paralelismo visual perfecto.",
      },
      {
        stat: "1.5 px",
        unit: "Doble brillo interior",
        title: "Las aristas iluminadas definen el grosor del vidrio.",
        desc: "Un destello superior blanco y rebote inferior crean profundidad sin sombras pesadas.",
      },
      {
        stat: "11.4:1",
        unit: "Legibilidad AAA",
        title: "Contraste alto sobre luz fluida.",
        desc: "El tinte translúcido claro garantiza que la tinta #0B1324 sea siempre nítida.",
      },
    ],
    closingTitle: "Lleva la claridad espacial a tu próximo producto.",
    closingDesc: "Disponible con tokens CSS completos y especificación interactiva.",
    closingCta: "Obtener Lumen SDK 2.6",
    footer: "Demo ficticia de sistema espacial para Design Codex (liquid-glass).",
  },
  fr: {
    navLinks: ["Moteur optique", "Contrôle", "Architecture"],
    downloadCta: "Télécharger 2.6",
    eyebrow: "LUMEN OS 2.6 · MATÉRIAU OPTIQUE",
    headline: "Des interfaces qui respirent la lumière.",
    subtitle:
      "Lentilles en verre translucide à reflets spéculaires internes, rayons concentriques et réfraction ambiante adaptative.",
    sceneLabel: "Lumière ambiante",
    scenes: {
      alpine: "Ciel alpin",
      coral: "Aube corail",
      fjord: "Brume nordique",
    },
    shellTitle: "Console spatiale",
    shellStatus: "COUCHE OPTIQUE ACTIVE",
    workspaceTabs: {
      focus: "Studio Focus",
      audio: "Audio spatial",
      continuity: "Continuité",
    },
    workspaceContent: {
      focus: {
        badge: "MODE CALME",
        title: "Lentille de concentration",
        desc: "Estompe les distractions tout en préservant une netteté typographique exemplaire sur le verre.",
        metricLabel: "Densité du flou",
        metricValue: "28 px · 185% sat.",
        subItems: ["Agenda masqué", "Ne pas déranger", "Chaleur 4800K"],
      },
      audio: {
        badge: "SCÈNE 360°",
        title: "Sphère acoustique spatiale",
        desc: "Positionne des enceintes virtuelles dans l'espace avec un suivi binaural sans latence.",
        metricLabel: "Latence de phase",
        metricValue: "2.4 ms · Sans perte",
        subItems: ["Directivité large", "Basses maîtrisées", "Salle calibrée"],
      },
      continuity: {
        badge: "RELAIS PROXIMITÉ",
        title: "Presse-papiers optique",
        desc: "Transférez plans et pistes audio entre écrans voisins sur une surface unifiée en verre liquide.",
        metricLabel: "Lien maillé",
        metricValue: "UWB · 1.8 Gbps",
        subItems: ["Écran principal relié", "Audio synchronisé", "Pointeur partagé"],
      },
    },
    controlsTitle: "Calibration en direct",
    refractionLabel: "Profondeur de réfraction",
    specularToggle: "Bordure spéculaire dynamique",
    dimmingToggle: "Atténuation d'arrière-plan",
    bentoEyebrow: "GÉOMÉTRIE CONCENTRIQUE",
    bentoTitle: "Chaque courbe suit l'optique physique.",
    cards: [
      {
        stat: "R + P",
        unit: "Rayons concentriques",
        title: "Le rayon externe égale le rayon interne plus la marge.",
        desc: "Des coques de 32px imbriquent des panneaux de 24px et tuiles de 16px sans cassure visuelle.",
      },
      {
        stat: "1.5 px",
        unit: "Double reflet interne",
        title: "Le liseré lumineux sculpte l'épaisseur du verre.",
        desc: "L'éclat blanc supérieur et le rebond doux remplacent les lourdes ombres noires.",
      },
      {
        stat: "11.4:1",
        unit: "Contraste AAA",
        title: "Typographie lisible sur lumière mouvante.",
        desc: "Une opacité claire >= 52% assure une lisibilité constante de l'encre #0B1324.",
      },
    ],
    closingTitle: "Apportez une clarté spatiale à votre prochain produit.",
    closingDesc: "Spec complète avec tokens CSS et référence multi-écrans.",
    closingCta: "Obtenir Lumen SDK 2.6",
    footer: "Démo fictive d'OS spatial pour Design Codex (liquid-glass).",
  },
  de: {
    navLinks: ["Optik-Engine", "Kontrollzentrum", "Architektur"],
    downloadCta: "Laden 2.6",
    eyebrow: "LUMEN OS 2.6 · OPTISCHES SYSTEM",
    headline: "Oberflächen, die Tageslicht atmen.",
    subtitle:
      "Transluzente Glaslinsen mit inneren Spiegelkanten, konzentrischen Radien und adaptiver Lichtbrechung.",
    sceneLabel: "Umgebungslicht",
    scenes: {
      alpine: "Alpenhimmel",
      coral: "Korallenmorgen",
      fjord: "Fjordnebel",
    },
    shellTitle: "Räumliches Kontroll-Deck",
    shellStatus: "OPTISCHE SCHICHT AKTIV",
    workspaceTabs: {
      focus: "Fokus-Studio",
      audio: "Spatial Audio",
      continuity: "Kontinuität",
    },
    workspaceContent: {
      focus: {
        badge: "RUHEMODUS",
        title: "Deep-Work-Linse",
        desc: "Dämpft Ablenkungen am Rand und hält Typografie auf hellem Milchglas gestochen scharf.",
        metricLabel: "Unschärfe-Dichte",
        metricValue: "28 px · 185% Sätt.",
        subItems: ["Kalender minimiert", "Nicht stören aktiv", "Farbtemperatur 4800K"],
      },
      audio: {
        badge: "360°-KLANGFELD",
        title: "Kopfverfolgte Akustik-Sphäre",
        desc: "Platziert virtuelle Studio-Monitore verzögerungsfrei im physischen Raum.",
        metricLabel: "Phasenlatenz",
        metricValue: "2.4 ms · Verlustfrei",
        subItems: ["Breite Abstrahlung", "Subbass-Lock", "Raumkalibrierung an"],
      },
      continuity: {
        badge: "NAHTLOSER ÜBERGANG",
        title: "Optische Zwischenablage",
        desc: "Überträgt Layouts und Audiospuren direkt zwischen benachbarten Displays.",
        metricLabel: "UWB-Verbindung",
        metricValue: "UWB · 1.8 Gbps",
        subItems: ["Studio-Display aktiv", "Audio synchronisiert", "Cursor-Brücke an"],
      },
    },
    controlsTitle: "Live-Linsenkalibrierung",
    refractionLabel: "Brechungstiefe",
    specularToggle: "Dynamische Spiegelkante",
    dimmingToggle: "Tiefendimmung",
    bentoEyebrow: "KONZENTRISCHE GEOMETRIE",
    bentoTitle: "Jede Kurve folgt optischer Physik.",
    cards: [
      {
        stat: "R + P",
        unit: "Konzentrische Radien",
        title: "Außenradius = Innenradius + Abstand.",
        desc: "32px-Gehäuse umschließen 24px-Paneele und 16px-Kacheln in perfekter optischer Harmonie.",
      },
      {
        stat: "1.5 px",
        unit: "Doppelte Lichtkante",
        title: "Innere Reflexe formen spürbare Glasdicke.",
        desc: "Obere 92%-Lichtkante und sanfte Bodenbrechung ersetzen schwere graue Schlagschatten.",
      },
      {
        stat: "11.4:1",
        unit: "AAA-Lesbarkeit",
        title: "Hoher Kontrast über bewegtem Licht.",
        desc: "Helle Glastönung >= 52% hält #0B1324-Schrift auf jedem Hintergrund klar lesbar.",
      },
    ],
    closingTitle: "Räumliche Klarheit für Ihr nächstes Produkt.",
    closingDesc: "Inklusive vollständiger CSS-Tokens und interaktiver Spezifikation.",
    closingCta: "Lumen SDK 2.6 laden",
    footer: "Fiktive Spatial-OS-Demo für Design Codex (liquid-glass).",
  },
};
