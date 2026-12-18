import type { Locale, LocalizedRecord } from "@/i18n/config";

export type CorridorKey = "usd" | "eur" | "apac";
export type RoutingMode = "primary" | "failover";
export type GuardrailId = "dual-sig" | "sanctions" | "sweep";
export type GuardrailOutcome = "compliant" | "blocked";
export type CaseStudyId = "marketplace" | "aviation" | "saas";

export interface CorporateCorridorData {
  label: string;
  latency: string;
  volume: string;
  batchClearedAmount: string;
  batchRoute: string;
  batchRail: string;
  rows: { route: string; rail: string; amount: string; status: string }[];
}

export interface GuardrailRuleCopy {
  id: GuardrailId;
  tab: string;
  ruleCodeTitle: string;
  codeLines: string[];
  compliantPayload: { label: string; fields: { key: string; value: string }[]; verdictTitle: string; verdictDetail: string };
  blockedPayload: { label: string; fields: { key: string; value: string }[]; verdictTitle: string; verdictDetail: string };
}

export interface CaseStudyCopy {
  id: CaseStudyId;
  tab: string;
  company: string;
  sector: string;
  headline: string;
  summary: string;
  quote: string;
  authorRole: string;
  kpis: { value: string; label: string }[];
}

export interface CorporateDemoCopy {
  navAriaLabel: string;
  nav: [string, string, string, string];
  signIn: string;
  ctaNav: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  startPilot: string;
  readDocs: string;
  assurance: string;
  widgetHeader: string;
  corridorAriaLabel: string;
  volumeLabel: string;
  latencyLabel: string;
  simulateCta: string;
  simulatingCta: string;
  batchCounterPrefix: string;
  settledBadge: string;
  pipelineSteps: [string, string, string];
  corridors: Record<CorridorKey, CorporateCorridorData>;
  metrics: { value: string; label: string }[];
  routingEyebrow: string;
  routingTitle: string;
  routingSubtitle: string;
  routingModes: Record<
    RoutingMode,
    {
      label: string;
      statusBadge: string;
      summary: string;
      activePathLabel: string;
      activeLatency: string;
      idempotencyBadge: string;
    }
  >;
  routingNodes: {
    code: string;
    city: string;
    primaryRail: string;
    failoverRail: string;
    primaryMs: string;
    failoverMs: string;
  }[];
  routingNodePrimaryTag: string;
  routingNodeFailoverTag: string;
  routingBypassLabel: string;
  guardrailEyebrow: string;
  guardrailTitle: string;
  guardrailSubtitle: string;
  testCompliantCta: string;
  testBlockedCta: string;
  payloadTitle: string;
  guardrails: GuardrailRuleCopy[];
  capEyebrow: string;
  capTitle: string;
  capSubtitle: string;
  capabilities: { tag: string; title: string; desc: string }[];
  caseEyebrow: string;
  caseTitle: string;
  caseSubtitle: string;
  caseStudies: CaseStudyCopy[];
  closingEyebrow: string;
  closingTitle: string;
  closingDesc: string;
  closingMilestones: { day: string; label: string }[];
  closingCta: string;
  closingSecondaryCta: string;
  footerBrandDesc: string;
  footerCredentials: string;
  footerColumns: {
    heading: string;
    links: { label: string; href: string }[];
  }[];
  footer: string;
  footerStatus: string;
}

export const CORPORATE_COPY: LocalizedRecord<CorporateDemoCopy> = {
  en: {
    navAriaLabel: "Enterprise navigation",
    nav: ["Platform", "Routing", "Guardrails", "Case Studies"],
    signIn: "Sign in",
    ctaNav: "Request demo",
    eyebrow: "PROGRAMMABLE TREASURY INFRASTRUCTURE",
    title: "Deterministic settlement for global enterprises.",
    subtitle:
      "Unify multi-currency liquidity, automated ledger reconciliation, and audit-grade compliance across 135 markets through a single verifiable API.",
    startPilot: "Start a pilot",
    readDocs: "Architecture brief",
    assurance: "SOC 2 Type II · ISO 27001 · Zero-knowledge audit logs",
    widgetHeader: "LIVE SETTLEMENT LEDGER",
    corridorAriaLabel: "Corridor selector",
    volumeLabel: "24h Volume",
    latencyLabel: "Clearing Latency",
    simulateCta: "Simulate Clearing Batch",
    simulatingCta: "Clearing Batch...",
    batchCounterPrefix: "Cleared Batch #",
    settledBadge: "Settled ✓",
    pipelineSteps: ["Policy Check", "FX Lock", "Settled ✓"],
    corridors: {
      usd: {
        label: "Global USD",
        latency: "140 ms",
        volume: "$48.2M",
        batchClearedAmount: "$1,850,000.00",
        batchRoute: "NYC -> LDN",
        batchRail: "Fedwire / CHAPS Instant",
        rows: [
          { route: "NYC -> LDN", rail: "Fedwire / CHAPS", amount: "$4,250,000.00", status: "Settled" },
          { route: "SFO -> TOR", rail: "Real-Time Rail", amount: "$1,180,500.00", status: "Settled" },
          { route: "CHI -> ZRH", rail: "SIC Instant", amount: "$940,000.00", status: "Verified" },
        ],
      },
      eur: {
        label: "EUR SEPA",
        latency: "92 ms",
        volume: "€31.6M",
        batchClearedAmount: "€1,420,000.00",
        batchRoute: "FRA -> PAR",
        batchRail: "SEPA Instant / TIPS",
        rows: [
          { route: "FRA -> PAR", rail: "SEPA Instant", amount: "€2,840,000.00", status: "Settled" },
          { route: "AMS -> DUB", rail: "TIPS Settlement", amount: "€1,120,000.00", status: "Settled" },
          { route: "MIL -> MAD", rail: "SEPA Instant", amount: "€675,300.00", status: "Verified" },
        ],
      },
      apac: {
        label: "APAC Multi-FX",
        latency: "185 ms",
        volume: "$29.4M",
        batchClearedAmount: "$2,190,000.00",
        batchRoute: "SGP -> TYO",
        batchRail: "FAST / Zengin Bridge",
        rows: [
          { route: "SGP -> TYO", rail: "FAST / Zengin", amount: "$3,150,000.00", status: "Settled" },
          { route: "HKG -> SYD", rail: "NPP Clearing", amount: "$1,640,000.00", status: "Settled" },
          { route: "SEL -> SGP", rail: "Multi-FX Net", amount: "$820,900.00", status: "Verified" },
        ],
      },
    },
    metrics: [
      { value: "$142B+", label: "Annualized settlement volume" },
      { value: "99.998%", label: "Multi-region uptime SLA" },
      { value: "135 Rails", label: "Supported local currency networks" },
      { value: "< 180ms", label: "Median compliance check latency" },
    ],
    routingEyebrow: "MULTI-RAIL ROUTING & AUTOMATED FAILOVER",
    routingTitle: "Zero-downtime clearing across primary and correspondent rails.",
    routingSubtitle:
      "Toggle between primary instant rails and automated correspondent failover to observe deterministic packet rerouting without duplicate settlement.",
    routingModes: {
      primary: {
        label: "Instant Rail Primary",
        statusBadge: "PRIMARY INSTANT RAILS ACTIVE",
        summary:
          "Direct local clearing active across NYC, LDN, FRA, and SGP via native instant payment schemes.",
        activePathLabel: "NYC -> LDN -> FRA -> SGP (Direct)",
        activeLatency: "138 ms end-to-end",
        idempotencyBadge: "Idempotency Key Locked · 0 Duplicates",
      },
      failover: {
        label: "Correspondent Failover Active",
        statusBadge: "AUTOMATED FAILOVER ENGAGED",
        summary:
          "LDN -> FRA direct instant rail isolated; settlement traffic reroutes automatically via ZRH correspondent bridge.",
        activePathLabel: "NYC -> LDN -> ZRH Bridge -> FRA -> SGP",
        activeLatency: "214 ms deterministic fallback",
        idempotencyBadge: "Single-Commit Lock Preserved",
      },
    },
    routingNodes: [
      { code: "NYC", city: "New York", primaryRail: "FedNow / CHIPS", failoverRail: "Fedwire Mirror", primaryMs: "28 ms", failoverMs: "44 ms" },
      { code: "LDN", city: "London", primaryRail: "CHAPS / FPS", failoverRail: "Clearing Bridge", primaryMs: "34 ms", failoverMs: "56 ms" },
      { code: "FRA", city: "Frankfurt", primaryRail: "SEPA Instant", failoverRail: "ZRH Correspondent", primaryMs: "26 ms", failoverMs: "52 ms" },
      { code: "SGP", city: "Singapore", primaryRail: "FAST / MEPS+", failoverRail: "Multi-FX Net", primaryMs: "50 ms", failoverMs: "62 ms" },
    ],
    routingNodePrimaryTag: "DIRECT RAIL",
    routingNodeFailoverTag: "FAILOVER BRIDGE",
    routingBypassLabel: "LDN-FRA Direct Bypassed",
    guardrailEyebrow: "DECLARATIVE POLICY GUARDRAIL SANDBOX",
    guardrailTitle: "Test treasury compliance rules before a cent leaves your ledger.",
    guardrailSubtitle:
      "Inspect programmable TypeScript policies and evaluate compliant versus blocked settlement payloads in real time.",
    testCompliantCta: "Test Compliant",
    testBlockedCta: "Test Blocked",
    payloadTitle: "LIVE PAYLOAD EVALUATION",
    guardrails: [
      {
        id: "dual-sig",
        tab: "Dual-Signature Approval",
        ruleCodeTitle: "policies/dual-signature.ts",
        codeLines: [
          "export const dualSignature = defineGuardrail({",
          "  scope: 'wire.outbound',",
          "  thresholdUsd: 250_000,",
          "  requireApprovals: 2,",
          "  enforceDistinctSigners: true,",
          "});",
        ],
        compliantPayload: {
          label: "Compliant Quorum",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (Signed)" },
            { key: "approver_2", value: "vp_treasury_04 (Signed)" },
            { key: "distinctEntities", value: "true" },
          ],
          verdictTitle: "PASSED · Cryptographic Journal #9482 Committed",
          verdictDetail: "Two independent hardware-backed signatures verified above the $250,000 quorum threshold.",
        },
        blockedPayload: {
          label: "Missing Second Signer",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (Signed)" },
            { key: "approver_2", value: "null (Pending)" },
            { key: "distinctEntities", value: "false" },
          ],
          verdictTitle: "BLOCKED · Pre-Clearance Hold Applied",
          verdictDetail: "Rule dualSignature rejected outbound release: requires 2 distinct hardware signers over $250,000.",
        },
      },
      {
        id: "sanctions",
        tab: "Real-Time Sanctions Gate",
        ruleCodeTitle: "policies/sanctions-gate.ts",
        codeLines: [
          "export const sanctionsGate = defineGuardrail({",
          "  lists: ['OFAC_SDN', 'EU_CONS', 'UN_SC'],",
          "  maxMatchScore: 0.12,",
          "  blockOnUnverifiedBeneficiary: true,",
          "  auditTrail: 'append-only',",
          "});",
        ],
        compliantPayload: {
          label: "Cleared Counterparty",
          fields: [
            { key: "beneficiary", value: "Nordic Freight GmbH (DE)" },
            { key: "leiIdentifier", value: "529900T8BM49AURSDO55" },
            { key: "screeningScore", value: "0.00 (Clean)" },
            { key: "watchlists", value: "OFAC / EU / UN Clear" },
          ],
          verdictTitle: "PASSED · Sanctions Screen Cleared in 34 ms",
          verdictDetail: "Verified LEI registry entity with 0.00 watchlist delta recorded to immutable audit log.",
        },
        blockedPayload: {
          label: "Watchlist Match",
          fields: [
            { key: "beneficiary", value: "Offshore Shell Holdings Ltd" },
            { key: "leiIdentifier", value: "UNVERIFIED" },
            { key: "screeningScore", value: "0.94 (Hit)" },
            { key: "watchlists", value: "OFAC_SDN Flagged" },
          ],
          verdictTitle: "BLOCKED · Mandatory Sanctions Freeze",
          verdictDetail: "Screening score 0.94 exceeded 0.12 ceiling; clearing instruction halted before rail submission.",
        },
      },
      {
        id: "sweep",
        tab: "Overnight Sweep Threshold",
        ruleCodeTitle: "policies/overnight-sweep.ts",
        codeLines: [
          "export const overnightSweep = defineGuardrail({",
          "  corridor: 'EUR -> USD',",
          "  minOperatingBufferEur: 1_500_000,",
          "  maxSingleSweepUsd: 5_000_000,",
          "  fxSlippageCapBps: 4,",
          "});",
        ],
        compliantPayload: {
          label: "Buffered Sweep",
          fields: [
            { key: "sweepAmount", value: "$3,200,000.00" },
            { key: "remainingEurBuffer", value: "€2,140,000.00" },
            { key: "quotedSpread", value: "1.8 bps" },
            { key: "window", value: "17:30 CET Cut-Off" },
          ],
          verdictTitle: "PASSED · Treasury Sweep Executed at 1.8 bps",
          verdictDetail: "Operating EUR liquidity stays safely above the €1.5M floor and within 4 bps FX cap.",
        },
        blockedPayload: {
          label: "Buffer Breach",
          fields: [
            { key: "sweepAmount", value: "$6,400,000.00" },
            { key: "remainingEurBuffer", value: "€410,000.00" },
            { key: "quotedSpread", value: "9.2 bps" },
            { key: "window", value: "Off-Hours Thin Book" },
          ],
          verdictTitle: "BLOCKED · Liquidity Floor & Spread Breach",
          verdictDetail: "Sweep violates €1.5M minimum EUR operating buffer and exceeds the 4 bps FX slippage threshold.",
        },
      },
    ],
    capEyebrow: "CORE FINANCIAL ARCHITECTURE & CRYPTOGRAPHIC AUDIT",
    capTitle: "Built for finance teams that audit every cent.",
    capSubtitle:
      "Six institutional primitives combining double-entry accounting invariants with continuous cryptographic attestation.",
    capabilities: [
      {
        tag: "APPEND-ONLY",
        title: "Immutable Double-Entry Ledger",
        desc: "Every liquidity movement writes an append-only cryptographic journal entry before clearing instructions leave your perimeter.",
      },
      {
        tag: "POLICY ENGINE",
        title: "Programmable Policy Guardrails",
        desc: "Enforce dual-signature thresholds, corridor caps, and sanctions screening rules in declarative TypeScript.",
      },
      {
        tag: "ISO 20022",
        title: "Deterministic Multi-Rail Routing",
        desc: "Automatically fail over between local instant rails and correspondent banks without duplicate settlement risk.",
      },
      {
        tag: "SOC 2 TYPE II",
        title: "Continuous Control Attestation",
        desc: "Automated evidence snapshots bind every API approval directly to your quarterly external audit package.",
      },
      {
        tag: "ZK-REPLAY",
        title: "Zero-Knowledge Audit Replay",
        desc: "Verify historical balance states and Merkle proofs deterministically across any point-in-time close window.",
      },
      {
        tag: "FIPS 140-3",
        title: "HSM Multi-Region Key Custody",
        desc: "Split-key hardware security modules isolate signing authority across US, EU, and APAC availability zones.",
      },
    ],
    caseEyebrow: "ENTERPRISE DEPLOYMENTS",
    caseTitle: "Proven in high-velocity corporate treasuries.",
    caseSubtitle:
      "Select an industry deployment to examine verifiable reconciliation, FX, and audit close metrics.",
    caseStudies: [
      {
        id: "marketplace",
        tab: "Global Marketplace",
        company: "Kestrel Commerce Group",
        sector: "Cross-Border Seller Payouts · 48 Currencies",
        headline: "Cut month-end ledger reconciliation from 6 days to 14 minutes.",
        summary:
          "Consolidated 19 fragmented regional bank portals onto Meridian's double-entry API with automated SEPA Instant and FAST settlement.",
        quote:
          "Every seller disbursement now carries a deterministic journal hash before funds leave our liquidity pool.",
        authorRole: "VP of Global Treasury · Kestrel Commerce",
        kpis: [
          { value: "99.998%", label: "Auto-reconciled entries" },
          { value: "14 min", label: "Month-end close cycle" },
          { value: "$18.4M", label: "Annual FX spread saved" },
        ],
      },
      {
        id: "aviation",
        tab: "Aviation Treasury",
        company: "AeroLine Holdings",
        sector: "Fuel Hedging & Airport Authority Settlements",
        headline: "Eliminated overnight correspondent delays across 64 hubs.",
        summary:
          "Deployed Meridian multi-rail failover between CHAPS, Fedwire, and Zengin to guarantee tarmac and fuel slot settlement.",
        quote:
          "Automated failover kept our Frankfurt and Tokyo vendor payments settling under 220ms during regional clearing maintenance.",
        authorRole: "Chief Financial Officer · AeroLine Holdings",
        kpis: [
          { value: "0", label: "Missed slot settlements" },
          { value: "165 ms", label: "Median clearing speed" },
          { value: "64 Hubs", label: "Unified liquidity sweep" },
        ],
      },
      {
        id: "saas",
        tab: "B2B SaaS Treasury",
        company: "Northstar Cloud Corp",
        sector: "Enterprise Billing & Multi-Entity Sweeps",
        headline: "Unified 11 international subsidiaries under programmable policies.",
        summary:
          "Replaced manual treasury spreadsheets with TypeScript dual-signature guardrails and continuous SOC 2 ledger exports.",
        quote:
          "Our external auditors verified Q4 intercompany sweeps in one afternoon using Meridian's point-in-time replay.",
        authorRole: "Head of Finance Operations · Northstar Cloud",
        kpis: [
          { value: "11 Entities", label: "Single policy plane" },
          { value: "100%", label: "Dual-sig enforced wires" },
          { value: "4.2x", label: "Faster audit sign-off" },
        ],
      },
    ],
    closingEyebrow: "DEDICATED ENTERPRISE SANDBOX",
    closingTitle: "Ready to modernize your global treasury stack?",
    closingDesc:
      "Deploy a dedicated sandbox environment in under 15 minutes with full ledger replay and production ISO 20022 schemas.",
    closingMilestones: [
      { day: "DAY 1", label: "Isolated Sandbox & HSM Keys" },
      { day: "DAY 5", label: "Historical Ledger Replay Test" },
      { day: "DAY 14", label: "Live Multi-Rail Corridor Cutover" },
    ],
    closingCta: "Schedule architecture review",
    closingSecondaryCta: "Inspect policy sandbox",
    footerBrandDesc:
      "Deterministic multi-currency treasury settlement, programmable guardrails, and cryptographic audit infrastructure.",
    footerCredentials: "SOC 2 TYPE II · ISO 27001 · PCI-DSS LEVEL 1",
    footerColumns: [
      {
        heading: "Platform",
        links: [
          { label: "Settlement Ledger", href: "#hero" },
          { label: "Multi-Rail Routing", href: "#routing" },
          { label: "Policy Guardrails", href: "#guardrails" },
          { label: "Core Architecture", href: "#capabilities" },
        ],
      },
      {
        heading: "Governance",
        links: [
          { label: "SOC 2 Type II Proof", href: "#capabilities" },
          { label: "Zero-Knowledge Replay", href: "#capabilities" },
          { label: "HSM Key Custody", href: "#capabilities" },
          { label: "Sanctions Gate", href: "#guardrails" },
        ],
      },
      {
        heading: "Enterprise",
        links: [
          { label: "Global Marketplace", href: "#cases" },
          { label: "Aviation Treasury", href: "#cases" },
          { label: "B2B SaaS Treasury", href: "#cases" },
          { label: "Pilot Review", href: "#closing" },
        ],
      },
    ],
    footer: "Fictional enterprise showcase for Design Codex (corporate-trust).",
    footerStatus: "99.998% Multi-Region SLA Operational",
  },
  "zh-CN": {
    navAriaLabel: "企业导航",
    nav: ["核心平台", "智能路由", "合规策略", "客户案例"],
    signIn: "登录",
    ctaNav: "预约演示",
    eyebrow: "可编程企业级资金清算基础设施",
    title: "面向全球企业的确定性资金清算平台。",
    subtitle:
      "通过单一可审计 API，统一管理 135 个市场的多币种流动性、自动化复式对账与实时合规风控。",
    startPilot: "申请试用",
    readDocs: "架构白皮书",
    assurance: "通过 SOC 2 Type II · ISO 27001 · 全链路不可篡改审计日志",
    widgetHeader: "实时清算账本预览",
    corridorAriaLabel: "清算走廊切换",
    volumeLabel: "24 小时清算量",
    latencyLabel: "清算延迟",
    simulateCta: "模拟清算批次",
    simulatingCta: "批次清算中...",
    batchCounterPrefix: "已清算批次 #",
    settledBadge: "已入账 ✓",
    pipelineSteps: ["策略校验", "汇率锁定", "已入账 ✓"],
    corridors: {
      usd: {
        label: "全球美元",
        latency: "140 ms",
        volume: "$48.2M",
        batchClearedAmount: "$1,850,000.00",
        batchRoute: "NYC -> LDN",
        batchRail: "Fedwire / CHAPS 即时通道",
        rows: [
          { route: "NYC -> LDN", rail: "Fedwire / CHAPS", amount: "$4,250,000.00", status: "已清算" },
          { route: "SFO -> TOR", rail: "北美实时支付网", amount: "$1,180,500.00", status: "已清算" },
          { route: "CHI -> ZRH", rail: "SIC 即时清算", amount: "$940,000.00", status: "已校验" },
        ],
      },
      eur: {
        label: "欧元 SEPA",
        latency: "92 ms",
        volume: "€31.6M",
        batchClearedAmount: "€1,420,000.00",
        batchRoute: "FRA -> PAR",
        batchRail: "SEPA Instant / TIPS",
        rows: [
          { route: "FRA -> PAR", rail: "SEPA 即时汇划", amount: "€2,840,000.00", status: "已清算" },
          { route: "AMS -> DUB", rail: "TIPS 清算网络", amount: "€1,120,000.00", status: "已清算" },
          { route: "MIL -> MAD", rail: "SEPA 即时汇划", amount: "€675,300.00", status: "已校验" },
        ],
      },
      apac: {
        label: "亚太多币种",
        latency: "185 ms",
        volume: "$29.4M",
        batchClearedAmount: "$2,190,000.00",
        batchRoute: "SGP -> TYO",
        batchRail: "FAST / Zengin 桥接",
        rows: [
          { route: "SGP -> TYO", rail: "FAST / Zengin", amount: "$3,150,000.00", status: "已清算" },
          { route: "HKG -> SYD", rail: "NPP 实时清算", amount: "$1,640,000.00", status: "已清算" },
          { route: "SEL -> SGP", rail: "多币种轧差网络", amount: "$820,900.00", status: "已校验" },
        ],
      },
    },
    metrics: [
      { value: "$142B+", label: "年化资金清算规模" },
      { value: "99.998%", label: "多活区域可用性 SLA" },
      { value: "135 条通道", label: "支持本地实时清算网络" },
      { value: "< 180ms", label: "合规校验中位延迟" },
    ],
    routingEyebrow: "多通道路由与自动容灾切换",
    routingTitle: "跨主干即时网络与代理行的零中断清算。",
    routingSubtitle:
      "在直连即时通道与自动代理行容灾之间切换，实时观察资金包如何在零重复入账保证下自动绕行。",
    routingModes: {
      primary: {
        label: "主用即时通道",
        statusBadge: "主干即时网络运行中",
        summary: "NYC、LDN、FRA 与 SGP 之间通过本地实时支付基础设施直连清算。",
        activePathLabel: "NYC -> LDN -> FRA -> SGP（直连）",
        activeLatency: "138 ms 端到端",
        idempotencyBadge: "幂等键锁定 · 零重复入账",
      },
      failover: {
        label: "代理行容灾已激活",
        statusBadge: "自动容灾路由已接管",
        summary: "LDN -> FRA 直连链路已隔离；清算流量自动切换至 ZRH 苏黎世代理行备份桥接。",
        activePathLabel: "NYC -> LDN -> ZRH 桥接 -> FRA -> SGP",
        activeLatency: "214 ms 确定性切换",
        idempotencyBadge: "单次提交锁保持有效",
      },
    },
    routingNodes: [
      { code: "NYC", city: "纽约", primaryRail: "FedNow / CHIPS", failoverRail: "Fedwire 镜像通道", primaryMs: "28 ms", failoverMs: "44 ms" },
      { code: "LDN", city: "伦敦", primaryRail: "CHAPS / FPS", failoverRail: "清算桥接节点", primaryMs: "34 ms", failoverMs: "56 ms" },
      { code: "FRA", city: "法兰克福", primaryRail: "SEPA Instant", failoverRail: "ZRH 代理行路由", primaryMs: "26 ms", failoverMs: "52 ms" },
      { code: "SGP", city: "新加坡", primaryRail: "FAST / MEPS+", failoverRail: "多币种轧差网", primaryMs: "50 ms", failoverMs: "62 ms" },
    ],
    routingNodePrimaryTag: "直连主通道",
    routingNodeFailoverTag: "容灾桥接",
    routingBypassLabel: "LDN-FRA 直连已旁路",
    guardrailEyebrow: "声明式合规策略沙盒",
    guardrailTitle: "在每一分钱离开账本前，实时验证风控策略。",
    guardrailSubtitle:
      "查看可编程 TypeScript 合规规则，并一键测试合规报文与拦截报文的不同判定路径。",
    testCompliantCta: "测试合规报文",
    testBlockedCta: "测试拦截报文",
    payloadTitle: "实时报文校验结果",
    guardrails: [
      {
        id: "dual-sig",
        tab: "双人复核审批",
        ruleCodeTitle: "policies/dual-signature.ts",
        codeLines: [
          "export const dualSignature = defineGuardrail({",
          "  scope: 'wire.outbound',",
          "  thresholdUsd: 250_000,",
          "  requireApprovals: 2,",
          "  enforceDistinctSigners: true,",
          "});",
        ],
        compliantPayload: {
          label: "双签人数达标",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01（已签名）" },
            { key: "approver_2", value: "vp_treasury_04（已签名）" },
            { key: "distinctEntities", value: "true" },
          ],
          verdictTitle: "校验通过 · 已写入加密凭证 #9482",
          verdictDetail: "超过 $250,000 阈值的出金请求已通过两位独立硬件密钥复核人签名确认。",
        },
        blockedPayload: {
          label: "缺少第二审批人",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01（已签名）" },
            { key: "approver_2", value: "null（待审批）" },
            { key: "distinctEntities", value: "false" },
          ],
          verdictTitle: "已拦截 · 触发清算前冻结规则",
          verdictDetail: "dualSignature 策略阻断放行：超过 $250,000 需 2 位不同硬件密钥签署人。",
        },
      },
      {
        id: "sanctions",
        tab: "实时制裁名单筛查",
        ruleCodeTitle: "policies/sanctions-gate.ts",
        codeLines: [
          "export const sanctionsGate = defineGuardrail({",
          "  lists: ['OFAC_SDN', 'EU_CONS', 'UN_SC'],",
          "  maxMatchScore: 0.12,",
          "  blockOnUnverifiedBeneficiary: true,",
          "  auditTrail: 'append-only',",
          "});",
        ],
        compliantPayload: {
          label: "合规收款实体",
          fields: [
            { key: "beneficiary", value: "Nordic Freight GmbH (DE)" },
            { key: "leiIdentifier", value: "529900T8BM49AURSDO55" },
            { key: "screeningScore", value: "0.00（无命中）" },
            { key: "watchlists", value: "OFAC / EU / UN 全部通过" },
          ],
          verdictTitle: "校验通过 · 34 ms 完成全球名单筛查",
          verdictDetail: "LEI 法人识别码校验无误，风险匹配度 0.00 已写入只增不改审计日志。",
        },
        blockedPayload: {
          label: "命中制裁名单",
          fields: [
            { key: "beneficiary", value: "Offshore Shell Holdings Ltd" },
            { key: "leiIdentifier", value: "UNVERIFIED（未验证）" },
            { key: "screeningScore", value: "0.94（高风险命中）" },
            { key: "watchlists", value: "OFAC_SDN 标记" },
          ],
          verdictTitle: "已拦截 · 强制合规冻结",
          verdictDetail: "匹配分数 0.94 超出 0.12 上限；系统已在指令提交至清算通道前自动拦截。",
        },
      },
      {
        id: "sweep",
        tab: "隔夜资金归集阈值",
        ruleCodeTitle: "policies/overnight-sweep.ts",
        codeLines: [
          "export const overnightSweep = defineGuardrail({",
          "  corridor: 'EUR -> USD',",
          "  minOperatingBufferEur: 1_500_000,",
          "  maxSingleSweepUsd: 5_000_000,",
          "  fxSlippageCapBps: 4,",
          "});",
        ],
        compliantPayload: {
          label: "安全水位归集",
          fields: [
            { key: "sweepAmount", value: "$3,200,000.00" },
            { key: "remainingEurBuffer", value: "€2,140,000.00" },
            { key: "quotedSpread", value: "1.8 bps" },
            { key: "window", value: "17:30 CET 截止窗口" },
          ],
          verdictTitle: "校验通过 · 以 1.8 bps 执行资金归集",
          verdictDetail: "欧元营运准备金稳居 €150 万底线之上，汇兑点差低于 4 bps 限制。",
        },
        blockedPayload: {
          label: "击穿准备金水位",
          fields: [
            { key: "sweepAmount", value: "$6,400,000.00" },
            { key: "remainingEurBuffer", value: "€410,000.00" },
            { key: "quotedSpread", value: "9.2 bps" },
            { key: "window", value: "非活跃流动性时段" },
          ],
          verdictTitle: "已拦截 · 准备金与点差双重越线",
          verdictDetail: "此次归集将使欧元储备跌破 €150 万底线，且 9.2 bps 点差超出 4 bps 上限。",
        },
      },
    ],
    capEyebrow: "底层金融架构与密码学审计",
    capTitle: "为每一笔资金都要求可审计的财务团队而建。",
    capSubtitle: "六大机构级核心组件，将复式记账不变量与连续密码学存证融为一体。",
    capabilities: [
      {
        tag: "APPEND-ONLY",
        title: "不可篡改复式总账",
        desc: "每一笔头寸调拨在发出指令前，均先写入只增不改的密码学流水凭证。",
      },
      {
        tag: "POLICY ENGINE",
        title: "声明式合规风控策略",
        desc: "以可测试的 TypeScript 策略统一管控双人复核额度、通道上限与制裁筛查。",
      },
      {
        tag: "ISO 20022",
        title: "确定性多通道智能路由",
        desc: "在本地即时支付网与代理行之间自动切换容灾，彻底杜绝重复入账风险。",
      },
      {
        tag: "SOC 2 TYPE II",
        title: "连续合规内控存证",
        desc: "自动化证据快照将每次 API 审批记录直接关联至季度外部审计报告。",
      },
      {
        tag: "ZK-REPLAY",
        title: "零知识审计账本回放",
        desc: "在任意历史结账时点确定性校验账户余额状态与 Merkle 密码学证明。",
      },
      {
        tag: "FIPS 140-3",
        title: "多区域 HSM 密钥托管",
        desc: "分片硬件安全模块将签名权限隔离部署于北美、欧洲与亚太可用区。",
      },
    ],
    caseEyebrow: "大型企业生产实践",
    caseTitle: "经受高频跨国司库实战验证。",
    caseSubtitle: "切换行业部署案例，查看可验证的自动对账、汇兑节省与关账提速数据。",
    caseStudies: [
      {
        id: "marketplace",
        tab: "全球跨境平台",
        company: "Kestrel 跨境商业集团",
        sector: "全球卖家分账 · 覆盖 48 种结算货币",
        headline: "将月末总账对账周期从 6 天压缩至 14 分钟。",
        summary:
          "将原本分散在 19 个区域的银行网银整合进 Meridian 复式账本 API，全面启用 SEPA Instant 与 FAST 实时入账。",
        quote: "现在每一笔卖家出款在离开资金池前，都已生成确定性的密码学总账哈希。",
        authorRole: "全球资金副总裁 · Kestrel Commerce",
        kpis: [
          { value: "99.998%", label: "流水自动对账率" },
          { value: "14 分钟", label: "月末关账耗时" },
          { value: "$18.4M", label: "年度汇兑点差节省" },
        ],
      },
      {
        id: "aviation",
        tab: "航空司库",
        company: "AeroLine 航空控股",
        sector: "航油套保与全球 64 座机场起降费结算",
        headline: "彻底消除覆盖 64 个枢纽机场的代理行隔夜延迟。",
        summary:
          "在 CHAPS、Fedwire 与 Zengin 之间部署 Meridian 自动容灾路由，保障机坪与航油配额准时交割。",
        quote: "在区域清算系统维护窗口期间，自动容灾仍让法兰克福与东京的供应商付款保持在 220ms 内结清。",
        authorRole: "首席财务官 · AeroLine Holdings",
        kpis: [
          { value: "0 次", label: "机场结算违约" },
          { value: "165 ms", label: "中位清算速度" },
          { value: "64 座", label: "机场流动性统一归集" },
        ],
      },
      {
        id: "saas",
        tab: "B2B SaaS 司库",
        company: "Northstar 云服务集团",
        sector: "企业级账单与多主体内部头寸调拨",
        headline: "用可编程风控策略统一治理 11 家跨国子公司。",
        summary:
          "用 TypeScript 双签风控规则和连续 SOC 2 审计导出取代手工司库电子表格。",
        quote: "外部审计团队使用 Meridian 的时点回放功能，仅用一下午就完成了 Q4 集团内部资金核验。",
        authorRole: "财务运营负责人 · Northstar Cloud",
        kpis: [
          { value: "11 家主体", label: "单一策略控制面" },
          { value: "100%", label: "强制双签电汇比例" },
          { value: "4.2x", label: "审计签字提速" },
        ],
      },
    ],
    closingEyebrow: "专属企业沙箱环境",
    closingTitle: "准备好升级您的全球资金技术栈了吗？",
    closingDesc: "15 分钟即可部署独立沙箱环境，完整支持历史账本回放与生产级 ISO 20022 格式。",
    closingMilestones: [
      { day: "第 1 天", label: "独立沙箱与 HSM 密钥就绪" },
      { day: "第 5 天", label: "历史账本全量回放演练" },
      { day: "第 14 天", label: "多通道生产走廊正式切换" },
    ],
    closingCta: "预约架构师评审",
    closingSecondaryCta: "测试合规沙盒",
    footerBrandDesc: "面向全球企业的确定性多币种资金清算、可编程策略与密码学审计基础设施。",
    footerCredentials: "SOC 2 TYPE II · ISO 27001 · PCI-DSS LEVEL 1",
    footerColumns: [
      {
        heading: "核心平台",
        links: [
          { label: "实时清算账本", href: "#hero" },
          { label: "多通道路由", href: "#routing" },
          { label: "合规策略沙盒", href: "#guardrails" },
          { label: "底层架构能力", href: "#capabilities" },
        ],
      },
      {
        heading: "安全与治理",
        links: [
          { label: "SOC 2 Type II 存证", href: "#capabilities" },
          { label: "零知识账本回放", href: "#capabilities" },
          { label: "HSM 密钥托管", href: "#capabilities" },
          { label: "制裁名单筛查", href: "#guardrails" },
        ],
      },
      {
        heading: "企业实践",
        links: [
          { label: "全球跨境平台", href: "#cases" },
          { label: "航空司库方案", href: "#cases" },
          { label: "B2B SaaS 司库", href: "#cases" },
          { label: "预约试用评审", href: "#closing" },
        ],
      },
    ],
    footer: "Design Codex 原创虚构企业官网展示（corporate-trust 规范实现）。",
    footerStatus: "多区域 99.998% SLA 运行正常",
  },
  "zh-TW": {
    navAriaLabel: "企業導覽",
    nav: ["核心平台", "智慧路由", "合規策略", "客戶案例"],
    signIn: "登入",
    ctaNav: "預約展示",
    eyebrow: "可程式化企業級資金清算基礎設施",
    title: "面向全球企業的確定性資金清算平台。",
    subtitle:
      "透過單一可稽核 API，統一管理 135 個市場的多幣別流動性、自動化複式對帳與即時合規風控。",
    startPilot: "申請試用",
    readDocs: "架構白皮書",
    assurance: "通過 SOC 2 Type II · ISO 27001 · 全鏈路不可竄改稽核日誌",
    widgetHeader: "即時清算帳本預覽",
    corridorAriaLabel: "清算走廊切換",
    volumeLabel: "24 小時清算量",
    latencyLabel: "清算延遲",
    simulateCta: "模擬清算批次",
    simulatingCta: "批次清算中...",
    batchCounterPrefix: "已清算批次 #",
    settledBadge: "已入帳 ✓",
    pipelineSteps: ["策略校驗", "匯率鎖定", "已入帳 ✓"],
    corridors: {
      usd: {
        label: "全球美元",
        latency: "140 ms",
        volume: "$48.2M",
        batchClearedAmount: "$1,850,000.00",
        batchRoute: "NYC -> LDN",
        batchRail: "Fedwire / CHAPS 即時通道",
        rows: [
          { route: "NYC -> LDN", rail: "Fedwire / CHAPS", amount: "$4,250,000.00", status: "已清算" },
          { route: "SFO -> TOR", rail: "北美即時支付網", amount: "$1,180,500.00", status: "已清算" },
          { route: "CHI -> ZRH", rail: "SIC 即時清算", amount: "$940,000.00", status: "已校驗" },
        ],
      },
      eur: {
        label: "歐元 SEPA",
        latency: "92 ms",
        volume: "€31.6M",
        batchClearedAmount: "€1,420,000.00",
        batchRoute: "FRA -> PAR",
        batchRail: "SEPA Instant / TIPS",
        rows: [
          { route: "FRA -> PAR", rail: "SEPA 即時匯劃", amount: "€2,840,000.00", status: "已清算" },
          { route: "AMS -> DUB", rail: "TIPS 清算網路", amount: "€1,120,000.00", status: "已清算" },
          { route: "MIL -> MAD", rail: "SEPA 即時匯劃", amount: "€675,300.00", status: "已校驗" },
        ],
      },
      apac: {
        label: "亞太多幣別",
        latency: "185 ms",
        volume: "$29.4M",
        batchClearedAmount: "$2,190,000.00",
        batchRoute: "SGP -> TYO",
        batchRail: "FAST / Zengin 橋接",
        rows: [
          { route: "SGP -> TYO", rail: "FAST / Zengin", amount: "$3,150,000.00", status: "已清算" },
          { route: "HKG -> SYD", rail: "NPP 即時清算", amount: "$1,640,000.00", status: "已清算" },
          { route: "SEL -> SGP", rail: "多幣別軋差網路", amount: "$820,900.00", status: "已校驗" },
        ],
      },
    },
    metrics: [
      { value: "$142B+", label: "年化資金清算規模" },
      { value: "99.998%", label: "多活區域可用性 SLA" },
      { value: "135 通道", label: "支援本地即時清算網路" },
      { value: "< 180ms", label: "合規校驗中位延遲" },
    ],
    routingEyebrow: "多通道路由與自動容災切換",
    routingTitle: "跨主幹即時網路與代理行的零中斷清算。",
    routingSubtitle:
      "在直連即時通道與自動代理行容災之間切換，即時觀察資金封包如何在零重複入帳保證下自動繞行。",
    routingModes: {
      primary: {
        label: "主用即時通道",
        statusBadge: "主幹即時網路運作中",
        summary: "NYC、LDN、FRA 與 SGP 之間透過本地即時支付基礎設施直連清算。",
        activePathLabel: "NYC -> LDN -> FRA -> SGP（直連）",
        activeLatency: "138 ms 端到端",
        idempotencyBadge: "冪等鍵鎖定 · 零重複入帳",
      },
      failover: {
        label: "代理行容災已啟用",
        statusBadge: "自動容災路由已接管",
        summary: "LDN -> FRA 直連鏈路已隔離；清算流量自動切換至 ZRH 蘇黎世代理行備份橋接。",
        activePathLabel: "NYC -> LDN -> ZRH 橋接 -> FRA -> SGP",
        activeLatency: "214 ms 確定性切換",
        idempotencyBadge: "單次提交鎖保持有效",
      },
    },
    routingNodes: [
      { code: "NYC", city: "紐約", primaryRail: "FedNow / CHIPS", failoverRail: "Fedwire 鏡像通道", primaryMs: "28 ms", failoverMs: "44 ms" },
      { code: "LDN", city: "倫敦", primaryRail: "CHAPS / FPS", failoverRail: "清算橋接節點", primaryMs: "34 ms", failoverMs: "56 ms" },
      { code: "FRA", city: "法蘭克福", primaryRail: "SEPA Instant", failoverRail: "ZRH 代理行路由", primaryMs: "26 ms", failoverMs: "52 ms" },
      { code: "SGP", city: "新加坡", primaryRail: "FAST / MEPS+", failoverRail: "多幣別軋差網", primaryMs: "50 ms", failoverMs: "62 ms" },
    ],
    routingNodePrimaryTag: "直連主通道",
    routingNodeFailoverTag: "容災橋接",
    routingBypassLabel: "LDN-FRA 直連已旁路",
    guardrailEyebrow: "宣告式合規策略沙盒",
    guardrailTitle: "在每一分錢離開帳本前，即時驗證風控策略。",
    guardrailSubtitle:
      "檢視可程式化 TypeScript 合規規則，並一鍵測試合規報文與攔截報文的不同判定路徑。",
    testCompliantCta: "測試合規報文",
    testBlockedCta: "測試攔截報文",
    payloadTitle: "即時報文校驗結果",
    guardrails: [
      {
        id: "dual-sig",
        tab: "雙人覆核審批",
        ruleCodeTitle: "policies/dual-signature.ts",
        codeLines: [
          "export const dualSignature = defineGuardrail({",
          "  scope: 'wire.outbound',",
          "  thresholdUsd: 250_000,",
          "  requireApprovals: 2,",
          "  enforceDistinctSigners: true,",
          "});",
        ],
        compliantPayload: {
          label: "雙簽人數達標",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01（已簽章）" },
            { key: "approver_2", value: "vp_treasury_04（已簽章）" },
            { key: "distinctEntities", value: "true" },
          ],
          verdictTitle: "校驗通過 · 已寫入加密憑證 #9482",
          verdictDetail: "超過 $250,000 門檻的出金請求已通過兩位獨立硬體金鑰覆核人簽章確認。",
        },
        blockedPayload: {
          label: "缺少第二審批人",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01（已簽章）" },
            { key: "approver_2", value: "null（待審批）" },
            { key: "distinctEntities", value: "false" },
          ],
          verdictTitle: "已攔截 · 觸發清算前凍結規則",
          verdictDetail: "dualSignature 策略阻斷放行：超過 $250,000 需 2 位不同硬體金鑰簽署人。",
        },
      },
      {
        id: "sanctions",
        tab: "即時制裁名單篩查",
        ruleCodeTitle: "policies/sanctions-gate.ts",
        codeLines: [
          "export const sanctionsGate = defineGuardrail({",
          "  lists: ['OFAC_SDN', 'EU_CONS', 'UN_SC'],",
          "  maxMatchScore: 0.12,",
          "  blockOnUnverifiedBeneficiary: true,",
          "  auditTrail: 'append-only',",
          "});",
        ],
        compliantPayload: {
          label: "合規收款實體",
          fields: [
            { key: "beneficiary", value: "Nordic Freight GmbH (DE)" },
            { key: "leiIdentifier", value: "529900T8BM49AURSDO55" },
            { key: "screeningScore", value: "0.00（無命中）" },
            { key: "watchlists", value: "OFAC / EU / UN 全部通過" },
          ],
          verdictTitle: "校驗通過 · 34 ms 完成全球名單篩查",
          verdictDetail: "LEI 法人識別碼校驗無誤，風險匹配度 0.00 已寫入只增不改稽核日誌。",
        },
        blockedPayload: {
          label: "命中制裁名單",
          fields: [
            { key: "beneficiary", value: "Offshore Shell Holdings Ltd" },
            { key: "leiIdentifier", value: "UNVERIFIED（未驗證）" },
            { key: "screeningScore", value: "0.94（高風險命中）" },
            { key: "watchlists", value: "OFAC_SDN 標記" },
          ],
          verdictTitle: "已攔截 · 強制合規凍結",
          verdictDetail: "匹配分數 0.94 超出 0.12 上限；系統已在指令提交至清算通道前自動攔截。",
        },
      },
      {
        id: "sweep",
        tab: "隔夜資金歸集門檻",
        ruleCodeTitle: "policies/overnight-sweep.ts",
        codeLines: [
          "export const overnightSweep = defineGuardrail({",
          "  corridor: 'EUR -> USD',",
          "  minOperatingBufferEur: 1_500_000,",
          "  maxSingleSweepUsd: 5_000_000,",
          "  fxSlippageCapBps: 4,",
          "});",
        ],
        compliantPayload: {
          label: "安全水位歸集",
          fields: [
            { key: "sweepAmount", value: "$3,200,000.00" },
            { key: "remainingEurBuffer", value: "€2,140,000.00" },
            { key: "quotedSpread", value: "1.8 bps" },
            { key: "window", value: "17:30 CET 截止視窗" },
          ],
          verdictTitle: "校驗通過 · 以 1.8 bps 執行資金歸集",
          verdictDetail: "歐元營運準備金穩居 €150 萬底線之上，匯兌點差低於 4 bps 限制。",
        },
        blockedPayload: {
          label: "擊穿準備金水位",
          fields: [
            { key: "sweepAmount", value: "$6,400,000.00" },
            { key: "remainingEurBuffer", value: "€410,000.00" },
            { key: "quotedSpread", value: "9.2 bps" },
            { key: "window", value: "非活躍流動性時段" },
          ],
          verdictTitle: "已攔截 · 準備金與點差雙重越線",
          verdictDetail: "此次歸集將使歐元儲備跌破 €150 萬底線，且 9.2 bps 點差超出 4 bps 上限。",
        },
      },
    ],
    capEyebrow: "底層金融架構與密碼學稽核",
    capTitle: "為每一筆資金都要求可稽核的財務團隊而建。",
    capSubtitle: "六大機構級核心元件，將複式記帳不變量與連續密碼學存證融為一體。",
    capabilities: [
      {
        tag: "APPEND-ONLY",
        title: "不可竄改複式總帳",
        desc: "每一筆頭寸調撥在發出指令前，均先寫入只增不改的密碼學流水憑證。",
      },
      {
        tag: "POLICY ENGINE",
        title: "宣告式合規風控策略",
        desc: "以可測試的 TypeScript 策略統一管控雙人覆核額度、通道上限與制裁篩查。",
      },
      {
        tag: "ISO 20022",
        title: "確定性多通道智慧路由",
        desc: "在本地即時支付網與代理行之間自動切換容災，徹底杜絕重複入帳風險。",
      },
      {
        tag: "SOC 2 TYPE II",
        title: "連續合規內控存證",
        desc: "自動化證據快照將每次 API 審批紀錄直接關聯至季度外部稽核報告。",
      },
      {
        tag: "ZK-REPLAY",
        title: "零知識稽核帳本重播",
        desc: "在任意歷史結帳時點確定性校驗帳戶餘額狀態與 Merkle 密碼學證明。",
      },
      {
        tag: "FIPS 140-3",
        title: "多區域 HSM 金鑰託管",
        desc: "分片硬體安全模組將簽章權限隔離部署於北美、歐洲與亞太可用區。",
      },
    ],
    caseEyebrow: "大型企業生產實踐",
    caseTitle: "經受高頻跨國司庫實戰驗證。",
    caseSubtitle: "切換產業部署案例，檢視可驗證的自動對帳、匯兌節省與關帳提速數據。",
    caseStudies: [
      {
        id: "marketplace",
        tab: "全球跨境平台",
        company: "Kestrel 跨境商業集團",
        sector: "全球賣家分帳 · 涵蓋 48 種結算幣別",
        headline: "將月底總帳對帳週期從 6 天壓縮至 14 分鐘。",
        summary:
          "將原本分散在 19 個區域的銀行網銀整合進 Meridian 複式帳本 API，全面啟用 SEPA Instant 與 FAST 即時入帳。",
        quote: "現在每一筆賣家出款在離開資金池前，都已產生確定性的密碼學總帳雜湊。",
        authorRole: "全球資金副總裁 · Kestrel Commerce",
        kpis: [
          { value: "99.998%", label: "流水自動對帳率" },
          { value: "14 分鐘", label: "月底關帳耗時" },
          { value: "$18.4M", label: "年度匯兌點差節省" },
        ],
      },
      {
        id: "aviation",
        tab: "航空司庫",
        company: "AeroLine 航空控股",
        sector: "航油避險與全球 64 座機場起降費結算",
        headline: "徹底消除涵蓋 64 個樞紐機場的代理行隔夜延遲。",
        summary:
          "在 CHAPS、Fedwire 與 Zengin 之間部署 Meridian 自動容災路由，保障機坪與航油配額準時交割。",
        quote: "在區域清算系統維護視窗期間，自動容災仍讓法蘭克福與東京的供應商付款維持在 220ms 內結清。",
        authorRole: "財務長 · AeroLine Holdings",
        kpis: [
          { value: "0 次", label: "機場結算違約" },
          { value: "165 ms", label: "中位清算速度" },
          { value: "64 座", label: "機場流動性統一歸集" },
        ],
      },
      {
        id: "saas",
        tab: "B2B SaaS 司庫",
        company: "Northstar 雲端服務集團",
        sector: "企業級帳單與多主體內部頭寸調撥",
        headline: "用可程式化風控策略統一治理 11 家跨國子公司。",
        summary:
          "用 TypeScript 雙簽風控規則與連續 SOC 2 稽核匯出取代手工司庫試算表。",
        quote: "外部稽核團隊使用 Meridian 的時點重播功能，僅用一下午就完成了 Q4 集團內部資金核驗。",
        authorRole: "財務營運負責人 · Northstar Cloud",
        kpis: [
          { value: "11 家主體", label: "單一策略控制面" },
          { value: "100%", label: "強制雙簽電匯比例" },
          { value: "4.2x", label: "稽核簽字提速" },
        ],
      },
    ],
    closingEyebrow: "專屬企業沙盒環境",
    closingTitle: "準備好升級您的全球資金技術堆疊了嗎？",
    closingDesc: "15 分鐘即可部署獨立沙盒環境，完整支援歷史帳本重播與生產級 ISO 20022 格式。",
    closingMilestones: [
      { day: "第 1 天", label: "獨立沙盒與 HSM 金鑰就緒" },
      { day: "第 5 天", label: "歷史帳本全量重播演練" },
      { day: "第 14 天", label: "多通道生產走廊正式切換" },
    ],
    closingCta: "預約架構師評審",
    closingSecondaryCta: "測試合規沙盒",
    footerBrandDesc: "面向全球企業的確定性多幣別資金清算、可程式化策略與密碼學稽核基礎設施。",
    footerCredentials: "SOC 2 TYPE II · ISO 27001 · PCI-DSS LEVEL 1",
    footerColumns: [
      {
        heading: "核心平台",
        links: [
          { label: "即時清算帳本", href: "#hero" },
          { label: "多通道路由", href: "#routing" },
          { label: "合規策略沙盒", href: "#guardrails" },
          { label: "底層架構能力", href: "#capabilities" },
        ],
      },
      {
        heading: "安全與治理",
        links: [
          { label: "SOC 2 Type II 存證", href: "#capabilities" },
          { label: "零知識帳本重播", href: "#capabilities" },
          { label: "HSM 金鑰託管", href: "#capabilities" },
          { label: "制裁名單篩查", href: "#guardrails" },
        ],
      },
      {
        heading: "企業實踐",
        links: [
          { label: "全球跨境平台", href: "#cases" },
          { label: "航空司庫方案", href: "#cases" },
          { label: "B2B SaaS 司庫", href: "#cases" },
          { label: "預約試用評審", href: "#closing" },
        ],
      },
    ],
    footer: "Design Codex 原創虛構企業官網展示（corporate-trust 規範實作）。",
    footerStatus: "多區域 99.998% SLA 運作正常",
  },
  ja: {
    navAriaLabel: "エンタープライズナビゲーション",
    nav: ["プラットフォーム", "ルーティング", "ガードレール", "導入事例"],
    signIn: "サインイン",
    ctaNav: "デモを依頼",
    eyebrow: "プログラマブル財務インフラストラクチャ",
    title: "グローバル企業のための確定的決済基盤。",
    subtitle:
      "単一の検証可能な API を通じて、135 市場の多通貨流動性、自動台帳照合、監査対応コンプライアンスを一元管理します。",
    startPilot: "パイロットを開始",
    readDocs: "アーキテクチャ概要",
    assurance: "SOC 2 Type II · ISO 27001 · ゼロ知識監査ログ",
    widgetHeader: "リアルタイム決済台帳",
    corridorAriaLabel: "決済コリドー選択",
    volumeLabel: "24時間取扱高",
    latencyLabel: "決済レイテンシ",
    simulateCta: "決済バッチをシミュレート",
    simulatingCta: "バッチ処理中...",
    batchCounterPrefix: "確定バッチ #",
    settledBadge: "決済完了 ✓",
    pipelineSteps: ["ポリシー検証", "FX ロック", "決済完了 ✓"],
    corridors: {
      usd: {
        label: "Global USD",
        latency: "140 ms",
        volume: "$48.2M",
        batchClearedAmount: "$1,850,000.00",
        batchRoute: "NYC -> LDN",
        batchRail: "Fedwire / CHAPS 即時網",
        rows: [
          { route: "NYC -> LDN", rail: "Fedwire / CHAPS", amount: "$4,250,000.00", status: "決済完了" },
          { route: "SFO -> TOR", rail: "リアルタイム決済網", amount: "$1,180,500.00", status: "決済完了" },
          { route: "CHI -> ZRH", rail: "SIC 即時決済", amount: "$940,000.00", status: "検証済み" },
        ],
      },
      eur: {
        label: "EUR SEPA",
        latency: "92 ms",
        volume: "€31.6M",
        batchClearedAmount: "€1,420,000.00",
        batchRoute: "FRA -> PAR",
        batchRail: "SEPA Instant / TIPS",
        rows: [
          { route: "FRA -> PAR", rail: "SEPA 即時送金", amount: "€2,840,000.00", status: "決済完了" },
          { route: "AMS -> DUB", rail: "TIPS 決済網", amount: "€1,120,000.00", status: "決済完了" },
          { route: "MIL -> MAD", rail: "SEPA 即時送金", amount: "€675,300.00", status: "検証済み" },
        ],
      },
      apac: {
        label: "APAC Multi-FX",
        latency: "185 ms",
        volume: "$29.4M",
        batchClearedAmount: "$2,190,000.00",
        batchRoute: "SGP -> TYO",
        batchRail: "FAST / 全銀ブリッジ",
        rows: [
          { route: "SGP -> TYO", rail: "FAST / Zengin", amount: "$3,150,000.00", status: "決済完了" },
          { route: "HKG -> SYD", rail: "NPP クリアリング", amount: "$1,640,000.00", status: "決済完了" },
          { route: "SEL -> SGP", rail: "Multi-FX ネッティング", amount: "$820,900.00", status: "検証済み" },
        ],
      },
    },
    metrics: [
      { value: "$142B+", label: "年間決済取扱高" },
      { value: "99.998%", label: "マルチリージョン稼働 SLA" },
      { value: "135 レール", label: "対応ローカル通貨ネットワーク" },
      { value: "< 180ms", label: "コンプライアンス検証中央値" },
    ],
    routingEyebrow: "マルチレール・ルーティング＆自動フェイルオーバー",
    routingTitle: "プライマリ網とコルレス銀行を跨ぐ無停止クリアリング。",
    routingSubtitle:
      "即時決済プライマリ網と自動コルレス・フェイルオーバーを切り替え、二重決済ゼロの動的リルートを確認できます。",
    routingModes: {
      primary: {
        label: "即時レール優先",
        statusBadge: "プライマリ即時レール稼働中",
        summary: "NYC・LDN・FRA・SGP 間で現地の即時決済インフラによる直接クリアリングを実行中です。",
        activePathLabel: "NYC -> LDN -> FRA -> SGP (直結)",
        activeLatency: "138 ms エンドツーエンド",
        idempotencyBadge: "冪等キーロック済み · 重複ゼロ",
      },
      failover: {
        label: "コルレス・フェイルオーバー有効",
        statusBadge: "自動フェイルオーバー稼働中",
        summary: "LDN -> FRA 直結レールを隔離し、ZRH チューリッヒ・コルレスブリッジ経由へ自動迂回しています。",
        activePathLabel: "NYC -> LDN -> ZRH ブリッジ -> FRA -> SGP",
        activeLatency: "214 ms 確定的切替",
        idempotencyBadge: "単一コミットロック維持",
      },
    },
    routingNodes: [
      { code: "NYC", city: "ニューヨーク", primaryRail: "FedNow / CHIPS", failoverRail: "Fedwire ミラー", primaryMs: "28 ms", failoverMs: "44 ms" },
      { code: "LDN", city: "ロンドン", primaryRail: "CHAPS / FPS", failoverRail: "決済ブリッジ", primaryMs: "34 ms", failoverMs: "56 ms" },
      { code: "FRA", city: "フランクフルト", primaryRail: "SEPA Instant", failoverRail: "ZRH コルレス経由", primaryMs: "26 ms", failoverMs: "52 ms" },
      { code: "SGP", city: "シンガポール", primaryRail: "FAST / MEPS+", failoverRail: "Multi-FX ネット", primaryMs: "50 ms", failoverMs: "62 ms" },
    ],
    routingNodePrimaryTag: "直接レール",
    routingNodeFailoverTag: "フェイルオーバー網",
    routingBypassLabel: "LDN-FRA 直結バイパス済み",
    guardrailEyebrow: "宣言的ポリシー・ガードレール・サンドボックス",
    guardrailTitle: "1 セントが台帳を出る前に、コンプライアンス規則を検証。",
    guardrailSubtitle:
      "宣言的 TypeScript ポリシーを確認し、適合ペイロードとブロック対象ペイロードをリアルタイム評価します。",
    testCompliantCta: "適合テストを実行",
    testBlockedCta: "ブロックテストを実行",
    payloadTitle: "リアルタイム・ペイロード評価",
    guardrails: [
      {
        id: "dual-sig",
        tab: "二重承認ガードレール",
        ruleCodeTitle: "policies/dual-signature.ts",
        codeLines: [
          "export const dualSignature = defineGuardrail({",
          "  scope: 'wire.outbound',",
          "  thresholdUsd: 250_000,",
          "  requireApprovals: 2,",
          "  enforceDistinctSigners: true,",
          "});",
        ],
        compliantPayload: {
          label: "二重署名完了",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (署名済み)" },
            { key: "approver_2", value: "vp_treasury_04 (署名済み)" },
            { key: "distinctEntities", value: "true" },
          ],
          verdictTitle: "承認済み · 暗号化仕訳 #9482 を確定",
          verdictDetail: "$250,000 しきい値超の出金に対し、2 名の独立したハードウェア鍵署名を検証しました。",
        },
        blockedPayload: {
          label: "第二署名不足",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (署名済み)" },
            { key: "approver_2", value: "null (承認待ち)" },
            { key: "distinctEntities", value: "false" },
          ],
          verdictTitle: "ブロック済み · 決済前保留を適用",
          verdictDetail: "dualSignature 規則が送金を拒否：$250,000 超には異なる 2 名のハードウェア署名が必要です。",
        },
      },
      {
        id: "sanctions",
        tab: "リアルタイム制裁ゲート",
        ruleCodeTitle: "policies/sanctions-gate.ts",
        codeLines: [
          "export const sanctionsGate = defineGuardrail({",
          "  lists: ['OFAC_SDN', 'EU_CONS', 'UN_SC'],",
          "  maxMatchScore: 0.12,",
          "  blockOnUnverifiedBeneficiary: true,",
          "  auditTrail: 'append-only',",
          "});",
        ],
        compliantPayload: {
          label: "検証済み取引先",
          fields: [
            { key: "beneficiary", value: "Nordic Freight GmbH (DE)" },
            { key: "leiIdentifier", value: "529900T8BM49AURSDO55" },
            { key: "screeningScore", value: "0.00 (該当なし)" },
            { key: "watchlists", value: "OFAC / EU / UN クリア" },
          ],
          verdictTitle: "承認済み · 34 ms で制裁スクリーニング完了",
          verdictDetail: "LEI 法人コードを確認し、スコア 0.00 の結果を追記専用監査ログへ記録しました。",
        },
        blockedPayload: {
          label: "制裁リスト一致",
          fields: [
            { key: "beneficiary", value: "Offshore Shell Holdings Ltd" },
            { key: "leiIdentifier", value: "UNVERIFIED" },
            { key: "screeningScore", value: "0.94 (一致検知)" },
            { key: "watchlists", value: "OFAC_SDN フラグ" },
          ],
          verdictTitle: "ブロック済み · 強制制裁凍結",
          verdictDetail: "スコア 0.94 が上限 0.12 を超過したため、決済網への送出前に命令を停止しました。",
        },
      },
      {
        id: "sweep",
        tab: "夜間スイープしきい値",
        ruleCodeTitle: "policies/overnight-sweep.ts",
        codeLines: [
          "export const overnightSweep = defineGuardrail({",
          "  corridor: 'EUR -> USD',",
          "  minOperatingBufferEur: 1_500_000,",
          "  maxSingleSweepUsd: 5_000_000,",
          "  fxSlippageCapBps: 4,",
          "});",
        ],
        compliantPayload: {
          label: "適正バッファ維持",
          fields: [
            { key: "sweepAmount", value: "$3,200,000.00" },
            { key: "remainingEurBuffer", value: "€2,140,000.00" },
            { key: "quotedSpread", value: "1.8 bps" },
            { key: "window", value: "17:30 CET カットオフ" },
          ],
          verdictTitle: "承認済み · 1.8 bps でスイープを実行",
          verdictDetail: "EUR 運転バッファ €1.5M 以上および為替スリッページ上限 4 bps 以内を満たしています。",
        },
        blockedPayload: {
          label: "バッファ下限超過",
          fields: [
            { key: "sweepAmount", value: "$6,400,000.00" },
            { key: "remainingEurBuffer", value: "€410,000.00" },
            { key: "quotedSpread", value: "9.2 bps" },
            { key: "window", value: "時間外薄商い帯" },
          ],
          verdictTitle: "ブロック済み · 流動性下限＆スプレッド超過",
          verdictDetail: "EUR 最小準備金 €1.5M を下回り、9.2 bps が許容上限 4 bps を超えています。",
        },
      },
    ],
    capEyebrow: "コア金融アーキテクチャ＆暗号学的監査",
    capTitle: "1 セント単位の監査を求める財務チームのために。",
    capSubtitle: "複式簿記の不変条件と継続的な暗号証明を組み合わせた 6 つの機関向け基盤機能。",
    capabilities: [
      {
        tag: "APPEND-ONLY",
        title: "改ざん不可の複式台帳",
        desc: "すべての資金移動は、決済指示を送出する前に追記専用の暗号化仕訳として記録されます。",
      },
      {
        tag: "POLICY ENGINE",
        title: "プログラマブルなポリシー制御",
        desc: "二重承認しきい値、コリドー上限、制裁スクリーニングを宣言的な TypeScript で強制します。",
      },
      {
        tag: "ISO 20022",
        title: "確定的マルチレール・ルーティング",
        desc: "二重決済リスクなしに、現地即時決済網とコルレス銀行間を自動フェイルオーバーします。",
      },
      {
        tag: "SOC 2 TYPE II",
        title: "継続的統制アテステーション",
        desc: "すべての API 承認記録を自動スナップショット化し、四半期外部監査パッケージへ直結します。",
      },
      {
        tag: "ZK-REPLAY",
        title: "ゼロ知識監査リプレイ",
        desc: "任意の締め時点における残高状態とマークル証明を決定論的に再検証できます。",
      },
      {
        tag: "FIPS 140-3",
        title: "マルチリージョン HSM 鍵管理",
        desc: "分割ハードウェアセキュリティモジュールが米国・欧州・APAC 間で署名権限を分離保全します。",
      },
    ],
    caseEyebrow: "エンタープライズ導入事例",
    caseTitle: "高頻度グローバル財務部門での実証実績。",
    caseSubtitle: "業界別の導入例を切り替えて、照合率・為替削減・決算短縮の数値をご覧ください。",
    caseStudies: [
      {
        id: "marketplace",
        tab: "グローバル・マーケットプレイス",
        company: "Kestrel Commerce Group",
        sector: "越境出品者ペイアウト · 48 通貨対応",
        headline: "月末の台帳照合サイクルを 6 日間から 14 分へ短縮。",
        summary:
          "19 の地域銀行ポータルを Meridian の複式台帳 API に統合し、SEPA Instant と FAST による自動決済を実現。",
        quote: "すべての出品者送金が流動性プールを出る前に、確定的な仕訳ハッシュを付与できるようになりました。",
        authorRole: "グローバル財務担当 VP · Kestrel Commerce",
        kpis: [
          { value: "99.998%", label: "自動照合達成率" },
          { value: "14 分", label: "月末締めサイクル" },
          { value: "$18.4M", label: "年間 FX スプレッド削減" },
        ],
      },
      {
        id: "aviation",
        tab: "航空財務",
        company: "AeroLine Holdings",
        sector: "燃料ヘッジ＆世界 64 空港の着陸料決済",
        headline: "64 ハブ拠点に跨るコルレス銀行の翌日持ち越し遅延を撤廃。",
        summary:
          "CHAPS・Fedwire・Zengin 間で Meridian マルチレール・フェイルオーバーを稼働させ、発着枠決済を保証。",
        quote: "地域清算網のメンテナンス中でも、自動フェイルオーバーがフランクフルトと東京への支払いを 220ms 未満に保ちました。",
        authorRole: "最高財務責任者 (CFO) · AeroLine Holdings",
        kpis: [
          { value: "0 件", label: "発着枠決済遅延" },
          { value: "165 ms", label: "中央値クリアリング速度" },
          { value: "64 拠点", label: "統合流動性スイープ" },
        ],
      },
      {
        id: "saas",
        tab: "B2B SaaS 財務",
        company: "Northstar Cloud Corp",
        sector: "エンタープライズ請求＆グループ間資金移動",
        headline: "11 の海外子会社をプログラマブル・ポリシーで統一管理。",
        summary:
          "手作業のスプレッドシート管理を TypeScript 二重承認ルールと継続的 SOC 2 台帳出力へ置換。",
        quote: "外部監査人が Meridian の時点リプレイ機能を使い、Q4 グループ間資金移動を半日で検証完了しました。",
        authorRole: "財務オペレーション責任者 · Northstar Cloud",
        kpis: [
          { value: "11 法人", label: "単一ポリシー制御面" },
          { value: "100%", label: "二重承認適用電信送金" },
          { value: "4.2x", label: "監査承認スピード向上" },
        ],
      },
    ],
    closingEyebrow: "専用エンタープライズ・サンドボックス",
    closingTitle: "グローバル財務基盤を刷新しませんか？",
    closingDesc: "完全な台帳リプレイと本番準拠 ISO 20022 スキーマを備えた専用環境を 15 分未満で展開できます。",
    closingMilestones: [
      { day: "DAY 1", label: "専用サンドボックス＆HSM 鍵発行" },
      { day: "DAY 5", label: "履歴台帳リプレイ検証" },
      { day: "DAY 14", label: "本番マルチレール本番切替" },
    ],
    closingCta: "アーキテクチャ相談を予約",
    closingSecondaryCta: "ポリシー・サンドボックスを試す",
    footerBrandDesc: "確定的多通貨決済、プログラマブル・ガードレール、暗号学的監査インフラ。",
    footerCredentials: "SOC 2 TYPE II · ISO 27001 · PCI-DSS LEVEL 1",
    footerColumns: [
      {
        heading: "プラットフォーム",
        links: [
          { label: "リアルタイム決済台帳", href: "#hero" },
          { label: "マルチレール・ルーティング", href: "#routing" },
          { label: "ポリシー・ガードレール", href: "#guardrails" },
          { label: "コアアーキテクチャ", href: "#capabilities" },
        ],
      },
      {
        heading: "ガバナンス",
        links: [
          { label: "SOC 2 Type II 証明", href: "#capabilities" },
          { label: "ゼロ知識リプレイ", href: "#capabilities" },
          { label: "HSM 鍵管理", href: "#capabilities" },
          { label: "制裁スクリーニング", href: "#guardrails" },
        ],
      },
      {
        heading: "導入領域",
        links: [
          { label: "グローバル・マーケットプレイス", href: "#cases" },
          { label: "航空財務事例", href: "#cases" },
          { label: "B2B SaaS 財務", href: "#cases" },
          { label: "パイロット相談", href: "#closing" },
        ],
      },
    ],
    footer: "Design Codex 向けの架空エンタープライズ展示（corporate-trust）。",
    footerStatus: "99.998% マルチリージョン SLA 正常稼働中",
  },
  ko: {
    navAriaLabel: "엔터프라이즈 내비게이션",
    nav: ["플랫폼", "라우팅", "가드레일", "도입 사례"],
    signIn: "로그인",
    ctaNav: "데모 요청",
    eyebrow: "프로그래머블 재무 인프라",
    title: "글로벌 기업을 위한 결정론적 결제 플랫폼.",
    subtitle:
      "단일 검증 가능 API로 135개 시장의 다중 통화 유동성, 자동 원장 대사, 감사 수준의 컴플라이언스를 통합하세요.",
    startPilot: "파일럿 시작",
    readDocs: "아키텍처 브리프",
    assurance: "SOC 2 Type II · ISO 27001 · 영지식 감사 로그",
    widgetHeader: "실시간 결제 원장",
    corridorAriaLabel: "결제 코리더 선택",
    volumeLabel: "24시간 거래량",
    latencyLabel: "청산 지연 시간",
    simulateCta: "청산 배치 시뮬레이션",
    simulatingCta: "배치 청산 중...",
    batchCounterPrefix: "청산 완료 배치 #",
    settledBadge: "정산 완료 ✓",
    pipelineSteps: ["정책 검사", "FX 고정", "정산 완료 ✓"],
    corridors: {
      usd: {
        label: "글로벌 USD",
        latency: "140 ms",
        volume: "$48.2M",
        batchClearedAmount: "$1,850,000.00",
        batchRoute: "NYC -> LDN",
        batchRail: "Fedwire / CHAPS 즉시망",
        rows: [
          { route: "NYC -> LDN", rail: "Fedwire / CHAPS", amount: "$4,250,000.00", status: "정산됨" },
          { route: "SFO -> TOR", rail: "실시간 결제 레일", amount: "$1,180,500.00", status: "정산됨" },
          { route: "CHI -> ZRH", rail: "SIC 즉시 결제", amount: "$940,000.00", status: "검증됨" },
        ],
      },
      eur: {
        label: "유로 SEPA",
        latency: "92 ms",
        volume: "€31.6M",
        batchClearedAmount: "€1,420,000.00",
        batchRoute: "FRA -> PAR",
        batchRail: "SEPA Instant / TIPS",
        rows: [
          { route: "FRA -> PAR", rail: "SEPA 즉시 이체", amount: "€2,840,000.00", status: "정산됨" },
          { route: "AMS -> DUB", rail: "TIPS 결제망", amount: "€1,120,000.00", status: "정산됨" },
          { route: "MIL -> MAD", rail: "SEPA 즉시 이체", amount: "€675,300.00", status: "검증됨" },
        ],
      },
      apac: {
        label: "APAC 멀티 FX",
        latency: "185 ms",
        volume: "$29.4M",
        batchClearedAmount: "$2,190,000.00",
        batchRoute: "SGP -> TYO",
        batchRail: "FAST / Zengin 브리지",
        rows: [
          { route: "SGP -> TYO", rail: "FAST / Zengin", amount: "$3,150,000.00", status: "정산됨" },
          { route: "HKG -> SYD", rail: "NPP 청산망", amount: "$1,640,000.00", status: "정산됨" },
          { route: "SEL -> SGP", rail: "멀티 FX 차액결제", amount: "$820,900.00", status: "검증됨" },
        ],
      },
    },
    metrics: [
      { value: "$142B+", label: "연간 환산 결제 규모" },
      { value: "99.998%", label: "멀티 리전 가동 SLA" },
      { value: "135 레일", label: "지원 현지 통화 네트워크" },
      { value: "< 180ms", label: "컴플라이언스 검사 중앙 지연" },
    ],
    routingEyebrow: "멀티 레일 라우팅 및 자동 장애 조치",
    routingTitle: "기본 망과 환거래 은행을 아우르는 무중단 청산.",
    routingSubtitle:
      "기본 즉시 결제망과 자동 환거래 장애 조치를 전환해 중복 결제 없이 패킷이 동적으로 우회하는 과정을 확인하세요.",
    routingModes: {
      primary: {
        label: "기본 즉시 레일",
        statusBadge: "기본 즉시 결제망 가동 중",
        summary: "NYC, LDN, FRA, SGP 간 현지 실시간 결제망을 통해 직접 청산이 진행 중입니다.",
        activePathLabel: "NYC -> LDN -> FRA -> SGP (직결)",
        activeLatency: "138 ms 종단간",
        idempotencyBadge: "멱등성 키 잠금 · 중복 0건",
      },
      failover: {
        label: "환거래 장애 조치 활성",
        statusBadge: "자동 장애 조치 전환됨",
        summary: "LDN -> FRA 직접 레일이 격리되어 ZRH 취리히 환거래 브리지를 통해 자동 우회 정산됩니다.",
        activePathLabel: "NYC -> LDN -> ZRH 브리지 -> FRA -> SGP",
        activeLatency: "214 ms 결정론적 우회",
        idempotencyBadge: "단일 커밋 잠금 유지",
      },
    },
    routingNodes: [
      { code: "NYC", city: "뉴욕", primaryRail: "FedNow / CHIPS", failoverRail: "Fedwire 미러", primaryMs: "28 ms", failoverMs: "44 ms" },
      { code: "LDN", city: "런던", primaryRail: "CHAPS / FPS", failoverRail: "청산 브리지", primaryMs: "34 ms", failoverMs: "56 ms" },
      { code: "FRA", city: "프랑크푸르트", primaryRail: "SEPA Instant", failoverRail: "ZRH 환거래 경로", primaryMs: "26 ms", failoverMs: "52 ms" },
      { code: "SGP", city: "싱가포르", primaryRail: "FAST / MEPS+", failoverRail: "멀티 FX 넷", primaryMs: "50 ms", failoverMs: "62 ms" },
    ],
    routingNodePrimaryTag: "직결 레일",
    routingNodeFailoverTag: "우회 브리지",
    routingBypassLabel: "LDN-FRA 직결 우회됨",
    guardrailEyebrow: "선언적 정책 가드레일 샌드박스",
    guardrailTitle: "단 1원이 원장을 떠나기 전에 컴플라이언스 규칙을 테스트하세요.",
    guardrailSubtitle:
      "프로그래머블 TypeScript 정책을 살펴보고 정상 페이로드와 차단 페이로드의 실시간 판정을 비교하세요.",
    testCompliantCta: "정상 페이로드 테스트",
    testBlockedCta: "차단 페이로드 테스트",
    payloadTitle: "실시간 페이로드 검증",
    guardrails: [
      {
        id: "dual-sig",
        tab: "이중 서명 승인",
        ruleCodeTitle: "policies/dual-signature.ts",
        codeLines: [
          "export const dualSignature = defineGuardrail({",
          "  scope: 'wire.outbound',",
          "  thresholdUsd: 250_000,",
          "  requireApprovals: 2,",
          "  enforceDistinctSigners: true,",
          "});",
        ],
        compliantPayload: {
          label: "이중 서명 충족",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (서명됨)" },
            { key: "approver_2", value: "vp_treasury_04 (서명됨)" },
            { key: "distinctEntities", value: "true" },
          ],
          verdictTitle: "통과 · 암호화 분개 #9482 기록 완료",
          verdictDetail: "$250,000 초과 출금에 대해 독립된 두 명의 하드웨어 키 서명을 검증했습니다.",
        },
        blockedPayload: {
          label: "두 번째 서명 누락",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (서명됨)" },
            { key: "approver_2", value: "null (승인 대기)" },
            { key: "distinctEntities", value: "false" },
          ],
          verdictTitle: "차단됨 · 청산 전 보류 적용",
          verdictDetail: "dualSignature 정책이 출금을 거부했습니다: $250,000 초과는 서로 다른 2명의 서명이 필요합니다.",
        },
      },
      {
        id: "sanctions",
        tab: "실시간 제재 게이트",
        ruleCodeTitle: "policies/sanctions-gate.ts",
        codeLines: [
          "export const sanctionsGate = defineGuardrail({",
          "  lists: ['OFAC_SDN', 'EU_CONS', 'UN_SC'],",
          "  maxMatchScore: 0.12,",
          "  blockOnUnverifiedBeneficiary: true,",
          "  auditTrail: 'append-only',",
          "});",
        ],
        compliantPayload: {
          label: "검증된 수취인",
          fields: [
            { key: "beneficiary", value: "Nordic Freight GmbH (DE)" },
            { key: "leiIdentifier", value: "529900T8BM49AURSDO55" },
            { key: "screeningScore", value: "0.00 (정상)" },
            { key: "watchlists", value: "OFAC / EU / UN 통과" },
          ],
          verdictTitle: "통과 · 34 ms 만에 제재 스크리닝 완료",
          verdictDetail: "LEI 법인 식별번호 검증을 마치고 0.00 일치율을 불변 감사 로그에 기록했습니다.",
        },
        blockedPayload: {
          label: "제재 목록 탐지",
          fields: [
            { key: "beneficiary", value: "Offshore Shell Holdings Ltd" },
            { key: "leiIdentifier", value: "UNVERIFIED" },
            { key: "screeningScore", value: "0.94 (탐지됨)" },
            { key: "watchlists", value: "OFAC_SDN 플래그" },
          ],
          verdictTitle: "차단됨 · 의무 제재 동결",
          verdictDetail: "점수 0.94가 한계치 0.12를 초과하여 결제 레일 전송 전에 즉시 중단되었습니다.",
        },
      },
      {
        id: "sweep",
        tab: "야간 스윕 임계값",
        ruleCodeTitle: "policies/overnight-sweep.ts",
        codeLines: [
          "export const overnightSweep = defineGuardrail({",
          "  corridor: 'EUR -> USD',",
          "  minOperatingBufferEur: 1_500_000,",
          "  maxSingleSweepUsd: 5_000_000,",
          "  fxSlippageCapBps: 4,",
          "});",
        ],
        compliantPayload: {
          label: "안전 버퍼 유지",
          fields: [
            { key: "sweepAmount", value: "$3,200,000.00" },
            { key: "remainingEurBuffer", value: "€2,140,000.00" },
            { key: "quotedSpread", value: "1.8 bps" },
            { key: "window", value: "17:30 CET 마감" },
          ],
          verdictTitle: "통과 · 1.8 bps로 자금 스윕 실행",
          verdictDetail: "EUR 최소 운영 버퍼 €1.5M 이상 및 FX 슬리피지 4 bps 제한을 모두 충족합니다.",
        },
        blockedPayload: {
          label: "유동성 하한 위반",
          fields: [
            { key: "sweepAmount", value: "$6,400,000.00" },
            { key: "remainingEurBuffer", value: "€410,000.00" },
            { key: "quotedSpread", value: "9.2 bps" },
            { key: "window", value: "장외 저유동성 구간" },
          ],
          verdictTitle: "차단됨 · 유동성 하한 및 스프레드 초과",
          verdictDetail: "€1.5M 최소 EUR 운영 버퍼를 하회하며 9.2 bps가 허용 한도 4 bps를 초과합니다.",
        },
      },
    ],
    capEyebrow: "핵심 금융 아키텍처 및 암호화 감사",
    capTitle: "단 1원까지 감사하는 재무 팀을 위해 설계.",
    capSubtitle: "복식부기 불변성과 지속적 암호화 증명을 결합한 6가지 엔터프라이즈 핵심 모듈.",
    capabilities: [
      {
        tag: "APPEND-ONLY",
        title: "불변 복식부기 원장",
        desc: "모든 유동성 이동은 청산 지시가 외부로 나가기 전 추가 전용 암호화 분개로 기록됩니다.",
      },
      {
        tag: "POLICY ENGINE",
        title: "선언적 정책 가드레일",
        desc: "이중 서명 한도, 코리더 상한, 제재 스크리닝 규칙을 테스트 가능한 정책 코드로 적용합니다.",
      },
      {
        tag: "ISO 20022",
        title: "결정론적 멀티 레일 라우팅",
        desc: "중복 결제 위험 없이 현지 즉시 결제망과 환거래 은행 간 자동 장애 조치를 수행합니다.",
      },
      {
        tag: "SOC 2 TYPE II",
        title: "지속적 통제 증명",
        desc: "자동화된 증적 스냅샷이 모든 API 승인을 분기별 외부 감사 패키지에 즉시 연결합니다.",
      },
      {
        tag: "ZK-REPLAY",
        title: "영지식 감사 리플레이",
        desc: "임의의 결산 시점 잔액 상태와 머클 증명을 결정론적으로 다시 검증합니다.",
      },
      {
        tag: "FIPS 140-3",
        title: "멀티 리전 HSM 키 커스터디",
        desc: "분할 하드웨어 보안 모듈이 미국·유럽·APAC 가용 영역 간 서명 권한을 격리 보호합니다.",
      },
    ],
    caseEyebrow: "엔터프라이즈 도입 사례",
    caseTitle: "고빈도 글로벌 기업 재무팀에서 입증된 성능.",
    caseSubtitle: "산업별 사례를 전환해 자동 대사율, FX 절감액, 결산 단축 지표를 확인하세요.",
    caseStudies: [
      {
        id: "marketplace",
        tab: "글로벌 마켓플레이스",
        company: "Kestrel Commerce Group",
        sector: "크로스보더 셀러 정산 · 48개 통화 지원",
        headline: "월말 원장 대사 주기를 6일에서 14분으로 단축.",
        summary:
          "19개 지역 은행 포털을 Meridian 복식부기 API로 통합하고 SEPA Instant 및 FAST 자동 정산을 구축했습니다.",
        quote: "이제 모든 셀러 정산금이 유동성 풀을 떠나기 전에 결정론적 원장 해시가 부여됩니다.",
        authorRole: "글로벌 재무 부사장 · Kestrel Commerce",
        kpis: [
          { value: "99.998%", label: "자동 대사 비율" },
          { value: "14분", label: "월말 결산 주기" },
          { value: "$18.4M", label: "연간 FX 스프레드 절감" },
        ],
      },
      {
        id: "aviation",
        tab: "항공 재무",
        company: "AeroLine Holdings",
        sector: "항공유 헤지 및 64개 공항 슬롯 정산",
        headline: "64개 허브 공항의 익일 환거래 지연 문제를 완전히 해소.",
        summary:
          "CHAPS, Fedwire, Zengin 간 Meridian 멀티 레일 장애 조치를 적용해 지상조업과 연료 정산 적시성을 보장했습니다.",
        quote: "지역 청산망 점검 시간 중에도 프랑크푸르트와 도쿄 공급사 결제가 220ms 이내로 유지되었습니다.",
        authorRole: "최고재무책임자 (CFO) · AeroLine Holdings",
        kpis: [
          { value: "0건", label: "공항 슬롯 정산 지연" },
          { value: "165 ms", label: "중앙 청산 속도" },
          { value: "64개 허브", label: "통합 유동성 스윕" },
        ],
      },
      {
        id: "saas",
        tab: "B2B SaaS 재무",
        company: "Northstar Cloud Corp",
        sector: "엔터프라이즈 빌링 및 다법인 자금 이동",
        headline: "11개 해외 자회사를 프로그래머블 정책으로 통합 관리.",
        summary:
          "수작업 재무 스프레드시트를 TypeScript 이중 서명 가드레일과 상시 SOC 2 원장 내보내기로 대체했습니다.",
        quote: "외부 감사인이 Meridian의 시점 리플레이 기능을 활용해 Q4 법인 간 이체를 반나절 만에 검증했습니다.",
        authorRole: "재무 운영 총괄 · Northstar Cloud",
        kpis: [
          { value: "11개 법인", label: "단일 정책 제어 평면" },
          { value: "100%", label: "이중 서명 강제 비율" },
          { value: "4.2x", label: "감사 승인 단축" },
        ],
      },
    ],
    closingEyebrow: "전용 엔터프라이즈 샌드박스",
    closingTitle: "글로벌 자금 인프라를 현대화할 준비가 되셨나요?",
    closingDesc: "전체 원장 리플레이와 ISO 20022 스키마를 지원하는 전용 샌드박스를 15분 이내에 배포하세요.",
    closingMilestones: [
      { day: "DAY 1", label: "전용 샌드박스 및 HSM 키 발급" },
      { day: "DAY 5", label: "과거 원장 리플레이 검증" },
      { day: "DAY 14", label: "실시간 멀티 레일 전환" },
    ],
    closingCta: "아키텍처 리뷰 예약",
    closingSecondaryCta: "정책 샌드박스 보기",
    footerBrandDesc: "결정론적 다중 통화 결제, 프로그래머블 가드레일, 암호화 감사 인프라.",
    footerCredentials: "SOC 2 TYPE II · ISO 27001 · PCI-DSS LEVEL 1",
    footerColumns: [
      {
        heading: "플랫폼",
        links: [
          { label: "실시간 결제 원장", href: "#hero" },
          { label: "멀티 레일 라우팅", href: "#routing" },
          { label: "정책 가드레일", href: "#guardrails" },
          { label: "핵심 아키텍처", href: "#capabilities" },
        ],
      },
      {
        heading: "거버넌스",
        links: [
          { label: "SOC 2 Type II 증명", href: "#capabilities" },
          { label: "영지식 리플레이", href: "#capabilities" },
          { label: "HSM 키 커스터디", href: "#capabilities" },
          { label: "제재 스크리닝", href: "#guardrails" },
        ],
      },
      {
        heading: "엔터프라이즈",
        links: [
          { label: "글로벌 마켓플레이스", href: "#cases" },
          { label: "항공 재무 사례", href: "#cases" },
          { label: "B2B SaaS 재무", href: "#cases" },
          { label: "파일럿 검토", href: "#closing" },
        ],
      },
    ],
    footer: "Design Codex용 가상 엔터프라이즈 쇼케이스 (corporate-trust).",
    footerStatus: "99.998% 멀티 리전 SLA 정상 가동",
  },
  es: {
    navAriaLabel: "Navegación corporativa",
    nav: ["Plataforma", "Enrutamiento", "Controles", "Casos"],
    signIn: "Iniciar sesión",
    ctaNav: "Solicitar demo",
    eyebrow: "INFRAESTRUCTURA DE TESORERÍA PROGRAMABLE",
    title: "Liquidación determinista para empresas globales.",
    subtitle:
      "Unifica liquidez multidivisa, conciliación contable automatizada y cumplimiento auditable en 135 mercados mediante una sola API verificable.",
    startPilot: "Iniciar piloto",
    readDocs: "Resumen técnico",
    assurance: "SOC 2 Tipo II · ISO 27001 · Registros de auditoría verificables",
    widgetHeader: "LIBRO DE LIQUIDACIÓN EN VIVO",
    corridorAriaLabel: "Selector de corredor",
    volumeLabel: "Volumen 24h",
    latencyLabel: "Latencia de compensación",
    simulateCta: "Simular lote de compensación",
    simulatingCta: "Compensando lote...",
    batchCounterPrefix: "Lote liquidado #",
    settledBadge: "Liquidado ✓",
    pipelineSteps: ["Control político", "Bloqueo FX", "Liquidado ✓"],
    corridors: {
      usd: {
        label: "Global USD",
        latency: "140 ms",
        volume: "$48.2M",
        batchClearedAmount: "$1,850,000.00",
        batchRoute: "NYC -> LDN",
        batchRail: "Fedwire / CHAPS Instant",
        rows: [
          { route: "NYC -> LDN", rail: "Fedwire / CHAPS", amount: "$4,250,000.00", status: "Liquidado" },
          { route: "SFO -> TOR", rail: "Riel Tiempo Real", amount: "$1,180,500.00", status: "Liquidado" },
          { route: "CHI -> ZRH", rail: "SIC Instant", amount: "$940,000.00", status: "Verificado" },
        ],
      },
      eur: {
        label: "EUR SEPA",
        latency: "92 ms",
        volume: "€31.6M",
        batchClearedAmount: "€1,420,000.00",
        batchRoute: "FRA -> PAR",
        batchRail: "SEPA Instant / TIPS",
        rows: [
          { route: "FRA -> PAR", rail: "SEPA Instant", amount: "€2,840,000.00", status: "Liquidado" },
          { route: "AMS -> DUB", rail: "Liquidación TIPS", amount: "€1,120,000.00", status: "Liquidado" },
          { route: "MIL -> MAD", rail: "SEPA Instant", amount: "€675,300.00", status: "Verificado" },
        ],
      },
      apac: {
        label: "APAC Multi-FX",
        latency: "185 ms",
        volume: "$29.4M",
        batchClearedAmount: "$2,190,000.00",
        batchRoute: "SGP -> TYO",
        batchRail: "Puente FAST / Zengin",
        rows: [
          { route: "SGP -> TYO", rail: "FAST / Zengin", amount: "$3,150,000.00", status: "Liquidado" },
          { route: "HKG -> SYD", rail: "Compensación NPP", amount: "$1,640,000.00", status: "Liquidado" },
          { route: "SEL -> SGP", rail: "Red Multi-FX", amount: "$820,900.00", status: "Verificado" },
        ],
      },
    },
    metrics: [
      { value: "$142B+", label: "Volumen anualizado liquidado" },
      { value: "99.998%", label: "SLA de disponibilidad multirregión" },
      { value: "135 Rieles", label: "Redes de moneda local" },
      { value: "< 180ms", label: "Latencia media de cumplimiento" },
    ],
    routingEyebrow: "ENRUTAMIENTO MULTIRRIEL Y CONMUTACIÓN AUTOMÁTICA",
    routingTitle: "Compensación sin caídas entre redes primarias y corresponsales.",
    routingSubtitle:
      "Alterna entre rieles instantáneos primarios y conmutación corresponsal automática observando el desvío determinista sin duplicados.",
    routingModes: {
      primary: {
        label: "Riel instantáneo primario",
        statusBadge: "RIELES INSTANTÁNEOS ACTIVOS",
        summary: "Compensación local directa activa entre NYC, LDN, FRA y SGP mediante redes nativas.",
        activePathLabel: "NYC -> LDN -> FRA -> SGP (Directo)",
        activeLatency: "138 ms extremo a extremo",
        idempotencyBadge: "Clave idempotente bloqueada · 0 duplicados",
      },
      failover: {
        label: "Failover corresponsal activo",
        statusBadge: "CONMUTACIÓN AUTOMÁTICA ACTIVA",
        summary: "Enlace LDN -> FRA aislado; el tráfico se desvía automáticamente vía puente corresponsal ZRH.",
        activePathLabel: "NYC -> LDN -> Puente ZRH -> FRA -> SGP",
        activeLatency: "214 ms conmutación determinista",
        idempotencyBadge: "Bloqueo de asiento único preservado",
      },
    },
    routingNodes: [
      { code: "NYC", city: "Nueva York", primaryRail: "FedNow / CHIPS", failoverRail: "Espejo Fedwire", primaryMs: "28 ms", failoverMs: "44 ms" },
      { code: "LDN", city: "Londres", primaryRail: "CHAPS / FPS", failoverRail: "Puente Clearing", primaryMs: "34 ms", failoverMs: "56 ms" },
      { code: "FRA", city: "Fráncfort", primaryRail: "SEPA Instant", failoverRail: "Corresponsal ZRH", primaryMs: "26 ms", failoverMs: "52 ms" },
      { code: "SGP", city: "Singapur", primaryRail: "FAST / MEPS+", failoverRail: "Red Multi-FX", primaryMs: "50 ms", failoverMs: "62 ms" },
    ],
    routingNodePrimaryTag: "RIEL DIRECTO",
    routingNodeFailoverTag: "PUENTE FAILOVER",
    routingBypassLabel: "Enlace LDN-FRA desviado",
    guardrailEyebrow: "SANDBOX DE POLÍTICAS DECLARATIVAS",
    guardrailTitle: "Valida reglas de cumplimiento antes de mover un céntimo.",
    guardrailSubtitle:
      "Inspecciona políticas programables en TypeScript y evalúa cargas conformes o bloqueadas al instante.",
    testCompliantCta: "Probar conforme",
    testBlockedCta: "Probar bloqueado",
    payloadTitle: "EVALUACIÓN DE CARGA EN VIVO",
    guardrails: [
      {
        id: "dual-sig",
        tab: "Aprobación doble firma",
        ruleCodeTitle: "policies/dual-signature.ts",
        codeLines: [
          "export const dualSignature = defineGuardrail({",
          "  scope: 'wire.outbound',",
          "  thresholdUsd: 250_000,",
          "  requireApprovals: 2,",
          "  enforceDistinctSigners: true,",
          "});",
        ],
        compliantPayload: {
          label: "Quórum verificado",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (Firmado)" },
            { key: "approver_2", value: "vp_treasury_04 (Firmado)" },
            { key: "distinctEntities", value: "true" },
          ],
          verdictTitle: "APROBADO · Asiento criptográfico #9482 confirmado",
          verdictDetail: "Dos firmas hardware independientes verificadas por encima del umbral de $250,000.",
        },
        blockedPayload: {
          label: "Falta segunda firma",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (Firmado)" },
            { key: "approver_2", value: "null (Pendiente)" },
            { key: "distinctEntities", value: "false" },
          ],
          verdictTitle: "BLOQUEADO · Retención previa aplicada",
          verdictDetail: "La regla dualSignature rechazó el envío: requiere 2 firmantes hardware distintos sobre $250,000.",
        },
      },
      {
        id: "sanctions",
        tab: "Filtro de sanciones en vivo",
        ruleCodeTitle: "policies/sanctions-gate.ts",
        codeLines: [
          "export const sanctionsGate = defineGuardrail({",
          "  lists: ['OFAC_SDN', 'EU_CONS', 'UN_SC'],",
          "  maxMatchScore: 0.12,",
          "  blockOnUnverifiedBeneficiary: true,",
          "  auditTrail: 'append-only',",
          "});",
        ],
        compliantPayload: {
          label: "Contraparte verificada",
          fields: [
            { key: "beneficiary", value: "Nordic Freight GmbH (DE)" },
            { key: "leiIdentifier", value: "529900T8BM49AURSDO55" },
            { key: "screeningScore", value: "0.00 (Limpio)" },
            { key: "watchlists", value: "OFAC / UE / ONU OK" },
          ],
          verdictTitle: "APROBADO · Cribado superado en 34 ms",
          verdictDetail: "Entidad LEI validada con coincidencia 0.00 registrada en la bitácora inmutable.",
        },
        blockedPayload: {
          label: "Coincidencia en lista",
          fields: [
            { key: "beneficiary", value: "Offshore Shell Holdings Ltd" },
            { key: "leiIdentifier", value: "NO VERIFICADO" },
            { key: "screeningScore", value: "0.94 (Alerta)" },
            { key: "watchlists", value: "Marcado OFAC_SDN" },
          ],
          verdictTitle: "BLOQUEADO · Congelación regulatoria",
          verdictDetail: "Puntuación 0.94 supera el límite 0.12; instrucción detenida antes del riel de pago.",
        },
      },
      {
        id: "sweep",
        tab: "Umbral de barrido nocturno",
        ruleCodeTitle: "policies/overnight-sweep.ts",
        codeLines: [
          "export const overnightSweep = defineGuardrail({",
          "  corridor: 'EUR -> USD',",
          "  minOperatingBufferEur: 1_500_000,",
          "  maxSingleSweepUsd: 5_000_000,",
          "  fxSlippageCapBps: 4,",
          "});",
        ],
        compliantPayload: {
          label: "Reserva respetada",
          fields: [
            { key: "sweepAmount", value: "$3,200,000.00" },
            { key: "remainingEurBuffer", value: "€2,140,000.00" },
            { key: "quotedSpread", value: "1.8 bps" },
            { key: "window", value: "Cierre 17:30 CET" },
          ],
          verdictTitle: "APROBADO · Barrido ejecutado a 1.8 bps",
          verdictDetail: "La liquidez operativa en EUR permanece sobre €1.5M y dentro del tope FX de 4 bps.",
        },
        blockedPayload: {
          label: "Ruptura de colchón",
          fields: [
            { key: "sweepAmount", value: "$6,400,000.00" },
            { key: "remainingEurBuffer", value: "€410,000.00" },
            { key: "quotedSpread", value: "9.2 bps" },
            { key: "window", value: "Fuera de horario" },
          ],
          verdictTitle: "BLOQUEADO · Incumplimiento de reserva y spread",
          verdictDetail: "El barrido perfora el mínimo de €1.5M en EUR y 9.2 bps exceden el tope de 4 bps.",
        },
      },
    ],
    capEyebrow: "ARQUITECTURA FINANCIERA Y AUDITORÍA CRIPTOGRÁFICA",
    capTitle: "Creado para equipos financieros que auditan cada céntimo.",
    capSubtitle:
      "Seis bloques institucionales que unen invariantes contables de partida doble con atestación continua.",
    capabilities: [
      {
        tag: "APPEND-ONLY",
        title: "Libro mayor inmutable de partida doble",
        desc: "Cada movimiento de liquidez registra un asiento criptográfico de solo anexión antes de enviar instrucciones.",
      },
      {
        tag: "POLICY ENGINE",
        title: "Controles de política programables",
        desc: "Aplica umbrales de doble firma, límites por corredor y filtrado de sanciones en TypeScript declarativo.",
      },
      {
        tag: "ISO 20022",
        title: "Enrutamiento determinista multirriel",
        desc: "Conmuta automáticamente entre redes locales instantáneas y bancos corresponsales sin riesgo de duplicados.",
      },
      {
        tag: "SOC 2 TIPO II",
        title: "Atestación continua de controles",
        desc: "Instantáneas automatizadas vinculan cada aprobación API directamente a tu paquete trimestral de auditoría.",
      },
      {
        tag: "ZK-REPLAY",
        title: "Reproducción de auditoría verificable",
        desc: "Verifica saldos históricos y pruebas Merkle de forma determinista en cualquier cierre contable.",
      },
      {
        tag: "FIPS 140-3",
        title: "Custodia HSM multirregión",
        desc: "Módulos hardware con clave dividida aíslan la autoridad de firma entre EE. UU., UE y APAC.",
      },
    ],
    caseEyebrow: "DESPLIEGUES EMPRESARIALES",
    caseTitle: "Probado en tesorerías corporativas de alto volumen.",
    caseSubtitle: "Cambia de industria para inspeccionar métricas verificables de conciliación y cierre.",
    caseStudies: [
      {
        id: "marketplace",
        tab: "Marketplace Global",
        company: "Kestrel Commerce Group",
        sector: "Pagos transfronterizos a vendedores · 48 divisas",
        headline: "Redujo el cierre contable mensual de 6 días a 14 minutos.",
        summary:
          "Consolidó 19 portales bancarios regionales en la API de partida doble de Meridian con liquidación SEPA Instant y FAST.",
        quote: "Cada pago a vendedores lleva ahora un hash contable determinista antes de salir de tesorería.",
        authorRole: "VP de Tesorería Global · Kestrel Commerce",
        kpis: [
          { value: "99.998%", label: "Asientos autoconciliados" },
          { value: "14 min", label: "Ciclo de cierre mensual" },
          { value: "$18.4M", label: "Ahorro anual en spread FX" },
        ],
      },
      {
        id: "aviation",
        tab: "Tesorería Aeronáutica",
        company: "AeroLine Holdings",
        sector: "Cobertura de combustible y tasas en 64 aeropuertos",
        headline: "Eliminó retrasos nocturnos de corresponsales en 64 hubs.",
        summary:
          "Desplegó failover multirriel de Meridian entre CHAPS, Fedwire y Zengin garantizando pagos de pista y combustible.",
        quote: "Durante mantenimientos regionales, el desvío automático mantuvo liquidaciones en Fráncfort y Tokio bajo 220ms.",
        authorRole: "Director Financiero (CFO) · AeroLine Holdings",
        kpis: [
          { value: "0", label: "Pagos de slot vencidos" },
          { value: "165 ms", label: "Velocidad media de compensación" },
          { value: "64 Hubs", label: "Barrido unificado de liquidez" },
        ],
      },
      {
        id: "saas",
        tab: "Tesorería B2B SaaS",
        company: "Northstar Cloud Corp",
        sector: "Facturación empresarial y barridos multifilial",
        headline: "Unificó 11 filiales internacionales bajo políticas programables.",
        summary:
          "Sustituyó hojas de cálculo manuales por reglas de doble firma en TypeScript y exportación continua SOC 2.",
        quote: "Nuestros auditores verificaron los barridos intercompañía del Q4 en una tarde usando la reproducción de Meridian.",
        authorRole: "Dirección de Operaciones Financieras · Northstar Cloud",
        kpis: [
          { value: "11 Entidades", label: "Plano único de políticas" },
          { value: "100%", label: "Giros con doble firma" },
          { value: "4.2x", label: "Cierre de auditoría más rápido" },
        ],
      },
    ],
    closingEyebrow: "SANDBOX EMPRESARIAL DEDICADO",
    closingTitle: "¿Listo para modernizar tu infraestructura de tesorería?",
    closingDesc:
      "Despliega un entorno sandbox dedicado en menos de 15 minutos con reproducción completa del libro y esquemas ISO 20022.",
    closingMilestones: [
      { day: "DÍA 1", label: "Sandbox aislado y claves HSM" },
      { day: "DÍA 5", label: "Prueba de reproducción histórica" },
      { day: "DÍA 14", label: "Paso a producción multirriel" },
    ],
    closingCta: "Agendar revisión",
    closingSecondaryCta: "Probar sandbox de reglas",
    footerBrandDesc:
      "Liquidación determinista multidivisa, políticas programables e infraestructura de auditoría criptográfica.",
    footerCredentials: "SOC 2 TIPO II · ISO 27001 · PCI-DSS NIVEL 1",
    footerColumns: [
      {
        heading: "Plataforma",
        links: [
          { label: "Libro de liquidación", href: "#hero" },
          { label: "Enrutamiento multirriel", href: "#routing" },
          { label: "Políticas de control", href: "#guardrails" },
          { label: "Arquitectura principal", href: "#capabilities" },
        ],
      },
      {
        heading: "Gobernanza",
        links: [
          { label: "Prueba SOC 2 Tipo II", href: "#capabilities" },
          { label: "Reproducción ZK", href: "#capabilities" },
          { label: "Custodia HSM", href: "#capabilities" },
          { label: "Filtro de sanciones", href: "#guardrails" },
        ],
      },
      {
        heading: "Empresas",
        links: [
          { label: "Marketplace Global", href: "#cases" },
          { label: "Tesorería Aeronáutica", href: "#cases" },
          { label: "Tesorería B2B SaaS", href: "#cases" },
          { label: "Solicitar piloto", href: "#closing" },
        ],
      },
    ],
    footer: "Muestra empresarial ficticia para Design Codex (corporate-trust).",
    footerStatus: "SLA multirregión 99.998% operativo",
  },
  fr: {
    navAriaLabel: "Navigation entreprise",
    nav: ["Plateforme", "Routage", "Garde-fous", "Cas clients"],
    signIn: "Connexion",
    ctaNav: "Demander une démo",
    eyebrow: "INFRASTRUCTURE DE TRÉSORERIE PROGRAMMABLE",
    title: "Règlement déterministe pour entreprises mondiales.",
    subtitle:
      "Unifiez liquidité multidevise, rapprochement comptable automatisé et conformité auditable sur 135 marchés via une seule API vérifiable.",
    startPilot: "Lancer un pilote",
    readDocs: "Note d'architecture",
    assurance: "SOC 2 Type II · ISO 27001 · Journaux d'audit vérifiables",
    widgetHeader: "GRAND LIVRE DE RÈGLEMENT EN DIRECT",
    corridorAriaLabel: "Sélecteur de corridor",
    volumeLabel: "Volume 24h",
    latencyLabel: "Latence de règlement",
    simulateCta: "Simuler un lot de règlement",
    simulatingCta: "Règlement du lot...",
    batchCounterPrefix: "Lot réglé #",
    settledBadge: "Réglé ✓",
    pipelineSteps: ["Contrôle règle", "Verrou FX", "Réglé ✓"],
    corridors: {
      usd: {
        label: "USD Mondial",
        latency: "140 ms",
        volume: "$48.2M",
        batchClearedAmount: "$1,850,000.00",
        batchRoute: "NYC -> LDN",
        batchRail: "Fedwire / CHAPS Instant",
        rows: [
          { route: "NYC -> LDN", rail: "Fedwire / CHAPS", amount: "$4,250,000.00", status: "Réglé" },
          { route: "SFO -> TOR", rail: "Rail Temps Réel", amount: "$1,180,500.00", status: "Réglé" },
          { route: "CHI -> ZRH", rail: "SIC Instant", amount: "$940,000.00", status: "Vérifié" },
        ],
      },
      eur: {
        label: "EUR SEPA",
        latency: "92 ms",
        volume: "€31.6M",
        batchClearedAmount: "€1,420,000.00",
        batchRoute: "FRA -> PAR",
        batchRail: "SEPA Instant / TIPS",
        rows: [
          { route: "FRA -> PAR", rail: "SEPA Instant", amount: "€2,840,000.00", status: "Réglé" },
          { route: "AMS -> DUB", rail: "Règlement TIPS", amount: "€1,120,000.00", status: "Réglé" },
          { route: "MIL -> MAD", rail: "SEPA Instant", amount: "€675,300.00", status: "Vérifié" },
        ],
      },
      apac: {
        label: "APAC Multi-FX",
        latency: "185 ms",
        volume: "$29.4M",
        batchClearedAmount: "$2,190,000.00",
        batchRoute: "SGP -> TYO",
        batchRail: "Pont FAST / Zengin",
        rows: [
          { route: "SGP -> TYO", rail: "FAST / Zengin", amount: "$3,150,000.00", status: "Réglé" },
          { route: "HKG -> SYD", rail: "Compensation NPP", amount: "$1,640,000.00", status: "Réglé" },
          { route: "SEL -> SGP", rail: "Réseau Multi-FX", amount: "$820,900.00", status: "Vérifié" },
        ],
      },
    },
    metrics: [
      { value: "142 Md$+", label: "Volume annuel réglé" },
      { value: "99,998 %", label: "SLA de disponibilité multi-région" },
      { value: "135 Réseaux", label: "Rails de devises locales" },
      { value: "< 180 ms", label: "Latence médiane de conformité" },
    ],
    routingEyebrow: "ROUTAGE MULTI-RÉSEAUX ET BASCULE AUTOMATIQUE",
    routingTitle: "Compensation continue entre rails instantanés et banques correspondantes.",
    routingSubtitle:
      "Basculez entre réseau instantané primaire et secours correspondant automatique pour observer le routage déterministe sans doublon.",
    routingModes: {
      primary: {
        label: "Rail instantané primaire",
        statusBadge: "RAILS INSTANTANÉS ACTIFS",
        summary: "Compensation locale directe active entre NYC, LDN, FRA et SGP via les schémas instantanés natifs.",
        activePathLabel: "NYC -> LDN -> FRA -> SGP (Direct)",
        activeLatency: "138 ms bout en bout",
        idempotencyBadge: "Clé d'idempotence verrouillée · 0 doublon",
      },
      failover: {
        label: "Bascule correspondante active",
        statusBadge: "SECOURS AUTOMATIQUE ENGAGÉ",
        summary: "Liaison directe LDN -> FRA isolée ; les flux basculent automatiquement via le pont correspondant ZRH.",
        activePathLabel: "NYC -> LDN -> Pont ZRH -> FRA -> SGP",
        activeLatency: "214 ms bascule déterministe",
        idempotencyBadge: "Verrou d'écriture unique préservé",
      },
    },
    routingNodes: [
      { code: "NYC", city: "New York", primaryRail: "FedNow / CHIPS", failoverRail: "Miroir Fedwire", primaryMs: "28 ms", failoverMs: "44 ms" },
      { code: "LDN", city: "Londres", primaryRail: "CHAPS / FPS", failoverRail: "Pont Clearing", primaryMs: "34 ms", failoverMs: "56 ms" },
      { code: "FRA", city: "Francfort", primaryRail: "SEPA Instant", failoverRail: "Correspondant ZRH", primaryMs: "26 ms", failoverMs: "52 ms" },
      { code: "SGP", city: "Singapour", primaryRail: "FAST / MEPS+", failoverRail: "Réseau Multi-FX", primaryMs: "50 ms", failoverMs: "62 ms" },
    ],
    routingNodePrimaryTag: "RAIL DIRECT",
    routingNodeFailoverTag: "PONT SECOURS",
    routingBypassLabel: "Liaison LDN-FRA contournée",
    guardrailEyebrow: "BAC À SABLE DE CONFORMITÉ DÉCLARATIVE",
    guardrailTitle: "Testez vos règles avant qu'un centime ne quitte le grand livre.",
    guardrailSubtitle:
      "Inspectez des règles TypeScript programmables et évaluez en direct un ordre conforme ou bloqué.",
    testCompliantCta: "Tester conforme",
    testBlockedCta: "Tester bloqué",
    payloadTitle: "ÉVALUATION DE REQUÊTE EN DIRECT",
    guardrails: [
      {
        id: "dual-sig",
        tab: "Double signature",
        ruleCodeTitle: "policies/dual-signature.ts",
        codeLines: [
          "export const dualSignature = defineGuardrail({",
          "  scope: 'wire.outbound',",
          "  thresholdUsd: 250_000,",
          "  requireApprovals: 2,",
          "  enforceDistinctSigners: true,",
          "});",
        ],
        compliantPayload: {
          label: "Quorum validé",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (Signé)" },
            { key: "approver_2", value: "vp_treasury_04 (Signé)" },
            { key: "distinctEntities", value: "true" },
          ],
          verdictTitle: "VALIDÉ · Écriture cryptographique #9482 enregistrée",
          verdictDetail: "Deux signatures matérielles distinctes ont été vérifiées au-delà du seuil de 250 000 $.",
        },
        blockedPayload: {
          label: "2e signataire manquant",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (Signé)" },
            { key: "approver_2", value: "null (En attente)" },
            { key: "distinctEntities", value: "false" },
          ],
          verdictTitle: "BLOQUÉ · Retenue pré-compensation appliquée",
          verdictDetail: "La règle dualSignature a rejeté l'ordre : 2 signataires matériels distincts requis au-delà de 250 000 $.",
        },
      },
      {
        id: "sanctions",
        tab: "Filtrage sanctions en direct",
        ruleCodeTitle: "policies/sanctions-gate.ts",
        codeLines: [
          "export const sanctionsGate = defineGuardrail({",
          "  lists: ['OFAC_SDN', 'EU_CONS', 'UN_SC'],",
          "  maxMatchScore: 0.12,",
          "  blockOnUnverifiedBeneficiary: true,",
          "  auditTrail: 'append-only',",
          "});",
        ],
        compliantPayload: {
          label: "Bénéficiaire vérifié",
          fields: [
            { key: "beneficiary", value: "Nordic Freight GmbH (DE)" },
            { key: "leiIdentifier", value: "529900T8BM49AURSDO55" },
            { key: "screeningScore", value: "0.00 (Aucun écart)" },
            { key: "watchlists", value: "OFAC / UE / ONU OK" },
          ],
          verdictTitle: "VALIDÉ · Contrôle sanctions exécuté en 34 ms",
          verdictDetail: "Identifiant LEI validé avec score 0.00 consigné dans le journal d'audit immuable.",
        },
        blockedPayload: {
          label: "Alerte liste sanctions",
          fields: [
            { key: "beneficiary", value: "Offshore Shell Holdings Ltd" },
            { key: "leiIdentifier", value: "NON VÉRIFIÉ" },
            { key: "screeningScore", value: "0.94 (Alerte)" },
            { key: "watchlists", value: "Signalement OFAC_SDN" },
          ],
          verdictTitle: "BLOQUÉ · Gel réglementaire obligatoire",
          verdictDetail: "Le score 0.94 dépasse le plafond de 0.12 ; l'instruction a été stoppée avant routage.",
        },
      },
      {
        id: "sweep",
        tab: "Seuil de nivellement nocturne",
        ruleCodeTitle: "policies/overnight-sweep.ts",
        codeLines: [
          "export const overnightSweep = defineGuardrail({",
          "  corridor: 'EUR -> USD',",
          "  minOperatingBufferEur: 1_500_000,",
          "  maxSingleSweepUsd: 5_000_000,",
          "  fxSlippageCapBps: 4,",
          "});",
        ],
        compliantPayload: {
          label: "Réserve préservée",
          fields: [
            { key: "sweepAmount", value: "$3,200,000.00" },
            { key: "remainingEurBuffer", value: "€2,140,000.00" },
            { key: "quotedSpread", value: "1.8 bps" },
            { key: "window", value: "Cut-off 17:30 CET" },
          ],
          verdictTitle: "VALIDÉ · Nivellement exécuté à 1.8 bps",
          verdictDetail: "La réserve EUR reste supérieure au plancher de 1,5 M€ et sous le plafond de 4 bps.",
        },
        blockedPayload: {
          label: "Rupture de plancher",
          fields: [
            { key: "sweepAmount", value: "$6,400,000.00" },
            { key: "remainingEurBuffer", value: "€410,000.00" },
            { key: "quotedSpread", value: "9.2 bps" },
            { key: "window", value: "Hors séance liquide" },
          ],
          verdictTitle: "BLOQUÉ · Violation du plancher et du spread",
          verdictDetail: "Le transfert passerait sous 1,5 M€ EUR et 9.2 bps excède le plafond FX de 4 bps.",
        },
      },
    ],
    capEyebrow: "ARCHITECTURE CŒUR ET AUDIT CRYPTOGRAPHIQUE",
    capTitle: "Conçu pour les équipes finance qui auditent chaque centime.",
    capSubtitle:
      "Six briques institutionnelles unissant la comptabilité en partie double et l'attestation cryptographique continue.",
    capabilities: [
      {
        tag: "APPEND-ONLY",
        title: "Grand livre immuable en partie double",
        desc: "Chaque mouvement de liquidité inscrit une écriture cryptographique non modifiable avant l'envoi de l'ordre.",
      },
      {
        tag: "POLICY ENGINE",
        title: "Garde-fous de conformité programmables",
        desc: "Appliquez seuils de double signature, plafonds et filtrage des sanctions en TypeScript déclaratif.",
      },
      {
        tag: "ISO 20022",
        title: "Routage multi-réseaux déterministe",
        desc: "Basculez automatiquement entre rails locaux instantanés et banques correspondantes sans risque de doublon.",
      },
      {
        tag: "SOC 2 TYPE II",
        title: "Attestation continue des contrôles",
        desc: "Des preuves automatisées relient chaque approbation API directement à votre dossier d'audit trimestriel.",
      },
      {
        tag: "ZK-REPLAY",
        title: "Relecture d'audit vérifiable",
        desc: "Vérifiez les soldes historiques et preuves de Merkle de façon déterministe à chaque date d'arrêté.",
      },
      {
        tag: "FIPS 140-3",
        title: "Garde de clés HSM multi-région",
        desc: "Des modules matériels cloisonnent l'autorité de signature entre les zones US, UE et APAC.",
      },
    ],
    caseEyebrow: "DÉPLOIEMENTS ENTREPRISE",
    caseTitle: "Éprouvé par des trésoreries à fort volume.",
    caseSubtitle: "Sélectionnez un secteur pour examiner les gains vérifiables de rapprochement et de clôture.",
    caseStudies: [
      {
        id: "marketplace",
        tab: "Marketplace Mondiale",
        company: "Kestrel Commerce Group",
        sector: "Paiements marchands transfrontaliers · 48 devises",
        headline: "Rapprochement mensuel réduit de 6 jours à 14 minutes.",
        summary:
          "Unification de 19 portails bancaires régionaux sur l'API en partie double Meridian avec règlement SEPA Instant et FAST.",
        quote: "Chaque versement vendeur porte désormais un hash comptable déterministe avant de quitter notre trésorerie.",
        authorRole: "VP Trésorerie Mondiale · Kestrel Commerce",
        kpis: [
          { value: "99,998 %", label: "Écritures auto-rapprochées" },
          { value: "14 min", label: "Clôture mensuelle" },
          { value: "18,4 M$", label: "Économie FX annuelle" },
        ],
      },
      {
        id: "aviation",
        tab: "Trésorerie Aérienne",
        company: "AeroLine Holdings",
        sector: "Couverture kérosène et taxes sur 64 aéroports",
        headline: "Suppression des délais correspondants sur 64 hubs.",
        summary:
          "Déploiement du basculement multi-rails Meridian entre CHAPS, Fedwire et Zengin pour garantir les règlements de créneaux.",
        quote: "Lors des maintenances régionales, le secours automatique a maintenu nos paiements à Francfort et Tokyo sous 220 ms.",
        authorRole: "Directeur Financier · AeroLine Holdings",
        kpis: [
          { value: "0", label: "Retard de créneau" },
          { value: "165 ms", label: "Vitesse médiane" },
          { value: "64 Hubs", label: "Nivellement unifié" },
        ],
      },
      {
        id: "saas",
        tab: "Trésorerie B2B SaaS",
        company: "Northstar Cloud Corp",
        sector: "Facturation entreprise et flux inter-filiales",
        headline: "11 filiales internationales gouvernées par des règles programmables.",
        summary:
          "Remplacement des tableurs manuels par des garde-fous TypeScript à double signature et exports SOC 2 continus.",
        quote: "Nos auditeurs ont vérifié les flux intercompagnies du T4 en un après-midi grâce à la relecture Meridian.",
        authorRole: "Direction des Opérations Finance · Northstar Cloud",
        kpis: [
          { value: "11 Entités", label: "Plan de règles unifié" },
          { value: "100 %", label: "Virements à double signature" },
          { value: "4,2x", label: "Validation d'audit accélérée" },
        ],
      },
    ],
    closingEyebrow: "BAC À SABLE ENTREPRISE DÉDIÉ",
    closingTitle: "Prêt à moderniser votre trésorerie mondiale ?",
    closingDesc:
      "Déployez un bac à sable dédié en moins de 15 minutes avec relecture complète du grand livre et schémas ISO 20022.",
    closingMilestones: [
      { day: "JOUR 1", label: "Bac à sable isolé et clés HSM" },
      { day: "JOUR 5", label: "Test de relecture historique" },
      { day: "JOUR 14", label: "Bascule multi-réseaux en production" },
    ],
    closingCta: "Planifier une revue",
    closingSecondaryCta: "Tester le bac à sable",
    footerBrandDesc:
      "Règlement déterministe multidevise, garde-fous programmables et infrastructure d'audit cryptographique.",
    footerCredentials: "SOC 2 TYPE II · ISO 27001 · PCI-DSS NIVEAU 1",
    footerColumns: [
      {
        heading: "Plateforme",
        links: [
          { label: "Grand livre en direct", href: "#hero" },
          { label: "Routage multi-réseaux", href: "#routing" },
          { label: "Garde-fous déclaratifs", href: "#guardrails" },
          { label: "Architecture cœur", href: "#capabilities" },
        ],
      },
      {
        heading: "Gouvernance",
        links: [
          { label: "Preuve SOC 2 Type II", href: "#capabilities" },
          { label: "Relecture ZK", href: "#capabilities" },
          { label: "Garde de clés HSM", href: "#capabilities" },
          { label: "Filtrage sanctions", href: "#guardrails" },
        ],
      },
      {
        heading: "Entreprise",
        links: [
          { label: "Marketplace Mondiale", href: "#cases" },
          { label: "Trésorerie Aérienne", href: "#cases" },
          { label: "Trésorerie B2B SaaS", href: "#cases" },
          { label: "Revue de pilote", href: "#closing" },
        ],
      },
    ],
    footer: "Vitrine entreprise fictive pour Design Codex (corporate-trust).",
    footerStatus: "SLA multi-région 99,998 % opérationnel",
  },
  de: {
    navAriaLabel: "Enterprise-Navigation",
    nav: ["Plattform", "Routing", "Leitplanken", "Fallstudien"],
    signIn: "Anmelden",
    ctaNav: "Demo anfragen",
    eyebrow: "PROGRAMMIERBARE TREASURY-INFRASTRUKTUR",
    title: "Deterministische Abwicklung für globale Unternehmen.",
    subtitle:
      "Vereinen Sie Mehrwährungsliquidität, automatischen Hauptbuchabgleich und revisionssichere Compliance in 135 Märkten über eine einzige API.",
    startPilot: "Pilot starten",
    readDocs: "Architektur-Briefing",
    assurance: "SOC 2 Typ II · ISO 27001 · Revisionssichere Audit-Logs",
    widgetHeader: "LIVE-ABWICKLUNGSBUCH",
    corridorAriaLabel: "Korridor-Auswahl",
    volumeLabel: "24h-Volumen",
    latencyLabel: "Clearing-Latenz",
    simulateCta: "Clearing-Batch simulieren",
    simulatingCta: "Batch wird verarbeitet...",
    batchCounterPrefix: "Abgewickelter Batch #",
    settledBadge: "Abgewickelt ✓",
    pipelineSteps: ["Policy-Check", "FX-Lock", "Abgewickelt ✓"],
    corridors: {
      usd: {
        label: "Global USD",
        latency: "140 ms",
        volume: "$48.2M",
        batchClearedAmount: "$1,850,000.00",
        batchRoute: "NYC -> LDN",
        batchRail: "Fedwire / CHAPS Instant",
        rows: [
          { route: "NYC -> LDN", rail: "Fedwire / CHAPS", amount: "$4,250,000.00", status: "Abgewickelt" },
          { route: "SFO -> TOR", rail: "Echtzeit-Rail", amount: "$1,180,500.00", status: "Abgewickelt" },
          { route: "CHI -> ZRH", rail: "SIC Instant", amount: "$940,000.00", status: "Verifiziert" },
        ],
      },
      eur: {
        label: "EUR SEPA",
        latency: "92 ms",
        volume: "€31.6M",
        batchClearedAmount: "€1,420,000.00",
        batchRoute: "FRA -> PAR",
        batchRail: "SEPA Instant / TIPS",
        rows: [
          { route: "FRA -> PAR", rail: "SEPA Instant", amount: "€2,840,000.00", status: "Abgewickelt" },
          { route: "AMS -> DUB", rail: "TIPS-Abwicklung", amount: "€1,120,000.00", status: "Abgewickelt" },
          { route: "MIL -> MAD", rail: "SEPA Instant", amount: "€675,300.00", status: "Verifiziert" },
        ],
      },
      apac: {
        label: "APAC Multi-FX",
        latency: "185 ms",
        volume: "$29.4M",
        batchClearedAmount: "$2,190,000.00",
        batchRoute: "SGP -> TYO",
        batchRail: "FAST / Zengin-Brücke",
        rows: [
          { route: "SGP -> TYO", rail: "FAST / Zengin", amount: "$3,150,000.00", status: "Abgewickelt" },
          { route: "HKG -> SYD", rail: "NPP-Clearing", amount: "$1,640,000.00", status: "Abgewickelt" },
          { route: "SEL -> SGP", rail: "Multi-FX-Netting", amount: "$820,900.00", status: "Verifiziert" },
        ],
      },
    },
    metrics: [
      { value: "$142B+", label: "Annualisiertes Volumen" },
      { value: "99,998 %", label: "Multi-Region-Verfügbarkeit" },
      { value: "135 Rails", label: "Lokale Zahlungsnetzwerke" },
      { value: "< 180 ms", label: "Median-Compliance-Latenz" },
    ],
    routingEyebrow: "MULTI-RAIL-ROUTING & AUTOMATISCHES FAILOVER",
    routingTitle: "Ausfallfreies Clearing über Echtzeitnetze und Korrespondenzbanken.",
    routingSubtitle:
      "Wechseln Sie zwischen primären Sofort-Rails und automatischem Korrespondenzbank-Failover ohne Risiko doppelter Buchungen.",
    routingModes: {
      primary: {
        label: "Instant Rail Primär",
        statusBadge: "PRIMÄRE ECHTZEITNETZE AKTIV",
        summary: "Direktes lokales Clearing zwischen NYC, LDN, FRA und SGP über native Sofortzahlungssysteme.",
        activePathLabel: "NYC -> LDN -> FRA -> SGP (Direkt)",
        activeLatency: "138 ms Ende-zu-Ende",
        idempotencyBadge: "Idempotenzschlüssel gesichert · 0 Duplikate",
      },
      failover: {
        label: "Korrespondenz-Failover aktiv",
        statusBadge: "AUTOMATISCHES FAILOVER AKTIV",
        summary: "Direktlink LDN -> FRA isoliert; Zahlungsflüsse weichen automatisch über die ZRH-Korrespondenzbrücke aus.",
        activePathLabel: "NYC -> LDN -> ZRH-Brücke -> FRA -> SGP",
        activeLatency: "214 ms deterministischer Ausweichpfad",
        idempotencyBadge: "Single-Commit-Sperre aktiv",
      },
    },
    routingNodes: [
      { code: "NYC", city: "New York", primaryRail: "FedNow / CHIPS", failoverRail: "Fedwire-Spiegel", primaryMs: "28 ms", failoverMs: "44 ms" },
      { code: "LDN", city: "London", primaryRail: "CHAPS / FPS", failoverRail: "Clearing-Brücke", primaryMs: "34 ms", failoverMs: "56 ms" },
      { code: "FRA", city: "Frankfurt", primaryRail: "SEPA Instant", failoverRail: "ZRH-Korrespondenz", primaryMs: "26 ms", failoverMs: "52 ms" },
      { code: "SGP", city: "Singapur", primaryRail: "FAST / MEPS+", failoverRail: "Multi-FX-Netz", primaryMs: "50 ms", failoverMs: "62 ms" },
    ],
    routingNodePrimaryTag: "DIREKT-RAIL",
    routingNodeFailoverTag: "FAILOVER-BRÜCKE",
    routingBypassLabel: "LDN-FRA Direktlink umgangen",
    guardrailEyebrow: "DEKLARATIVE POLICY-SANDBOX",
    guardrailTitle: "Prüfen Sie Compliance-Regeln, bevor ein Cent das Hauptbuch verlässt.",
    guardrailSubtitle:
      "Inspizieren Sie programmierbare TypeScript-Leitplanken und testen Sie konforme sowie blockierte Nutzlasten live.",
    testCompliantCta: "Konform testen",
    testBlockedCta: "Blockiert testen",
    payloadTitle: "LIVE-PAYLOAD-AUSWERTUNG",
    guardrails: [
      {
        id: "dual-sig",
        tab: "Vier-Augen-Freigabe",
        ruleCodeTitle: "policies/dual-signature.ts",
        codeLines: [
          "export const dualSignature = defineGuardrail({",
          "  scope: 'wire.outbound',",
          "  thresholdUsd: 250_000,",
          "  requireApprovals: 2,",
          "  enforceDistinctSigners: true,",
          "});",
        ],
        compliantPayload: {
          label: "Quorum erfüllt",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (Signiert)" },
            { key: "approver_2", value: "vp_treasury_04 (Signiert)" },
            { key: "distinctEntities", value: "true" },
          ],
          verdictTitle: "BESTANDEN · Kryptografischer Buchungssatz #9482",
          verdictDetail: "Zwei unabhängige Hardware-Signaturen oberhalb der $250.000-Grenze bestätigt.",
        },
        blockedPayload: {
          label: "Zweite Signatur fehlt",
          fields: [
            { key: "transferAmount", value: "$420,000.00 USD" },
            { key: "approver_1", value: "cfo_hw_key_01 (Signiert)" },
            { key: "approver_2", value: "null (Ausstehend)" },
            { key: "distinctEntities", value: "false" },
          ],
          verdictTitle: "BLOCKIERT · Vorab-Sperre ausgelöst",
          verdictDetail: "Regel dualSignature lehnte die Freigabe ab: über $250.000 sind 2 getrennte Hardware-Signer nötig.",
        },
      },
      {
        id: "sanctions",
        tab: "Echtzeit-Sanktionsprüfung",
        ruleCodeTitle: "policies/sanctions-gate.ts",
        codeLines: [
          "export const sanctionsGate = defineGuardrail({",
          "  lists: ['OFAC_SDN', 'EU_CONS', 'UN_SC'],",
          "  maxMatchScore: 0.12,",
          "  blockOnUnverifiedBeneficiary: true,",
          "  auditTrail: 'append-only',",
          "});",
        ],
        compliantPayload: {
          label: "Geprüfter Empfänger",
          fields: [
            { key: "beneficiary", value: "Nordic Freight GmbH (DE)" },
            { key: "leiIdentifier", value: "529900T8BM49AURSDO55" },
            { key: "screeningScore", value: "0.00 (Unauffällig)" },
            { key: "watchlists", value: "OFAC / EU / UN Frei" },
          ],
          verdictTitle: "BESTANDEN · Sanktionsprüfung in 34 ms abgeschlossen",
          verdictDetail: "LEI-Identifikator verifiziert und 0.00-Abweichung unveränderlich protokolliert.",
        },
        blockedPayload: {
          label: "Treffer auf Sanktionsliste",
          fields: [
            { key: "beneficiary", value: "Offshore Shell Holdings Ltd" },
            { key: "leiIdentifier", value: "NICHT VERIFIZIERT" },
            { key: "screeningScore", value: "0.94 (Treffer)" },
            { key: "watchlists", value: "OFAC_SDN markiert" },
          ],
          verdictTitle: "BLOCKIERT · Zwingender Sanktionsstopp",
          verdictDetail: "Score 0.94 überschreitet Limit 0.12; Zahlungsanweisung vor Übermittlung gestoppt.",
        },
      },
      {
        id: "sweep",
        tab: "Overnight-Sweep-Schwelle",
        ruleCodeTitle: "policies/overnight-sweep.ts",
        codeLines: [
          "export const overnightSweep = defineGuardrail({",
          "  corridor: 'EUR -> USD',",
          "  minOperatingBufferEur: 1_500_000,",
          "  maxSingleSweepUsd: 5_000_000,",
          "  fxSlippageCapBps: 4,",
          "});",
        ],
        compliantPayload: {
          label: "Puffer eingehalten",
          fields: [
            { key: "sweepAmount", value: "$3,200,000.00" },
            { key: "remainingEurBuffer", value: "€2,140,000.00" },
            { key: "quotedSpread", value: "1.8 bps" },
            { key: "window", value: "17:30 CET Cut-Off" },
          ],
          verdictTitle: "BESTANDEN · Sweep zu 1.8 bps ausgeführt",
          verdictDetail: "EUR-Liquidität bleibt sicher über €1,5 Mio. und unter dem 4-bps-FX-Limit.",
        },
        blockedPayload: {
          label: "Puffer unterschritten",
          fields: [
            { key: "sweepAmount", value: "$6,400,000.00" },
            { key: "remainingEurBuffer", value: "€410,000.00" },
            { key: "quotedSpread", value: "9.2 bps" },
            { key: "window", value: "Außerbörsliches Fenster" },
          ],
          verdictTitle: "BLOCKIERT · Liquiditäts- & Spread-Verletzung",
          verdictDetail: "Sweep unterschreitet das €1,5 Mio.-EUR-Minimum und 9.2 bps überschreiten das 4-bps-Limit.",
        },
      },
    ],
    capEyebrow: "KERNARCHITEKTUR & KRYPTOGRAFISCHES AUDIT",
    capTitle: "Gebaut für Finanzteams, die jeden Cent prüfen.",
    capSubtitle:
      "Sechs institutionelle Bausteine aus doppelter Buchführung und kontinuierlicher kryptografischer Testierung.",
    capabilities: [
      {
        tag: "APPEND-ONLY",
        title: "Unveränderliches doppeltes Hauptbuch",
        desc: "Jede Liquiditätsbewegung schreibt einen kryptografischen Append-only-Eintrag, bevor Zahlungen rausgehen.",
      },
      {
        tag: "POLICY ENGINE",
        title: "Programmierbare Policy-Leitplanken",
        desc: "Setzen Sie Vier-Augen-Grenzen, Korridor-Limits und Sanktionsprüfungen deklarativ in TypeScript durch.",
      },
      {
        tag: "ISO 20022",
        title: "Deterministisches Multi-Rail-Routing",
        desc: "Wechseln Sie automatisch zwischen lokalen Echtzeitnetzen und Korrespondenzbanken ohne Doppelbuchungsrisiko.",
      },
      {
        tag: "SOC 2 TYP II",
        title: "Kontinuierliche Kontrollnachweise",
        desc: "Automatisierte Nachweis-Snapshots verknüpfen jede API-Freigabe direkt mit dem Quartals-Auditpaket.",
      },
      {
        tag: "ZK-REPLAY",
        title: "Zero-Knowledge-Audit-Replay",
        desc: "Überprüfen Sie historische Kontostände und Merkle-Proofs deterministisch zu jedem Stichtag.",
      },
      {
        tag: "FIPS 140-3",
        title: "Multi-Region-HSM-Schlüsselverwahrung",
        desc: "Geteilte Hardware-Sicherheitsmodule isolieren Signaturrechte über US-, EU- und APAC-Zonen.",
      },
    ],
    caseEyebrow: "ENTERPRISE-EINSATZ",
    caseTitle: "Bewährt in hochfrequenten Konzern-Treasuries.",
    caseSubtitle: "Wählen Sie eine Branche für überprüfbare Abgleichs-, FX- und Abschlusskennzahlen.",
    caseStudies: [
      {
        id: "marketplace",
        tab: "Globaler Marktplatz",
        company: "Kestrel Commerce Group",
        sector: "Grenzüberschreitende Händlerauszahlungen · 48 Währungen",
        headline: "Monatsabschluss-Abgleich von 6 Tagen auf 14 Minuten verkürzt.",
        summary:
          "Konsolidierte 19 regionale Bankportale in Meridians doppelte Buchführungs-API mit SEPA Instant und FAST.",
        quote: "Jede Händlerauszahlung trägt nun vor dem Verlassen unseres Pools einen deterministischen Buchungshash.",
        authorRole: "VP Global Treasury · Kestrel Commerce",
        kpis: [
          { value: "99,998 %", label: "Auto-abgeglichene Buchungen" },
          { value: "14 Min.", label: "Monatsabschluss-Zyklus" },
          { value: "$18.4M", label: "Jährliche FX-Ersparnis" },
        ],
      },
      {
        id: "aviation",
        tab: "Luftfahrt-Treasury",
        company: "AeroLine Holdings",
        sector: "Treibstoff-Hedging & 64 Flughafen-Gebührenstellen",
        headline: "Nächtliche Korrespondenzbank-Verzögerungen an 64 Drehkreuzen beseitigt.",
        summary:
          "Meridian Multi-Rail-Failover zwischen CHAPS, Fedwire und Zengin garantiert pünktliche Slot- und Kerosinabwicklung.",
        quote: "Selbst bei regionalen Clearing-Wartungen blieben unsere Zahlungen in Frankfurt und Tokio unter 220 ms.",
        authorRole: "Chief Financial Officer · AeroLine Holdings",
        kpis: [
          { value: "0", label: "Verpasste Slot-Zahlungen" },
          { value: "165 ms", label: "Median-Abwicklung" },
          { value: "64 Hubs", label: "Einheitlicher Liquiditäts-Sweep" },
        ],
      },
      {
        id: "saas",
        tab: "B2B SaaS Treasury",
        company: "Northstar Cloud Corp",
        sector: "Enterprise-Billing & konzerninterne Sweeps",
        headline: "11 internationale Tochtergesellschaften unter einem Policy-Dach.",
        summary:
          "Ersetzte manuelle Tabellenkalkulationen durch TypeScript-Vier-Augen-Regeln und lückenlose SOC-2-Exporte.",
        quote: "Unsere Wirtschaftsprüfer verifizierten alle Q4-Intercompany-Transfers an einem Nachmittag per Meridian-Replay.",
        authorRole: "Leitung Finance Operations · Northstar Cloud",
        kpis: [
          { value: "11 Einheiten", label: "Einheitliche Policy-Ebene" },
          { value: "100 %", label: "Vier-Augen-Überweisungen" },
          { value: "4,2x", label: "Schnellere Audit-Freigabe" },
        ],
      },
    ],
    closingEyebrow: "DEDIZIERTE ENTERPRISE-SANDBOX",
    closingTitle: "Bereit für einen modernen globalen Treasury-Stack?",
    closingDesc:
      "Starten Sie in unter 15 Minuten eine dedizierte Sandbox inklusive vollständigem Ledger-Replay und ISO-20022-Schemas.",
    closingMilestones: [
      { day: "TAG 1", label: "Isolierte Sandbox & HSM-Keys" },
      { day: "TAG 5", label: "Historischer Ledger-Replay-Test" },
      { day: "TAG 14", label: "Live-Multi-Rail-Produktionsstart" },
    ],
    closingCta: "Architektur-Review buchen",
    closingSecondaryCta: "Policy-Sandbox testen",
    footerBrandDesc:
      "Deterministische Mehrwährungsabwicklung, programmierbare Leitplanken und kryptografische Audit-Infrastruktur.",
    footerCredentials: "SOC 2 TYP II · ISO 27001 · PCI-DSS LEVEL 1",
    footerColumns: [
      {
        heading: "Plattform",
        links: [
          { label: "Live-Abwicklungsbuch", href: "#hero" },
          { label: "Multi-Rail-Routing", href: "#routing" },
          { label: "Policy-Leitplanken", href: "#guardrails" },
          { label: "Kernarchitektur", href: "#capabilities" },
        ],
      },
      {
        heading: "Governance",
        links: [
          { label: "SOC 2 Typ II Nachweis", href: "#capabilities" },
          { label: "Zero-Knowledge-Replay", href: "#capabilities" },
          { label: "HSM-Key-Custody", href: "#capabilities" },
          { label: "Sanktionsprüfung", href: "#guardrails" },
        ],
      },
      {
        heading: "Enterprise",
        links: [
          { label: "Globaler Marktplatz", href: "#cases" },
          { label: "Luftfahrt-Treasury", href: "#cases" },
          { label: "B2B SaaS Treasury", href: "#cases" },
          { label: "Pilot-Review", href: "#closing" },
        ],
      },
    ],
    footer: "Fiktive Enterprise-Demo für Design Codex (corporate-trust).",
    footerStatus: "99,998 % Multi-Region-SLA aktiv",
  },
} satisfies Record<Locale, CorporateDemoCopy>;
