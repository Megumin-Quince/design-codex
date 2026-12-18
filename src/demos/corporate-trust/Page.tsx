"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  GitBranch,
  Globe2,
  KeyRound,
  Lock,
  Play,
  Shield,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { Reveal, useHeroIntro, useScrollProgress } from "../_shared/motion";
import {
  CORPORATE_COPY,
  type CaseStudyId,
  type CorridorKey,
  type GuardrailId,
  type GuardrailOutcome,
  type RoutingMode,
} from "./copy";

type ClearingStage = "idle" | "policy" | "fx" | "settled";

export default function CorporateTrustDemo({ lang = "en" }: { lang?: Locale }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const heroReady = useHeroIntro();
  const scrollProgress = useScrollProgress(pageRef);

  const [corridor, setCorridor] = useState<CorridorKey>("usd");
  const [simStage, setSimStage] = useState<ClearingStage>("idle");
  const [clearedBatches, setClearedBatches] = useState(0);
  const [flashTick, setFlashTick] = useState(0);

  const [routingMode, setRoutingMode] = useState<RoutingMode>("primary");
  const [guardrailId, setGuardrailId] = useState<GuardrailId>("dual-sig");
  const [guardrailOutcome, setGuardrailOutcome] = useState<GuardrailOutcome>("compliant");
  const [caseId, setCaseId] = useState<CaseStudyId>("marketplace");

  const t = pickLocalized(CORPORATE_COPY, lang);
  const currentCorridor = t.corridors[corridor];
  const activeRouting = t.routingModes[routingMode];
  const activeGuardrail =
    t.guardrails.find((g) => g.id === guardrailId) ?? t.guardrails[0];
  const activePayload =
    guardrailOutcome === "compliant"
      ? activeGuardrail.compliantPayload
      : activeGuardrail.blockedPayload;
  const activeCase =
    t.caseStudies.find((c) => c.id === caseId) ?? t.caseStudies[0];

  const clearScheduledTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, []);

  const handleSimulateBatch = () => {
    clearScheduledTimers();
    setSimStage("policy");

    const t1 = window.setTimeout(() => {
      setSimStage("fx");
    }, 440);

    const t2 = window.setTimeout(() => {
      setSimStage("settled");
      setClearedBatches((prev) => prev + 1);
      setFlashTick((prev) => prev + 1);
    }, 900);

    timersRef.current = [t1, t2];
  };

  const isSimulating = simStage === "policy" || simStage === "fx";
  const stageIndex =
    simStage === "policy"
      ? 0
      : simStage === "fx"
        ? 1
        : simStage === "settled"
          ? 2
          : -1;

  const ledgerRows =
    clearedBatches > 0
      ? [
          {
            route: `${currentCorridor.batchRoute} · #409${clearedBatches}`,
            rail: currentCorridor.batchRail,
            amount: currentCorridor.batchClearedAmount,
            status: t.settledBadge,
            isFresh: true,
          },
          ...currentCorridor.rows.map((r) => ({ ...r, isFresh: false })),
        ]
      : currentCorridor.rows.map((r) => ({ ...r, isFresh: false }));

  return (
    <div
      ref={pageRef}
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        overflowX: "clip",
      }}
    >
      <style>{`
        .ct-btn-transition {
          transition: background-color var(--duration-fast) var(--ease-standard),
            border-color var(--duration-fast) var(--ease-standard),
            color var(--duration-fast) var(--ease-standard),
            transform var(--duration-fast) var(--ease-standard);
        }
        .ct-hero-enter {
          transition: opacity 520ms var(--ease-standard),
            transform 520ms var(--ease-standard);
        }
        @keyframes ct-row-flash {
          0% { background-color: #D1FAE5; }
          60% { background-color: #ECFDF5; }
          100% { background-color: #F8FAFC; }
        }
        .ct-row-flash {
          animation: ct-row-flash 1200ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        @keyframes ct-flow-dash {
          from { stroke-dashoffset: 48; }
          to { stroke-dashoffset: 0; }
        }
        .ct-flow-line {
          stroke-dasharray: 8 8;
          animation: ct-flow-dash 1.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .ct-row-flash,
          .ct-flow-line {
            animation: none !important;
          }
          .ct-hero-enter,
          .ct-btn-transition {
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>

      {/* SECTION 1A: Sticky Enterprise Header */}
      <header
        style={{
          borderBottom: "1px solid var(--color-border)",
          backgroundColor: "rgba(255,255,255,0.94)",
          backdropFilter: "blur(10px)",
          position: "sticky",
          top: 0,
          zIndex: 40,
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.25rem",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div className="flex items-center gap-8 min-w-0">
            <a
              href="#hero"
              className="inline-flex items-center gap-2.5 font-semibold text-base tracking-tight shrink-0"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span
                style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "6px",
                  backgroundColor: "var(--color-accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-hidden="true"
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "2px",
                    backgroundColor: "#FFFFFF",
                  }}
                />
              </span>
              <span>Meridian Treasury</span>
            </a>

            <nav
              aria-label={t.navAriaLabel}
              className="hidden md:flex items-center gap-6 text-sm font-medium"
              style={{ color: "var(--color-text-muted)" }}
            >
              <a href="#hero" className="hover:text-[#0F172A] transition-colors">
                {t.nav[0]}
              </a>
              <a href="#routing" className="hover:text-[#0F172A] transition-colors">
                {t.nav[1]}
              </a>
              <a href="#guardrails" className="hover:text-[#0F172A] transition-colors">
                {t.nav[2]}
              </a>
              <a href="#cases" className="hover:text-[#0F172A] transition-colors">
                {t.nav[3]}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#closing"
              className="hidden sm:inline-block text-sm font-medium px-3 py-1.5"
              style={{ color: "var(--color-text-muted)" }}
            >
              {t.signIn}
            </a>
            <a
              href="#closing"
              className="ct-btn-transition"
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

        {/* Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          style={{
            height: "2px",
            width: "100%",
            backgroundColor: "var(--color-surface-subtle)",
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

      {/* SECTION 1B: Asymmetric Hero + Live Animated Settlement Ledger */}
      <section
        id="hero"
        style={{
          padding: "clamp(2.75rem, 5.5vw, 5rem) 1.25rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Institutional Hero Copy */}
          <div
            className="lg:col-span-6 ct-hero-enter"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
            }}
          >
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
                marginBottom: "1.85rem",
                maxWidth: "52ch",
              }}
            >
              {t.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href="#closing"
                className="ct-btn-transition inline-flex items-center gap-1.5"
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
                className="ct-btn-transition"
                style={{
                  border: "1px solid var(--color-border-strong)",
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
              className="flex items-center gap-2 text-xs font-medium"
              style={{ color: "var(--color-text-muted)" }}
            >
              <Shield className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
              <span>{t.assurance}</span>
            </p>
          </div>

          {/* Right Live Animated Settlement Ledger */}
          <div
            className="lg:col-span-6 ct-hero-enter"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
              transitionDelay: "90ms",
            }}
          >
            <div
              style={{
                backgroundColor: "var(--color-bg)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
                boxShadow: "var(--shadow-widget)",
                overflow: "hidden",
              }}
            >
              {/* Ledger Top Bar + Corridor Selector */}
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
                    color: "var(--color-text)",
                  }}
                >
                  {t.widgetHeader}
                </span>
                <div
                  className="flex flex-wrap items-center gap-1"
                  role="group"
                  aria-label={t.corridorAriaLabel}
                >
                  {(Object.keys(t.corridors) as CorridorKey[]).map((key) => {
                    const active = corridor === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCorridor(key)}
                        aria-pressed={active}
                        className="ct-btn-transition cursor-pointer px-2.5 py-1 text-xs font-medium"
                        style={{
                          borderRadius: "var(--radius-badge)",
                          backgroundColor: active ? "var(--color-accent)" : "transparent",
                          color: active ? "var(--color-on-accent)" : "var(--color-text-muted)",
                        }}
                      >
                        {t.corridors[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clearing Batch Action + 3-Step Pipeline */}
              <div
                className="px-5 py-3.5"
                style={{
                  backgroundColor: "#F8FAFC",
                  borderBottom: "1px solid var(--color-border)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <button
                    type="button"
                    onClick={handleSimulateBatch}
                    disabled={isSimulating}
                    className="ct-btn-transition cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold disabled:opacity-70"
                    style={{
                      backgroundColor: isSimulating
                        ? "var(--color-surface-navy)"
                        : "var(--color-accent)",
                      color: "#FFFFFF",
                      borderRadius: "var(--radius-button)",
                      padding: "7px 12px",
                    }}
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    {isSimulating ? t.simulatingCta : t.simulateCta}
                  </button>

                  {clearedBatches > 0 && (
                    <span
                      className="text-xs font-semibold px-2.5 py-1"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "var(--color-success-soft)",
                        color: "#065F46",
                        borderRadius: "var(--radius-badge)",
                      }}
                    >
                      {t.batchCounterPrefix}
                      {4090 + clearedBatches}
                    </span>
                  )}
                </div>

                {/* 3-Step Pipeline Bar */}
                <div className="grid grid-cols-3 gap-2">
                  {t.pipelineSteps.map((stepLabel, idx) => {
                    const isCompleted =
                      simStage === "settled" || (stageIndex >= idx && stageIndex !== -1);
                    const isCurrent = stageIndex === idx;
                    return (
                      <div
                        key={stepLabel}
                        className="px-2.5 py-1.5 text-[11px] font-medium flex items-center gap-1.5 transition-colors"
                        style={{
                          fontFamily: "var(--font-mono)",
                          borderRadius: "var(--radius-badge)",
                          border: isCurrent
                            ? "1px solid var(--color-accent)"
                            : isCompleted
                              ? "1px solid #A7F3D0"
                              : "1px solid var(--color-border)",
                          backgroundColor: isCurrent
                            ? "var(--color-accent-soft)"
                            : isCompleted
                              ? "var(--color-success-soft)"
                              : "#FFFFFF",
                          color: isCurrent
                            ? "#1E40AF"
                            : isCompleted
                              ? "#065F46"
                              : "var(--color-text-muted)",
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: isCurrent
                              ? "var(--color-accent)"
                              : isCompleted
                                ? "var(--color-success)"
                                : "#CBD5E1",
                          }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{stepLabel}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Ledger Stats + Rows */}
              <div className="p-5">
                <div
                  className="grid grid-cols-2 gap-4 pb-4 mb-3"
                  style={{ borderBottom: "1px solid var(--color-border)" }}
                >
                  <div>
                    <p className="text-xs font-medium" style={{ color: "var(--color-text-muted)" }}>
                      {t.volumeLabel}
                    </p>
                    <p
                      className="text-xl font-semibold mt-0.5"
                      style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}
                    >
                      {currentCorridor.volume}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium" style={{ color: "var(--color-text-muted)" }}>
                      {t.latencyLabel}
                    </p>
                    <p
                      className="text-xl font-semibold mt-0.5"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontVariantNumeric: "tabular-nums",
                        color: "#047857",
                      }}
                    >
                      {currentCorridor.latency}
                    </p>
                  </div>
                </div>

                <div className="divide-y" style={{ borderColor: "var(--color-border)" }}>
                  {ledgerRows.map((row) => (
                    <div
                      key={row.isFresh ? `fresh-${flashTick}-${row.route}` : row.route}
                      className={`py-3 px-2 -mx-2 rounded flex items-center justify-between gap-3 text-sm ${
                        row.isFresh ? "ct-row-flash" : ""
                      }`}
                      style={{
                        borderColor: "var(--color-border)",
                        backgroundColor: row.isFresh ? "var(--color-surface)" : "transparent",
                      }}
                    >
                      <div className="min-w-0">
                        <p className="font-medium truncate">{row.route}</p>
                        <p className="text-xs truncate" style={{ color: "var(--color-text-muted)" }}>
                          {row.rail}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p
                          className="font-semibold"
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {row.amount}
                        </p>
                        <span
                          className="inline-flex items-center gap-1 text-xs font-medium"
                          style={{ color: "#047857" }}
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

      {/* SECTION 2: Authority Scale Metrics Strip */}
      <section
        style={{
          backgroundColor: "var(--color-surface)",
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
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
                    fontVariantNumeric: "tabular-nums",
                    fontSize: "clamp(1.5rem, 2.5vw, 2.15rem)",
                    fontWeight: 650,
                    letterSpacing: "-0.02em",
                    color: "var(--color-text)",
                  }}
                >
                  {metric.value}
                </p>
                <p
                  className="mt-1.5 text-sm font-medium"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SECTION 3: Interactive Multi-Rail Routing & Automated Failover Topology */}
      <section
        id="routing"
        style={{
          padding: "var(--space-section) 1.25rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "var(--color-accent)",
                  marginBottom: "0.5rem",
                }}
              >
                {t.routingEyebrow}
              </p>
              <h2
                className="mb-2.5"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 650,
                  letterSpacing: "var(--tracking-tight)",
                  lineHeight: 1.15,
                }}
              >
                {t.routingTitle}
              </h2>
              <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
                {t.routingSubtitle}
              </p>
            </div>

            <div
              className="inline-flex flex-wrap p-1 gap-1 self-start"
              role="group"
              aria-label={t.routingEyebrow}
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
              }}
            >
              {(["primary", "failover"] as RoutingMode[]).map((mode) => {
                const active = routingMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setRoutingMode(mode)}
                    aria-pressed={active}
                    className="ct-btn-transition cursor-pointer px-3.5 py-2 text-xs font-semibold"
                    style={{
                      borderRadius: "6px",
                      backgroundColor: active
                        ? mode === "failover"
                          ? "var(--color-surface-navy)"
                          : "var(--color-accent)"
                        : "transparent",
                      color: active ? "#FFFFFF" : "var(--color-text-muted)",
                    }}
                  >
                    {t.routingModes[mode].label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
              overflow: "hidden",
            }}
          >
            {/* Telemetry Status Header */}
            <div
              className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
              style={{
                backgroundColor: "var(--color-bg)",
                borderBottom: "1px solid var(--color-border)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <GitBranch
                  className="w-4 h-4 shrink-0"
                  style={{
                    color:
                      routingMode === "failover" ? "#B45309" : "var(--color-accent)",
                  }}
                  aria-hidden="true"
                />
                <span
                  className="text-xs font-semibold"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {activeRouting.statusBadge}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className="px-2.5 py-1 font-medium"
                  style={{
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "var(--color-accent-soft)",
                    color: "#1E40AF",
                    borderRadius: "var(--radius-badge)",
                  }}
                >
                  {activeRouting.activeLatency}
                </span>
                <span
                  className="px-2.5 py-1 font-medium"
                  style={{
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "var(--color-success-soft)",
                    color: "#065F46",
                    borderRadius: "var(--radius-badge)",
                  }}
                >
                  {activeRouting.idempotencyBadge}
                </span>
              </div>
            </div>

            {/* Interactive SVG Multi-Rail Topology */}
            <div className="p-5 sm:p-8">
              <div className="w-full overflow-x-auto pb-2">
                <svg
                  viewBox="0 0 880 210"
                  className="w-full min-w-[540px] h-auto"
                  role="img"
                  aria-label={activeRouting.activePathLabel}
                >
                  {/* Base Structural Grid Lines */}
                  <line x1="110" y1="74" x2="770" y2="74" stroke="#E2E8F0" strokeWidth="4" />

                  {/* Primary Active Links: NYC -> LDN and FRA -> SGP always active */}
                  <line x1="110" y1="74" x2="330" y2="74" stroke="#2563EB" strokeWidth="3" />
                  <line
                    x1="110"
                    y1="74"
                    x2="330"
                    y2="74"
                    stroke="#60A5FA"
                    strokeWidth="3"
                    className="ct-flow-line"
                  />

                  <line x1="550" y1="74" x2="770" y2="74" stroke="#2563EB" strokeWidth="3" />
                  <line
                    x1="550"
                    y1="74"
                    x2="770"
                    y2="74"
                    stroke="#60A5FA"
                    strokeWidth="3"
                    className="ct-flow-line"
                  />

                  {/* LDN -> FRA Link: Direct in primary, Bypassed in failover */}
                  {routingMode === "primary" ? (
                    <>
                      <line x1="330" y1="74" x2="550" y2="74" stroke="#059669" strokeWidth="3.5" />
                      <line
                        x1="330"
                        y1="74"
                        x2="550"
                        y2="74"
                        stroke="#6EE7B7"
                        strokeWidth="3"
                        className="ct-flow-line"
                      />
                    </>
                  ) : (
                    <>
                      <line
                        x1="330"
                        y1="74"
                        x2="550"
                        y2="74"
                        stroke="#CBD5E1"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                      />
                      <rect
                        x="375"
                        y="36"
                        width="130"
                        height="24"
                        rx="6"
                        fill="#FEF3C7"
                        stroke="#F59E0B"
                        strokeWidth="1"
                      />
                      <text
                        x="440"
                        y="52"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fill="#92400E"
                        fontFamily="monospace"
                      >
                        {t.routingBypassLabel}
                      </text>
                    </>
                  )}

                  {/* Correspondent Reroute Arc: LDN -> ZRH -> FRA */}
                  <path
                    d="M 330 74 Q 440 184 550 74"
                    fill="none"
                    stroke={routingMode === "failover" ? "#2563EB" : "#E2E8F0"}
                    strokeWidth={routingMode === "failover" ? "3.5" : "2"}
                  />
                  {routingMode === "failover" && (
                    <path
                      d="M 330 74 Q 440 184 550 74"
                      fill="none"
                      stroke="#93C5FD"
                      strokeWidth="3"
                      className="ct-flow-line"
                    />
                  )}

                  {/* ZRH Correspondent Bridge Node */}
                  <g transform="translate(440, 146)">
                    <rect
                      x="-54"
                      y="-18"
                      width="108"
                      height="36"
                      rx="8"
                      fill={routingMode === "failover" ? "#0F172A" : "#FFFFFF"}
                      stroke={routingMode === "failover" ? "#2563EB" : "#CBD5E1"}
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="-1"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={routingMode === "failover" ? "#FFFFFF" : "#475569"}
                      fontFamily="monospace"
                    >
                      ZRH BRIDGE
                    </text>
                    <text
                      x="0"
                      y="12"
                      textAnchor="middle"
                      fontSize="9"
                      fill={routingMode === "failover" ? "#93C5FD" : "#64748B"}
                      fontFamily="monospace"
                    >
                      SIC / SWIFT
                    </text>
                  </g>

                  {/* 4 Primary Clearing Nodes: NYC -> LDN -> FRA -> SGP */}
                  {t.routingNodes.map((node, idx) => {
                    const x = 110 + idx * 220;
                    const activeAccent =
                      routingMode === "failover" && (node.code === "LDN" || node.code === "FRA")
                        ? "#0F172A"
                        : "#2563EB";
                    return (
                      <g key={node.code} transform={`translate(${x}, 74)`}>
                        <rect
                          x="-58"
                          y="-26"
                          width="116"
                          height="52"
                          rx="10"
                          fill="#FFFFFF"
                          stroke={activeAccent}
                          strokeWidth="2"
                        />
                        <circle cx="-38" cy="-8" r="4" fill="#059669" />
                        <text
                          x="-28"
                          y="-4"
                          fontSize="13"
                          fontWeight="700"
                          fill="#0F172A"
                          fontFamily="monospace"
                        >
                          {node.code}
                        </text>
                        <text
                          x="0"
                          y="14"
                          textAnchor="middle"
                          fontSize="11"
                          fill="#475569"
                          fontFamily="sans-serif"
                        >
                          {node.city}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <p
                className="text-sm font-medium mt-3 mb-5"
                style={{ color: "var(--color-text-muted)" }}
              >
                {activeRouting.summary}
              </p>

              {/* 4 Clearing Node Detail Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {t.routingNodes.map((node) => {
                  const railName =
                    routingMode === "primary" ? node.primaryRail : node.failoverRail;
                  const nodeLatency =
                    routingMode === "primary" ? node.primaryMs : node.failoverMs;
                  return (
                    <div
                      key={node.code}
                      className="p-4"
                      style={{
                        backgroundColor: "var(--color-bg)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-button)",
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className="text-sm font-bold"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {node.code} · {node.city}
                        </span>
                        <span
                          className="text-xs font-semibold"
                          style={{ fontFamily: "var(--font-mono)", color: "#047857" }}
                        >
                          {nodeLatency}
                        </span>
                      </div>
                      <div className="text-xs font-medium mb-2" style={{ color: "var(--color-text-muted)" }}>
                        {railName}
                      </div>
                      <span
                        className="inline-block px-2 py-0.5 text-[10px] font-semibold"
                        style={{
                          fontFamily: "var(--font-mono)",
                          backgroundColor:
                            routingMode === "primary"
                              ? "var(--color-accent-soft)"
                              : "var(--color-surface-subtle)",
                          color:
                            routingMode === "primary" ? "#1E40AF" : "var(--color-text)",
                          borderRadius: "4px",
                        }}
                      >
                        {routingMode === "primary"
                          ? t.routingNodePrimaryTag
                          : t.routingNodeFailoverTag}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 4: Interactive Declarative Policy Guardrail Sandbox */}
      <section
        id="guardrails"
        style={{
          backgroundColor: "var(--color-surface)",
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <Reveal>
            <div className="max-w-2xl mb-8">
              <p
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "var(--color-accent)",
                  marginBottom: "0.5rem",
                }}
              >
                {t.guardrailEyebrow}
              </p>
              <h2
                className="mb-2.5"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 650,
                  letterSpacing: "var(--tracking-tight)",
                  lineHeight: 1.15,
                }}
              >
                {t.guardrailTitle}
              </h2>
              <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
                {t.guardrailSubtitle}
              </p>
            </div>
          </Reveal>

          {/* Rule Switcher Tabs */}
          <div
            className="flex flex-wrap gap-2 mb-6"
            role="group"
            aria-label={t.guardrailEyebrow}
          >
            {t.guardrails.map((rule) => {
              const active = guardrailId === rule.id;
              return (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => setGuardrailId(rule.id)}
                  aria-pressed={active}
                  className="ct-btn-transition cursor-pointer px-4 py-2 text-xs sm:text-sm font-semibold"
                  style={{
                    borderRadius: "var(--radius-button)",
                    backgroundColor: active ? "var(--color-accent)" : "var(--color-bg)",
                    color: active ? "#FFFFFF" : "var(--color-text)",
                    border: active
                      ? "1px solid var(--color-accent)"
                      : "1px solid var(--color-border)",
                  }}
                >
                  {rule.tab}
                </button>
              );
            })}
          </div>

          <Reveal delay={70}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Declarative Policy Code Block */}
              <div
                className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between"
                style={{
                  backgroundColor: "var(--color-surface-navy)",
                  color: "#F8FAFC",
                  borderRadius: "var(--radius-card)",
                  border: "1px solid #1E293B",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
                    <span
                      className="text-xs font-medium"
                      style={{ fontFamily: "var(--font-mono)", color: "#93C5FD" }}
                    >
                      {activeGuardrail.ruleCodeTitle}
                    </span>
                    <span
                      className="text-[11px] px-2 py-0.5 rounded"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "rgba(37, 99, 235, 0.25)",
                        color: "#BFDBFE",
                      }}
                    >
                      TypeScript
                    </span>
                  </div>

                  <pre
                    className="text-xs sm:text-sm leading-relaxed overflow-x-auto"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {activeGuardrail.codeLines.map((line, i) => (
                      <div key={line} className="flex gap-4">
                        <span className="select-none text-slate-500">{i + 1}</span>
                        <span className="text-slate-100">{line}</span>
                      </div>
                    ))}
                  </pre>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setGuardrailOutcome("compliant")}
                    aria-pressed={guardrailOutcome === "compliant"}
                    className="ct-btn-transition cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold"
                    style={{
                      borderRadius: "var(--radius-button)",
                      backgroundColor:
                        guardrailOutcome === "compliant" ? "#059669" : "#1E293B",
                      color: "#FFFFFF",
                      border:
                        guardrailOutcome === "compliant"
                          ? "1px solid #34D399"
                          : "1px solid #334155",
                    }}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.testCompliantCta}
                  </button>

                  <button
                    type="button"
                    onClick={() => setGuardrailOutcome("blocked")}
                    aria-pressed={guardrailOutcome === "blocked"}
                    className="ct-btn-transition cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold"
                    style={{
                      borderRadius: "var(--radius-button)",
                      backgroundColor:
                        guardrailOutcome === "blocked" ? "#DC2626" : "#1E293B",
                      color: "#FFFFFF",
                      border:
                        guardrailOutcome === "blocked"
                          ? "1px solid #F87171"
                          : "1px solid #334155",
                    }}
                  >
                    <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.testBlockedCta}
                  </button>
                </div>
              </div>

              {/* Right Payload Evaluation & Verdict */}
              <div
                className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-5"
                style={{
                  backgroundColor: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200">
                    <span
                      className="text-xs font-semibold"
                      style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}
                    >
                      {t.payloadTitle}
                    </span>
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5"
                      style={{
                        borderRadius: "var(--radius-badge)",
                        backgroundColor:
                          guardrailOutcome === "compliant"
                            ? "var(--color-success-soft)"
                            : "#FEF2F2",
                        color: guardrailOutcome === "compliant" ? "#065F46" : "#991B1B",
                      }}
                    >
                      {activePayload.label}
                    </span>
                  </div>

                  <div className="divide-y divide-slate-200">
                    {activePayload.fields.map((field) => (
                      <div
                        key={field.key}
                        className="py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <span
                          className="font-medium"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: "var(--color-text-muted)",
                          }}
                        >
                          {field.key}
                        </span>
                        <span
                          className="font-semibold text-right"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {field.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Evaluation Verdict Banner */}
                <div
                  className="p-4"
                  style={{
                    borderRadius: "var(--radius-button)",
                    backgroundColor:
                      guardrailOutcome === "compliant"
                        ? "var(--color-success-soft)"
                        : "#FEF2F2",
                    border:
                      guardrailOutcome === "compliant"
                        ? "1px solid #A7F3D0"
                        : "1px solid #FECACA",
                    color: guardrailOutcome === "compliant" ? "#065F46" : "#991B1B",
                  }}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold mb-1">
                    {guardrailOutcome === "compliant" ? (
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{activePayload.verdictTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {activePayload.verdictDetail}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: 6-Card Core Financial Architecture & Cryptographic Audit Grid */}
      <section
        id="capabilities"
        style={{
          padding: "var(--space-section) 1.25rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <Reveal>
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
              className="mb-2.5"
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
            <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
              {t.capSubtitle}
            </p>
          </div>
        </Reveal>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{ gap: "var(--space-grid-gap)" }}
        >
          {t.capabilities.map((cap, idx) => {
            const icons = [Lock, Shield, Globe2, FileCheck2, Activity, KeyRound];
            const Icon = icons[idx % icons.length];
            return (
              <Reveal key={cap.title} delay={idx * 65}>
                <article
                  className="h-full flex flex-col justify-between"
                  style={{
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-card)",
                    padding: "1.65rem",
                    backgroundColor: "var(--color-bg)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className="inline-flex items-center justify-center w-9 h-9"
                        style={{
                          backgroundColor: "var(--color-accent-soft)",
                          color: "var(--color-accent)",
                          borderRadius: "var(--radius-badge)",
                        }}
                      >
                        <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <span
                        className="text-[11px] font-semibold px-2 py-0.5"
                        style={{
                          fontFamily: "var(--font-mono)",
                          backgroundColor: "var(--color-surface)",
                          color: "var(--color-text-muted)",
                          border: "1px solid var(--color-border)",
                          borderRadius: "4px",
                        }}
                      >
                        {cap.tag}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontSize: "var(--text-card-title)",
                        fontWeight: 600,
                        marginBottom: "0.55rem",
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
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: Enterprise Case Study Switcher */}
      <section
        id="cases"
        style={{
          backgroundColor: "var(--color-surface)",
          borderTop: "1px solid var(--color-border)",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
              <div className="max-w-2xl">
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "var(--color-accent)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {t.caseEyebrow}
                </p>
                <h2
                  className="mb-2.5"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-section)",
                    fontWeight: 650,
                    letterSpacing: "var(--tracking-tight)",
                    lineHeight: 1.15,
                  }}
                >
                  {t.caseTitle}
                </h2>
                <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
                  {t.caseSubtitle}
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t.caseEyebrow}
              >
                {t.caseStudies.map((cs) => {
                  const active = caseId === cs.id;
                  return (
                    <button
                      key={cs.id}
                      type="button"
                      onClick={() => setCaseId(cs.id)}
                      aria-pressed={active}
                      className="ct-btn-transition cursor-pointer px-4 py-2 text-xs sm:text-sm font-semibold"
                      style={{
                        borderRadius: "var(--radius-button)",
                        backgroundColor: active ? "var(--color-accent)" : "var(--color-bg)",
                        color: active ? "#FFFFFF" : "var(--color-text)",
                        border: active
                          ? "1px solid var(--color-accent)"
                          : "1px solid var(--color-border)",
                      }}
                    >
                      {cs.tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div
              className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
              style={{
                backgroundColor: "var(--color-bg)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
                boxShadow: "var(--shadow-widget)",
              }}
            >
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="text-sm font-semibold">{activeCase.company}</span>
                    <span
                      className="text-xs px-2.5 py-0.5 font-medium"
                      style={{
                        backgroundColor: "var(--color-surface)",
                        color: "var(--color-text-muted)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-badge)",
                      }}
                    >
                      {activeCase.sector}
                    </span>
                  </div>
                  <h3
                    className="text-2xl font-semibold tracking-tight mb-3"
                    style={{ fontFamily: "var(--font-display)", lineHeight: 1.2 }}
                  >
                    {activeCase.headline}
                  </h3>
                  <p
                    className="text-sm sm:text-base leading-relaxed"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {activeCase.summary}
                  </p>
                </div>

                <blockquote
                  className="pl-4 border-l-2"
                  style={{ borderColor: "var(--color-accent)" }}
                >
                  <p className="text-sm sm:text-base font-medium mb-1.5">
                    “{activeCase.quote}”
                  </p>
                  <footer
                    className="text-xs font-medium"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {activeCase.authorRole}
                  </footer>
                </blockquote>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center gap-3.5">
                {activeCase.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="p-4 flex items-center justify-between gap-4"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-button)",
                    }}
                  >
                    <span
                      className="text-sm font-medium"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {kpi.label}
                    </span>
                    <span
                      className="text-xl sm:text-2xl font-semibold shrink-0"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontVariantNumeric: "tabular-nums",
                        color: "var(--color-accent)",
                      }}
                    >
                      {kpi.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: Dark Navy Executive Pilot Callout Band */}
      <section
        id="closing"
        style={{
          backgroundColor: "var(--color-surface-navy)",
          color: "var(--color-text-inverse)",
          padding: "clamp(3.75rem, 6.5vw, 5.25rem) 1.25rem",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
          }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7">
            <p
              className="text-xs font-semibold tracking-wider mb-3"
              style={{ fontFamily: "var(--font-mono)", color: "#93C5FD" }}
            >
              {t.closingEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "var(--tracking-tight)",
                lineHeight: 1.15,
                marginBottom: "0.9rem",
              }}
            >
              {t.closingTitle}
            </h2>
            <p
              className="mb-6 max-w-xl"
              style={{ color: "#CBD5E1", lineHeight: "var(--leading-body)" }}
            >
              {t.closingDesc}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#hero"
                className="ct-btn-transition inline-flex items-center gap-2 text-sm font-semibold"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-on-accent)",
                  borderRadius: "var(--radius-button)",
                  padding: "12px 22px",
                }}
              >
                {t.closingCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#guardrails"
                className="ct-btn-transition text-sm font-medium"
                style={{
                  border: "1px solid #334155",
                  color: "#F8FAFC",
                  borderRadius: "var(--radius-button)",
                  padding: "12px 20px",
                }}
              >
                {t.closingSecondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            {t.closingMilestones.map((step) => (
              <div
                key={step.day}
                className="p-4 flex items-center justify-between gap-4"
                style={{
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "var(--radius-button)",
                }}
              >
                <span
                  className="text-xs font-semibold px-2.5 py-1 shrink-0"
                  style={{
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "rgba(37, 99, 235, 0.28)",
                    color: "#BFDBFE",
                    borderRadius: "4px",
                  }}
                >
                  {step.day}
                </span>
                <span className="text-sm font-medium text-slate-100 text-right">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Multi-Column Enterprise Compliance & Docs Footer */}
      <footer
        style={{
          backgroundColor: "var(--color-surface)",
          borderTop: "1px solid var(--color-border)",
          padding: "3.25rem 1.25rem 2.25rem",
        }}
      >
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-200">
            <div className="sm:col-span-2 lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 font-semibold text-base tracking-tight mb-3">
                <span
                  style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "4px",
                    backgroundColor: "var(--color-accent)",
                    display: "inline-block",
                  }}
                  aria-hidden="true"
                />
                Meridian Treasury
              </div>
              <p
                className="text-sm leading-relaxed mb-4 max-w-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                {t.footerBrandDesc}
              </p>
              <p
                className="text-xs font-semibold"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-text)" }}
              >
                {t.footerCredentials}
              </p>
            </div>

            {t.footerColumns.map((col, idx) => (
              <div
                key={col.heading}
                className={idx === 2 ? "sm:col-span-2 lg:col-span-3" : "lg:col-span-2"}
              >
                <h3
                  className="text-xs font-semibold uppercase tracking-wider mb-3"
                  style={{ color: "var(--color-text)" }}
                >
                  {col.heading}
                </h3>
                <ul className="space-y-2 text-sm" style={{ color: "var(--color-text-muted)" }}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="hover:text-[#0F172A] transition-colors">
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
            <span
              className="inline-flex items-center gap-1.5 font-medium"
              style={{ color: "#047857" }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "var(--color-success)" }}
                aria-hidden="true"
              />
              {t.footerStatus}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
