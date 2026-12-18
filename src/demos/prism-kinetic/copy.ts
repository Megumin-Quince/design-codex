import type { LocalizedRecord } from "@/i18n/config";

export type ShaderMode = "prism" | "wireframe" | "solar";
export type HarmonicSpeed = "1x" | "2x" | "4x";

export interface PrismKineticCopy {
  statusBadge: string;
  navLinks: [string, string, string];
  ctaNav: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  shaderLabel: string;
  shaderModes: Record<ShaderMode, string>;
  speedLabel: string;
  stageHint: string;
  marqueeItems: [string, string, string, string];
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
  closingTitle: string;
  closingDesc: string;
  closingCta: string;
  footer: string;
}

export const PRISM_KINETIC_COPY: LocalizedRecord<PrismKineticCopy> = {
  en: {
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["Optics", "Showreel", "Pipeline"],
    ctaNav: "Book Sprint",
    eyebrow: "HYPERION LAB // EDITION 026",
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
    marqueeItems: [
      "HOLOGRAPHIC FOIL",
      "POINTER 3D TILT",
      "WEBGPU SHADERS",
      "ZERO AI CLICHÉS",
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
    closingTitle: "READY TO SHIP UNFORGETTABLE MOTION?",
    closingDesc:
      "Built for studios, flagship campaigns, and creative engineering launches that refuse to look ordinary.",
    closingCta: "Start Kinetic Build",
    footer: "Fictional creative engineering showcase for Design Codex (prism-kinetic).",
  },
  "zh-CN": {
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["光学舞台", "炫技作品", "管线参数"],
    ctaNav: "预约共创",
    eyebrow: "HYPERION LAB // 2026 实验季",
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
    marqueeItems: [
      "全息渐变描边",
      "光标 3D 倾斜",
      "WEBGPU 着色器",
      "拒绝模板紫",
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
    closingTitle: "准备好打造令人过目难忘的视觉官网了吗？",
    closingDesc: "专为数字实验室、新品视觉秀场与高能游戏/创意品牌打造。",
    closingCta: "启动炫技构建",
    footer: "Design Codex 原创虚构炫技视觉展示页（prism-kinetic 规范实现）。",
  },
  "zh-TW": {
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["光學舞台", "炫技作品", "管線參數"],
    ctaNav: "預約共創",
    eyebrow: "HYPERION LAB // 2026 實驗季",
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
    marqueeItems: [
      "全息漸變描邊",
      "游標 3D 傾斜",
      "WEBGPU 著色器",
      "拒絕模板紫",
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
    closingTitle: "準備好打造令人過目難忘的視覺官網了嗎？",
    closingDesc: "專為數位實驗室、新品視覺秀場與高能遊戲/創意品牌打造。",
    closingCta: "啟動炫技建置",
    footer: "Design Codex 原創虛構炫技視覺展示頁（prism-kinetic 規範實作）。",
  },
  ja: {
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["光学ステージ", "実績ショーリール", "パイプライン"],
    ctaNav: "相談する",
    eyebrow: "HYPERION LAB // 2026 エディション",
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
    marqueeItems: [
      "ホログラフィック境界",
      "ポインター 3D 傾き",
      "WEBGPU シェーダー",
      "脱・紫グラデ",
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
    closingTitle: "記憶に残るキネティック体験を実装しよう。",
    closingDesc: "クリエイティブスタジオ、キャンペーン、WebGPU デモ向けに設計。",
    closingCta: "ビルドを開始",
    footer: "Design Codex 向け架空エンジニアリング展示（prism-kinetic）。",
  },
  ko: {
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["옵틱스", "쇼릴", "파이프라인"],
    ctaNav: "프로젝트 문의",
    eyebrow: "HYPERION LAB // 에디션 026",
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
    marqueeItems: [
      "홀로그램 포일",
      "포인터 3D 틸트",
      "WEBGPU 셰이더",
      "보라색 클리셰 배제",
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
    closingTitle: "잊을 수 없는 모션 웹을 선보일 준비가 되셨나요?",
    closingDesc: "크리에이티브 스튜디오와 플래그십 캠페인 웹사이트를 위해 설계되었습니다.",
    closingCta: "키네틱 빌드 시작",
    footer: "Design Codex용 가상 크리에이티브 쇼케이스 (prism-kinetic).",
  },
  es: {
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["Óptica", "Showreel", "Pipeline"],
    ctaNav: "Reservar sprint",
    eyebrow: "HYPERION LAB // EDICIÓN 026",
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
    marqueeItems: [
      "BORDE HOLOGRÁFICO",
      "INCLINACIÓN 3D",
      "SHADERS WEBGPU",
      "CERO CLICHÉS",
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
    closingTitle: "¿LISTO PARA LANZAR MOTION INOLVIDABLE?",
    closingDesc: "Diseñado para estudios creativos, campañas insignia y demos WebGPU.",
    closingCta: "Iniciar build cinético",
    footer: "Showcase ficticio de ingeniería creativa para Design Codex (prism-kinetic).",
  },
  fr: {
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["Optique", "Showreel", "Pipeline"],
    ctaNav: "Démarrer",
    eyebrow: "HYPERION LAB // ÉDITION 026",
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
    marqueeItems: [
      "BORDURE HOLOGRAPHIQUE",
      "INCLINAISON 3D",
      "SHADERS WEBGPU",
      "ZÉRO CLICHÉ IA",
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
    closingTitle: "PRÊT À EXPÉDIER UN MOTION INOUBLIABLE ?",
    closingDesc: "Pensé pour les studios créatifs, lancements phares et démos WebGPU.",
    closingCta: "Lancer le build cinétique",
    footer: "Vitrine fictive d'ingénierie créative pour Design Codex (prism-kinetic).",
  },
  de: {
    statusBadge: "120 FPS // WEBGPU",
    navLinks: ["Optik", "Showreel", "Pipeline"],
    ctaNav: "Projekt starten",
    eyebrow: "HYPERION LAB // EDITION 026",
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
    marqueeItems: [
      "HOLOGRAMM-RAHMUNG",
      "3D-NEIGUNG",
      "WEBGPU-SHADER",
      "KEINE KLISCHEES",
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
    closingTitle: "BEREIT FÜR UNVERGESSLICHE BEWEGUNG?",
    closingDesc: "Entwickelt für Kreativstudios, Kampagnen und WebGPU-Showcases.",
    closingCta: "Kinetik-Build starten",
    footer: "Fiktiver Creative-Engineering-Showcase für Design Codex (prism-kinetic).",
  },
};
