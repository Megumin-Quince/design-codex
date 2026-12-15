"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Globe2, Lock, Shield } from "lucide-react";
import type { Locale } from "@/lib/types";

type CorridorKey = "usd" | "eur" | "apac";

const CORRIDORS: Record<
  CorridorKey,
  {
    label: string;
    latency: string;
    volume: string;
    rows: { route: string; rail: string; amount: string; status: string }[];
  }
> = {
  usd: {
    label: "Global USD",
    latency: "140 ms",
    volume: "$48.2M",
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
    rows: [
      { route: "SGP -> TYO", rail: "FAST / Zengin", amount: "$3,150,000.00", status: "Settled" },
      { route: "HKG -> SYD", rail: "NPP Clearing", amount: "$1,640,000.00", status: "Settled" },
      { route: "SEL -> SGP", rail: "Multi-FX Net", amount: "$820,900.00", status: "Verified" },
    ],
  },
};

const COPY = {
  en: {
    nav: ["Platform", "Solutions", "Security", "Pricing"],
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
    metrics: [
      { value: "$142B+", label: "Annualized settlement volume" },
      { value: "99.998%", label: "Multi-region uptime SLA" },
      { value: "135", label: "Supported local currency rails" },
      { value: "< 180ms", label: "Median compliance check latency" },
    ],
    capEyebrow: "CORE ARCHITECTURE",
    capTitle: "Built for finance teams that audit every cent.",
    capabilities: [
      {
        title: "Immutable Double-Entry Ledger",
        desc: "Every liquidity movement writes an append-only cryptographic journal entry before clearing instructions leave your perimeter.",
      },
      {
        title: "Programmable Policy Guardrails",
        desc: "Enforce dual-signature thresholds, corridor caps, and sanctions screening rules in declarative TypeScript.",
      },
      {
        title: "Deterministic Multi-Rail Routing",
        desc: "Automatically fail over between local instant rails and correspondent banks without duplicate settlement risk.",
      },
    ],
    closingTitle: "Ready to modernize your global treasury stack?",
    closingDesc: "Deploy a dedicated sandbox environment in under 15 minutes with full ledger replay.",
    closingCta: "Schedule architecture review",
    footer: "Fictional enterprise showcase for Design Codex (corporate-trust).",
  },
  zh: {
    nav: ["核心平台", "行业方案", "安全合规", "定价"],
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
    metrics: [
      { value: "$142B+", label: "年化资金清算规模" },
      { value: "99.998%", label: "多活区域可用性 SLA" },
      { value: "135", label: "支持本地实时清算通道" },
      { value: "< 180ms", label: "合规校验中位延迟" },
    ],
    capEyebrow: "底层架构能力",
    capTitle: "为每一笔资金都要求可审计的财务团队而建。",
    capabilities: [
      {
        title: "不可篡改复式总账",
        desc: "每一笔头寸调拨在发出指令前，均先写入只增不改的密码学流水凭证。",
      },
      {
        title: "声明式合规风控策略",
        desc: "以可测试的策略规则统一管控双人复核额度、通道上限与制裁名单实时筛查。",
      },
      {
        title: "确定性多通道智能路由",
        desc: "在本地即时支付网与代理行之间自动切换容灾，彻底杜绝重复入账风险。",
      },
    ],
    closingTitle: "准备好升级您的全球资金技术栈了吗？",
    closingDesc: "15 分钟即可部署独立沙箱环境，完整支持历史账本回放测试。",
    closingCta: "预约架构师评审",
    footer: "Design Codex 原创虚构企业官网展示（corporate-trust 规范实现）。",
  },
};

export default function CorporateTrustDemo({ lang = "en" }: { lang?: Locale }) {
  const [corridor, setCorridor] = useState<CorridorKey>("usd");
  const t = COPY[lang];
  const current = CORRIDORS[corridor];

  return (
    <div
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <header
        style={{
          borderBottom: "1px solid var(--color-border)",
          backgroundColor: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(10px)",
          position: "sticky",
          top: 0,
          zIndex: 30,
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div className="flex items-center gap-8">
            <span className="inline-flex items-center gap-2 font-semibold text-base tracking-tight">
              <span
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "4px",
                  backgroundColor: "var(--color-accent)",
                  display: "inline-block",
                }}
                aria-hidden="true"
              />
              Meridian
            </span>
            <nav
              aria-label="Enterprise navigation"
              className="hidden md:flex items-center gap-6 text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              {t.nav.map((item) => (
                <a key={item} href="#capabilities" className="hover:opacity-80">
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#closing"
              className="hidden sm:inline-block text-sm font-medium px-3 py-1.5"
              style={{ color: "var(--color-text-muted)" }}
            >
              {t.signIn}
            </a>
            <a
              href="#closing"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "var(--color-on-accent)",
                borderRadius: "var(--radius-button)",
                padding: "8px 14px",
                fontSize: "0.875rem",
                fontWeight: 500,
              }}
            >
              {t.ctaNav}
            </a>
          </div>
        </div>
      </header>

      {/* Asymmetric Hero + Live Ledger Widget */}
      <section
        style={{
          padding: "clamp(3rem, 6vw, 5.5rem) 1.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "var(--color-accent)",
                marginBottom: "0.85rem",
              }}
            >
              {t.eyebrow}
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-hero)",
                fontWeight: 650,
                letterSpacing: "var(--tracking-tight)",
                lineHeight: "var(--leading-tight)",
                marginBottom: "1.25rem",
              }}
            >
              {t.title}
            </h1>
            <p
              style={{
                fontSize: "var(--text-body-lg)",
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
                marginBottom: "2rem",
                maxWidth: "52ch",
              }}
            >
              {t.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href="#closing"
                className="inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-on-accent)",
                  borderRadius: "var(--radius-button)",
                  padding: "11px 20px",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                }}
              >
                {t.startPilot}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#capabilities"
                style={{
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text)",
                  borderRadius: "var(--radius-button)",
                  padding: "11px 20px",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                }}
              >
                {t.readDocs}
              </a>
            </div>
            <p
              className="flex items-center gap-2 text-xs"
              style={{ color: "var(--color-text-subtle)" }}
            >
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              {t.assurance}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--color-bg)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
                boxShadow: "var(--shadow-widget)",
                overflow: "hidden",
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5"
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderBottom: "1px solid var(--color-border)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--color-text-muted)",
                  }}
                >
                  {t.widgetHeader}
                </span>
                <div className="flex items-center gap-1" role="group" aria-label="Corridor selector">
                  {(Object.keys(CORRIDORS) as CorridorKey[]).map((key) => {
                    const active = corridor === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCorridor(key)}
                        className="cursor-pointer px-2.5 py-1 text-xs font-medium transition-colors"
                        style={{
                          borderRadius: "var(--radius-badge)",
                          backgroundColor: active ? "var(--color-accent)" : "transparent",
                          color: active ? "var(--color-on-accent)" : "var(--color-text-muted)",
                        }}
                      >
                        {CORRIDORS[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-5">
                <div
                  className="grid grid-cols-2 gap-4 pb-4 mb-4"
                  style={{ borderBottom: "1px solid var(--color-border)" }}
                >
                  <div>
                    <p className="text-xs" style={{ color: "var(--color-text-subtle)" }}>
                      24h Volume
                    </p>
                    <p
                      className="text-xl font-semibold mt-0.5"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {current.volume}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: "var(--color-text-subtle)" }}>
                      Clearing Latency
                    </p>
                    <p
                      className="text-xl font-semibold mt-0.5"
                      style={{ fontFamily: "var(--font-mono)", color: "var(--color-success)" }}
                    >
                      {current.latency}
                    </p>
                  </div>
                </div>

                <div className="divide-y" style={{ borderColor: "var(--color-border)" }}>
                  {current.rows.map((row) => (
                    <div
                      key={row.route}
                      className="py-3 flex items-center justify-between gap-3 text-sm"
                      style={{ borderColor: "var(--color-border)" }}
                    >
                      <div>
                        <p className="font-medium">{row.route}</p>
                        <p className="text-xs" style={{ color: "var(--color-text-subtle)" }}>
                          {row.rail}
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className="font-semibold"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {row.amount}
                        </p>
                        <span
                          className="inline-flex items-center gap-1 text-xs font-medium"
                          style={{ color: "var(--color-success)" }}
                        >
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          {row.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authority Metrics Strip */}
      <section
        style={{
          backgroundColor: "var(--color-surface)",
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div
          className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x"
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            borderColor: "var(--color-border)",
          }}
        >
          {t.metrics.map((metric) => (
            <div
              key={metric.value}
              className="p-6 sm:p-8"
              style={{ borderColor: "var(--color-border)" }}
            >
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                  fontWeight: 650,
                  letterSpacing: "-0.02em",
                }}
              >
                {metric.value}
              </p>
              <p
                className="mt-1.5 text-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities Grid */}
      <section
        id="capabilities"
        style={{
          padding: "var(--space-section) 1.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <div className="max-w-2xl mb-10">
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "var(--color-accent)",
              marginBottom: "0.5rem",
            }}
          >
            {t.capEyebrow}
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-section)",
              fontWeight: 650,
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.15,
            }}
          >
            {t.capTitle}
          </h2>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: "var(--space-grid-gap)" }}
        >
          {t.capabilities.map((cap, idx) => {
            const Icon = idx === 0 ? Lock : idx === 1 ? Shield : Globe2;
            return (
              <article
                key={cap.title}
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                  padding: "1.75rem",
                  backgroundColor: "var(--color-bg)",
                }}
              >
                <div
                  className="inline-flex items-center justify-center w-9 h-9 mb-4"
                  style={{
                    backgroundColor: "var(--color-accent-soft)",
                    color: "var(--color-accent)",
                    borderRadius: "var(--radius-badge)",
                  }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3
                  style={{
                    fontSize: "var(--text-card-title)",
                    fontWeight: 600,
                    marginBottom: "0.6rem",
                  }}
                >
                  {cap.title}
                </h3>
                <p
                  style={{
                    fontSize: "var(--text-body)",
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {cap.desc}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Dark Navy Executive Closing CTA */}
      <section
        id="closing"
        style={{
          backgroundColor: "var(--color-surface-navy)",
          color: "var(--color-text-inverse)",
          padding: "clamp(3.5rem, 6vw, 5rem) 1.5rem",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "2rem",
          }}
        >
          <div className="max-w-xl">
            <h2
              style={{
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "var(--tracking-tight)",
                lineHeight: 1.15,
                marginBottom: "0.75rem",
              }}
            >
              {t.closingTitle}
            </h2>
            <p style={{ color: "#94a3b8", lineHeight: "var(--leading-body)" }}>
              {t.closingDesc}
            </p>
          </div>
          <a
            href="#capabilities"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-button)",
              padding: "12px 22px",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            {t.closingCta}
          </a>
        </div>
      </section>

      <footer
        style={{
          padding: "1.75rem 1.5rem",
          textAlign: "center",
          fontSize: "0.8125rem",
          color: "var(--color-text-subtle)",
          borderTop: "1px solid var(--color-border)",
        }}
      >
        {t.footer}
      </footer>
    </div>
  );
}
