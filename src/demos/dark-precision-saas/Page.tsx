"use client";

import { useState } from "react";
import { Activity, ArrowRight, Check, Copy, Terminal, Zap } from "lucide-react";
import type { Locale } from "@/lib/types";

type TraceFilter = "all" | "p99" | "errors";

interface TraceRow {
  id: string;
  service: string;
  region: string;
  durationMs: number;
  status: "ok" | "slow" | "error";
}

const TRACE_ROWS: TraceRow[] = [
  { id: "tr_91a8f", service: "edge.auth.verify", region: "iad1", durationMs: 0.42, status: "ok" },
  { id: "tr_91a90", service: "billing.ledger.commit", region: "fra1", durationMs: 18.6, status: "slow" },
  { id: "tr_91a91", service: "search.vector.query", region: "sin1", durationMs: 1.15, status: "ok" },
  { id: "tr_91a92", service: "webhook.dispatch", region: "iad1", durationMs: 42.1, status: "error" },
  { id: "tr_91a93", service: "cache.kv.hydrate", region: "nrt1", durationMs: 0.28, status: "ok" },
];

const COPY = {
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
    } as Record<TraceFilter, string>,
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
    footer: "Fictional developer SaaS showcase for Design Codex (dark-precision-saas).",
  },
  zh: {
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
    } as Record<TraceFilter, string>,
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
    footer: "Design Codex 原创虚构开发者 SaaS 展示（dark-precision-saas 规范实现）。",
  },
};

export default function DarkPrecisionSaasDemo({
  lang = "en",
}: {
  lang?: Locale;
}) {
  const [filter, setFilter] = useState<TraceFilter>("all");
  const [copiedCmd, setCopiedCmd] = useState(false);
  const t = COPY[lang];

  const visibleRows = TRACE_ROWS.filter((row) => {
    if (filter === "p99") return row.durationMs >= 10;
    if (filter === "errors") return row.status === "error";
    return true;
  });

  const handleCopyCmd = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(t.installCmd).catch(() => {});
    }
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1600);
  };

  return (
    <div
      style={{
        colorScheme: "only dark",
        backgroundColor: "var(--color-bg)",
        backgroundImage: "var(--glow-top)",
        backgroundRepeat: "no-repeat",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
      }}
    >
      {/* Translucent Obsidian Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          backgroundColor: "var(--color-surface-glass)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span className="inline-flex items-center gap-2 font-semibold text-sm tracking-tight">
            <Zap
              className="w-4 h-4"
              style={{ color: "var(--color-accent)" }}
              aria-hidden="true"
            />
            KINETIX
          </span>
          <nav
            aria-label="Product navigation"
            className="hidden md:flex items-center gap-6 text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            {t.nav.map((item) => (
              <a key={item} href="#bento" className="hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <kbd
              className="hidden sm:inline-block text-xs px-2 py-1"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-text-muted)",
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "6px",
              }}
            >
              ⌘K
            </kbd>
            <a
              href="#deploy"
              style={{
                backgroundColor: "var(--color-text)",
                color: "var(--color-on-accent)",
                borderRadius: "var(--radius-button)",
                padding: "7px 14px",
                fontSize: "0.8125rem",
                fontWeight: 600,
              }}
            >
              {t.ctaNav}
            </a>
          </div>
        </div>
      </header>

      {/* Hero + Interactive Telemetry Workbench */}
      <section
        style={{
          padding: "clamp(3.5rem, 7vw, 6rem) 1.5rem 3rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <span
          className="inline-block mb-6 px-3 py-1 text-xs"
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--color-accent)",
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-pill)",
          }}
        >
          {t.badge}
        </span>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-hero)",
            fontWeight: 600,
            letterSpacing: "var(--tracking-tight)",
            lineHeight: "var(--leading-display)",
            maxWidth: "15ch",
            margin: "0 auto 1.25rem",
          }}
        >
          {t.headline}
        </h1>
        <p
          style={{
            fontSize: "var(--text-body-lg)",
            color: "var(--color-text-muted)",
            lineHeight: "var(--leading-body)",
            maxWidth: "56ch",
            margin: "0 auto 2rem",
          }}
        >
          {t.subtitle}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <a
            href="#deploy"
            className="inline-flex items-center gap-1.5"
            style={{
              backgroundColor: "var(--color-text)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-button)",
              padding: "11px 20px",
              fontWeight: 600,
              fontSize: "0.9375rem",
            }}
          >
            {t.primaryCta}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleCopyCmd}
            className="cursor-pointer inline-flex items-center gap-2.5 text-sm"
            style={{
              fontFamily: "var(--font-mono)",
              backgroundColor: "var(--color-surface)",
              color: "var(--color-text-muted)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-button)",
              padding: "11px 16px",
            }}
          >
            <Terminal className="w-4 h-4" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
            <span>{t.installCmd}</span>
            {copiedCmd ? (
              <Check className="w-3.5 h-3.5" style={{ color: "var(--color-ok)" }} aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Interactive Trace Stream Workbench */}
        <div
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-card)",
            textAlign: "left",
            overflow: "hidden",
          }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <div className="flex items-center gap-2.5">
              <Activity className="w-4 h-4" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
              <span
                className="text-xs font-medium"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}
              >
                {t.workbenchTitle}
              </span>
            </div>
            <div className="flex items-center gap-1.5" role="group" aria-label="Filter traces">
              {(["all", "p99", "errors"] as TraceFilter[]).map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className="cursor-pointer px-2.5 py-1 text-xs font-medium transition-colors"
                    style={{
                      borderRadius: "6px",
                      backgroundColor: active
                        ? "var(--color-accent-muted)"
                        : "transparent",
                      color: active
                        ? "var(--color-accent)"
                        : "var(--color-text-muted)",
                      border: active
                        ? "1px solid rgba(56, 189, 248, 0.35)"
                        : "1px solid transparent",
                    }}
                  >
                    {t.filters[key]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y" style={{ borderColor: "var(--color-border)" }}>
            {visibleRows.map((row) => {
              const barPct = Math.min(100, Math.max(8, (row.durationMs / 45) * 100));
              const badgeColor =
                row.status === "error"
                  ? "#F87171"
                  : row.status === "slow"
                    ? "var(--color-warn)"
                    : "var(--color-ok)";
              return (
                <div
                  key={row.id}
                  className="grid grid-cols-12 items-center gap-3 px-5 py-3.5 text-xs sm:text-sm"
                  style={{
                    fontFamily: "var(--font-mono)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <span
                    className="col-span-3 sm:col-span-2 truncate"
                    style={{ color: "var(--color-text-subtle)" }}
                  >
                    {row.id}
                  </span>
                  <span className="col-span-5 sm:col-span-4 truncate font-medium">
                    {row.service}
                  </span>
                  <span
                    className="hidden sm:block sm:col-span-2"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {row.region}
                  </span>
                  <div className="hidden sm:flex sm:col-span-2 items-center">
                    <div
                      className="w-full h-1.5 rounded-full overflow-hidden"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${barPct}%`, backgroundColor: badgeColor }}
                      />
                    </div>
                  </div>
                  <span
                    className="col-span-4 sm:col-span-2 text-right font-semibold"
                    style={{ color: badgeColor }}
                  >
                    {row.durationMs.toFixed(2)} ms
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1px-Bordered Bento Grid */}
      <section
        id="bento"
        style={{
          padding: "var(--space-section) 1.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ gap: "var(--space-bento-gap)" }}
        >
          {t.bento.map((card) => (
            <article
              key={card.tag}
              className={card.wide ? "md:col-span-2" : ""}
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
                padding: "1.75rem",
              }}
            >
              <span
                className="inline-block text-xs mb-3"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-accent)",
                }}
              >
                {card.tag}
              </span>
              <h2
                style={{
                  fontSize: "clamp(1.25rem, 2.2vw, 1.5rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  marginBottom: "0.6rem",
                }}
              >
                {card.title}
              </h2>
              <p
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                  maxWidth: "60ch",
                }}
              >
                {card.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Focused Closing CTA */}
      <section
        id="deploy"
        style={{
          padding: "clamp(3.5rem, 6vw, 5.5rem) 1.5rem",
          textAlign: "center",
          borderTop: "1px solid var(--color-border)",
        }}
      >
        <div style={{ maxWidth: "38rem", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "var(--text-section)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.12,
              marginBottom: "1.5rem",
            }}
          >
            {t.closingTitle}
          </h2>
          <a
            href="#bento"
            className="inline-flex items-center gap-2"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-button)",
              padding: "12px 24px",
              fontWeight: 600,
            }}
          >
            {t.closingCta}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          padding: "1.75rem 1.5rem",
          textAlign: "center",
          fontSize: "0.8125rem",
          color: "var(--color-text-subtle)",
        }}
      >
        {t.footer}
      </footer>
    </div>
  );
}
