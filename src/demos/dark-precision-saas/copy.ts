import type { Locale, LocalizedRecord } from "@/i18n/config";

export type TraceFilter = "all" | "p99" | "errors";
export type HistogramWindow = "15m" | "1h" | "24h" | "7d";
export type SdkLanguage = "typescript" | "go" | "rust" | "python";
export type VolumeTierId = "50m" | "500m" | "5b";

export interface TraceInspectorCopy {
  rootCause: string;
  commitSha: string;
  filePath: string;
  diffLines: { type: "ctx" | "del" | "add"; code: string }[];
  childSpans: {
    name: string;
    startPct: number;
    widthPct: number;
    durationMs: number;
    tone: "cyan" | "mint" | "amber" | "red";
  }[];
}

export interface CommandPaletteItem {
  id: "p99" | "errors" | "sdk" | "reset" | "calc";
  label: string;
  hint: string;
  shortcut: string;
}

export interface DarkSaasDemoCopy {
  navAriaLabel: string;
  nav: [string, string, string, string];
  ctaNav: string;
  cmdTriggerAria: string;
  cmdPlaceholder: string;
  cmdEmpty: string;
  cmdCloseLabel: string;
  cmdTitle: string;
  commands: CommandPaletteItem[];
  badge: string;
  headline: string;
  subtitle: string;
  primaryCta: string;
  installCmd: string;
  copiedLabel: string;
  copyLabel: string;
  workbenchTitle: string;
  filterAriaLabel: string;
  filters: Record<TraceFilter, string>;
  workbenchHint: string;
  waterfallTitle: string;
  commitDiffTitle: string;
  msUnit: string;
  histogramEyebrow: string;
  histogramTitle: string;
  histogramSubtitle: string;
  windowAriaLabel: string;
  windows: Record<HistogramWindow, string>;
  histMetricsLabels: {
    throughput: string;
    p50: string;
    p95: string;
    p99: string;
    errors: string;
  };
  histLegend: { p50: string; p95: string; p99: string };
  histHoverHint: string;
  histBucketPrefix: string;
  sdkEyebrow: string;
  sdkTitle: string;
  sdkSubtitle: string;
  sdkLangAriaLabel: string;
  sdkLabels: Record<SdkLanguage, string>;
  bentoEyebrow: string;
  bentoTitle: string;
  bentoLaunchCmdLabel: string;
  bento: { tag: string; title: string; desc: string; wide: boolean; metric: string }[];
  calcEyebrow: string;
  calcTitle: string;
  calcSubtitle: string;
  calcVolumeLabel: string;
  calcExtendedToggle: string;
  calcMonthlyCostLabel: string;
  calcHotRetentionLabel: string;
  calcArchiveRetentionLabel: string;
  calcRateLabel: string;
  calcPerMonth: string;
  calcTiers: Record<
    VolumeTierId,
    {
      label: string;
      badge: string;
      baseCost: number;
      hotDays: number;
      archiveDays: number;
      perMillion: string;
      daysSuffix: string;
    }
  >;
  edgeEyebrow: string;
  edgeTitle: string;
  edgeSubtitle: string;
  edgeEndpointLabel: string;
  edgeLossLabel: string;
  edgeNodes: {
    code: string;
    city: string;
    rtt: string;
    loadPct: number;
    loss: string;
  }[];
  closingEyebrow: string;
  closingTitle: string;
  closingDesc: string;
  closingCta: string;
  closingSecondaryCta: string;
  footerDesc: string;
  footerStatus: string;
  footerColumns: {
    heading: string;
    links: { label: string; href: string }[];
  }[];
  footer: string;
  traceDetails: Record<string, TraceInspectorCopy>;
}

const SHARED_TRACE_DETAILS = {
  tr_91a8f: {
    commitSha: "sha: 4c91e02",
    filePath: "src/edge/auth/verifyJwt.ts",
    diffLines: [
      { type: "ctx" as const, code: "const key = await jwksCache.get(kid);" },
      { type: "del" as const, code: "- return verifySync(token, key);" },
      { type: "add" as const, code: "+ return subtleCrypto.verifyAsync(token, key);" },
    ],
    childSpans: [
      { name: "edge.auth", startPct: 0, widthPct: 48, durationMs: 0.2, tone: "cyan" as const },
      { name: "kv.hydrate", startPct: 45, widthPct: 35, durationMs: 0.14, tone: "mint" as const },
      { name: "postgres.query", startPct: 78, widthPct: 16, durationMs: 0.06, tone: "cyan" as const },
      { name: "webhook.emit", startPct: 92, widthPct: 8, durationMs: 0.02, tone: "mint" as const },
    ],
  },
  tr_91a90: {
    commitSha: "sha: 8f31c0a",
    filePath: "src/billing/ledger/commit.ts",
    diffLines: [
      { type: "ctx" as const, code: "await tx.insert(journalEntries).values(batch);" },
      { type: "del" as const, code: "- SELECT * FROM balances WHERE org_id = $1 FOR UPDATE;" },
      { type: "add" as const, code: "+ SELECT id, settled FROM balances WHERE org_id = $1;" },
    ],
    childSpans: [
      { name: "edge.auth", startPct: 0, widthPct: 10, durationMs: 1.8, tone: "cyan" as const },
      { name: "kv.hydrate", startPct: 10, widthPct: 12, durationMs: 2.2, tone: "mint" as const },
      { name: "postgres.query", startPct: 22, widthPct: 68, durationMs: 12.7, tone: "amber" as const },
      { name: "webhook.emit", startPct: 90, widthPct: 10, durationMs: 1.9, tone: "cyan" as const },
    ],
  },
  tr_91a91: {
    commitSha: "sha: 2d77b19",
    filePath: "src/search/vector/hnsw.ts",
    diffLines: [
      { type: "ctx" as const, code: "const index = hnswPool.acquire(shardId);" },
      { type: "del" as const, code: "- return index.scanLinear(vector, 16);" },
      { type: "add" as const, code: "+ return index.searchEf(vector, 16, 32);" },
    ],
    childSpans: [
      { name: "edge.auth", startPct: 0, widthPct: 18, durationMs: 0.21, tone: "cyan" as const },
      { name: "kv.hydrate", startPct: 18, widthPct: 26, durationMs: 0.3, tone: "mint" as const },
      { name: "postgres.query", startPct: 44, widthPct: 42, durationMs: 0.48, tone: "cyan" as const },
      { name: "webhook.emit", startPct: 86, widthPct: 14, durationMs: 0.16, tone: "mint" as const },
    ],
  },
  tr_91a92: {
    commitSha: "sha: e19b44f",
    filePath: "src/webhooks/dispatch.ts",
    diffLines: [
      { type: "ctx" as const, code: "const res = await fetch(targetUrl, { signal });" },
      { type: "del" as const, code: "- timeoutMs: 30000 // stalls worker pool" },
      { type: "add" as const, code: "+ timeoutMs: 1200, retryBackoff: 'exp'" },
    ],
    childSpans: [
      { name: "edge.auth", startPct: 0, widthPct: 6, durationMs: 2.5, tone: "cyan" as const },
      { name: "kv.hydrate", startPct: 6, widthPct: 8, durationMs: 3.4, tone: "mint" as const },
      { name: "postgres.query", startPct: 14, widthPct: 12, durationMs: 5.1, tone: "cyan" as const },
      { name: "webhook.emit", startPct: 26, widthPct: 74, durationMs: 31.1, tone: "red" as const },
    ],
  },
  tr_91a93: {
    commitSha: "sha: 7a02d8e",
    filePath: "src/cache/kv/hydrate.ts",
    diffLines: [
      { type: "ctx" as const, code: "const keys = request.segments.slice(0, 64);" },
      { type: "del" as const, code: "- await Promise.all(keys.map((k) => kv.get(k)));" },
      { type: "add" as const, code: "+ await kv.mgetBinary(keys);" },
    ],
    childSpans: [
      { name: "edge.auth", startPct: 0, widthPct: 24, durationMs: 0.07, tone: "cyan" as const },
      { name: "kv.hydrate", startPct: 24, widthPct: 50, durationMs: 0.14, tone: "mint" as const },
      { name: "postgres.query", startPct: 74, widthPct: 14, durationMs: 0.04, tone: "cyan" as const },
      { name: "webhook.emit", startPct: 88, widthPct: 12, durationMs: 0.03, tone: "mint" as const },
    ],
  },
};

export const DARK_SAAS_COPY: LocalizedRecord<DarkSaasDemoCopy> = {
  en: {
    navAriaLabel: "Product navigation",
    nav: ["Telemetry", "Histogram", "SDK", "Pricing"],
    ctaNav: "Get started",
    cmdTriggerAria: "Open command palette",
    cmdPlaceholder: "Filter commands or jump to telemetry view...",
    cmdEmpty: "No matching command found.",
    cmdCloseLabel: "ESC",
    cmdTitle: "KINETIX COMMAND PALETTE",
    commands: [
      { id: "p99", label: "Filter P99 > 10ms", hint: "Isolate tail-latency spans & commit diff", shortcut: "F P" },
      { id: "errors", label: "Inspect Edge Errors", hint: "Open failing webhook.dispatch waterfall", shortcut: "F E" },
      { id: "sdk", label: "Jump to SDK Docs", hint: "OTel quickstart for TS, Go, Rust & Python", shortcut: "G S" },
      { id: "calc", label: "Span Volume Calculator", hint: "Estimate 50M–5B monthly span pricing", shortcut: "G C" },
      { id: "reset", label: "Reset Filters", hint: "Restore all live spans in workbench", shortcut: "R" },
    ],
    badge: "RELEASE 2.4 · ZERO-SAMPLING TRACE ENGINE",
    headline: "Built for systems that cannot stall.",
    subtitle:
      "Capture every distributed span at sub-millisecond overhead. Isolate P99 tail latency and inspect live stack frames from a keyboard-first obsidian workbench.",
    primaryCta: "Start tracing free",
    installCmd: "npx @kinetix/cli init",
    copiedLabel: "Copied",
    copyLabel: "Copy",
    workbenchTitle: "kinetix-prod · eu-central-1",
    filterAriaLabel: "Filter traces",
    filters: {
      all: "All Spans",
      p99: "P99 Latency",
      errors: "Edge Errors",
    },
    workbenchHint: "Click any trace row to expand multi-span flamegraph & commit diff",
    waterfallTitle: "FLAMEGRAPH WATERFALL",
    commitDiffTitle: "COMMIT DIFF INSPECTOR",
    msUnit: "ms",
    histogramEyebrow: "LATENCY DISTRIBUTION HISTOGRAM",
    histogramTitle: "Pinpoint tail spikes across every time window.",
    histogramSubtitle:
      "Switch retention intervals to inspect real-time P50, P95, and P99 latency buckets computed directly on raw unaggregated spans.",
    windowAriaLabel: "Histogram time window",
    windows: { "15m": "15m", "1h": "1h", "24h": "24h", "7d": "7d" },
    histMetricsLabels: {
      throughput: "Throughput",
      p50: "P50 Median",
      p95: "P95 Tail",
      p99: "P99 Tail",
      errors: "Error Rate",
    },
    histLegend: { p50: "P50 Baseline", p95: "P95 Elevated", p99: "P99 Tail Spike" },
    histHoverHint: "Hover or tap a bar to inspect bucket range",
    histBucketPrefix: "Bucket",
    sdkEyebrow: "MULTI-LANGUAGE OPENTELEMETRY SDK",
    sdkTitle: "Zero-code OTLP ingestion in four runtimes.",
    sdkSubtitle:
      "Point your existing OpenTelemetry exporter to Kinetix with native gRPC streaming and zero sampling loss.",
    sdkLangAriaLabel: "Select SDK language",
    sdkLabels: {
      typescript: "TypeScript",
      go: "Go",
      rust: "Rust",
      python: "Python",
    },
    bentoEyebrow: "OBSIDIAN TELEMETRY ARCHITECTURE",
    bentoTitle: "Five precision primitives behind every trace.",
    bentoLaunchCmdLabel: "Launch ⌘K Palette",
    bento: [
      {
        tag: "COLUMNAR ENGINE",
        title: "Sub-millisecond trace queries across billions of spans.",
        desc: "Zero pre-aggregation guesswork. Filter arbitrary high-cardinality attributes like tenant_id or git_sha in real time.",
        wide: true,
        metric: "0.38 ms median scan",
      },
      {
        tag: "KEYBOARD FIRST",
        title: "Navigate incidents with ⌘K.",
        desc: "Jump from tail-latency spikes directly to the offending commit and payload diff without touching a mouse.",
        wide: false,
        metric: "< 12ms palette UI",
      },
      {
        tag: "OPEN TELEMETRY",
        title: "Drop-in OTel ingestion.",
        desc: "Point any existing gRPC or HTTP OTLP exporter to Kinetix in one environment variable.",
        wide: false,
        metric: "OTLP gRPC + HTTP/2",
      },
      {
        tag: "100% TAIL CAPTURE",
        title: "Zero-sampling error retention.",
        desc: "Keep every anomalous P99 trace and failing edge request instead of discarding 95% via head sampling.",
        wide: false,
        metric: "100% trace fidelity",
      },
      {
        tag: "COMMIT LINKING",
        title: "Automatic deploy regression diffs.",
        desc: "Correlate span latency jumps directly against Git SHAs and SQL lock regressions within seconds.",
        wide: false,
        metric: "Git SHA + SQL AST",
      },
    ],
    calcEyebrow: "SPAN VOLUME & RETENTION CALCULATOR",
    calcTitle: "Predictable pricing with zero per-seat tax.",
    calcSubtitle:
      "Select your monthly ingested span volume to calculate NVMe hot retention, cold archive duration, and exact monthly spend.",
    calcVolumeLabel: "MONTHLY INGESTED SPANS",
    calcExtendedToggle: "Add +30d Compliance Hot Retention",
    calcMonthlyCostLabel: "ESTIMATED MONTHLY COST",
    calcHotRetentionLabel: "NVMe Hot Query Window",
    calcArchiveRetentionLabel: "Parquet Cold Archive",
    calcRateLabel: "Effective Rate / 1M Spans",
    calcPerMonth: "/mo",
    calcTiers: {
      "50m": { label: "50M", badge: "Growth", baseCost: 49, hotDays: 30, archiveDays: 180, perMillion: "$0.98", daysSuffix: "days" },
      "500m": { label: "500M", badge: "Scale", baseCost: 290, hotDays: 45, archiveDays: 365, perMillion: "$0.58", daysSuffix: "days" },
      "5b": { label: "5B", badge: "Enterprise", baseCost: 1890, hotDays: 90, archiveDays: 730, perMillion: "$0.38", daysSuffix: "days" },
    },
    edgeEyebrow: "GLOBAL EDGE INGESTION MATRIX",
    edgeTitle: "Anycast OTLP collectors within 1 ms of your workloads.",
    edgeSubtitle:
      "Six tier-1 edge ingestion POPs streaming traces over regional dark fiber directly to columnar storage.",
    edgeEndpointLabel: "ACTIVE INGEST ENDPOINT",
    edgeLossLabel: "Packet Loss",
    edgeNodes: [
      { code: "iad1", city: "Ashburn, US-East", rtt: "0.38 ms", loadPct: 44, loss: "0.000%" },
      { code: "fra1", city: "Frankfurt, EU-Central", rtt: "0.51 ms", loadPct: 52, loss: "0.000%" },
      { code: "sin1", city: "Singapore, APAC-South", rtt: "0.74 ms", loadPct: 38, loss: "0.000%" },
      { code: "nrt1", city: "Tokyo, APAC-East", rtt: "0.46 ms", loadPct: 49, loss: "0.000%" },
      { code: "gru1", city: "São Paulo, SA-East", rtt: "0.89 ms", loadPct: 29, loss: "0.000%" },
      { code: "syd1", city: "Sydney, Oceania", rtt: "0.82 ms", loadPct: 31, loss: "0.000%" },
    ],
    closingEyebrow: "DEPLOY IN 90 SECONDS",
    closingTitle: "See every millisecond before your users feel it.",
    closingDesc:
      "Start ingesting un-sampled OpenTelemetry spans today with full ⌘K trace inspection and columnar SQL search.",
    closingCta: "Deploy Kinetix",
    closingSecondaryCta: "Open ⌘K Palette",
    footerDesc:
      "Obsidian-grade distributed tracing, sub-millisecond flamegraphs, and zero-sampling OTLP ingestion for engineering teams.",
    footerStatus: "All 6 Edge Ingest POPs Operational",
    footerColumns: [
      {
        heading: "Telemetry",
        links: [
          { label: "Trace Workbench", href: "#workbench" },
          { label: "Latency Histogram", href: "#histogram" },
          { label: "Edge Matrix", href: "#edge" },
          { label: "Columnar Engine", href: "#bento" },
        ],
      },
      {
        heading: "Developers",
        links: [
          { label: "SDK Quickstart", href: "#sdk" },
          { label: "CLI Reference", href: "#hero" },
          { label: "⌘K Command Bar", href: "#workbench" },
          { label: "OTLP gRPC Ingest", href: "#sdk" },
        ],
      },
      {
        heading: "Platform",
        links: [
          { label: "Volume Calculator", href: "#calculator" },
          { label: "Hot NVMe Retention", href: "#calculator" },
          { label: "Commit Diff Engine", href: "#workbench" },
          { label: "Deploy Kinetix", href: "#deploy" },
        ],
      },
    ],
    footer: "Fictional developer SaaS showcase for Design Codex (dark-precision-saas).",
    traceDetails: {
      tr_91a8f: { ...SHARED_TRACE_DETAILS.tr_91a8f, rootCause: "Async WebCrypto verification resolved cleanly via warm edge JWKS cache." },
      tr_91a90: { ...SHARED_TRACE_DETAILS.tr_91a90, rootCause: "Row-level FOR UPDATE lock contended on hot org balance record (12.7 ms)." },
      tr_91a91: { ...SHARED_TRACE_DETAILS.tr_91a91, rootCause: "HNSW efSearch=32 completed sub-millisecond vector lookup inside L2 shard." },
      tr_91a92: { ...SHARED_TRACE_DETAILS.tr_91a92, rootCause: "Downstream webhook endpoint stalled 31.1 ms before worker timeout cutoff." },
      tr_91a93: { ...SHARED_TRACE_DETAILS.tr_91a93, rootCause: "Batched binary mget hydrated 64 cache keys in single round trip." },
    },
  },
  "zh-CN": {
    navAriaLabel: "产品导航",
    nav: ["实时遥测", "延迟分布", "SDK 接入", "用量计费"],
    ctaNav: "立即开始",
    cmdTriggerAria: "打开命令面板",
    cmdPlaceholder: "搜索快捷命令或跳转至遥测视图...",
    cmdEmpty: "未找到匹配的快捷命令。",
    cmdCloseLabel: "ESC",
    cmdTitle: "KINETIX 命令面板",
    commands: [
      { id: "p99", label: "筛选 P99 > 10ms", hint: "定位长尾延迟 Span 与代码提交差异", shortcut: "F P" },
      { id: "errors", label: "排查边缘异常", hint: "展开失败的 webhook.dispatch 火焰图", shortcut: "F E" },
      { id: "sdk", label: "跳转至 SDK 文档", hint: "TS、Go、Rust 与 Python 快速接入代码", shortcut: "G S" },
      { id: "calc", label: "Span 计费计算器", hint: "实时测算 50M–5B 月度写入与保留费用", shortcut: "G C" },
      { id: "reset", label: "重置过滤条件", hint: "恢复工作台中的全部实时 Span 列表", shortcut: "R" },
    ],
    badge: "RELEASE 2.4 · 全量无采样链路引擎",
    headline: "为绝不能卡顿的系统而生。",
    subtitle:
      "以亚毫秒级极低开销捕获每一次分布式调用。在键盘优先的黑曜石工作台中，秒级定位 P99 长尾延迟与边缘异常堆栈。",
    primaryCta: "免费开启追踪",
    installCmd: "npx @kinetix/cli init",
    copiedLabel: "已复制",
    copyLabel: "复制",
    workbenchTitle: "kinetix-prod · cn-east-1",
    filterAriaLabel: "过滤链路追踪",
    filters: {
      all: "全部 Span",
      p99: "P99 慢请求",
      errors: "边缘异常",
    },
    workbenchHint: "点击任意追踪行，原地展开多段火焰图瀑布流与 Commit Diff 排查",
    waterfallTitle: "火焰图耗时瀑布流",
    commitDiffTitle: "代码提交差异定位",
    msUnit: "ms",
    histogramEyebrow: "延迟分位直方图",
    histogramTitle: "精准锁定任意时间窗口的长尾毛刺。",
    histogramSubtitle:
      "切换观测窗口，直接基于未采样原始 Span 实时计算 P50、P95 与 P99 延迟分桶分布。",
    windowAriaLabel: "直方图时间窗口",
    windows: { "15m": "15分钟", "1h": "1小时", "24h": "24小时", "7d": "7天" },
    histMetricsLabels: {
      throughput: "吞吐量",
      p50: "P50 中位数",
      p95: "P95 分位",
      p99: "P99 长尾",
      errors: "异常率",
    },
    histLegend: { p50: "P50 基线", p95: "P95 偏高", p99: "P99 尾刺" },
    histHoverHint: "悬停或点击柱条查看延迟区间详情",
    histBucketPrefix: "分桶区间",
    sdkEyebrow: "多语言 OPENTELEMETRY SDK",
    sdkTitle: "四大主流运行时零改造 OTLP 接入。",
    sdkSubtitle: "将现有 OpenTelemetry Exporter 指向 Kinetix，享受原生 gRPC 流式上报与全量零采样保真。",
    sdkLangAriaLabel: "选择 SDK 语言",
    sdkLabels: {
      typescript: "TypeScript",
      go: "Go",
      rust: "Rust",
      python: "Python",
    },
    bentoEyebrow: "黑曜石遥测架构",
    bentoTitle: "支撑每一条链路秒级排查的五大工程基元。",
    bentoLaunchCmdLabel: "唤起 ⌘K 面板",
    bento: [
      {
        tag: "列式检索内核",
        title: "百亿级链路 Span，亚毫秒级任意维度实时过滤。",
        desc: "无需提前预设聚合指标，tenant_id 或 git_sha 等高基数 Trace 标签即查即得。",
        wide: true,
        metric: "0.38 ms 扫描中位值",
      },
      {
        tag: "键盘流工作台",
        title: "按下 ⌘K 直达故障现场。",
        desc: "从尾延迟毛刺一键跳转至对应的代码提交记录与上下文载荷，全程无需鼠标。",
        wide: false,
        metric: "< 12ms 面板响应",
      },
      {
        tag: "原生 OPENTELEMETRY",
        title: "一行环境变量无侵入接入。",
        desc: "兼容任意标准 OTLP gRPC/HTTP 上报端，零代码改造即可切换。",
        wide: false,
        metric: "OTLP gRPC + HTTP/2",
      },
      {
        tag: "100% 长尾捕获",
        title: "零采样全量保留异常与慢请求。",
        desc: "拒绝头部随机丢弃 95% 样本，完整留存每一次 P99 尖峰与边缘报错轨迹。",
        wide: false,
        metric: "100% 链路保真",
      },
      {
        tag: "代码提交关联",
        title: "自动定位上线回归 Diff。",
        desc: "将 Span 耗时突增秒级关联到具体 Git SHA 与数据库锁竞争语句。",
        wide: false,
        metric: "Git SHA + SQL AST",
      },
    ],
    calcEyebrow: "SPAN 写入量与保留周期计算器",
    calcTitle: "按量透明计费，绝不按开发者席位加价。",
    calcSubtitle: "选择月度 Span 写入规模，实时估算 NVMe 热查询天数、冷归档时长与月度总支出。",
    calcVolumeLabel: "月度 SPAN 写入规模",
    calcExtendedToggle: "开启 +30天 合规热保留扩展",
    calcMonthlyCostLabel: "预估月度费用",
    calcHotRetentionLabel: "NVMe 热查询窗口",
    calcArchiveRetentionLabel: "Parquet 冷归档保留",
    calcRateLabel: "折合每百万 Span 单价",
    calcPerMonth: "/月",
    calcTiers: {
      "50m": { label: "50M", badge: "成长版", baseCost: 49, hotDays: 30, archiveDays: 180, perMillion: "$0.98", daysSuffix: "天" },
      "500m": { label: "500M", badge: "扩展版", baseCost: 290, hotDays: 45, archiveDays: 365, perMillion: "$0.58", daysSuffix: "天" },
      "5b": { label: "5B", badge: "企业版", baseCost: 1890, hotDays: 90, archiveDays: 730, perMillion: "$0.38", daysSuffix: "天" },
    },
    edgeEyebrow: "全球边缘接入节点延迟矩阵",
    edgeTitle: "Anycast 边缘采集节点距业务负载不足 1 毫秒。",
    edgeSubtitle: "6 大核心边缘节点通过区域专网直连列式存储引擎，实现超低抖动流式汇聚。",
    edgeEndpointLabel: "当前选定写入端点",
    edgeLossLabel: "丢包率",
    edgeNodes: [
      { code: "iad1", city: "阿什本 · 美东", rtt: "0.38 ms", loadPct: 44, loss: "0.000%" },
      { code: "fra1", city: "法兰克福 · 欧中", rtt: "0.51 ms", loadPct: 52, loss: "0.000%" },
      { code: "sin1", city: "新加坡 · 亚太南", rtt: "0.74 ms", loadPct: 38, loss: "0.000%" },
      { code: "nrt1", city: "东京 · 亚太东", rtt: "0.46 ms", loadPct: 49, loss: "0.000%" },
      { code: "gru1", city: "圣保罗 · 南美东", rtt: "0.89 ms", loadPct: 29, loss: "0.000%" },
      { code: "syd1", city: "悉尼 · 大洋洲", rtt: "0.82 ms", loadPct: 31, loss: "0.000%" },
    ],
    closingEyebrow: "90 秒完成接入部署",
    closingTitle: "在用户感知之前，看清每一毫秒的波动。",
    closingDesc: "立即开始全量无采样 OpenTelemetry 链路采集，体验 ⌘K 级键盘流故障排查。",
    closingCta: "部署 Kinetix",
    closingSecondaryCta: "打开 ⌘K 面板",
    footerDesc: "黑曜石级分布式链路追踪平台，为工程团队提供亚毫秒火焰图与全量 OTLP 接入。",
    footerStatus: "全球 6 个边缘节点全部在线",
    footerColumns: [
      {
        heading: "实时遥测",
        links: [
          { label: "火焰图工作台", href: "#workbench" },
          { label: "延迟分布直方图", href: "#histogram" },
          { label: "边缘节点矩阵", href: "#edge" },
          { label: "列式检索内核", href: "#bento" },
        ],
      },
      {
        heading: "开发者",
        links: [
          { label: "SDK 快速接入", href: "#sdk" },
          { label: "CLI 初始化命令", href: "#hero" },
          { label: "⌘K 命令面板", href: "#workbench" },
          { label: "OTLP gRPC 协议", href: "#sdk" },
        ],
      },
      {
        heading: "平台能力",
        links: [
          { label: "Span 成本计算器", href: "#calculator" },
          { label: "NVMe 热保留", href: "#calculator" },
          { label: "提交差异定位", href: "#workbench" },
          { label: "立即部署", href: "#deploy" },
        ],
      },
    ],
    footer: "Design Codex 原创虚构开发者 SaaS 展示（dark-precision-saas 规范实现）。",
    traceDetails: {
      tr_91a8f: { ...SHARED_TRACE_DETAILS.tr_91a8f, rootCause: "异步 WebCrypto 验签命中边缘 JWKS 热缓存，耗时稳定在 0.42 ms。" },
      tr_91a90: { ...SHARED_TRACE_DETAILS.tr_91a90, rootCause: "行级 FOR UPDATE 锁在热点组织余额记录上发生 12.7 ms 锁竞争。" },
      tr_91a91: { ...SHARED_TRACE_DETAILS.tr_91a91, rootCause: "HNSW efSearch=32 在 L2 内存分片内完成亚毫秒级向量检索。" },
      tr_91a92: { ...SHARED_TRACE_DETAILS.tr_91a92, rootCause: "下游 Webhook 接收端挂起 31.1 ms 后触发超时熔断。" },
      tr_91a93: { ...SHARED_TRACE_DETAILS.tr_91a93, rootCause: "通过批量二进制 mget 在单次往返内完成 64 个缓存键预热。" },
    },
  },
  "zh-TW": {
    navAriaLabel: "產品導覽",
    nav: ["即時遙測", "延遲分布", "SDK 接入", "用量計費"],
    ctaNav: "立即開始",
    cmdTriggerAria: "開啟命令面板",
    cmdPlaceholder: "搜尋快捷命令或跳轉至遙測檢視...",
    cmdEmpty: "找不到符合的命令。",
    cmdCloseLabel: "ESC",
    cmdTitle: "KINETIX 命令面板",
    commands: [
      { id: "p99", label: "篩選 P99 > 10ms", hint: "定位長尾延遲 Span 與程式碼提交差異", shortcut: "F P" },
      { id: "errors", label: "排查邊緣異常", hint: "展開失敗的 webhook.dispatch 火焰圖", shortcut: "F E" },
      { id: "sdk", label: "跳轉至 SDK 文件", hint: "TS、Go、Rust 與 Python 快速接入範例", shortcut: "G S" },
      { id: "calc", label: "Span 計費計算器", hint: "即時試算 50M–5B 月度寫入與保留費用", shortcut: "G C" },
      { id: "reset", label: "重設篩選條件", hint: "恢復工作台中的全部即時 Span 列表", shortcut: "R" },
    ],
    badge: "RELEASE 2.4 · 全量無取樣追蹤引擎",
    headline: "為絕不能卡頓的系統而生。",
    subtitle:
      "以亞毫秒級極低開銷擷取每一次分散式呼叫。在鍵盤優先的黑曜石工作台中，秒級定位 P99 長尾延遲與邊緣異常堆疊。",
    primaryCta: "免費開啟追蹤",
    installCmd: "npx @kinetix/cli init",
    copiedLabel: "已複製",
    copyLabel: "複製",
    workbenchTitle: "kinetix-prod · ap-east-1",
    filterAriaLabel: "篩選追蹤鏈路",
    filters: {
      all: "全部 Span",
      p99: "P99 慢請求",
      errors: "邊緣異常",
    },
    workbenchHint: "點擊任意追蹤列，原地展開多段火焰圖瀑布流與 Commit Diff 排查",
    waterfallTitle: "火焰圖耗時瀑布流",
    commitDiffTitle: "程式碼提交差異定位",
    msUnit: "ms",
    histogramEyebrow: "延遲分位直方圖",
    histogramTitle: "精準鎖定任意時間視窗的長尾尖峰。",
    histogramSubtitle:
      "切換觀測視窗，直接基於未取樣原始 Span 即時計算 P50、P95 與 P99 延遲分桶分布。",
    windowAriaLabel: "直方圖時間視窗",
    windows: { "15m": "15分鐘", "1h": "1小時", "24h": "24小時", "7d": "7天" },
    histMetricsLabels: {
      throughput: "吞吐量",
      p50: "P50 中位數",
      p95: "P95 分位",
      p99: "P99 長尾",
      errors: "異常率",
    },
    histLegend: { p50: "P50 基線", p95: "P95 偏高", p99: "P99 尾刺" },
    histHoverHint: "懸停或點擊長條檢視延遲區間詳情",
    histBucketPrefix: "分桶區間",
    sdkEyebrow: "多語言 OPENTELEMETRY SDK",
    sdkTitle: "四大主流執行環境零改造 OTLP 接入。",
    sdkSubtitle: "將現有 OpenTelemetry Exporter 指向 Kinetix，享受原生 gRPC 串流上報與全量無取樣保真。",
    sdkLangAriaLabel: "選擇 SDK 語言",
    sdkLabels: {
      typescript: "TypeScript",
      go: "Go",
      rust: "Rust",
      python: "Python",
    },
    bentoEyebrow: "黑曜石遙測架構",
    bentoTitle: "支撐每一條鏈路秒級排查的五大工程基元。",
    bentoLaunchCmdLabel: "喚起 ⌘K 面板",
    bento: [
      {
        tag: "欄式檢索核心",
        title: "百億級追蹤 Span，亞毫秒級任意維度即時篩選。",
        desc: "無需提前預設彙總指標，tenant_id 或 git_sha 等高基數 Trace 標籤即查即得。",
        wide: true,
        metric: "0.38 ms 掃描中位值",
      },
      {
        tag: "鍵盤優先工作台",
        title: "按下 ⌘K 直達故障現場。",
        desc: "從尾延遲尖峰一鍵跳轉至對應的程式碼提交紀錄與上下文載荷，全程無需滑鼠。",
        wide: false,
        metric: "< 12ms 面板回應",
      },
      {
        tag: "原生 OPENTELEMETRY",
        title: "一行環境變數無侵入接入。",
        desc: "相容任意標準 OTLP gRPC/HTTP 匯出端，零程式碼改造即可切換。",
        wide: false,
        metric: "OTLP gRPC + HTTP/2",
      },
      {
        tag: "100% 長尾擷取",
        title: "無取樣全量保留異常與慢請求。",
        desc: "拒絕頭部隨機丟棄 95% 樣本，完整留存每一次 P99 尖峰與邊緣錯誤軌跡。",
        wide: false,
        metric: "100% 鏈路保真",
      },
      {
        tag: "程式碼提交關聯",
        title: "自動定位上線回歸 Diff。",
        desc: "將 Span 耗時突增秒級關聯到具體 Git SHA 與資料庫鎖競爭語句。",
        wide: false,
        metric: "Git SHA + SQL AST",
      },
    ],
    calcEyebrow: "SPAN 寫入量與保留週期計算器",
    calcTitle: "按量透明計費，絕不按開發者席位加價。",
    calcSubtitle: "選擇月度 Span 寫入規模，即時估算 NVMe 熱查詢天數、冷封存時長與月度總支出。",
    calcVolumeLabel: "月度 SPAN 寫入規模",
    calcExtendedToggle: "開啟 +30天 合規熱保留擴充",
    calcMonthlyCostLabel: "預估月度費用",
    calcHotRetentionLabel: "NVMe 熱查詢視窗",
    calcArchiveRetentionLabel: "Parquet 冷封存保留",
    calcRateLabel: "折合每百萬 Span 單價",
    calcPerMonth: "/月",
    calcTiers: {
      "50m": { label: "50M", badge: "成長版", baseCost: 49, hotDays: 30, archiveDays: 180, perMillion: "$0.98", daysSuffix: "天" },
      "500m": { label: "500M", badge: "擴展版", baseCost: 290, hotDays: 45, archiveDays: 365, perMillion: "$0.58", daysSuffix: "天" },
      "5b": { label: "5B", badge: "企業版", baseCost: 1890, hotDays: 90, archiveDays: 730, perMillion: "$0.38", daysSuffix: "天" },
    },
    edgeEyebrow: "全球邊緣接入節點延遲矩陣",
    edgeTitle: "Anycast 邊緣採集節點距業務負載不足 1 毫秒。",
    edgeSubtitle: "6 大核心邊緣節點透過區域專網直連欄式儲存引擎，實現超低抖動串流匯聚。",
    edgeEndpointLabel: "目前選定寫入端點",
    edgeLossLabel: "封包遺失率",
    edgeNodes: [
      { code: "iad1", city: "阿什本 · 美東", rtt: "0.38 ms", loadPct: 44, loss: "0.000%" },
      { code: "fra1", city: "法蘭克福 · 歐中", rtt: "0.51 ms", loadPct: 52, loss: "0.000%" },
      { code: "sin1", city: "新加坡 · 亞太南", rtt: "0.74 ms", loadPct: 38, loss: "0.000%" },
      { code: "nrt1", city: "東京 · 亞太東", rtt: "0.46 ms", loadPct: 49, loss: "0.000%" },
      { code: "gru1", city: "聖保羅 · 南美東", rtt: "0.89 ms", loadPct: 29, loss: "0.000%" },
      { code: "syd1", city: "雪梨 · 大洋洲", rtt: "0.82 ms", loadPct: 31, loss: "0.000%" },
    ],
    closingEyebrow: "90 秒完成接入部署",
    closingTitle: "在使用者察覺之前，看清每一毫秒的波動。",
    closingDesc: "立即開始全量無取樣 OpenTelemetry 鏈路採集，體驗 ⌘K 級鍵盤流故障排查。",
    closingCta: "部署 Kinetix",
    closingSecondaryCta: "開啟 ⌘K 面板",
    footerDesc: "黑曜石級分散式鏈路追蹤平台，為工程團隊提供亞毫秒火焰圖與全量 OTLP 接入。",
    footerStatus: "全球 6 個邊緣節點全部上線",
    footerColumns: [
      {
        heading: "即時遙測",
        links: [
          { label: "火焰圖工作台", href: "#workbench" },
          { label: "延遲分布直方圖", href: "#histogram" },
          { label: "邊緣節點矩陣", href: "#edge" },
          { label: "欄式檢索核心", href: "#bento" },
        ],
      },
      {
        heading: "開發者",
        links: [
          { label: "SDK 快速接入", href: "#sdk" },
          { label: "CLI 初始化命令", href: "#hero" },
          { label: "⌘K 命令面板", href: "#workbench" },
          { label: "OTLP gRPC 協定", href: "#sdk" },
        ],
      },
      {
        heading: "平台能力",
        links: [
          { label: "Span 成本計算器", href: "#calculator" },
          { label: "NVMe 熱保留", href: "#calculator" },
          { label: "提交差異定位", href: "#workbench" },
          { label: "立即部署", href: "#deploy" },
        ],
      },
    ],
    footer: "Design Codex 原創虛構開發者 SaaS 展示（dark-precision-saas 規範實作）。",
    traceDetails: {
      tr_91a8f: { ...SHARED_TRACE_DETAILS.tr_91a8f, rootCause: "非同步 WebCrypto 驗簽命中邊緣 JWKS 熱快取，耗時穩定於 0.42 ms。" },
      tr_91a90: { ...SHARED_TRACE_DETAILS.tr_91a90, rootCause: "列級 FOR UPDATE 鎖在熱點組織餘額紀錄上發生 12.7 ms 鎖競爭。" },
      tr_91a91: { ...SHARED_TRACE_DETAILS.tr_91a91, rootCause: "HNSW efSearch=32 於 L2 記憶體分片內完成亞毫秒級向量檢索。" },
      tr_91a92: { ...SHARED_TRACE_DETAILS.tr_91a92, rootCause: "下游 Webhook 端點掛起 31.1 ms 後觸發逾時熔斷。" },
      tr_91a93: { ...SHARED_TRACE_DETAILS.tr_91a93, rootCause: "透過批次二進位 mget 於單次往返內完成 64 個快取鍵預熱。" },
    },
  },
  ja: {
    navAriaLabel: "製品ナビゲーション",
    nav: ["テレメトリ", "ヒストグラム", "SDK", "料金"],
    ctaNav: "今すぐ開始",
    cmdTriggerAria: "コマンドパレットを開く",
    cmdPlaceholder: "コマンドを検索またはテレメトリ画面へ移動...",
    cmdEmpty: "一致するコマンドが見つかりません。",
    cmdCloseLabel: "ESC",
    cmdTitle: "KINETIX コマンドパレット",
    commands: [
      { id: "p99", label: "P99 > 10ms を絞り込む", hint: "テール遅延スパンとコミット差分を展開", shortcut: "F P" },
      { id: "errors", label: "エッジエラーを調査", hint: "失敗中の webhook.dispatch 波形を開く", shortcut: "F E" },
      { id: "sdk", label: "SDK ドキュメントへ移動", hint: "TS / Go / Rust / Python クイックスタート", shortcut: "G S" },
      { id: "calc", label: "スパン料金計算機", hint: "50M〜5B の月額費用と保持期間を試算", shortcut: "G C" },
      { id: "reset", label: "フィルタをリセット", hint: "ワークベンチの全スパン表示に戻す", shortcut: "R" },
    ],
    badge: "RELEASE 2.4 · ゼロサンプリング・トレースエンジン",
    headline: "止められないシステムのために。",
    subtitle:
      "サブミリ秒のオーバーヘッドですべての分散スパンを取得。キーボード主導のワークベンチから P99 遅延とスタックフレームを即座に切り分けます。",
    primaryCta: "無料でトレース開始",
    installCmd: "npx @kinetix/cli init",
    copiedLabel: "コピー完了",
    copyLabel: "コピー",
    workbenchTitle: "kinetix-prod · ap-northeast-1",
    filterAriaLabel: "トレースを絞り込む",
    filters: {
      all: "全スパン",
      p99: "P99 遅延",
      errors: "エッジエラー",
    },
    workbenchHint: "任意のトレース行をクリックするとフレームグラフとコミット差分を展開します",
    waterfallTitle: "フレームグラフ・ウォーターフォール",
    commitDiffTitle: "コミット差分インスペクタ",
    msUnit: "ms",
    histogramEyebrow: "レイテンシ分布ヒストグラム",
    histogramTitle: "あらゆる時間窓のテールスパイクを即座に特定。",
    histogramSubtitle:
      "時間ウィンドウを切り替え、未集計の生スパンから直接算出された P50・P95・P99 分布を確認できます。",
    windowAriaLabel: "ヒストグラムの時間窓",
    windows: { "15m": "15分", "1h": "1時間", "24h": "24時間", "7d": "7日" },
    histMetricsLabels: {
      throughput: "スループット",
      p50: "P50 中央値",
      p95: "P95 テール",
      p99: "P99 テール",
      errors: "エラー率",
    },
    histLegend: { p50: "P50 ベース", p95: "P95 警戒", p99: "P99 スパイク" },
    histHoverHint: "バーをホバーまたはタップして区間詳細を確認",
    histBucketPrefix: "バケット",
    sdkEyebrow: "マルチ言語 OPENTELEMETRY SDK",
    sdkTitle: "4 つの主要ランタイムへ即座に OTLP 導入。",
    sdkSubtitle: "既存の OpenTelemetry エクスポーターを向けるだけで、ゼロ損失の gRPC ストリーム取り込みが開始します。",
    sdkLangAriaLabel: "SDK 言語を選択",
    sdkLabels: {
      typescript: "TypeScript",
      go: "Go",
      rust: "Rust",
      python: "Python",
    },
    bentoEyebrow: "オブシディアン・テレメトリ構造",
    bentoTitle: "すべてのトレースを支える 5 つの精密プリミティブ。",
    bentoLaunchCmdLabel: "⌘K パレットを開く",
    bento: [
      {
        tag: "カラムナエンジン",
        title: "数十億スパンをサブミリ秒で即時検索。",
        desc: "事前集計の推測は不要。tenant_id や git_sha などの高カーディナリティ属性をリアルタイムに絞り込めます。",
        wide: true,
        metric: "0.38 ms 中央スキャン",
      },
      {
        tag: "キーボードファースト",
        title: "⌘K で障害箇所へ直行。",
        desc: "遅延スパイクから原因コミットとペイロード差分までマウスなしで移動できます。",
        wide: false,
        metric: "< 12ms パレット表示",
      },
      {
        tag: "OPEN TELEMETRY",
        title: "環境変数 1 つで OTel 連携。",
        desc: "既存の gRPC / HTTP OTLP エクスポーターをそのまま Kinetix に接続できます。",
        wide: false,
        metric: "OTLP gRPC + HTTP/2",
      },
      {
        tag: "100% テール捕捉",
        title: "ゼロサンプリングのエラー完全保持。",
        desc: "先頭サンプリングで 95% を破棄せず、すべての P99 遅延とエッジ失敗を保存します。",
        wide: false,
        metric: "100% トレース忠実度",
      },
      {
        tag: "コミット連携",
        title: "デプロイ起因の劣化を自動差分表示。",
        desc: "スパン遅延の跳ね上がりを数秒で Git SHA と SQL ロック競合に紐付けます。",
        wide: false,
        metric: "Git SHA + SQL AST",
      },
    ],
    calcEyebrow: "スパン容量＆保持期間シミュレーター",
    calcTitle: "シート課金ゼロの明快な従量料金。",
    calcSubtitle: "月間取り込みスパン数を選び、NVMe 高速保持日数とコールドアーカイブ期間、月額コストを算出します。",
    calcVolumeLabel: "月間取り込みスパン数",
    calcExtendedToggle: "+30日 コンプライアンス高速保持を追加",
    calcMonthlyCostLabel: "推定月額コスト",
    calcHotRetentionLabel: "NVMe 高速検索ウィンドウ",
    calcArchiveRetentionLabel: "Parquet コールドアーカイブ",
    calcRateLabel: "100万スパンあたり実効単価",
    calcPerMonth: "/月",
    calcTiers: {
      "50m": { label: "50M", badge: "グロース", baseCost: 49, hotDays: 30, archiveDays: 180, perMillion: "$0.98", daysSuffix: "日" },
      "500m": { label: "500M", badge: "スケール", baseCost: 290, hotDays: 45, archiveDays: 365, perMillion: "$0.58", daysSuffix: "日" },
      "5b": { label: "5B", badge: "エンタープライズ", baseCost: 1890, hotDays: 90, archiveDays: 730, perMillion: "$0.38", daysSuffix: "日" },
    },
    edgeEyebrow: "グローバル・エッジ収集ノード遅延",
    edgeTitle: "ワークロードから 1ms 以内の Anycast コレクター。",
    edgeSubtitle: "6 つの主要エッジ POP がリージョン専用ファイバ経由でカラムナストレージへ直接ストリームします。",
    edgeEndpointLabel: "選択中の収集エンドポイント",
    edgeLossLabel: "パケット損失",
    edgeNodes: [
      { code: "iad1", city: "アッシュバーン (米国東)", rtt: "0.38 ms", loadPct: 44, loss: "0.000%" },
      { code: "fra1", city: "フランクフルト (欧州中央)", rtt: "0.51 ms", loadPct: 52, loss: "0.000%" },
      { code: "sin1", city: "シンガポール (APAC 南)", rtt: "0.74 ms", loadPct: 38, loss: "0.000%" },
      { code: "nrt1", city: "東京 (APAC 東)", rtt: "0.46 ms", loadPct: 49, loss: "0.000%" },
      { code: "gru1", city: "サンパウロ (南米東)", rtt: "0.89 ms", loadPct: 29, loss: "0.000%" },
      { code: "syd1", city: "シドニー (オセアニア)", rtt: "0.82 ms", loadPct: 31, loss: "0.000%" },
    ],
    closingEyebrow: "90 秒でデプロイ完了",
    closingTitle: "ユーザーが気づく前に、1 ミリ秒の揺らぎを捉える。",
    closingDesc: "ゼロサンプリングの OpenTelemetry 収集と ⌘K トレース解析を今すぐ始めましょう。",
    closingCta: "Kinetix をデプロイ",
    closingSecondaryCta: "⌘K パレットを開く",
    footerDesc: "サブミリ秒のフレームグラフとゼロサンプリング OTLP 取り込みを提供する開発者向けトレース基盤。",
    footerStatus: "全 6 エッジ POP 正常稼働中",
    footerColumns: [
      {
        heading: "テレメトリ",
        links: [
          { label: "トレースワークベンチ", href: "#workbench" },
          { label: "遅延ヒストグラム", href: "#histogram" },
          { label: "エッジ遅延マトリクス", href: "#edge" },
          { label: "カラムナエンジン", href: "#bento" },
        ],
      },
      {
        heading: "開発者向け",
        links: [
          { label: "SDK クイックスタート", href: "#sdk" },
          { label: "CLI リファレンス", href: "#hero" },
          { label: "⌘K コマンドバー", href: "#workbench" },
          { label: "OTLP gRPC 取り込み", href: "#sdk" },
        ],
      },
      {
        heading: "プラットフォーム",
        links: [
          { label: "スパン料金計算機", href: "#calculator" },
          { label: "NVMe 高速保持", href: "#calculator" },
          { label: "コミット差分解析", href: "#workbench" },
          { label: "Kinetix をデプロイ", href: "#deploy" },
        ],
      },
    ],
    footer: "Design Codex 向けの架空開発者 SaaS 展示（dark-precision-saas）。",
    traceDetails: {
      tr_91a8f: { ...SHARED_TRACE_DETAILS.tr_91a8f, rootCause: "非同期 WebCrypto 検証がエッジ JWKS キャッシュにヒットし 0.42 ms で完了。" },
      tr_91a90: { ...SHARED_TRACE_DETAILS.tr_91a90, rootCause: "残高レコードに対する行レベル FOR UPDATE ロック競合が 12.7 ms 発生。" },
      tr_91a91: { ...SHARED_TRACE_DETAILS.tr_91a91, rootCause: "HNSW efSearch=32 が L2 メモリシャード上でサブミリ秒検索を完了。" },
      tr_91a92: { ...SHARED_TRACE_DETAILS.tr_91a92, rootCause: "下流 Webhook 先が 31.1 ms 応答停止しワーカータイムアウトを発火。" },
      tr_91a93: { ...SHARED_TRACE_DETAILS.tr_91a93, rootCause: "バイナリ mget バッチにより 64 キャッシュキーを 1 往復でハイドレート。" },
    },
  },
  ko: {
    navAriaLabel: "제품 내비게이션",
    nav: ["텔레메트리", "히스토그램", "SDK", "요금제"],
    ctaNav: "시작하기",
    cmdTriggerAria: "명령 팔레트 열기",
    cmdPlaceholder: "명령어를 검색하거나 텔레메트리 보기로 이동...",
    cmdEmpty: "일치하는 명령어가 없습니다.",
    cmdCloseLabel: "ESC",
    cmdTitle: "KINETIX 명령 팔레트",
    commands: [
      { id: "p99", label: "P99 > 10ms 필터링", hint: "꼬리 지연 스팬 및 커밋 디프 확장", shortcut: "F P" },
      { id: "errors", label: "엣지 오류 검사", hint: "실패한 webhook.dispatch 워터폴 열기", shortcut: "F E" },
      { id: "sdk", label: "SDK 문서로 이동", hint: "TS, Go, Rust, Python 빠른 연동", shortcut: "G S" },
      { id: "calc", label: "스팬 볼륨 계산기", hint: "50M–5B 월간 비용 및 보관 기간 산정", shortcut: "G C" },
      { id: "reset", label: "필터 초기화", hint: "워크벤치 전체 라이브 스팬 복원", shortcut: "R" },
    ],
    badge: "RELEASE 2.4 · 무샘플링 트레이스 엔진",
    headline: "멈출 수 없는 시스템을 위해 설계.",
    subtitle:
      "서브밀리초 오버헤드로 모든 분산 스팬을 수집하세요. 키보드 우선 워크벤치에서 P99 지연과 라이브 스택 프레임을 즉시 추적합니다.",
    primaryCta: "무료로 추적 시작",
    installCmd: "npx @kinetix/cli init",
    copiedLabel: "복사됨",
    copyLabel: "복사",
    workbenchTitle: "kinetix-prod · ap-northeast-2",
    filterAriaLabel: "트레이스 필터링",
    filters: {
      all: "전체 스팬",
      p99: "P99 지연",
      errors: "엣지 오류",
    },
    workbenchHint: "트레이스 행을 클릭하면 다중 스팬 플레임그래프와 커밋 디프가 펼쳐집니다",
    waterfallTitle: "플레임그래프 워터폴",
    commitDiffTitle: "커밋 디프 인스펙터",
    msUnit: "ms",
    histogramEyebrow: "지연 분포 히스토그램",
    histogramTitle: "모든 시간 창에서 꼬리 스파이크를 정확히 포착.",
    histogramSubtitle:
      "시간 창을 전환해 사전 집계 없는 원시 스팬 기반 P50, P95, P99 지연 버킷 분포를 확인하세요.",
    windowAriaLabel: "히스토그램 시간 창",
    windows: { "15m": "15분", "1h": "1시간", "24h": "24시간", "7d": "7일" },
    histMetricsLabels: {
      throughput: "처리량",
      p50: "P50 중앙값",
      p95: "P95 백분위",
      p99: "P99 꼬리",
      errors: "오류율",
    },
    histLegend: { p50: "P50 기준선", p95: "P95 상승", p99: "P99 스파이크" },
    histHoverHint: "막대에 마우스를 올리거나 탭해 버킷 범위를 확인하세요",
    histBucketPrefix: "버킷",
    sdkEyebrow: "다중 언어 OPENTELEMETRY SDK",
    sdkTitle: "4개 런타임에서 코드 수정 없는 OTLP 수집.",
    sdkSubtitle: "기존 OpenTelemetry 익스포터를 Kinetix로 지정해 무손실 gRPC 스트리밍을 시작하세요.",
    sdkLangAriaLabel: "SDK 언어 선택",
    sdkLabels: {
      typescript: "TypeScript",
      go: "Go",
      rust: "Rust",
      python: "Python",
    },
    bentoEyebrow: "옵시디언 텔레메트리 아키텍처",
    bentoTitle: "모든 트레이스를 뒷받침하는 5가지 정밀 프리미티브.",
    bentoLaunchCmdLabel: "⌘K 팔레트 열기",
    bento: [
      {
        tag: "컬럼형 엔진",
        title: "수십억 스팬을 서브밀리초로 실시간 조회.",
        desc: "사전 집계 없이 tenant_id, git_sha 같은 고카디널리티 속성을 즉시 필터링합니다.",
        wide: true,
        metric: "0.38 ms 스캔 중앙값",
      },
      {
        tag: "키보드 우선",
        title: "⌘K로 장애 지점까지 즉시 이동.",
        desc: "마우스 없이 지연 스파이크에서 원인 커밋과 페이로드 차이로 바로 점프하세요.",
        wide: false,
        metric: "< 12ms 팔레트 응답",
      },
      {
        tag: "OPEN TELEMETRY",
        title: "환경 변수 하나로 OTel 연동.",
        desc: "기존 gRPC 또는 HTTP OTLP 익스포터를 코드 수정 없이 연결할 수 있습니다.",
        wide: false,
        metric: "OTLP gRPC + HTTP/2",
      },
      {
        tag: "100% 꼬리 포착",
        title: "무샘플링 오류·지연 완전 보관.",
        desc: "헤드 샘플링으로 95%를 버리지 않고 모든 P99 스파이크와 엣지 오류를 보존합니다.",
        wide: false,
        metric: "100% 트레이스 충실도",
      },
      {
        tag: "커밋 연동 분석",
        title: "배포 회귀 디프 자동 상관 분석.",
        desc: "스팬 지연 급증을 몇 초 만에 정확한 Git SHA 및 SQL 락 경합과 연결합니다.",
        wide: false,
        metric: "Git SHA + SQL AST",
      },
    ],
    calcEyebrow: "스팬 볼륨 및 보관 비용 계산기",
    calcTitle: "좌석당 추가 과금 없는 예측 가능한 가격.",
    calcSubtitle: "월간 수집 스팬 볼륨을 선택해 NVMe 핫 보관 기간, 콜드 아카이브 및 월 비용을 계산하세요.",
    calcVolumeLabel: "월간 수집 스팬 규모",
    calcExtendedToggle: "+30일 컴플라이언스 핫 보관 추가",
    calcMonthlyCostLabel: "예상 월간 비용",
    calcHotRetentionLabel: "NVMe 핫 쿼리 창",
    calcArchiveRetentionLabel: "Parquet 콜드 아카이브",
    calcRateLabel: "100만 스팬당 실효 단가",
    calcPerMonth: "/월",
    calcTiers: {
      "50m": { label: "50M", badge: "그로스", baseCost: 49, hotDays: 30, archiveDays: 180, perMillion: "$0.98", daysSuffix: "일" },
      "500m": { label: "500M", badge: "스케일", baseCost: 290, hotDays: 45, archiveDays: 365, perMillion: "$0.58", daysSuffix: "일" },
      "5b": { label: "5B", badge: "엔터프라이즈", baseCost: 1890, hotDays: 90, archiveDays: 730, perMillion: "$0.38", daysSuffix: "일" },
    },
    edgeEyebrow: "글로벌 엣지 수집 노드 지연 매트릭스",
    edgeTitle: "워크로드 1ms 이내의 Anycast OTLP 컬렉터.",
    edgeSubtitle: "6개 티어-1 엣지 POP이 지역 전용 광망을 통해 컬럼형 스토리지로 직접 스트리밍합니다.",
    edgeEndpointLabel: "활성 수집 엔드포인트",
    edgeLossLabel: "패킷 손실",
    edgeNodes: [
      { code: "iad1", city: "애슈번 · 미국 동부", rtt: "0.38 ms", loadPct: 44, loss: "0.000%" },
      { code: "fra1", city: "프랑크푸르트 · 유럽 중부", rtt: "0.51 ms", loadPct: 52, loss: "0.000%" },
      { code: "sin1", city: "싱가포르 · APAC 남부", rtt: "0.74 ms", loadPct: 38, loss: "0.000%" },
      { code: "nrt1", city: "도쿄 · APAC 동부", rtt: "0.46 ms", loadPct: 49, loss: "0.000%" },
      { code: "gru1", city: "상파울루 · 남미 동부", rtt: "0.89 ms", loadPct: 29, loss: "0.000%" },
      { code: "syd1", city: "시드니 · 오세아니아", rtt: "0.82 ms", loadPct: 31, loss: "0.000%" },
    ],
    closingEyebrow: "90초 만에 배포 완료",
    closingTitle: "사용자가 체감하기 전에 모든 밀리초를 확인하세요.",
    closingDesc: "무샘플링 OpenTelemetry 수집과 ⌘K 트레이스 탐색을 지금 바로 시작하세요.",
    closingCta: "Kinetix 배포하기",
    closingSecondaryCta: "⌘K 팔레트 열기",
    footerDesc: "엔지니어링 팀을 위한 옵시디언급 분산 추적, 서브밀리초 플레임그래프, 무샘플링 OTLP 플랫폼.",
    footerStatus: "전체 6개 엣지 POP 정상 가동",
    footerColumns: [
      {
        heading: "텔레메트리",
        links: [
          { label: "트레이스 워크벤치", href: "#workbench" },
          { label: "지연 히스토그램", href: "#histogram" },
          { label: "엣지 지연 매트릭스", href: "#edge" },
          { label: "컬럼형 엔진", href: "#bento" },
        ],
      },
      {
        heading: "개발자",
        links: [
          { label: "SDK 빠른 시작", href: "#sdk" },
          { label: "CLI 레퍼런스", href: "#hero" },
          { label: "⌘K 명령 바", href: "#workbench" },
          { label: "OTLP gRPC 수집", href: "#sdk" },
        ],
      },
      {
        heading: "플랫폼",
        links: [
          { label: "볼륨 계산기", href: "#calculator" },
          { label: "NVMe 핫 보관", href: "#calculator" },
          { label: "커밋 디프 엔진", href: "#workbench" },
          { label: "Kinetix 배포", href: "#deploy" },
        ],
      },
    ],
    footer: "Design Codex용 가상 개발자 SaaS 쇼케이스 (dark-precision-saas).",
    traceDetails: {
      tr_91a8f: { ...SHARED_TRACE_DETAILS.tr_91a8f, rootCause: "비동기 WebCrypto 검증이 엣지 JWKS 캐시에 적중해 0.42 ms로 완료되었습니다." },
      tr_91a90: { ...SHARED_TRACE_DETAILS.tr_91a90, rootCause: "잔액 레코드에 대한 행 단위 FOR UPDATE 잠금 경합이 12.7 ms 발생했습니다." },
      tr_91a91: { ...SHARED_TRACE_DETAILS.tr_91a91, rootCause: "HNSW efSearch=32가 L2 샤드 내에서 서브밀리초 벡터 검색을 마쳤습니다." },
      tr_91a92: { ...SHARED_TRACE_DETAILS.tr_91a92, rootCause: "하위 웹훅 엔드포인트가 31.1 ms 지연된 후 워커 타임아웃에 도달했습니다." },
      tr_91a93: { ...SHARED_TRACE_DETAILS.tr_91a93, rootCause: "이진 mget 배치 호출로 64개 캐시 키를 단일 왕복으로 채웠습니다." },
    },
  },
  es: {
    navAriaLabel: "Navegación del producto",
    nav: ["Telemetría", "Histograma", "SDK", "Precios"],
    ctaNav: "Empezar",
    cmdTriggerAria: "Abrir paleta de comandos",
    cmdPlaceholder: "Filtrar comandos o saltar a la vista de telemetría...",
    cmdEmpty: "No se encontraron comandos.",
    cmdCloseLabel: "ESC",
    cmdTitle: "PALETA DE COMANDOS KINETIX",
    commands: [
      { id: "p99", label: "Filtrar P99 > 10ms", hint: "Aislar latencia extrema y diff del commit", shortcut: "F P" },
      { id: "errors", label: "Inspeccionar errores edge", hint: "Abrir cascada fallida de webhook.dispatch", shortcut: "F E" },
      { id: "sdk", label: "Ir a docs del SDK", hint: "Guía rápida OTel para TS, Go, Rust y Python", shortcut: "G S" },
      { id: "calc", label: "Calculadora de volumen", hint: "Estimar coste mensual de 50M a 5B spans", shortcut: "G C" },
      { id: "reset", label: "Restablecer filtros", hint: "Mostrar todos los spans en vivo", shortcut: "R" },
    ],
    badge: "VERSIÓN 2.4 · MOTOR DE TRAZAS SIN MUESTREO",
    headline: "Hecho para sistemas que no pueden detenerse.",
    subtitle:
      "Captura cada span distribuido con sobrecarga submilisegundo. Aísla la latencia P99 e inspecciona trazas en vivo desde un entorno centrado en el teclado.",
    primaryCta: "Probar gratis",
    installCmd: "npx @kinetix/cli init",
    copiedLabel: "Copiado",
    copyLabel: "Copiar",
    workbenchTitle: "kinetix-prod · eu-south-2",
    filterAriaLabel: "Filtrar trazas",
    filters: {
      all: "Todos",
      p99: "Latencia P99",
      errors: "Errores edge",
    },
    workbenchHint: "Pulsa cualquier fila para desplegar su cascada flamegraph y diff de commit",
    waterfallTitle: "CASCADA FLAMEGRAPH",
    commitDiffTitle: "INSPECTOR DE COMMIT DIFF",
    msUnit: "ms",
    histogramEyebrow: "HISTOGRAMA DE DISTRIBUCIÓN DE LATENCIA",
    histogramTitle: "Localiza picos extremos en cualquier ventana temporal.",
    histogramSubtitle:
      "Cambia el intervalo para inspeccionar percentiles P50, P95 y P99 calculados directamente sobre spans sin muestreo.",
    windowAriaLabel: "Ventana temporal del histograma",
    windows: { "15m": "15m", "1h": "1h", "24h": "24h", "7d": "7d" },
    histMetricsLabels: {
      throughput: "Rendimiento",
      p50: "Mediana P50",
      p95: "Cola P95",
      p99: "Cola P99",
      errors: "Tasa de error",
    },
    histLegend: { p50: "Base P50", p95: "Elevado P95", p99: "Pico P99" },
    histHoverHint: "Pasa o toca una barra para ver el rango del intervalo",
    histBucketPrefix: "Cubeta",
    sdkEyebrow: "SDK OPENTELEMETRY MULTILENGUAJE",
    sdkTitle: "Ingesta OTLP inmediata en cuatro entornos.",
    sdkSubtitle: "Apunta tu exportador OpenTelemetry existente a Kinetix con streaming gRPC nativo y cero pérdida.",
    sdkLangAriaLabel: "Seleccionar lenguaje del SDK",
    sdkLabels: {
      typescript: "TypeScript",
      go: "Go",
      rust: "Rust",
      python: "Python",
    },
    bentoEyebrow: "ARQUITECTURA OBSIDIANA DE TELEMETRÍA",
    bentoTitle: "Cinco primitivas de precisión detrás de cada traza.",
    bentoLaunchCmdLabel: "Abrir paleta ⌘K",
    bento: [
      {
        tag: "MOTOR COLUMNAR",
        title: "Consultas submilisegundo sobre miles de millones de spans.",
        desc: "Sin preagregaciones rígidas. Filtra atributos de alta cardinalidad como tenant_id o git_sha en tiempo real.",
        wide: true,
        metric: "0.38 ms escaneo medio",
      },
      {
        tag: "TECLADO PRIMERO",
        title: "Navega incidentes con ⌘K.",
        desc: "Salta de un pico de latencia directamente al commit culpable y su payload sin tocar el ratón.",
        wide: false,
        metric: "< 12ms paleta UI",
      },
      {
        tag: "OPEN TELEMETRY",
        title: "Ingesta OTel inmediata.",
        desc: "Apunta cualquier exportador OTLP gRPC o HTTP a Kinetix con una sola variable de entorno.",
        wide: false,
        metric: "OTLP gRPC + HTTP/2",
      },
      {
        tag: "100% CAPTURA TAIL",
        title: "Retención de errores sin muestreo.",
        desc: "Conserva cada traza P99 anómala y fallo edge en lugar de descartar el 95% en cabecera.",
        wide: false,
        metric: "100% fidelidad",
      },
      {
        tag: "VINCULACIÓN DE COMMITS",
        title: "Diffs automáticos de regresión.",
        desc: "Correlaciona saltos de latencia con Git SHAs y bloqueos SQL en cuestión de segundos.",
        wide: false,
        metric: "Git SHA + SQL AST",
      },
    ],
    calcEyebrow: "CALCULADORA DE VOLUMEN Y RETENCIÓN",
    calcTitle: "Precios previsibles sin impuesto por asiento.",
    calcSubtitle:
      "Elige tu volumen mensual de spans para calcular retención rápida en NVMe, archivo frío y coste exacto.",
    calcVolumeLabel: "SPANS MENSUALES INGERIDOS",
    calcExtendedToggle: "Añadir +30d de retención NVMe extendida",
    calcMonthlyCostLabel: "COSTE MENSUAL ESTIMADO",
    calcHotRetentionLabel: "Ventana rápida NVMe",
    calcArchiveRetentionLabel: "Archivo frío Parquet",
    calcRateLabel: "Tarifa efectiva / 1M Spans",
    calcPerMonth: "/mes",
    calcTiers: {
      "50m": { label: "50M", badge: "Growth", baseCost: 49, hotDays: 30, archiveDays: 180, perMillion: "$0.98", daysSuffix: "días" },
      "500m": { label: "500M", badge: "Scale", baseCost: 290, hotDays: 45, archiveDays: 365, perMillion: "$0.58", daysSuffix: "días" },
      "5b": { label: "5B", badge: "Enterprise", baseCost: 1890, hotDays: 90, archiveDays: 730, perMillion: "$0.38", daysSuffix: "días" },
    },
    edgeEyebrow: "MATRIZ GLOBAL DE INGESTA EDGE",
    edgeTitle: "Colectores Anycast OTLP a menos de 1 ms de tus cargas.",
    edgeSubtitle:
      "Seis nodos edge tier-1 transmitiendo trazas por fibra regional directo al almacenamiento columnar.",
    edgeEndpointLabel: "ENDPOINT DE INGESTA ACTIVO",
    edgeLossLabel: "Pérdida",
    edgeNodes: [
      { code: "iad1", city: "Ashburn, EE. UU. Este", rtt: "0.38 ms", loadPct: 44, loss: "0.000%" },
      { code: "fra1", city: "Fráncfort, UE Centro", rtt: "0.51 ms", loadPct: 52, loss: "0.000%" },
      { code: "sin1", city: "Singapur, APAC Sur", rtt: "0.74 ms", loadPct: 38, loss: "0.000%" },
      { code: "nrt1", city: "Tokio, APAC Este", rtt: "0.46 ms", loadPct: 49, loss: "0.000%" },
      { code: "gru1", city: "São Paulo, SA Este", rtt: "0.89 ms", loadPct: 29, loss: "0.000%" },
      { code: "syd1", city: "Sídney, Oceanía", rtt: "0.82 ms", loadPct: 31, loss: "0.000%" },
    ],
    closingEyebrow: "DESPLIEGUE EN 90 SEGUNDOS",
    closingTitle: "Observa cada milisegundo antes de que lo note el usuario.",
    closingDesc: "Empieza a ingerir spans OpenTelemetry sin muestreo con inspección instantánea ⌘K.",
    closingCta: "Desplegar Kinetix",
    closingSecondaryCta: "Abrir paleta ⌘K",
    footerDesc:
      "Trazabilidad distribuida obsidiana, flamegraphs submilisegundo e ingesta OTLP sin muestreo.",
    footerStatus: "Los 6 POPs de ingesta edge operativos",
    footerColumns: [
      {
        heading: "Telemetría",
        links: [
          { label: "Banco de trazas", href: "#workbench" },
          { label: "Histograma de latencia", href: "#histogram" },
          { label: "Matriz edge", href: "#edge" },
          { label: "Motor columnar", href: "#bento" },
        ],
      },
      {
        heading: "Desarrolladores",
        links: [
          { label: "Guía rápida SDK", href: "#sdk" },
          { label: "Referencia CLI", href: "#hero" },
          { label: "Barra ⌘K", href: "#workbench" },
          { label: "Ingesta OTLP gRPC", href: "#sdk" },
        ],
      },
      {
        heading: "Plataforma",
        links: [
          { label: "Calculadora de spans", href: "#calculator" },
          { label: "Retención NVMe", href: "#calculator" },
          { label: "Diff de commits", href: "#workbench" },
          { label: "Desplegar Kinetix", href: "#deploy" },
        ],
      },
    ],
    footer: "Muestra ficticia de SaaS para desarrolladores en Design Codex (dark-precision-saas).",
    traceDetails: {
      tr_91a8f: { ...SHARED_TRACE_DETAILS.tr_91a8f, rootCause: "Verificación WebCrypto asíncrona resuelta en caché JWKS edge en 0.42 ms." },
      tr_91a90: { ...SHARED_TRACE_DETAILS.tr_91a90, rootCause: "Contención de bloqueo FOR UPDATE en registro de saldo activo (12.7 ms)." },
      tr_91a91: { ...SHARED_TRACE_DETAILS.tr_91a91, rootCause: "Búsqueda vectorial HNSW efSearch=32 completada en partición L2." },
      tr_91a92: { ...SHARED_TRACE_DETAILS.tr_91a92, rootCause: "El endpoint destino del webhook quedó colgado 31.1 ms antes del corte." },
      tr_91a93: { ...SHARED_TRACE_DETAILS.tr_91a93, rootCause: "Lote mget binario hidrató 64 claves de caché en un solo viaje." },
    },
  },
  fr: {
    navAriaLabel: "Navigation produit",
    nav: ["Télémétrie", "Histogramme", "SDK", "Tarifs"],
    ctaNav: "Commencer",
    cmdTriggerAria: "Ouvrir la palette de commandes",
    cmdPlaceholder: "Filtrer les commandes ou aller vers une vue...",
    cmdEmpty: "Aucune commande correspondante.",
    cmdCloseLabel: "ESC",
    cmdTitle: "PALETTE DE COMMANDES KINETIX",
    commands: [
      { id: "p99", label: "Filtrer P99 > 10ms", hint: "Isoler les spans lents et le diff commit", shortcut: "F P" },
      { id: "errors", label: "Inspecter erreurs edge", hint: "Ouvrir la cascade webhook.dispatch en erreur", shortcut: "F E" },
      { id: "sdk", label: "Aller à la doc SDK", hint: "Démarrage rapide OTel TS, Go, Rust et Python", shortcut: "G S" },
      { id: "calc", label: "Calculateur de volume", hint: "Estimer le coût mensuel de 50M à 5B spans", shortcut: "G C" },
      { id: "reset", label: "Réinitialiser filtres", hint: "Réafficher tous les spans en direct", shortcut: "R" },
    ],
    badge: "VERSION 2.4 · MOTEUR DE TRACES SANS ÉCHANTILLONNAGE",
    headline: "Conçu pour les systèmes qui ne peuvent ralentir.",
    subtitle:
      "Capturez chaque span distribué avec un surcoût inférieur à la milliseconde. Isolez la latence P99 depuis un poste obsidienne piloté au clavier.",
    primaryCta: "Démarrer gratuitement",
    installCmd: "npx @kinetix/cli init",
    copiedLabel: "Copié",
    copyLabel: "Copier",
    workbenchTitle: "kinetix-prod · eu-west-3",
    filterAriaLabel: "Filtrer les traces",
    filters: {
      all: "Tous les spans",
      p99: "Latence P99",
      errors: "Erreurs edge",
    },
    workbenchHint: "Cliquez sur une ligne pour déployer le flamegraph multi-spans et le diff commit",
    waterfallTitle: "CASCADE FLAMEGRAPH",
    commitDiffTitle: "INSPECTEUR DE DIFF COMMIT",
    msUnit: "ms",
    histogramEyebrow: "HISTOGRAMME DE LATENCE",
    histogramTitle: "Ciblez les pics de traîne sur chaque fenêtre temporelle.",
    histogramSubtitle:
      "Changez d'intervalle pour inspecter les percentiles P50, P95 et P99 calculés sur les spans bruts.",
    windowAriaLabel: "Fenêtre temporelle",
    windows: { "15m": "15m", "1h": "1h", "24h": "24h", "7d": "7j" },
    histMetricsLabels: {
      throughput: "Débit",
      p50: "Médiane P50",
      p95: "P95",
      p99: "Queue P99",
      errors: "Taux d'erreur",
    },
    histLegend: { p50: "Base P50", p95: "Élevé P95", p99: "Pic P99" },
    histHoverHint: "Survolez ou touchez une barre pour inspecter l'intervalle",
    histBucketPrefix: "Tranche",
    sdkEyebrow: "SDK OPENTELEMETRY MULTILANGAGE",
    sdkTitle: "Ingestion OTLP immédiate dans quatre environnements.",
    sdkSubtitle: "Branchez votre exportateur OpenTelemetry existant à Kinetix en streaming gRPC natif sans perte.",
    sdkLangAriaLabel: "Choisir le langage SDK",
    sdkLabels: {
      typescript: "TypeScript",
      go: "Go",
      rust: "Rust",
      python: "Python",
    },
    bentoEyebrow: "ARCHITECTURE OBSIDIENNE",
    bentoTitle: "Cinq briques de précision derrière chaque trace.",
    bentoLaunchCmdLabel: "Ouvrir la palette ⌘K",
    bento: [
      {
        tag: "MOTEUR COLONNAIRE",
        title: "Requêtes sous la milliseconde sur des milliards de spans.",
        desc: "Sans pré-agrégation rigide. Filtrez des attributs à haute cardinalité comme tenant_id ou git_sha en temps réel.",
        wide: true,
        metric: "0.38 ms balayage médian",
      },
      {
        tag: "CLAVIER D'ABORD",
        title: "Naviguez dans les incidents avec ⌘K.",
        desc: "Passez d'un pic de latence au commit responsable et au diff de payload sans quitter le clavier.",
        wide: false,
        metric: "< 12ms palette UI",
      },
      {
        tag: "OPEN TELEMETRY",
        title: "Ingestion OTel immédiate.",
        desc: "Branchez n'importe quel exportateur OTLP gRPC ou HTTP avec une seule variable d'environnement.",
        wide: false,
        metric: "OTLP gRPC + HTTP/2",
      },
      {
        tag: "CAPTURE 100% TAIL",
        title: "Rétention d'erreurs sans échantillonnage.",
        desc: "Conservez chaque trace P99 anormale et erreur edge au lieu d'en rejeter 95 % à la source.",
        wide: false,
        metric: "100% fidélité",
      },
      {
        tag: "CORRÉLATION COMMIT",
        title: "Diffs automatiques de régression.",
        desc: "Reliez instantanément les hausses de latence aux Git SHAs et verrous SQL.",
        wide: false,
        metric: "Git SHA + SQL AST",
      },
    ],
    calcEyebrow: "CALCULATEUR DE VOLUME ET RÉTENTION",
    calcTitle: "Tarification prévisible sans taxe par siège.",
    calcSubtitle:
      "Sélectionnez votre volume mensuel de spans pour estimer la rétention NVMe à chaud, l'archive froide et le coût mensuel.",
    calcVolumeLabel: "SPANS INGÉRÉS PAR MOIS",
    calcExtendedToggle: "Ajouter +30j de rétention chaude étendue",
    calcMonthlyCostLabel: "COÛT MENSUEL ESTIMÉ",
    calcHotRetentionLabel: "Fenêtre rapide NVMe",
    calcArchiveRetentionLabel: "Archive froide Parquet",
    calcRateLabel: "Tarif effectif / 1M Spans",
    calcPerMonth: "/mois",
    calcTiers: {
      "50m": { label: "50M", badge: "Growth", baseCost: 49, hotDays: 30, archiveDays: 180, perMillion: "$0.98", daysSuffix: "jours" },
      "500m": { label: "500M", badge: "Scale", baseCost: 290, hotDays: 45, archiveDays: 365, perMillion: "$0.58", daysSuffix: "jours" },
      "5b": { label: "5B", badge: "Enterprise", baseCost: 1890, hotDays: 90, archiveDays: 730, perMillion: "$0.38", daysSuffix: "jours" },
    },
    edgeEyebrow: "MATRICE MONDIALE D'INGESTION EDGE",
    edgeTitle: "Collecteurs Anycast OTLP à moins d'1 ms de vos charges.",
    edgeSubtitle: "Six POPs edge tier-1 diffusant vos traces via fibre régionale vers le stockage colonnaire.",
    edgeEndpointLabel: "ENDPOINT D'INGESTION ACTIF",
    edgeLossLabel: "Perte paquets",
    edgeNodes: [
      { code: "iad1", city: "Ashburn, US-Est", rtt: "0.38 ms", loadPct: 44, loss: "0.000%" },
      { code: "fra1", city: "Francfort, UE-Centre", rtt: "0.51 ms", loadPct: 52, loss: "0.000%" },
      { code: "sin1", city: "Singapour, APAC-Sud", rtt: "0.74 ms", loadPct: 38, loss: "0.000%" },
      { code: "nrt1", city: "Tokyo, APAC-Est", rtt: "0.46 ms", loadPct: 49, loss: "0.000%" },
      { code: "gru1", city: "São Paulo, SA-Est", rtt: "0.89 ms", loadPct: 29, loss: "0.000%" },
      { code: "syd1", city: "Sydney, Océanie", rtt: "0.82 ms", loadPct: 31, loss: "0.000%" },
    ],
    closingEyebrow: "DÉPLOIEMENT EN 90 SECONDES",
    closingTitle: "Voyez chaque milliseconde avant vos utilisateurs.",
    closingDesc: "Ingérez vos spans OpenTelemetry sans échantillonnage avec inspection ⌘K et SQL colonnaire.",
    closingCta: "Déployer Kinetix",
    closingSecondaryCta: "Ouvrir palette ⌘K",
    footerDesc:
      "Traçage distribué obsidienne, flamegraphs sous la milliseconde et ingestion OTLP sans échantillonnage.",
    footerStatus: "Les 6 POPs d'ingestion edge opérationnels",
    footerColumns: [
      {
        heading: "Télémétrie",
        links: [
          { label: "Atelier de traces", href: "#workbench" },
          { label: "Histogramme latence", href: "#histogram" },
          { label: "Matrice edge", href: "#edge" },
          { label: "Moteur colonnaire", href: "#bento" },
        ],
      },
      {
        heading: "Développeurs",
        links: [
          { label: "Démarrage SDK", href: "#sdk" },
          { label: "Référence CLI", href: "#hero" },
          { label: "Barre ⌘K", href: "#workbench" },
          { label: "Ingestion OTLP gRPC", href: "#sdk" },
        ],
      },
      {
        heading: "Plateforme",
        links: [
          { label: "Calculateur volume", href: "#calculator" },
          { label: "Rétention NVMe", href: "#calculator" },
          { label: "Diff de commits", href: "#workbench" },
          { label: "Déployer Kinetix", href: "#deploy" },
        ],
      },
    ],
    footer: "Vitrine SaaS développeur fictive pour Design Codex (dark-precision-saas).",
    traceDetails: {
      tr_91a8f: { ...SHARED_TRACE_DETAILS.tr_91a8f, rootCause: "Vérification WebCrypto asynchrone servie depuis le cache JWKS edge en 0.42 ms." },
      tr_91a90: { ...SHARED_TRACE_DETAILS.tr_91a90, rootCause: "Contention de verrou FOR UPDATE sur le solde d'organisation (12.7 ms)." },
      tr_91a91: { ...SHARED_TRACE_DETAILS.tr_91a91, rootCause: "Recherche vectorielle HNSW efSearch=32 résolue sur shard L2." },
      tr_91a92: { ...SHARED_TRACE_DETAILS.tr_91a92, rootCause: "Le serveur webhook distant a bloqué 31.1 ms avant le timeout worker." },
      tr_91a93: { ...SHARED_TRACE_DETAILS.tr_91a93, rootCause: "Lot binaire mget ayant hydraté 64 clés en un seul aller-retour." },
    },
  },
  de: {
    navAriaLabel: "Produktnavigation",
    nav: ["Telemetrie", "Histogramm", "SDK", "Preise"],
    ctaNav: "Loslegen",
    cmdTriggerAria: "Befehlspalette öffnen",
    cmdPlaceholder: "Befehle filtern oder direkt zur Ansicht springen...",
    cmdEmpty: "Kein passender Befehl gefunden.",
    cmdCloseLabel: "ESC",
    cmdTitle: "KINETIX BEFEHLSPALETTE",
    commands: [
      { id: "p99", label: "Filter P99 > 10ms", hint: "Tail-Latenz-Spans & Commit-Diff isolieren", shortcut: "F P" },
      { id: "errors", label: "Edge-Fehler prüfen", hint: "Fehlerhafte webhook.dispatch-Spur öffnen", shortcut: "F E" },
      { id: "sdk", label: "Zur SDK-Doku springen", hint: "OTel-Quickstart für TS, Go, Rust & Python", shortcut: "G S" },
      { id: "calc", label: "Span-Volumenrechner", hint: "Kosten für 50M–5B Spans/Monat berechnen", shortcut: "G C" },
      { id: "reset", label: "Filter zurücksetzen", hint: "Alle Live-Spans wieder einblenden", shortcut: "R" },
    ],
    badge: "RELEASE 2.4 · ZERO-SAMPLING-TRACE-ENGINE",
    headline: "Gebaut für Systeme, die nicht stocken dürfen.",
    subtitle:
      "Erfassen Sie jeden verteilten Span mit Sub-Millisekunden-Overhead. Isolieren Sie P99-Latenzspitzen in einer Keyboard-first-Workbench.",
    primaryCta: "Kostenlos starten",
    installCmd: "npx @kinetix/cli init",
    copiedLabel: "Kopiert",
    copyLabel: "Kopieren",
    workbenchTitle: "kinetix-prod · eu-central-1",
    filterAriaLabel: "Traces filtern",
    filters: {
      all: "Alle Spans",
      p99: "P99-Latenz",
      errors: "Edge-Fehler",
    },
    workbenchHint: "Auf eine Trace-Zeile klicken, um Flamegraph-Waterfall & Commit-Diff zu öffnen",
    waterfallTitle: "FLAMEGRAPH-WATERFALL",
    commitDiffTitle: "COMMIT-DIFF-INSPEKTOR",
    msUnit: "ms",
    histogramEyebrow: "LATENZVERTEILUNGS-HISTOGRAMM",
    histogramTitle: "Tail-Spitzen in jedem Zeitfenster exakt eingrenzen.",
    histogramSubtitle:
      "Wechseln Sie Zeitfenster, um P50-, P95- und P99-Buckets direkt auf rohen, ungesampelten Spans zu prüfen.",
    windowAriaLabel: "Histogramm-Zeitfenster",
    windows: { "15m": "15m", "1h": "1h", "24h": "24h", "7d": "7d" },
    histMetricsLabels: {
      throughput: "Durchsatz",
      p50: "P50 Median",
      p95: "P95 Tail",
      p99: "P99 Tail",
      errors: "Fehlerrate",
    },
    histLegend: { p50: "P50 Basis", p95: "P95 Erhöht", p99: "P99 Spitze" },
    histHoverHint: "Balken berühren, um den Latenzbereich anzuzeigen",
    histBucketPrefix: "Bereich",
    sdkEyebrow: "MULTI-LANGUAGE OPENTELEMETRY SDK",
    sdkTitle: "Direkte OTLP-Anbindung in vier Runtimes.",
    sdkSubtitle: "Leiten Sie Ihren OpenTelemetry-Exporter per nativem gRPC-Stream verlustfrei an Kinetix weiter.",
    sdkLangAriaLabel: "SDK-Sprache wählen",
    sdkLabels: {
      typescript: "TypeScript",
      go: "Go",
      rust: "Rust",
      python: "Python",
    },
    bentoEyebrow: "OBSIDIAN-TELEMETRIE-ARCHITEKTUR",
    bentoTitle: "Fünf Präzisions-Bausteine hinter jedem Trace.",
    bentoLaunchCmdLabel: "⌘K-Palette öffnen",
    bento: [
      {
        tag: "SPALTEN-ENGINE",
        title: "Sub-Millisekunden-Abfragen über Milliarden Spans.",
        desc: "Ohne starre Voraggregation. Filtern Sie Attribute wie tenant_id oder git_sha mit hoher Kardinalität in Echtzeit.",
        wide: true,
        metric: "0.38 ms Median-Scan",
      },
      {
        tag: "KEYBOARD FIRST",
        title: "Mit ⌘K durch Vorfälle navigieren.",
        desc: "Springen Sie von Latenzspitzen direkt zum verantwortlichen Commit und Payload-Diff.",
        wide: false,
        metric: "< 12ms Palette UI",
      },
      {
        tag: "OPEN TELEMETRY",
        title: "Direkte OTel-Anbindung.",
        desc: "Verbinden Sie jeden gRPC- oder HTTP-OTLP-Exporter mit nur einer Umgebungsvariable.",
        wide: false,
        metric: "OTLP gRPC + HTTP/2",
      },
      {
        tag: "100% TAIL CAPTURE",
        title: "Fehleraufbewahrung ohne Sampling.",
        desc: "Behalten Sie jeden P99-Ausreißer und Edge-Fehler, statt 95 % beim Head-Sampling zu verwerfen.",
        wide: false,
        metric: "100% Trace-Treue",
      },
      {
        tag: "COMMIT-VERKNÜPFUNG",
        title: "Automatische Deploy-Regressions-Diffs.",
        desc: "Ordnen Sie Latenzsprünge in Sekunden präzisen Git-SHAs und SQL-Lock-Konflikten zu.",
        wide: false,
        metric: "Git SHA + SQL AST",
      },
    ],
    calcEyebrow: "SPAN-VOLUMEN- & RETENTION-RECHNER",
    calcTitle: "Planbare Kosten ohne Gebühr pro Entwickler-Platz.",
    calcSubtitle:
      "Wählen Sie Ihr monatliches Span-Volumen für Live-Berechnung von NVMe-Hot-Retention, Cold-Archiv und Monatspreis.",
    calcVolumeLabel: "MONATLICHE SPANS",
    calcExtendedToggle: "+30 Tage erweiterte NVMe-Retention",
    calcMonthlyCostLabel: "GESCHÄTZTE MONATSKOSTEN",
    calcHotRetentionLabel: "NVMe Hot-Abfragefenster",
    calcArchiveRetentionLabel: "Parquet Kaltarchiv",
    calcRateLabel: "Effektivpreis / 1M Spans",
    calcPerMonth: "/Monat",
    calcTiers: {
      "50m": { label: "50M", badge: "Growth", baseCost: 49, hotDays: 30, archiveDays: 180, perMillion: "$0.98", daysSuffix: "Tage" },
      "500m": { label: "500M", badge: "Scale", baseCost: 290, hotDays: 45, archiveDays: 365, perMillion: "$0.58", daysSuffix: "Tage" },
      "5b": { label: "5B", badge: "Enterprise", baseCost: 1890, hotDays: 90, archiveDays: 730, perMillion: "$0.38", daysSuffix: "Tage" },
    },
    edgeEyebrow: "GLOBALE EDGE-INGESTION-MATRIX",
    edgeTitle: "Anycast-OTLP-Kollektoren unter 1 ms von Ihren Workloads.",
    edgeSubtitle: "Sechs Tier-1-Edge-POPs streamen Traces über regionale Glasfaser direkt in den Spaltenspeicher.",
    edgeEndpointLabel: "AKTIVER INGEST-ENDPUNKT",
    edgeLossLabel: "Paketverlust",
    edgeNodes: [
      { code: "iad1", city: "Ashburn, US-Ost", rtt: "0.38 ms", loadPct: 44, loss: "0.000%" },
      { code: "fra1", city: "Frankfurt, EU-Mitte", rtt: "0.51 ms", loadPct: 52, loss: "0.000%" },
      { code: "sin1", city: "Singapur, APAC-Süd", rtt: "0.74 ms", loadPct: 38, loss: "0.000%" },
      { code: "nrt1", city: "Tokio, APAC-Ost", rtt: "0.46 ms", loadPct: 49, loss: "0.000%" },
      { code: "gru1", city: "São Paulo, SA-Ost", rtt: "0.89 ms", loadPct: 29, loss: "0.000%" },
      { code: "syd1", city: "Sydney, Ozeanien", rtt: "0.82 ms", loadPct: 31, loss: "0.000%" },
    ],
    closingEyebrow: "IN 90 SEKUNDEN EINSATZBEREIT",
    closingTitle: "Sehen Sie jede Millisekunde vor Ihren Nutzern.",
    closingDesc: "Erfassen Sie ungesampelte OpenTelemetry-Spans sofort mit ⌘K-Inspektion und Spalten-SQL.",
    closingCta: "Kinetix deployen",
    closingSecondaryCta: "⌘K-Palette öffnen",
    footerDesc:
      "Obsidian-Distributed-Tracing, Sub-Millisekunden-Flamegraphs und verlustfreie OTLP-Erfassung für Entwicklerteams.",
    footerStatus: "Alle 6 Edge-Ingest-POPs aktiv",
    footerColumns: [
      {
        heading: "Telemetrie",
        links: [
          { label: "Trace-Workbench", href: "#workbench" },
          { label: "Latenz-Histogramm", href: "#histogram" },
          { label: "Edge-Matrix", href: "#edge" },
          { label: "Spalten-Engine", href: "#bento" },
        ],
      },
      {
        heading: "Entwickler",
        links: [
          { label: "SDK-Quickstart", href: "#sdk" },
          { label: "CLI-Referenz", href: "#hero" },
          { label: "⌘K-Befehlsleiste", href: "#workbench" },
          { label: "OTLP-gRPC-Ingest", href: "#sdk" },
        ],
      },
      {
        heading: "Plattform",
        links: [
          { label: "Volumenrechner", href: "#calculator" },
          { label: "NVMe-Hot-Retention", href: "#calculator" },
          { label: "Commit-Diff-Engine", href: "#workbench" },
          { label: "Kinetix deployen", href: "#deploy" },
        ],
      },
    ],
    footer: "Fiktive Developer-SaaS-Demo für Design Codex (dark-precision-saas).",
    traceDetails: {
      tr_91a8f: { ...SHARED_TRACE_DETAILS.tr_91a8f, rootCause: "Asynchrone WebCrypto-Prüfung traf warmen Edge-JWKS-Cache in 0.42 ms." },
      tr_91a90: { ...SHARED_TRACE_DETAILS.tr_91a90, rootCause: "Zeilensperre FOR UPDATE konkurrierte 12.7 ms auf aktivem Kontodatensatz." },
      tr_91a91: { ...SHARED_TRACE_DETAILS.tr_91a91, rootCause: "HNSW efSearch=32 schloss Vektorsuche im L2-Shard unter 1 ms ab." },
      tr_91a92: { ...SHARED_TRACE_DETAILS.tr_91a92, rootCause: "Ziel-Webhook blockierte 31.1 ms vor Ablauf des Worker-Timeouts." },
      tr_91a93: { ...SHARED_TRACE_DETAILS.tr_91a93, rootCause: "Binäres mget füllte 64 Cache-Schlüssel in einem einzigen Roundtrip." },
    },
  },
} satisfies Record<Locale, DarkSaasDemoCopy>;
