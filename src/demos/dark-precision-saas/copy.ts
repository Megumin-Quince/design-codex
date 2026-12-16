import type { LocalizedRecord } from "@/i18n/config";

export type TraceFilter = "all" | "p99" | "errors";

export interface DarkSaasDemoCopy {
  nav: string[];
  ctaNav: string;
  badge: string;
  headline: string;
  subtitle: string;
  primaryCta: string;
  installCmd: string;
  workbenchTitle: string;
  filters: Record<TraceFilter, string>;
  bento: { tag: string; title: string; desc: string; wide: boolean }[];
  closingTitle: string;
  closingCta: string;
  footer: string;
}

export const DARK_SAAS_COPY: LocalizedRecord<DarkSaasDemoCopy> = {
  en: {
    nav: ["Telemetry", "Query Engine", "Docs", "Pricing"],
    ctaNav: "Get started",
    badge: "RELEASE 2.4 · ZERO-SAMPLING TRACE ENGINE",
    headline: "Built for systems that cannot stall.",
    subtitle:
      "Capture every distributed span at sub-millisecond overhead. Isolate P99 tail latency and inspect live stack frames from a keyboard-first obsidian workbench.",
    primaryCta: "Start tracing free",
    installCmd: "npx @kinetix/cli init",
    workbenchTitle: "kinetix-prod · eu-central-1",
    filters: {
      all: "All Spans",
      p99: "P99 Latency",
      errors: "Edge Errors",
    },
    bento: [
      {
        tag: "COLUMNAR ENGINE",
        title: "Sub-millisecond trace queries across billions of spans.",
        desc: "Zero pre-aggregation guesswork. Filter arbitrary high-cardinality attributes in real time.",
        wide: true,
      },
      {
        tag: "KEYBOARD FIRST",
        title: "Navigate incidents with ⌘K.",
        desc: "Jump from tail-latency spikes directly to the offending commit and payload diff without touching a mouse.",
        wide: false,
      },
      {
        tag: "OPEN TELEMETRY",
        title: "Drop-in OTel ingestion.",
        desc: "Point any existing gRPC or HTTP OTLP exporter to Kinetix in one environment variable.",
        wide: false,
      },
    ],
    closingTitle: "See every millisecond before your users feel it.",
    closingCta: "Deploy Kinetix",
    footer:
      "Fictional developer SaaS showcase for Design Codex (dark-precision-saas).",
  },
  "zh-CN": {
    nav: ["实时遥测", "查询引擎", "开发文档", "定价"],
    ctaNav: "立即开始",
    badge: "RELEASE 2.4 · 全量无采样链路引擎",
    headline: "为绝不能卡顿的系统而生。",
    subtitle:
      "以亚毫秒级极低开销捕获每一次分布式调用。在键盘优先的黑曜石工作台中，秒级定位 P99 长尾延迟与边缘异常堆栈。",
    primaryCta: "免费开启追踪",
    installCmd: "npx @kinetix/cli init",
    workbenchTitle: "kinetix-prod · cn-east-1",
    filters: {
      all: "全部 Span",
      p99: "P99 慢请求",
      errors: "边缘异常",
    },
    bento: [
      {
        tag: "列式检索内核",
        title: "百亿级链路 Span，亚毫秒级任意维度实时过滤。",
        desc: "无需提前预设聚合指标，高基数 Trace 标签即查即得。",
        wide: true,
      },
      {
        tag: "键盘流工作台",
        title: "按下 ⌘K 直达故障现场。",
        desc: "从尾延迟毛刺一键跳转至对应的代码提交记录与上下文载荷。",
        wide: false,
      },
      {
        tag: "原生 OPENTELEMETRY",
        title: "一行环境变量无侵入接入。",
        desc: "兼容任意标准 OTLP gRPC/HTTP 上报端，零代码改造即可切换。",
        wide: false,
      },
    ],
    closingTitle: "在用户感知之前，看清每一毫秒的波动。",
    closingCta: "部署 Kinetix",
    footer:
      "Design Codex 原创虚构开发者 SaaS 展示（dark-precision-saas 规范实现）。",
  },
  "zh-TW": {
    nav: ["即時遙測", "查詢引擎", "開發文件", "定價"],
    ctaNav: "立即開始",
    badge: "RELEASE 2.4 · 全量無取樣追蹤引擎",
    headline: "為絕不能卡頓的系統而生。",
    subtitle:
      "以亞毫秒級極低開銷擷取每一次分散式呼叫。在鍵盤優先的黑曜石工作台中，秒級定位 P99 長尾延遲與邊緣異常堆疊。",
    primaryCta: "免費開啟追蹤",
    installCmd: "npx @kinetix/cli init",
    workbenchTitle: "kinetix-prod · ap-east-1",
    filters: {
      all: "全部 Span",
      p99: "P99 慢請求",
      errors: "邊緣異常",
    },
    bento: [
      {
        tag: "欄式檢索核心",
        title: "百億級追蹤 Span，亞毫秒級任意維度即時篩選。",
        desc: "無需提前預設彙總指標，高基數 Trace 標籤即查即得。",
        wide: true,
      },
      {
        tag: "鍵盤優先工作台",
        title: "按下 ⌘K 直達故障現場。",
        desc: "從尾延遲尖峰一鍵跳轉至對應的程式碼提交紀錄與上下文載荷。",
        wide: false,
      },
      {
        tag: "原生 OPENTELEMETRY",
        title: "一行環境變數無侵入接入。",
        desc: "相容任意標準 OTLP gRPC/HTTP 匯出端，零程式碼改造即可切換。",
        wide: false,
      },
    ],
    closingTitle: "在使用者察覺之前，看清每一毫秒的波動。",
    closingCta: "部署 Kinetix",
    footer:
      "Design Codex 原創虛構開發者 SaaS 展示（dark-precision-saas 規範實作）。",
  },
  ja: {
    nav: ["テレメトリ", "クエリエンジン", "ドキュメント", "料金"],
    ctaNav: "今すぐ開始",
    badge: "RELEASE 2.4 · ゼロサンプリング・トレースエンジン",
    headline: "止められないシステムのために。",
    subtitle:
      "サブミリ秒のオーバーヘッドですべての分散スパンを取得。キーボード主導のワークベンチから P99 遅延とスタックフレームを即座に切り分けます。",
    primaryCta: "無料でトレース開始",
    installCmd: "npx @kinetix/cli init",
    workbenchTitle: "kinetix-prod · ap-northeast-1",
    filters: {
      all: "全スパン",
      p99: "P99 遅延",
      errors: "エッジエラー",
    },
    bento: [
      {
        tag: "カラムナエンジン",
        title: "数十億スパンをサブミリ秒で即時検索。",
        desc: "事前集計の推測は不要。高カーディナリティ属性をリアルタイムに絞り込めます。",
        wide: true,
      },
      {
        tag: "キーボードファースト",
        title: "⌘K で障害箇所へ直行。",
        desc: "遅延スパイクから原因コミットとペイロード差分までマウスなしで移動できます。",
        wide: false,
      },
      {
        tag: "OPEN TELEMETRY",
        title: "環境変数 1 つで OTel 連携。",
        desc: "既存の gRPC / HTTP OTLP エクスポーターをそのまま Kinetix に接続できます。",
        wide: false,
      },
    ],
    closingTitle: "ユーザーが気づく前に、1 ミリ秒の揺らぎを捉える。",
    closingCta: "Kinetix をデプロイ",
    footer:
      "Design Codex 向けの架空開発者 SaaS 展示（dark-precision-saas）。",
  },
  ko: {
    nav: ["텔레메트리", "쿼리 엔진", "문서", "요금제"],
    ctaNav: "시작하기",
    badge: "RELEASE 2.4 · 무샘플링 트레이스 엔진",
    headline: "멈출 수 없는 시스템을 위해 설계.",
    subtitle:
      "서브밀리초 오버헤드로 모든 분산 스팬을 수집하세요. 키보드 우선 워크벤치에서 P99 지연과 라이브 스택 프레임을 즉시 추적합니다.",
    primaryCta: "무료로 추적 시작",
    installCmd: "npx @kinetix/cli init",
    workbenchTitle: "kinetix-prod · ap-northeast-2",
    filters: {
      all: "전체 스팬",
      p99: "P99 지연",
      errors: "엣지 오류",
    },
    bento: [
      {
        tag: "컬럼형 엔진",
        title: "수십억 스팬을 서브밀리초로 실시간 조회.",
        desc: "사전 집계 없이 고카디널리티 속성을 즉시 필터링합니다.",
        wide: true,
      },
      {
        tag: "키보드 우선",
        title: "⌘K로 장애 지점까지 즉시 이동.",
        desc: "마우스 없이 지연 스파이크에서 원인 커밋과 페이로드 차이로 바로 점프하세요.",
        wide: false,
      },
      {
        tag: "OPEN TELEMETRY",
        title: "환경 변수 하나로 OTel 연동.",
        desc: "기존 gRPC 또는 HTTP OTLP 익스포터를 코드 수정 없이 연결할 수 있습니다.",
        wide: false,
      },
    ],
    closingTitle: "사용자가 체감하기 전에 모든 밀리초를 확인하세요.",
    closingCta: "Kinetix 배포하기",
    footer:
      "Design Codex용 가상 개발자 SaaS 쇼케이스 (dark-precision-saas).",
  },
  es: {
    nav: ["Telemetría", "Motor de consultas", "Docs", "Precios"],
    ctaNav: "Empezar",
    badge: "VERSIÓN 2.4 · MOTOR DE TRAZAS SIN MUESTREO",
    headline: "Hecho para sistemas que no pueden detenerse.",
    subtitle:
      "Captura cada span distribuido con sobrecarga submilisegundo. Aísla la latencia P99 e inspecciona trazas en vivo desde un entorno centrado en el teclado.",
    primaryCta: "Probar gratis",
    installCmd: "npx @kinetix/cli init",
    workbenchTitle: "kinetix-prod · eu-south-2",
    filters: {
      all: "Todos",
      p99: "Latencia P99",
      errors: "Errores edge",
    },
    bento: [
      {
        tag: "MOTOR COLUMNAR",
        title: "Consultas submilisegundo sobre miles de millones de spans.",
        desc: "Sin preagregaciones rígidas. Filtra atributos de alta cardinalidad en tiempo real.",
        wide: true,
      },
      {
        tag: "TECLADO PRIMERO",
        title: "Navega incidentes con ⌘K.",
        desc: "Salta de un pico de latencia directamente al commit culpable y su payload sin tocar el ratón.",
        wide: false,
      },
      {
        tag: "OPEN TELEMETRY",
        title: "Ingesta OTel inmediata.",
        desc: "Apunta cualquier exportador OTLP gRPC o HTTP a Kinetix con una sola variable de entorno.",
        wide: false,
      },
    ],
    closingTitle: "Observa cada milisegundo antes de que lo note el usuario.",
    closingCta: "Desplegar Kinetix",
    footer:
      "Muestra ficticia de SaaS para desarrolladores en Design Codex (dark-precision-saas).",
  },
  fr: {
    nav: ["Télémétrie", "Moteur de requête", "Docs", "Tarifs"],
    ctaNav: "Commencer",
    badge: "VERSION 2.4 · MOTEUR DE TRACES SANS ÉCHANTILLONNAGE",
    headline: "Conçu pour les systèmes qui ne peuvent ralentir.",
    subtitle:
      "Capturez chaque span distribué avec un surcoût inférieur à la milliseconde. Isolez la latence P99 depuis un poste obsidienne piloté au clavier.",
    primaryCta: "Démarrer gratuitement",
    installCmd: "npx @kinetix/cli init",
    workbenchTitle: "kinetix-prod · eu-west-3",
    filters: {
      all: "Tous les spans",
      p99: "Latence P99",
      errors: "Erreurs edge",
    },
    bento: [
      {
        tag: "MOTEUR COLONNAIRE",
        title: "Requêtes sous la milliseconde sur des milliards de spans.",
        desc: "Sans pré-agrégation rigide. Filtrez des attributs à haute cardinalité en temps réel.",
        wide: true,
      },
      {
        tag: "CLAVIER D'ABORD",
        title: "Naviguez dans les incidents avec ⌘K.",
        desc: "Passez d'un pic de latence au commit responsable et au diff de payload sans quitter le clavier.",
        wide: false,
      },
      {
        tag: "OPEN TELEMETRY",
        title: "Ingestion OTel immédiate.",
        desc: "Branchez n'importe quel exportateur OTLP gRPC ou HTTP avec une seule variable d'environnement.",
        wide: false,
      },
    ],
    closingTitle: "Voyez chaque milliseconde avant vos utilisateurs.",
    closingCta: "Déployer Kinetix",
    footer:
      "Vitrine SaaS développeur fictive pour Design Codex (dark-precision-saas).",
  },
  de: {
    nav: ["Telemetrie", "Query-Engine", "Doku", "Preise"],
    ctaNav: "Loslegen",
    badge: "RELEASE 2.4 · ZERO-SAMPLING-TRACE-ENGINE",
    headline: "Gebaut für Systeme, die nicht stocken dürfen.",
    subtitle:
      "Erfassen Sie jeden verteilten Span mit Sub-Millisekunden-Overhead. Isolieren Sie P99-Latenzspitzen in einer Keyboard-first-Workbench.",
    primaryCta: "Kostenlos starten",
    installCmd: "npx @kinetix/cli init",
    workbenchTitle: "kinetix-prod · eu-central-1",
    filters: {
      all: "Alle Spans",
      p99: "P99-Latenz",
      errors: "Edge-Fehler",
    },
    bento: [
      {
        tag: "SPALTEN-ENGINE",
        title: "Sub-Millisekunden-Abfragen über Milliarden Spans.",
        desc: "Ohne starre Voraggregation. Filtern Sie Attribute mit hoher Kardinalität in Echtzeit.",
        wide: true,
      },
      {
        tag: "KEYBOARD FIRST",
        title: "Mit ⌘K durch Vorfälle navigieren.",
        desc: "Springen Sie von Latenzspitzen direkt zum verantwortlichen Commit und Payload-Diff.",
        wide: false,
      },
      {
        tag: "OPEN TELEMETRY",
        title: "Direkte OTel-Anbindung.",
        desc: "Verbinden Sie jeden gRPC- oder HTTP-OTLP-Exporter mit nur einer Umgebungsvariable.",
        wide: false,
      },
    ],
    closingTitle: "Sehen Sie jede Millisekunde vor Ihren Nutzern.",
    closingCta: "Kinetix deployen",
    footer:
      "Fiktive Developer-SaaS-Demo für Design Codex (dark-precision-saas).",
  },
};
