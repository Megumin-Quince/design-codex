"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  Check,
  ChevronDown,
  Command,
  Copy,
  Database,
  GitCommitHorizontal,
  Globe,
  Search,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { Reveal, useHeroIntro, useScrollProgress } from "../_shared/motion";
import {
  DARK_SAAS_COPY,
  type HistogramWindow,
  type SdkLanguage,
  type TraceFilter,
  type VolumeTierId,
} from "./copy";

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

const HISTOGRAM_DATA: Record<
  HistogramWindow,
  {
    throughput: string;
    p50: string;
    p95: string;
    p99: string;
    errors: string;
    buckets: { range: string; count: string; pct: number; band: "p50" | "p95" | "p99" }[];
  }
> = {
  "15m": {
    throughput: "148.4k/s",
    p50: "0.42 ms",
    p95: "4.10 ms",
    p99: "18.6 ms",
    errors: "0.018%",
    buckets: [
      { range: "0.1–0.3ms", count: "412k", pct: 46, band: "p50" },
      { range: "0.3–0.5ms", count: "890k", pct: 94, band: "p50" },
      { range: "0.5–0.8ms", count: "740k", pct: 80, band: "p50" },
      { range: "0.8–1.2ms", count: "520k", pct: 58, band: "p50" },
      { range: "1.2–1.8ms", count: "390k", pct: 44, band: "p50" },
      { range: "1.8–2.5ms", count: "310k", pct: 35, band: "p50" },
      { range: "2.5–3.2ms", count: "230k", pct: 26, band: "p50" },
      { range: "3.2–4.0ms", count: "185k", pct: 21, band: "p50" },
      { range: "4.0–5.5ms", count: "152k", pct: 18, band: "p95" },
      { range: "5.5–7.5ms", count: "118k", pct: 15, band: "p95" },
      { range: "7.5–10ms", count: "94k", pct: 12, band: "p95" },
      { range: "10–14ms", count: "78k", pct: 10, band: "p95" },
      { range: "14–18ms", count: "62k", pct: 9, band: "p95" },
      { range: "18–24ms", count: "44k", pct: 16, band: "p99" },
      { range: "24–32ms", count: "31k", pct: 12, band: "p99" },
      { range: "32–42ms", count: "24k", pct: 10, band: "p99" },
      { range: "42–60ms", count: "12k", pct: 6, band: "p99" },
      { range: "60ms+", count: "6k", pct: 4, band: "p99" },
    ],
  },
  "1h": {
    throughput: "136.2k/s",
    p50: "0.46 ms",
    p95: "4.85 ms",
    p99: "21.4 ms",
    errors: "0.022%",
    buckets: [
      { range: "0.1–0.3ms", count: "1.4M", pct: 38, band: "p50" },
      { range: "0.3–0.5ms", count: "3.2M", pct: 86, band: "p50" },
      { range: "0.5–0.8ms", count: "2.9M", pct: 78, band: "p50" },
      { range: "0.8–1.2ms", count: "2.2M", pct: 62, band: "p50" },
      { range: "1.2–1.8ms", count: "1.7M", pct: 49, band: "p50" },
      { range: "1.8–2.5ms", count: "1.3M", pct: 38, band: "p50" },
      { range: "2.5–3.2ms", count: "980k", pct: 29, band: "p50" },
      { range: "3.2–4.0ms", count: "810k", pct: 24, band: "p50" },
      { range: "4.0–5.5ms", count: "690k", pct: 22, band: "p95" },
      { range: "5.5–7.5ms", count: "540k", pct: 18, band: "p95" },
      { range: "7.5–10ms", count: "420k", pct: 15, band: "p95" },
      { range: "10–14ms", count: "330k", pct: 13, band: "p95" },
      { range: "14–18ms", count: "260k", pct: 11, band: "p95" },
      { range: "18–24ms", count: "190k", pct: 22, band: "p99" },
      { range: "24–32ms", count: "135k", pct: 16, band: "p99" },
      { range: "32–42ms", count: "98k", pct: 13, band: "p99" },
      { range: "42–60ms", count: "54k", pct: 8, band: "p99" },
      { range: "60ms+", count: "29k", pct: 5, band: "p99" },
    ],
  },
  "24h": {
    throughput: "119.8k/s",
    p50: "0.39 ms",
    p95: "3.60 ms",
    p99: "14.8 ms",
    errors: "0.011%",
    buckets: [
      { range: "0.1–0.3ms", count: "34M", pct: 58, band: "p50" },
      { range: "0.3–0.5ms", count: "58M", pct: 98, band: "p50" },
      { range: "0.5–0.8ms", count: "46M", pct: 76, band: "p50" },
      { range: "0.8–1.2ms", count: "31M", pct: 52, band: "p50" },
      { range: "1.2–1.8ms", count: "22M", pct: 39, band: "p50" },
      { range: "1.8–2.5ms", count: "16M", pct: 29, band: "p50" },
      { range: "2.5–3.2ms", count: "11M", pct: 21, band: "p50" },
      { range: "3.2–4.0ms", count: "8.2M", pct: 17, band: "p50" },
      { range: "4.0–5.5ms", count: "6.1M", pct: 14, band: "p95" },
      { range: "5.5–7.5ms", count: "4.4M", pct: 11, band: "p95" },
      { range: "7.5–10ms", count: "3.2M", pct: 9, band: "p95" },
      { range: "10–14ms", count: "2.4M", pct: 8, band: "p95" },
      { range: "14–18ms", count: "1.7M", pct: 7, band: "p95" },
      { range: "18–24ms", count: "1.1M", pct: 11, band: "p99" },
      { range: "24–32ms", count: "740k", pct: 8, band: "p99" },
      { range: "32–42ms", count: "490k", pct: 6, band: "p99" },
      { range: "42–60ms", count: "240k", pct: 4, band: "p99" },
      { range: "60ms+", count: "110k", pct: 3, band: "p99" },
    ],
  },
  "7d": {
    throughput: "124.5k/s",
    p50: "0.41 ms",
    p95: "3.92 ms",
    p99: "16.2 ms",
    errors: "0.014%",
    buckets: [
      { range: "0.1–0.3ms", count: "218M", pct: 50, band: "p50" },
      { range: "0.3–0.5ms", count: "390M", pct: 90, band: "p50" },
      { range: "0.5–0.8ms", count: "330M", pct: 74, band: "p50" },
      { range: "0.8–1.2ms", count: "240M", pct: 56, band: "p50" },
      { range: "1.2–1.8ms", count: "175M", pct: 42, band: "p50" },
      { range: "1.8–2.5ms", count: "130M", pct: 32, band: "p50" },
      { range: "2.5–3.2ms", count: "92M", pct: 24, band: "p50" },
      { range: "3.2–4.0ms", count: "71M", pct: 19, band: "p50" },
      { range: "4.0–5.5ms", count: "55M", pct: 16, band: "p95" },
      { range: "5.5–7.5ms", count: "40M", pct: 13, band: "p95" },
      { range: "7.5–10ms", count: "29M", pct: 11, band: "p95" },
      { range: "10–14ms", count: "22M", pct: 9, band: "p95" },
      { range: "14–18ms", count: "16M", pct: 8, band: "p95" },
      { range: "18–24ms", count: "11M", pct: 14, band: "p99" },
      { range: "24–32ms", count: "7.8M", pct: 11, band: "p99" },
      { range: "32–42ms", count: "5.2M", pct: 8, band: "p99" },
      { range: "42–60ms", count: "2.9M", pct: 5, band: "p99" },
      { range: "60ms+", count: "1.4M", pct: 4, band: "p99" },
    ],
  },
};

const SDK_SNIPPETS: Record<
  SdkLanguage,
  { file: string; install: string; lines: string[] }
> = {
  typescript: {
    file: "instrumentation.ts",
    install: "npm i @kinetix/otel-node",
    lines: [
      "import { KinetixSDK } from '@kinetix/otel-node';",
      "",
      "export const telemetry = KinetixSDK.start({",
      "  serviceName: 'billing-core',",
      "  endpoint: 'https://ingest.kinetix.dev/v1/traces',",
      "  apiKey: process.env.KINETIX_INGEST_KEY,",
      "  sampling: 'zero-loss',",
      "  linkCommitSha: process.env.GIT_SHA,",
      "});",
    ],
  },
  go: {
    file: "telemetry.go",
    install: "go get github.com/kinetix-dev/otel-go",
    lines: [
      "package main",
      "",
      "import \"github.com/kinetix-dev/otel-go/kinetix\"",
      "",
      "func initTracer(ctx context.Context) func() {",
      "  return kinetix.MustStart(ctx,",
      "    kinetix.WithService(\"edge-router\"),",
      "    kinetix.WithGRPC(\"iad1.ingest.kinetix.dev:4317\"),",
      "    kinetix.WithZeroSampling(),",
      "  )",
      "}",
    ],
  },
  rust: {
    file: "main.rs",
    install: "cargo add kinetix-otlp",
    lines: [
      "use kinetix_otlp::{Builder, Compression};",
      "",
      "#[tokio::main]",
      "async fn main() -> Result<(), Box<dyn std::error::Error>> {",
      "  let _guard = Builder::default()",
      "    .service(\"matching-engine\")",
      "    .endpoint(\"fra1.ingest.kinetix.dev:4317\")",
      "    .compression(Compression::Zstd)",
      "    .init()?;",
      "  Ok(())",
      "}",
    ],
  },
  python: {
    file: "app.py",
    install: "pip install kinetix-opentelemetry",
    lines: [
      "from kinetix_otel import configure_tracing",
      "",
      "configure_tracing(",
      "  service_name=\"vector-search\",",
      "  otlp_endpoint=\"https://sin1.ingest.kinetix.dev/v1/traces\",",
      "  sampling_mode=\"tail-100pct\",",
      "  capture_sql_ast=True,",
      ")",
    ],
  },
};

export default function DarkPrecisionSaasDemo({
  lang = "en",
}: {
  lang?: Locale;
}) {
  const pageRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const sdkTimerRef = useRef<number | null>(null);
  const heroReady = useHeroIntro();
  const scrollProgress = useScrollProgress(pageRef);

  const [filter, setFilter] = useState<TraceFilter>("all");
  const [expandedTraceId, setExpandedTraceId] = useState<string | null>("tr_91a90");
  const [copiedCmd, setCopiedCmd] = useState(false);

  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");

  const [histWindow, setHistWindow] = useState<HistogramWindow>("15m");
  const [activeBucketIdx, setActiveBucketIdx] = useState<number>(13);

  const [sdkLang, setSdkLang] = useState<SdkLanguage>("typescript");
  const [copiedSdk, setCopiedSdk] = useState(false);

  const [volumeTier, setVolumeTier] = useState<VolumeTierId>("500m");
  const [extendedRetention, setExtendedRetention] = useState(false);
  const [selectedPop, setSelectedPop] = useState("iad1");

  const t = pickLocalized(DARK_SAAS_COPY, lang);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (sdkTimerRef.current) window.clearTimeout(sdkTimerRef.current);
    };
  }, []);

  const visibleRows = TRACE_ROWS.filter((row) => {
    if (filter === "p99") return row.durationMs >= 10;
    if (filter === "errors") return row.status === "error";
    return true;
  });

  const activeHistogram = HISTOGRAM_DATA[histWindow];
  const inspectedBucket =
    activeHistogram.buckets[activeBucketIdx] ?? activeHistogram.buckets[0];
  const activeSdk = SDK_SNIPPETS[sdkLang];
  const activeCalcTier = t.calcTiers[volumeTier];
  const calcCost = extendedRetention
    ? Math.round(activeCalcTier.baseCost * 1.2)
    : activeCalcTier.baseCost;
  const calcHotDays = extendedRetention
    ? activeCalcTier.hotDays + 30
    : activeCalcTier.hotDays;

  const filteredCommands = t.commands.filter((cmd) => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      cmd.label.toLowerCase().includes(q) ||
      cmd.hint.toLowerCase().includes(q)
    );
  });

  const handleCopyCmd = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(t.installCmd).catch(() => {});
    }
    setCopiedCmd(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedCmd(false), 1600);
  };

  const handleCopySdk = () => {
    const codeText = activeSdk.lines.join("\n");
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(codeText).catch(() => {});
    }
    setCopiedSdk(true);
    if (sdkTimerRef.current) window.clearTimeout(sdkTimerRef.current);
    sdkTimerRef.current = window.setTimeout(() => setCopiedSdk(false), 1600);
  };

  const executePaletteCommand = (
    id: "p99" | "errors" | "sdk" | "reset" | "calc"
  ) => {
    setCmdOpen(false);
    setCmdQuery("");

    const scrollTo = (elId: string) => {
      const target = document.getElementById(elId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (id === "p99") {
      setFilter("p99");
      setExpandedTraceId("tr_91a90");
      scrollTo("workbench");
    } else if (id === "errors") {
      setFilter("errors");
      setExpandedTraceId("tr_91a92");
      scrollTo("workbench");
    } else if (id === "sdk") {
      scrollTo("sdk");
    } else if (id === "calc") {
      scrollTo("calculator");
    } else {
      setFilter("all");
      setExpandedTraceId("tr_91a90");
      scrollTo("workbench");
    }
  };

  const spanToneColor = (tone: "cyan" | "mint" | "amber" | "red") => {
    if (tone === "mint") return "var(--color-ok)";
    if (tone === "amber") return "var(--color-warn)";
    if (tone === "red") return "#F87171";
    return "var(--color-accent)";
  };

  return (
    <div
      ref={pageRef}
      style={{
        colorScheme: "only dark",
        backgroundColor: "var(--color-bg)",
        backgroundImage: "var(--glow-top)",
        backgroundRepeat: "no-repeat",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        overflowX: "clip",
      }}
    >
      <style>{`
        .dps-card-hover {
          transition: border-color var(--duration-fast) var(--ease-precision),
            background-color var(--duration-fast) var(--ease-precision);
        }
        .dps-card-hover:hover {
          border-color: var(--color-border-hover);
        }
        .dps-hero-enter {
          transition: opacity 500ms var(--ease-precision),
            transform 500ms var(--ease-precision);
        }
        .dps-bar-anim {
          transition: height 280ms var(--ease-precision),
            y 280ms var(--ease-precision),
            opacity 160ms ease;
        }
        @media (prefers-reduced-motion: reduce) {
          .dps-hero-enter,
          .dps-bar-anim,
          .dps-card-hover {
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>

      {/* Interactive Command Palette Modal Overlay */}
      {cmdOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.cmdTitle}
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
          style={{
            backgroundColor: "rgba(9, 9, 11, 0.78)",
            backdropFilter: "blur(8px)",
          }}
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              borderRadius: "var(--radius-card)",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.75)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between gap-2 px-4 py-2.5 text-[11px]"
              style={{
                borderBottom: "1px solid var(--color-border)",
                fontFamily: "var(--font-mono)",
                color: "var(--color-accent)",
              }}
            >
              <span>{t.cmdTitle}</span>
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="cursor-pointer inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px]"
                style={{
                  color: "var(--color-text-muted)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "4px",
                }}
              >
                <span>{t.cmdCloseLabel}</span>
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>

            <div
              className="flex items-center gap-3 px-4 py-3"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <Search
                className="w-4 h-4 shrink-0"
                style={{ color: "var(--color-text-muted)" }}
                aria-hidden="true"
              />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder={t.cmdPlaceholder}
                className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
                style={{ color: "var(--color-text)" }}
              />
            </div>

            <div className="p-2 max-h-80 overflow-y-auto space-y-1">
              {filteredCommands.length === 0 ? (
                <p
                  className="px-3 py-6 text-center text-xs"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {t.cmdEmpty}
                </p>
              ) : (
                filteredCommands.map((cmd) => (
                  <button
                    key={cmd.id}
                    type="button"
                    onClick={() => executePaletteCommand(cmd.id)}
                    className="w-full text-left cursor-pointer px-3 py-2.5 flex items-center justify-between gap-3 rounded-lg transition-colors hover:bg-white/[0.06]"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-zinc-100">
                        {cmd.label}
                      </div>
                      <div
                        className="text-xs truncate"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {cmd.hint}
                      </div>
                    </div>
                    <kbd
                      className="shrink-0 px-2 py-0.5 text-[11px]"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "var(--color-surface-elevated)",
                        color: "var(--color-accent)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "5px",
                      }}
                    >
                      {cmd.shortcut}
                    </kbd>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 1A: Translucent Obsidian Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          backgroundColor: "var(--color-surface-glass)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.25rem",
            height: "56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <a
            href="#hero"
            className="inline-flex items-center gap-2 font-semibold text-sm tracking-tight shrink-0"
          >
            <Zap
              className="w-4 h-4"
              style={{ color: "var(--color-accent)" }}
              aria-hidden="true"
            />
            <span>KINETIX</span>
            <span
              className="text-[11px] px-1.5 py-0.5"
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor: "var(--color-accent-muted)",
                color: "var(--color-accent)",
                borderRadius: "5px",
              }}
            >
              2.4
            </span>
          </a>

          <nav
            aria-label={t.navAriaLabel}
            className="hidden md:flex items-center gap-6 text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            <a href="#workbench" className="hover:text-white transition-colors">
              {t.nav[0]}
            </a>
            <a href="#histogram" className="hover:text-white transition-colors">
              {t.nav[1]}
            </a>
            <a href="#sdk" className="hover:text-white transition-colors">
              {t.nav[2]}
            </a>
            <a href="#calculator" className="hover:text-white transition-colors">
              {t.nav[3]}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label={t.cmdTriggerAria}
              className="cursor-pointer inline-flex items-center gap-1.5 text-xs px-2.5 py-1.5 transition-colors hover:border-white/30"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-text)",
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "6px",
              }}
            >
              <Command className="w-3 h-3" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
              <span>⌘K</span>
            </button>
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

        {/* Scroll-Driven Telemetry Hairline */}
        <div
          aria-hidden="true"
          style={{
            height: "2px",
            width: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.04)",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.round(scrollProgress * 100)}%`,
              backgroundColor: "var(--color-accent)",
            }}
          />
        </div>
      </header>

      {/* SECTION 1B: Hero + Interactive Flamegraph Trace Workbench */}
      <section
        id="hero"
        style={{
          padding: "clamp(3rem, 6vw, 5.25rem) 1.25rem 3.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          className="dps-hero-enter"
          style={{
            opacity: heroReady ? 1 : 0,
            transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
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
              maxWidth: "16ch",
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
                color: "var(--color-text)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
                padding: "11px 16px",
              }}
            >
              <Terminal
                className="w-4 h-4"
                style={{ color: "var(--color-accent)" }}
                aria-hidden="true"
              />
              <span>{t.installCmd}</span>
              {copiedCmd ? (
                <Check
                  className="w-3.5 h-3.5"
                  style={{ color: "var(--color-ok)" }}
                  aria-hidden="true"
                />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Interactive Flamegraph Trace Workbench */}
        <div
          id="workbench"
          className="dps-hero-enter"
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-card)",
            textAlign: "left",
            overflow: "hidden",
            opacity: heroReady ? 1 : 0,
            transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
            transitionDelay: "100ms",
          }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <div className="flex items-center gap-2.5">
              <Activity
                className="w-4 h-4"
                style={{ color: "var(--color-accent)" }}
                aria-hidden="true"
              />
              <span
                className="text-xs font-medium"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-text)",
                }}
              >
                {t.workbenchTitle}
              </span>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label={t.filterAriaLabel}
            >
              {(["all", "p99", "errors"] as TraceFilter[]).map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    aria-pressed={active}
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

          <div
            className="px-5 py-2 text-[11px]"
            style={{
              backgroundColor: "rgba(255,255,255,0.02)",
              borderBottom: "1px solid var(--color-border)",
              color: "var(--color-text-muted)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {t.workbenchHint}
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
              const isExpanded = expandedTraceId === row.id;
              const detail = t.traceDetails[row.id];

              return (
                <div key={row.id} style={{ borderColor: "var(--color-border)" }}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedTraceId((prev) => (prev === row.id ? null : row.id))
                    }
                    aria-expanded={isExpanded}
                    className="w-full text-left cursor-pointer grid grid-cols-12 items-center gap-2 sm:gap-3 px-5 py-3.5 text-xs sm:text-sm transition-colors hover:bg-white/[0.03]"
                    style={{
                      fontFamily: "var(--font-mono)",
                      backgroundColor: isExpanded
                        ? "var(--color-surface-elevated)"
                        : "transparent",
                    }}
                  >
                    <span
                      className="col-span-3 sm:col-span-2 truncate inline-flex items-center gap-1.5"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      <ChevronDown
                        className="w-3.5 h-3.5 shrink-0 transition-transform"
                        style={{
                          transform: isExpanded ? "rotate(0deg)" : "rotate(-90deg)",
                          color: isExpanded ? "var(--color-accent)" : "var(--color-text-muted)",
                        }}
                        aria-hidden="true"
                      />
                      <span>{row.id}</span>
                    </span>
                    <span className="col-span-5 sm:col-span-4 truncate font-medium text-zinc-100">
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
                        style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${barPct}%`, backgroundColor: badgeColor }}
                        />
                      </div>
                    </div>
                    <span
                      className="col-span-4 sm:col-span-2 text-right font-semibold"
                      style={{ color: badgeColor, fontVariantNumeric: "tabular-nums" }}
                    >
                      {row.durationMs.toFixed(2)} {t.msUnit}
                    </span>
                  </button>

                  {/* Inline Multi-Span Flamegraph Waterfall & Commit Diff Inspector */}
                  {isExpanded && detail && (
                    <div
                      className="px-5 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5"
                      style={{
                        backgroundColor: "var(--color-bg)",
                        borderTop: "1px solid var(--color-border)",
                      }}
                    >
                      {/* Flamegraph Waterfall */}
                      <div
                        className="lg:col-span-7 p-4"
                        style={{
                          backgroundColor: "var(--color-surface)",
                          border: "1px solid var(--color-border)",
                          borderRadius: "10px",
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3.5">
                          <span
                            className="text-[11px] font-semibold tracking-wider"
                            style={{
                              fontFamily: "var(--font-mono)",
                              color: "var(--color-accent)",
                            }}
                          >
                            {t.waterfallTitle}
                          </span>
                          <span
                            className="text-[11px]"
                            style={{
                              fontFamily: "var(--font-mono)",
                              color: "var(--color-text-muted)",
                            }}
                          >
                            {row.id} · {row.durationMs.toFixed(2)} {t.msUnit}
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          {detail.childSpans.map((span) => (
                            <div
                              key={span.name}
                              className="grid grid-cols-12 items-center gap-2 text-xs"
                              style={{ fontFamily: "var(--font-mono)" }}
                            >
                              <span
                                className="col-span-4 sm:col-span-3 truncate"
                                style={{ color: "var(--color-text)" }}
                              >
                                {span.name}
                              </span>
                              <div className="col-span-5 sm:col-span-7">
                                <div
                                  className="w-full h-3.5 rounded relative overflow-hidden"
                                  style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                                >
                                  <div
                                    className="h-full rounded"
                                    style={{
                                      marginLeft: `${span.startPct}%`,
                                      width: `${Math.max(5, span.widthPct)}%`,
                                      backgroundColor: spanToneColor(span.tone),
                                    }}
                                  />
                                </div>
                              </div>
                              <span
                                className="col-span-3 sm:col-span-2 text-right font-medium"
                                style={{
                                  color: spanToneColor(span.tone),
                                  fontVariantNumeric: "tabular-nums",
                                }}
                              >
                                {span.durationMs.toFixed(2)} {t.msUnit}
                              </span>
                            </div>
                          ))}
                        </div>

                        <p
                          className="mt-4 pt-3 text-xs leading-relaxed"
                          style={{
                            borderTop: "1px solid var(--color-border)",
                            color: "var(--color-text-muted)",
                          }}
                        >
                          {detail.rootCause}
                        </p>
                      </div>

                      {/* Commit Diff Inspector */}
                      <div
                        className="lg:col-span-5 p-4 flex flex-col justify-between"
                        style={{
                          backgroundColor: "var(--color-surface)",
                          border: "1px solid var(--color-border)",
                          borderRadius: "10px",
                        }}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span
                              className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
                              style={{
                                fontFamily: "var(--font-mono)",
                                color: "var(--color-accent)",
                              }}
                            >
                              <GitCommitHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                              {t.commitDiffTitle}
                            </span>
                            <span
                              className="text-[11px] px-2 py-0.5"
                              style={{
                                fontFamily: "var(--font-mono)",
                                backgroundColor: "var(--color-surface-elevated)",
                                color: "var(--color-warn)",
                                border: "1px solid var(--color-border)",
                                borderRadius: "4px",
                              }}
                            >
                              {detail.commitSha}
                            </span>
                          </div>

                          <div
                            className="text-[11px] mb-2.5 truncate"
                            style={{
                              fontFamily: "var(--font-mono)",
                              color: "var(--color-text-muted)",
                            }}
                          >
                            {detail.filePath}
                          </div>

                          <div
                            className="p-3 rounded-lg space-y-1 text-[11px] overflow-x-auto"
                            style={{
                              fontFamily: "var(--font-mono)",
                              backgroundColor: "var(--color-bg)",
                              border: "1px solid var(--color-border)",
                            }}
                          >
                            {detail.diffLines.map((line) => {
                              const lineBg =
                                line.type === "del"
                                  ? "rgba(248, 113, 113, 0.14)"
                                  : line.type === "add"
                                    ? "rgba(52, 211, 153, 0.14)"
                                    : "transparent";
                              const lineColor =
                                line.type === "del"
                                  ? "#FCA5A5"
                                  : line.type === "add"
                                    ? "#6EE7B7"
                                    : "#D4D4D8";
                              return (
                                <div
                                  key={line.code}
                                  className="px-2 py-0.5 rounded whitespace-pre"
                                  style={{ backgroundColor: lineBg, color: lineColor }}
                                >
                                  {line.code}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Latency Percentile Histogram */}
      <section
        id="histogram"
        style={{
          padding: "var(--space-section) 1.25rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p
                className="text-xs font-semibold mb-2"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
              >
                {t.histogramEyebrow}
              </p>
              <h2
                className="mb-2.5"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "var(--tracking-tight)",
                  lineHeight: 1.12,
                }}
              >
                {t.histogramTitle}
              </h2>
              <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
                {t.histogramSubtitle}
              </p>
            </div>

            <div
              className="inline-flex p-1 gap-1 self-start"
              role="group"
              aria-label={t.windowAriaLabel}
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
              }}
            >
              {(["15m", "1h", "24h", "7d"] as HistogramWindow[]).map((win) => {
                const active = histWindow === win;
                return (
                  <button
                    key={win}
                    type="button"
                    onClick={() => setHistWindow(win)}
                    aria-pressed={active}
                    className="cursor-pointer px-3 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      fontFamily: "var(--font-mono)",
                      borderRadius: "6px",
                      backgroundColor: active
                        ? "var(--color-accent)"
                        : "transparent",
                      color: active ? "var(--color-on-accent)" : "var(--color-text-muted)",
                    }}
                  >
                    {t.windows[win]}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div
            className="p-5 sm:p-6"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
            }}
          >
            {/* Metric Readout Strip */}
            <div
              className="grid grid-cols-2 sm:grid-cols-5 gap-4 pb-5 mb-6"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              {[
                { label: t.histMetricsLabels.throughput, val: activeHistogram.throughput, color: "var(--color-text)" },
                { label: t.histMetricsLabels.p50, val: activeHistogram.p50, color: "var(--color-accent)" },
                { label: t.histMetricsLabels.p95, val: activeHistogram.p95, color: "var(--color-warn)" },
                { label: t.histMetricsLabels.p99, val: activeHistogram.p99, color: "#F87171" },
                { label: t.histMetricsLabels.errors, val: activeHistogram.errors, color: "var(--color-ok)" },
              ].map((m) => (
                <div key={m.label}>
                  <div
                    className="text-[11px] mb-1"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}
                  >
                    {m.label}
                  </div>
                  <div
                    className="text-lg sm:text-xl font-semibold"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontVariantNumeric: "tabular-nums",
                      color: m.color,
                    }}
                  >
                    {m.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Animated SVG Distribution Histogram */}
            <div className="w-full overflow-x-auto pb-2">
              <svg
                viewBox="0 0 720 180"
                className="w-full min-w-[460px] h-auto"
                role="img"
                aria-label={t.histogramEyebrow}
              >
                {[36, 76, 116, 156].map((yLine) => (
                  <line
                    key={yLine}
                    x1="8"
                    y1={yLine}
                    x2="712"
                    y2={yLine}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />
                ))}
                {activeHistogram.buckets.map((b, idx) => {
                  const barHeight = Math.max(8, Math.round((b.pct / 100) * 140));
                  const yPos = 156 - barHeight;
                  const xPos = 14 + idx * 39;
                  const fill =
                    b.band === "p99"
                      ? "#F87171"
                      : b.band === "p95"
                        ? "#FBBF24"
                        : "#38BDF8";
                  const selected = activeBucketIdx === idx;
                  return (
                    <g
                      key={b.range}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveBucketIdx(idx)}
                      onClick={() => setActiveBucketIdx(idx)}
                    >
                      <rect
                        x={xPos}
                        y={yPos}
                        width="28"
                        height={barHeight}
                        rx="4"
                        fill={fill}
                        fillOpacity={selected ? 1 : 0.72}
                        stroke={selected ? "#FAFAFA" : "transparent"}
                        strokeWidth={selected ? "1.5" : "0"}
                        className="dps-bar-anim"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div
              className="mt-4 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs"
              style={{
                borderTop: "1px solid var(--color-border)",
                fontFamily: "var(--font-mono)",
              }}
            >
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5" style={{ color: "var(--color-text-muted)" }}>
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: "#38BDF8" }} aria-hidden="true" />
                  {t.histLegend.p50}
                </span>
                <span className="inline-flex items-center gap-1.5" style={{ color: "var(--color-text-muted)" }}>
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: "#FBBF24" }} aria-hidden="true" />
                  {t.histLegend.p95}
                </span>
                <span className="inline-flex items-center gap-1.5" style={{ color: "var(--color-text-muted)" }}>
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: "#F87171" }} aria-hidden="true" />
                  {t.histLegend.p99}
                </span>
              </div>

              <div style={{ color: "var(--color-text)" }}>
                <span style={{ color: "var(--color-text-muted)" }}>{t.histHoverHint}: </span>
                <span style={{ color: "var(--color-accent)" }}>
                  {t.histBucketPrefix} {inspectedBucket.range} · {inspectedBucket.count}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 3: Multi-Language OpenTelemetry SDK Quickstart */}
      <section
        id="sdk"
        style={{
          padding: "var(--space-section) 1.25rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p
                className="text-xs font-semibold mb-2"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
              >
                {t.sdkEyebrow}
              </p>
              <h2
                className="mb-3"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "var(--tracking-tight)",
                  lineHeight: 1.12,
                }}
              >
                {t.sdkTitle}
              </h2>
              <p
                className="mb-6"
                style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}
              >
                {t.sdkSubtitle}
              </p>

              <div
                className="grid grid-cols-2 gap-2"
                role="group"
                aria-label={t.sdkLangAriaLabel}
              >
                {(["typescript", "go", "rust", "python"] as SdkLanguage[]).map((langKey) => {
                  const active = sdkLang === langKey;
                  return (
                    <button
                      key={langKey}
                      type="button"
                      onClick={() => {
                        setSdkLang(langKey);
                        setCopiedSdk(false);
                      }}
                      aria-pressed={active}
                      className="cursor-pointer px-3.5 py-2.5 text-left text-xs font-semibold transition-colors"
                      style={{
                        fontFamily: "var(--font-mono)",
                        borderRadius: "var(--radius-button)",
                        backgroundColor: active
                          ? "var(--color-accent-muted)"
                          : "var(--color-surface)",
                        color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                        border: active
                          ? "1px solid rgba(56, 189, 248, 0.45)"
                          : "1px solid var(--color-border)",
                      }}
                    >
                      {t.sdkLabels[langKey]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                style={{
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                  overflow: "hidden",
                }}
              >
                <div
                  className="px-4 py-3 flex flex-wrap items-center justify-between gap-2"
                  style={{ borderBottom: "1px solid var(--color-border)" }}
                >
                  <div
                    className="flex items-center gap-3 text-xs"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <span className="text-zinc-200 font-semibold">{activeSdk.file}</span>
                    <span style={{ color: "var(--color-accent)" }}>{activeSdk.install}</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopySdk}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium"
                    style={{
                      fontFamily: "var(--font-mono)",
                      backgroundColor: "var(--color-surface-elevated)",
                      color: copiedSdk ? "var(--color-ok)" : "var(--color-text)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "6px",
                    }}
                  >
                    {copiedSdk ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedSdk ? t.copiedLabel : t.copyLabel}</span>
                  </button>
                </div>

                <pre
                  className="p-5 text-xs sm:text-sm leading-relaxed overflow-x-auto"
                  style={{
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "var(--color-bg)",
                  }}
                >
                  {activeSdk.lines.map((line, idx) => (
                    <div key={`${sdkLang}-${idx}`} className="flex gap-4">
                      <span className="select-none w-4 text-right text-zinc-500">
                        {idx + 1}
                      </span>
                      <span
                        style={{
                          color:
                            line.includes("import") || line.includes("use ") || line.includes("from ")
                              ? "#7DD3FC"
                              : line.includes("sampling") || line.includes("ZeroSampling") || line.includes("Zstd")
                                ? "#6EE7B7"
                                : "#F4F4F5",
                        }}
                      >
                        {line || " "}
                      </span>
                    </div>
                  ))}
                </pre>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 4: 5-Card 1px-Hairline Columnar Engine Bento Grid */}
      <section
        id="bento"
        style={{
          padding: "var(--space-section) 1.25rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <Reveal>
          <div className="mb-9 max-w-2xl">
            <p
              className="text-xs font-semibold mb-2"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
            >
              {t.bentoEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "var(--tracking-tight)",
                lineHeight: 1.12,
              }}
            >
              {t.bentoTitle}
            </h2>
          </div>
        </Reveal>

        <div
          className="grid grid-cols-1 md:grid-cols-6"
          style={{ gap: "var(--space-bento-gap)" }}
        >
          {t.bento.map((card, idx) => (
            <Reveal
              key={card.tag}
              delay={idx * 65}
              className={card.wide ? "md:col-span-4" : "md:col-span-2"}
            >
              <article
                className="dps-card-hover h-full flex flex-col justify-between gap-6"
                style={{
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                  padding: "1.65rem",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-block text-xs"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent)",
                      }}
                    >
                      {card.tag}
                    </span>
                    <span
                      className="text-[11px] px-2 py-0.5"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "var(--color-bg)",
                        color: "var(--color-ok)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "4px",
                      }}
                    >
                      {card.metric}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontSize: "clamp(1.15rem, 2vw, 1.38rem)",
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                      lineHeight: 1.25,
                      marginBottom: "0.6rem",
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                    }}
                  >
                    {card.desc}
                  </p>
                </div>

                {idx === 0 && (
                  <div
                    className="p-3 rounded-lg grid grid-cols-3 gap-2 text-[11px]"
                    style={{
                      fontFamily: "var(--font-mono)",
                      backgroundColor: "var(--color-bg)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <div>
                      <div style={{ color: "var(--color-text-muted)" }}>tenant_id</div>
                      <div style={{ color: "var(--color-accent)" }}>idx: roaring_64</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--color-text-muted)" }}>git_sha</div>
                      <div style={{ color: "var(--color-ok)" }}>zstd_dict_v4</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--color-text-muted)" }}>p99_scan</div>
                      <div style={{ color: "var(--color-warn)" }}>0.38 ms</div>
                    </div>
                  </div>
                )}

                {idx === 1 && (
                  <div>
                    <button
                      type="button"
                      onClick={() => setCmdOpen(true)}
                      className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "var(--color-surface-elevated)",
                        color: "var(--color-accent)",
                        border: "1px solid rgba(56, 189, 248, 0.35)",
                        borderRadius: "6px",
                      }}
                    >
                      <Command className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.bentoLaunchCmdLabel}
                    </button>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 5: Interactive Span Volume & Retention Cost Calculator */}
      <section
        id="calculator"
        style={{
          padding: "var(--space-section) 1.25rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <Reveal>
          <div
            className="p-6 sm:p-8"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <p
                  className="text-xs font-semibold mb-2"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
                >
                  {t.calcEyebrow}
                </p>
                <h2
                  className="mb-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-section)",
                    fontWeight: 600,
                    letterSpacing: "var(--tracking-tight)",
                    lineHeight: 1.12,
                  }}
                >
                  {t.calcTitle}
                </h2>
                <p
                  className="mb-6"
                  style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}
                >
                  {t.calcSubtitle}
                </p>

                <div
                  className="text-[11px] font-semibold mb-2"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}
                >
                  {t.calcVolumeLabel}
                </div>
                <div
                  className="grid grid-cols-3 gap-2.5 mb-4"
                  role="group"
                  aria-label={t.calcVolumeLabel}
                >
                  {(["50m", "500m", "5b"] as VolumeTierId[]).map((tierId) => {
                    const tierObj = t.calcTiers[tierId];
                    const active = volumeTier === tierId;
                    return (
                      <button
                        key={tierId}
                        type="button"
                        onClick={() => setVolumeTier(tierId)}
                        aria-pressed={active}
                        className="cursor-pointer p-3 text-left transition-colors"
                        style={{
                          borderRadius: "var(--radius-button)",
                          backgroundColor: active
                            ? "var(--color-accent-muted)"
                            : "var(--color-bg)",
                          border: active
                            ? "1px solid rgba(56, 189, 248, 0.5)"
                            : "1px solid var(--color-border)",
                        }}
                      >
                        <div
                          className="text-base sm:text-lg font-bold"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: active ? "var(--color-accent)" : "var(--color-text)",
                          }}
                        >
                          {tierObj.label}
                        </div>
                        <div
                          className="text-[11px]"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          {tierObj.badge}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setExtendedRetention((prev) => !prev)}
                  aria-pressed={extendedRetention}
                  className="cursor-pointer inline-flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium transition-colors"
                  style={{
                    fontFamily: "var(--font-mono)",
                    borderRadius: "var(--radius-button)",
                    backgroundColor: extendedRetention
                      ? "rgba(52, 211, 153, 0.14)"
                      : "var(--color-bg)",
                    color: extendedRetention ? "var(--color-ok)" : "var(--color-text-muted)",
                    border: extendedRetention
                      ? "1px solid rgba(52, 211, 153, 0.4)"
                      : "1px solid var(--color-border)",
                  }}
                >
                  <Database className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.calcExtendedToggle}</span>
                </button>
              </div>

              <div
                className="lg:col-span-6 p-6 space-y-5"
                style={{
                  backgroundColor: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "12px",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/[0.08]">
                  <span
                    className="text-xs font-semibold"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}
                  >
                    {t.calcMonthlyCostLabel}
                  </span>
                  <div
                    className="text-3xl sm:text-4xl font-semibold"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontVariantNumeric: "tabular-nums",
                      color: "var(--color-text)",
                    }}
                  >
                    ${calcCost.toLocaleString()}
                    <span
                      className="text-sm font-normal ml-1"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {t.calcPerMonth}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div
                    className="p-3.5 rounded-lg"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <div
                      className="text-[11px] mb-1"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {t.calcHotRetentionLabel}
                    </div>
                    <div
                      className="text-lg font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent)",
                      }}
                    >
                      {calcHotDays} {activeCalcTier.daysSuffix}
                    </div>
                  </div>

                  <div
                    className="p-3.5 rounded-lg"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <div
                      className="text-[11px] mb-1"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {t.calcArchiveRetentionLabel}
                    </div>
                    <div
                      className="text-lg font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-ok)",
                      }}
                    >
                      {activeCalcTier.archiveDays} {activeCalcTier.daysSuffix}
                    </div>
                  </div>

                  <div
                    className="p-3.5 rounded-lg"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <div
                      className="text-[11px] mb-1"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {t.calcRateLabel}
                    </div>
                    <div
                      className="text-lg font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-text)",
                      }}
                    >
                      {activeCalcTier.perMillion}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 6: Global Edge Ingestion Node Latency Matrix */}
      <section
        id="edge"
        style={{
          padding: "var(--space-section) 1.25rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p
                className="text-xs font-semibold mb-2"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
              >
                {t.edgeEyebrow}
              </p>
              <h2
                className="mb-2.5"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "var(--tracking-tight)",
                  lineHeight: 1.12,
                }}
              >
                {t.edgeTitle}
              </h2>
              <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
                {t.edgeSubtitle}
              </p>
            </div>

            <div
              className="px-4 py-2.5 text-xs shrink-0"
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
              }}
            >
              <div className="text-[10px] mb-0.5" style={{ color: "var(--color-text-muted)" }}>
                {t.edgeEndpointLabel}
              </div>
              <div style={{ color: "var(--color-accent)" }}>
                https:{"//"}{selectedPop}.ingest.kinetix.dev/v1/traces
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.edgeNodes.map((node, idx) => {
            const active = selectedPop === node.code;
            return (
              <Reveal key={node.code} delay={idx * 55}>
                <button
                  type="button"
                  onClick={() => setSelectedPop(node.code)}
                  aria-pressed={active}
                  className="dps-card-hover w-full text-left cursor-pointer p-5"
                  style={{
                    backgroundColor: active
                      ? "var(--color-surface-elevated)"
                      : "var(--color-surface)",
                    border: active
                      ? "1px solid rgba(56, 189, 248, 0.45)"
                      : "1px solid var(--color-border)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-flex items-center gap-2 text-sm font-semibold"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "var(--color-ok)" }}
                        aria-hidden="true"
                      />
                      <span>{node.code}</span>
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {node.rtt}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className="inline-flex items-center gap-1.5" style={{ color: "var(--color-text-muted)" }}>
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      {node.city}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}>
                      {t.edgeLossLabel}: {node.loss}
                    </span>
                  </div>

                  <div
                    className="w-full h-1.5 rounded-full overflow-hidden"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${node.loadPct}%`,
                        backgroundColor: active
                          ? "var(--color-accent)"
                          : "var(--color-ok)",
                      }}
                    />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* SECTION 7: Focused Deploy Conversion Strip */}
      <section
        id="deploy"
        style={{
          padding: "clamp(3.5rem, 6.5vw, 5.5rem) 1.25rem",
          textAlign: "center",
          borderTop: "1px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
        }}
      >
        <Reveal>
          <div style={{ maxWidth: "42rem", margin: "0 auto" }}>
            <p
              className="text-xs font-semibold mb-3"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
            >
              {t.closingEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "var(--tracking-tight)",
                lineHeight: 1.12,
                marginBottom: "0.9rem",
              }}
            >
              {t.closingTitle}
            </h2>
            <p
              className="mb-7"
              style={{
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
              }}
            >
              {t.closingDesc}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#sdk"
                className="inline-flex items-center gap-2 text-sm font-semibold"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-on-accent)",
                  borderRadius: "var(--radius-button)",
                  padding: "12px 24px",
                }}
              >
                {t.closingCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="cursor-pointer inline-flex items-center gap-2 text-sm font-medium"
                style={{
                  fontFamily: "var(--font-mono)",
                  backgroundColor: "var(--color-bg)",
                  color: "var(--color-text)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-button)",
                  padding: "12px 20px",
                }}
              >
                <Command className="w-4 h-4" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                {t.closingSecondaryCta}
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 8: Multi-Column Obsidian Developer Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          backgroundColor: "var(--color-bg)",
          padding: "3.25rem 1.25rem 2.25rem",
        }}
      >
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <div className="sm:col-span-2 lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-semibold text-sm tracking-tight mb-3">
                <Zap
                  className="w-4 h-4"
                  style={{ color: "var(--color-accent)" }}
                  aria-hidden="true"
                />
                <span>KINETIX 2.4</span>
              </div>
              <p
                className="text-sm leading-relaxed mb-4 max-w-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                {t.footerDesc}
              </p>
              <span
                className="inline-flex items-center gap-2 text-xs font-medium"
                style={{ color: "var(--color-ok)", fontFamily: "var(--font-mono)" }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--color-ok)" }}
                  aria-hidden="true"
                />
                {t.footerStatus}
              </span>
            </div>

            {t.footerColumns.map((col, idx) => (
              <div
                key={col.heading}
                className={idx === 2 ? "sm:col-span-2 lg:col-span-3" : "lg:col-span-2"}
              >
                <h3
                  className="text-xs font-semibold uppercase tracking-wider mb-3"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-text)" }}
                >
                  {col.heading}
                </h3>
                <ul className="space-y-2 text-sm" style={{ color: "var(--color-text-muted)" }}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="hover:text-white transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
            style={{ color: "var(--color-text-muted)" }}
          >
            <span>{t.footer}</span>
            <span style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}>
              RELEASE 2.4 · ZERO-SAMPLING
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
