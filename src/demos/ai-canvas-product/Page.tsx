"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Command,
  FileText,
  GitBranch,
  Layers,
  Lock,
  Mic,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { Reveal, useHeroIntro, useScrollProgress } from "../_shared/motion";
import {
  AI_CANVAS_COPY,
  type BillingCycle,
  type MorphMode,
  type SlashActionId,
  type WorkflowStageId,
  type WorkspaceDocId,
} from "./copy";

const DOC_ORDER: WorkspaceDocId[] = ["spec", "synthesis", "release"];
const STAGE_ORDER: WorkflowStageId[] = ["capture", "synthesize", "ship"];
const SLASH_ORDER: SlashActionId[] = ["summarize", "extract", "cite"];

type AiPhase = "idle" | "scanning" | "revealed";

function WorkflowTransformationSchematic({
  stage,
  label,
  stageCopy,
}: {
  stage: WorkflowStageId;
  label: string;
  stageCopy: { inputLabel: string; outputLabel: string };
}) {
  const isCapture = stage === "capture";
  const isSynth = stage === "synthesize";
  const isShip = stage === "ship";

  return (
    <svg
      viewBox="0 0 460 190"
      className="w-full h-auto"
      role="img"
      aria-label={label}
    >
      <rect width="460" height="190" rx="10" fill="#FCFCFA" stroke="#E5E2DA" strokeWidth="1" />

      {/* Node 1: Capture Block */}
      <g>
        <rect
          x="22"
          y="36"
          width="112"
          height="96"
          rx="8"
          fill={isCapture ? "#FDF0ED" : "#F3F1EC"}
          stroke={isCapture ? "#DF4B2F" : "#CFC9BC"}
          strokeWidth={isCapture ? "1.6" : "1"}
          style={{ transition: "all 240ms var(--ease-tactile)" }}
        />
        {/* Voice Waveform Bars */}
        {[14, 24, 34, 20, 30, 18, 26].map((h, i) => (
          <rect
            key={`wf-${i}`}
            x={38 + i * 11}
            y={82 - h / 2}
            width="5"
            height={h}
            rx="2.5"
            fill={isCapture ? "#DF4B2F" : "#615E57"}
            opacity={isCapture ? 0.9 : 0.45}
          />
        ))}
        <text
          x="78"
          y="152"
          textAnchor="middle"
          fill="#615E57"
          fontSize="9"
          fontFamily="monospace"
        >
          01
        </text>
      </g>

      {/* Connector 1 -> 2 */}
      <line
        x1="134"
        y1="84"
        x2="174"
        y2="84"
        stroke={isSynth || isShip ? "#DF4B2F" : "#CFC9BC"}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <polygon
        points="170,80 178,84 170,88"
        fill={isSynth || isShip ? "#DF4B2F" : "#CFC9BC"}
      />

      {/* Node 2: Synthesize Block */}
      <g>
        <rect
          x="176"
          y="28"
          width="112"
          height="112"
          rx="8"
          fill={isSynth ? "#FDF0ED" : "#FFFFFF"}
          stroke={isSynth ? "#DF4B2F" : "#CFC9BC"}
          strokeWidth={isSynth ? "1.6" : "1"}
          style={{ transition: "all 240ms var(--ease-tactile)" }}
        />
        <rect
          x="192"
          y="46"
          width="80"
          height="14"
          rx="4"
          fill={isSynth ? "#DF4B2F" : "#E5E2DA"}
          opacity={isSynth ? 0.9 : 0.65}
        />
        <rect x="192" y="70" width="66" height="8" rx="3" fill="#CFC9BC" />
        <rect x="192" y="86" width="76" height="8" rx="3" fill="#CFC9BC" />
        <rect x="192" y="102" width="54" height="8" rx="3" fill="#CFC9BC" />
        <rect
          x="192"
          y="118"
          width="42"
          height="10"
          rx="5"
          fill={isSynth ? "#B8371E" : "#151513"}
          opacity={isSynth ? 1 : 0.25}
        />
        <text
          x="232"
          y="156"
          textAnchor="middle"
          fill="#615E57"
          fontSize="9"
          fontFamily="monospace"
        >
          02
        </text>
      </g>

      {/* Connector 2 -> 3 */}
      <line
        x1="288"
        y1="84"
        x2="328"
        y2="84"
        stroke={isShip ? "#16794F" : "#CFC9BC"}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <polygon
        points="324,80 332,84 324,88"
        fill={isShip ? "#16794F" : "#CFC9BC"}
      />

      {/* Node 3: Ship Checklist */}
      <g>
        <rect
          x="330"
          y="36"
          width="108"
          height="96"
          rx="8"
          fill={isShip ? "#F0F9F4" : "#F3F1EC"}
          stroke={isShip ? "#16794F" : "#CFC9BC"}
          strokeWidth={isShip ? "1.6" : "1"}
          style={{ transition: "all 240ms var(--ease-tactile)" }}
        />
        {[54, 78, 102].map((yPos, idx) => (
          <g key={`chk-${yPos}`}>
            <rect
              x="344"
              y={yPos}
              width="12"
              height="12"
              rx="3"
              fill={isShip && idx < 2 ? "#16794F" : "#FFFFFF"}
              stroke={isShip && idx < 2 ? "#16794F" : "#CFC9BC"}
            />
            <rect x="364" y={yPos + 2} width="58" height="8" rx="3" fill="#CFC9BC" />
          </g>
        ))}
        <text
          x="384"
          y="152"
          textAnchor="middle"
          fill="#615E57"
          fontSize="9"
          fontFamily="monospace"
        >
          03
        </text>
      </g>

      {/* Bottom Stage IO Caption */}
      <text x="24" y="176" fill="#615E57" fontSize="9.5" fontFamily="monospace">
        {stageCopy.inputLabel}
      </text>
      <text x="436" y="176" textAnchor="end" fill="#151513" fontSize="9.5" fontFamily="monospace">
        {stageCopy.outputLabel}
      </text>
    </svg>
  );
}

export default function AiCanvasProductDemo({ lang = "en" }: { lang?: Locale }) {
  const heroReady = useHeroIntro();
  const pipelineRef = useRef<HTMLElement>(null);
  const pipelineProgress = useScrollProgress(pipelineRef);

  const [activeDoc, setActiveDoc] = useState<WorkspaceDocId>("spec");
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({
    "spec-0": true,
    "synthesis-0": true,
    "release-0": true,
  });
  const [aiPhase, setAiPhase] = useState<AiPhase>("revealed");
  const [workflowStage, setWorkflowStage] = useState<WorkflowStageId>("capture");
  const [slashAction, setSlashAction] = useState<SlashActionId>("summarize");
  const [morphMode, setMorphMode] = useState<MorphMode>("after");
  const [billing, setBilling] = useState<BillingCycle>("annual");
  const [selectedTier, setSelectedTier] = useState<string>("pro");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scanTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (scanTimerRef.current !== null) {
        clearTimeout(scanTimerRef.current);
      }
    };
  }, []);

  const triggerSynthesis = () => {
    if (scanTimerRef.current !== null) {
      clearTimeout(scanTimerRef.current);
    }
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setAiPhase("revealed");
      return;
    }
    setAiPhase("scanning");
    scanTimerRef.current = setTimeout(() => {
      setAiPhase("revealed");
      scanTimerRef.current = null;
    }, 520);
  };

  const t = pickLocalized(AI_CANVAS_COPY, lang);
  const doc = t.docs[activeDoc];
  const activeDocIdx = DOC_ORDER.indexOf(activeDoc);

  const completedCount = doc.tasks.filter((_, idx) =>
    Boolean(completedTasks[`${activeDoc}-${idx}`])
  ).length;
  const progressPct = Math.round((completedCount / doc.tasks.length) * 100);

  const activeStageCopy = t.features[workflowStage];
  const activeSlash = t.slashActions[slashAction];

  const toggleTask = (index: number) => {
    const key = `${activeDoc}-${index}`;
    setCompletedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const bentoIcons = [Layers, Mic, FileText, Command, GitBranch, Lock];

  return (
    <div
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        overflowX: "clip",
      }}
    >
      <style>{`
        @keyframes ac-scan-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(260%); }
        }
        @keyframes ac-chip-in {
          from { opacity: 0; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .ac-hero-stagger {
          transition: opacity 620ms var(--ease-tactile), transform 620ms var(--ease-tactile);
        }
        .ac-tab-slider {
          transition: transform 240ms var(--ease-tactile);
        }
        .ac-chip-reveal {
          animation: ac-chip-in 320ms var(--ease-tactile) both;
        }
        .ac-accordion-panel {
          display: grid;
          transition: grid-template-rows 260ms var(--ease-tactile);
        }
        @media (prefers-reduced-motion: no-preference) {
          .ac-scan-bar {
            animation: ac-scan-sweep 520ms var(--ease-tactile) infinite;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ac-scan-bar,
          .ac-chip-reveal {
            animation: none !important;
          }
          .ac-hero-stagger,
          .ac-tab-slider,
          .ac-accordion-panel {
            transition: none !important;
          }
        }
      `}</style>

      {/* 1. Sticky Product Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          backgroundColor: "rgba(252, 252, 250, 0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.25rem",
            height: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div className="flex items-center gap-8 min-w-0">
            <span className="inline-flex items-center gap-2 font-semibold text-sm tracking-tight shrink-0">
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
              Noteweave
            </span>
            <nav
              aria-label={t.navAriaLabel}
              className="hidden md:flex items-center gap-6 text-xs font-medium"
              style={{ color: "var(--color-text-muted)" }}
            >
              <a href="#sandbox" className="hover:opacity-75">
                {t.navLinks[0]}
              </a>
              <a href="#workflow" className="hover:opacity-75">
                {t.navLinks[1]}
              </a>
              <a href="#commands" className="hover:opacity-75">
                {t.navLinks[2]}
              </a>
              <a href="#pricing" className="hover:opacity-75">
                {t.navLinks[3]}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#pricing"
              className="hidden sm:inline-block text-xs font-medium"
              style={{ color: "var(--color-text-muted)" }}
            >
              {t.signIn}
            </a>
            <a
              href="#pricing"
              className="text-xs font-semibold"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-on-primary)",
                borderRadius: "var(--radius-button)",
                padding: "8px 14px",
              }}
            >
              {t.getStarted}
            </a>
          </div>
        </div>
      </header>

      {/* Product Hero + Upgraded Interactive Workspace Sandbox */}
      <section
        id="sandbox"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(2.75rem, 6vw, 4.75rem) 1.25rem 3.5rem",
        }}
      >
        <div className="text-center max-w-3xl mx-auto">
          <p
            className="ac-hero-stagger"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "var(--color-accent-dark)",
              marginBottom: "0.75rem",
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,10px,0)",
            }}
          >
            {t.eyebrow}
          </p>
          <h1
            className="text-balance ac-hero-stagger"
            style={{
              fontSize: "var(--text-hero)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-display)",
              lineHeight: "var(--leading-display)",
              marginBottom: "1rem",
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
              transitionDelay: "80ms",
            }}
          >
            {t.headline}
          </h1>
          <p
            className="ac-hero-stagger"
            style={{
              fontSize: "var(--text-body-lg)",
              color: "var(--color-text-muted)",
              lineHeight: "var(--leading-body)",
              maxWidth: "54ch",
              margin: "0 auto 1.75rem",
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
              transitionDelay: "150ms",
            }}
          >
            {t.subtitle}
          </p>

          <div
            className="ac-hero-stagger flex flex-wrap items-center justify-center gap-3 mb-10"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,12px,0)",
              transitionDelay: "210ms",
            }}
          >
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 text-sm font-medium"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-on-primary)",
                borderRadius: "var(--radius-button)",
                padding: "11px 20px",
              }}
            >
              {t.primaryCta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#live-editor"
              className="text-sm font-medium"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                color: "var(--color-text)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
                padding: "11px 20px",
              }}
            >
              {t.secondaryCta}
            </a>
          </div>
        </div>

        {/* Live Application Sandbox */}
        <div
          id="live-editor"
          className="ac-hero-stagger"
          style={{
            backgroundColor: "var(--color-surface-elevated)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-window)",
            boxShadow: "var(--shadow-paper)",
            overflow: "hidden",
            opacity: heroReady ? 1 : 0,
            transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,20px,0)",
            transitionDelay: "260ms",
          }}
        >
          {/* App Chrome Header with Equal-Width Sliding Tab Indicator */}
          <div
            className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 sm:px-6 py-3.5"
            style={{
              backgroundColor: "var(--color-surface)",
              borderBottom: "1px solid var(--color-border)",
            }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <FileText
                className="w-4 h-4 shrink-0"
                style={{ color: "var(--color-accent-dark)" }}
                aria-hidden="true"
              />
              <span className="truncate">{t.sandboxTitle}</span>
            </div>

            <div
              className="relative grid grid-cols-3 p-1 w-full md:w-[400px]"
              role="tablist"
              aria-label={t.sandboxTitle}
              style={{
                backgroundColor: "var(--color-bg)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
            >
              <span
                aria-hidden="true"
                className="ac-tab-slider"
                style={{
                  position: "absolute",
                  top: "4px",
                  bottom: "4px",
                  left: "4px",
                  width: "calc((100% - 8px) / 3)",
                  borderRadius: "6px",
                  backgroundColor: "var(--color-surface-elevated)",
                  border: "1px solid var(--color-border)",
                  transform: `translate3d(${activeDocIdx * 100}%, 0, 0)`,
                }}
              />
              {DOC_ORDER.map((id) => {
                const active = activeDoc === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDoc(id)}
                    className="relative z-10 cursor-pointer px-1.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium truncate text-center transition-colors"
                    style={{
                      color: active ? "var(--color-text)" : "var(--color-text-muted)",
                    }}
                  >
                    {t.docs[id].tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Document Canvas */}
          <div className="p-5 sm:p-8 max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  {doc.docTitle}
                </h2>
                <p
                  className="text-xs mt-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {doc.updated}
                </p>
              </div>
              <button
                type="button"
                onClick={triggerSynthesis}
                disabled={aiPhase === "scanning"}
                className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold transition-all"
                style={{
                  borderRadius: "var(--radius-button)",
                  backgroundColor:
                    aiPhase === "revealed"
                      ? "var(--color-surface-tint)"
                      : "var(--color-primary)",
                  color:
                    aiPhase === "revealed"
                      ? "var(--color-accent-dark)"
                      : "var(--color-on-primary)",
                  border:
                    aiPhase === "revealed"
                      ? "1px solid rgba(184, 55, 30, 0.32)"
                      : "1px solid transparent",
                }}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {aiPhase === "scanning"
                    ? t.scanningLabel
                    : aiPhase === "revealed"
                      ? t.rerunAiBtn
                      : t.runAiBtn}
                </span>
              </button>
            </div>

            {/* Live Task Completion Progress Bar */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span
                  className="font-medium"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {t.progressLabel}
                </span>
                <span
                  className="font-semibold"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color:
                      progressPct === 100
                        ? "var(--color-ok)"
                        : "var(--color-text)",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {completedCount} / {doc.tasks.length} · {progressPct}%
                </span>
              </div>
              <div
                style={{
                  height: "5px",
                  borderRadius: "var(--radius-pill)",
                  backgroundColor: "var(--color-surface)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progressPct}%`,
                    backgroundColor:
                      progressPct === 100
                        ? "var(--color-ok)"
                        : "var(--color-accent)",
                    borderRadius: "var(--radius-pill)",
                    transition: "width 240ms var(--ease-tactile), background-color 240ms ease",
                  }}
                />
              </div>
            </div>

            {/* Interactive Checklist Rows */}
            <div className="space-y-2.5 mb-6">
              {doc.tasks.map((taskText, idx) => {
                const checked = Boolean(completedTasks[`${activeDoc}-${idx}`]);
                return (
                  <button
                    key={taskText}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleTask(idx)}
                    className="w-full text-left cursor-pointer flex items-center gap-3 p-3.5 transition-colors"
                    style={{
                      backgroundColor: checked
                        ? "var(--color-surface)"
                        : "var(--color-bg)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "10px",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="flex items-center justify-center shrink-0"
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "5px",
                        backgroundColor: checked
                          ? "var(--color-ok)"
                          : "transparent",
                        border: checked
                          ? "1px solid var(--color-ok)"
                          : "1.5px solid var(--color-border-strong)",
                        color: "#FFFFFF",
                      }}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span
                      className={`text-sm ${
                        checked ? "line-through opacity-65" : ""
                      }`}
                    >
                      {taskText}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Multi-Step AI Synthesis Scanning Bar or Staggered Cited Insight */}
            {aiPhase === "scanning" && (
              <div
                className="p-4 sm:p-5"
                style={{
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "12px",
                }}
              >
                <div
                  className="text-[11px] font-semibold mb-2.5 flex items-center gap-1.5"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-accent-dark)",
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.scanningLabel}
                </div>
                <div
                  style={{
                    height: "6px",
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: "var(--color-border)",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <div
                    className="ac-scan-bar"
                    style={{
                      width: "40%",
                      height: "100%",
                      backgroundColor: "var(--color-accent)",
                      borderRadius: "var(--radius-pill)",
                    }}
                  />
                </div>
              </div>
            )}

            {aiPhase === "revealed" && (
              <div
                key={`ai-${activeDoc}`}
                className="p-4 sm:p-5 ac-chip-reveal"
                style={{
                  backgroundColor: "var(--color-surface-tint)",
                  border: "1px solid rgba(184, 55, 30, 0.25)",
                  borderRadius: "12px",
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div
                    className="text-[11px] font-semibold flex items-center gap-1.5"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-accent-dark)",
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.aiSummaryLabel}
                  </div>
                  <button
                    type="button"
                    aria-label={t.hideAiBtn}
                    onClick={() => setAiPhase("idle")}
                    className="cursor-pointer p-1 rounded hover:opacity-70"
                    style={{ color: "var(--color-accent-dark)" }}
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Staggered Citation Chips */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {doc.citations.map((cite, idx) => (
                    <span
                      key={cite}
                      className="ac-chip-reveal px-2 py-0.5 text-[11px] font-medium"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "var(--color-surface-elevated)",
                        color: "var(--color-accent-dark)",
                        border: "1px solid rgba(184, 55, 30, 0.25)",
                        borderRadius: "var(--radius-pill)",
                        animationDelay: `${idx * 85}ms`,
                      }}
                    >
                      {cite}
                    </span>
                  ))}
                </div>

                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {doc.aiSummary}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Product Velocity & Customer Proof Metrics Strip */}
      <section
        aria-label={t.metricsEyebrow}
        style={{
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
          padding: "clamp(2.5rem, 5vw, 4rem) 1.25rem",
        }}
      >
        <Reveal>
          <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
            <p
              className="mb-5 text-center"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "var(--color-accent-dark)",
              }}
            >
              {t.metricsEyebrow}
            </p>

            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {t.metrics.map((m) => (
                <div
                  key={m.value}
                  className="p-5"
                  style={{
                    backgroundColor: "var(--color-surface-elevated)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <dt
                    className="text-2xl sm:text-3xl font-semibold mb-1.5"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {m.value}
                  </dt>
                  <dd
                    className="text-xs"
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                    }}
                  >
                    {m.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="max-w-2xl mx-auto text-center">
              <p
                className="text-sm sm:text-base font-medium mb-1.5"
                style={{ lineHeight: "var(--leading-body)" }}
              >
                {t.proofQuote}
              </p>
              <p
                className="text-xs"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-text-muted)",
                }}
              >
                {t.proofAuthor}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Interactive 3-Step Workflow Pipeline */}
      <section
        id="workflow"
        ref={pipelineRef}
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-xl">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--color-accent-dark)",
                  marginBottom: "0.4rem",
                }}
              >
                {t.featuresEyebrow}
              </p>
              <h2
                style={{
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.15,
                }}
              >
                {t.featuresTitle}
              </h2>
            </div>

            {/* Subtle Scroll-Linked Paper Pipeline Progress Bar */}
            <div className="w-full md:w-44">
              <div
                style={{
                  height: "4px",
                  backgroundColor: "var(--color-surface)",
                  borderRadius: "var(--radius-pill)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${Math.max(18, Math.round(pipelineProgress * 100))}%`,
                    backgroundColor: "var(--color-accent)",
                    borderRadius: "var(--radius-pill)",
                    transition: "width 120ms linear",
                  }}
                />
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-5 sm:p-8"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-window)",
            }}
          >
            <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label={t.featuresTitle}>
              {STAGE_ORDER.map((id) => {
                const feat = t.features[id];
                const active = workflowStage === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWorkflowStage(id)}
                    className="w-full text-left cursor-pointer p-4 transition-all"
                    style={{
                      borderRadius: "var(--radius-card)",
                      backgroundColor: active
                        ? "var(--color-surface-elevated)"
                        : "transparent",
                      border: active
                        ? "1px solid var(--color-border-strong)"
                        : "1px solid var(--color-border)",
                      boxShadow: active ? "var(--shadow-paper)" : "none",
                    }}
                  >
                    <span
                      className="inline-block text-[11px] font-semibold mb-1"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent-dark)",
                      }}
                    >
                      {feat.tag}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold mb-1">
                      {feat.title}
                    </h3>
                    <p
                      className="text-xs"
                      style={{
                        color: "var(--color-text-muted)",
                        lineHeight: "var(--leading-body)",
                      }}
                    >
                      {feat.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <WorkflowTransformationSchematic
                stage={workflowStage}
                label={t.pipelineSvgLabel}
                stageCopy={activeStageCopy}
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Interactive ⌘K Command & Slash-Action Mini Playground + 6-Card Capability Bento Grid */}
      <section
        id="commands"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div className="mb-8 max-w-xl">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--color-accent-dark)",
                marginBottom: "0.4rem",
              }}
            >
              {t.playgroundEyebrow}
            </p>
            <h2
              className="mb-2"
              style={{
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
              }}
            >
              {t.playgroundTitle}
            </h2>
            <p
              className="text-sm"
              style={{
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
              }}
            >
              {t.playgroundSubtitle}
            </p>
          </div>

          {/* ⌘K Mini Playground */}
          <div
            className="mb-8 p-5 sm:p-6"
            style={{
              backgroundColor: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-window)",
              boxShadow: "var(--shadow-paper)",
            }}
          >
            <div
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold"
                  style={{
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border-strong)",
                    borderRadius: "6px",
                  }}
                >
                  <Search className="w-3 h-3" aria-hidden="true" />
                  {activeSlash.slash}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {t.commandBarHint}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {SLASH_ORDER.map((id) => {
                  const cmd = t.slashActions[id];
                  const active = slashAction === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSlashAction(id)}
                      className="cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors"
                      style={{
                        fontFamily: "var(--font-mono)",
                        borderRadius: "6px",
                        backgroundColor: active
                          ? "var(--color-primary)"
                          : "var(--color-surface)",
                        color: active
                          ? "var(--color-on-primary)"
                          : "var(--color-text)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      {cmd.slash}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={slashAction}
              className="p-4 sm:p-5 ac-chip-reveal"
              style={{
                backgroundColor: "var(--color-bg)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold">{activeSlash.outputTitle}</h3>
                <span
                  className="px-2 py-0.5 text-[10px] font-semibold"
                  style={{
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "var(--color-surface-tint)",
                    color: "var(--color-accent-dark)",
                    borderRadius: "var(--radius-pill)",
                  }}
                >
                  {activeSlash.badge}
                </span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm">
                {activeSlash.lines.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: "var(--color-accent)" }}
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 6-Card Capability Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {t.bentoCards.map((card, idx) => {
              const Icon = bentoIcons[idx] ?? ShieldCheck;
              const colSpanClass =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                    ? "md:col-span-5"
                    : idx === 2
                      ? "md:col-span-5"
                      : idx === 3
                        ? "md:col-span-7"
                        : "md:col-span-6";
              return (
                <article
                  key={card.tag}
                  className={`${colSpanClass} p-6 flex flex-col justify-between gap-4`}
                  style={{
                    backgroundColor:
                      idx % 3 === 0
                        ? "var(--color-surface-elevated)"
                        : "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent-dark)",
                      }}
                    >
                      {card.tag}
                    </span>
                    <Icon
                      className="w-4 h-4 shrink-0"
                      style={{ color: "var(--color-text-muted)" }}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-1.5">{card.title}</h3>
                    <p
                      className="text-xs sm:text-sm"
                      style={{
                        color: "var(--color-text-muted)",
                        lineHeight: "var(--leading-body)",
                      }}
                    >
                      {card.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 5. Interactive Before Noteweave vs With Noteweave Morph Switcher */}
      <section
        id="comparison"
        style={{
          backgroundColor: "var(--color-surface)",
          borderBottom: "1px solid var(--color-border)",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <Reveal>
          <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-xl">
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--color-accent-dark)",
                    marginBottom: "0.4rem",
                  }}
                >
                  {t.morphEyebrow}
                </p>
                <h2
                  style={{
                    fontSize: "var(--text-section)",
                    fontWeight: 600,
                    letterSpacing: "-0.025em",
                    lineHeight: 1.15,
                  }}
                >
                  {t.morphTitle}
                </h2>
              </div>

              <div
                className="inline-flex flex-wrap gap-1 p-1 self-start"
                role="group"
                aria-label={t.morphTitle}
                style={{
                  backgroundColor: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                {(["before", "after"] as MorphMode[]).map((mode) => {
                  const active = morphMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMorphMode(mode)}
                      className="cursor-pointer px-3.5 py-1.5 text-xs font-semibold transition-colors"
                      style={{
                        borderRadius: "var(--radius-pill)",
                        backgroundColor: active
                          ? "var(--color-primary)"
                          : "transparent",
                        color: active
                          ? "var(--color-on-primary)"
                          : "var(--color-text-muted)",
                      }}
                    >
                      {mode === "before" ? t.beforeLabel : t.afterLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {morphMode === "before" ? (
              <div
                key="before"
                className="grid grid-cols-1 md:grid-cols-3 gap-4 ac-chip-reveal"
              >
                {t.beforeCards.map((item, idx) => (
                  <div
                    key={item.source}
                    className="p-5 flex flex-col justify-between gap-4"
                    style={{
                      backgroundColor: "var(--color-surface-elevated)",
                      border: "1px dashed var(--color-border-strong)",
                      borderRadius: "var(--radius-card)",
                      transform:
                        idx === 1
                          ? "translateY(-4px)"
                          : idx === 2
                            ? "translateY(4px)"
                            : "none",
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="text-xs font-semibold"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {item.source}
                        </span>
                        <span
                          className="px-2 py-0.5 text-[10px] font-semibold"
                          style={{
                            fontFamily: "var(--font-mono)",
                            backgroundColor: "var(--color-surface-tint)",
                            color: "var(--color-accent-dark)",
                            borderRadius: "var(--radius-pill)",
                          }}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p
                        className="text-sm"
                        style={{
                          color: "var(--color-text-muted)",
                          lineHeight: "var(--leading-body)",
                        }}
                      >
                        {item.snippet}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                key="after"
                className="p-6 sm:p-8 ac-chip-reveal"
                style={{
                  backgroundColor: "var(--color-surface-elevated)",
                  border: "1px solid var(--color-border-strong)",
                  borderRadius: "var(--radius-window)",
                  boxShadow: "var(--shadow-paper)",
                }}
              >
                <div
                  className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5"
                  style={{ borderBottom: "1px solid var(--color-border)" }}
                >
                  <span
                    className="text-xs font-semibold"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-accent-dark)",
                    }}
                  >
                    {t.afterSpec.header}
                  </span>
                  <span
                    className="px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      fontFamily: "var(--font-mono)",
                      backgroundColor: "#ECFDF5",
                      color: "var(--color-ok)",
                      borderRadius: "var(--radius-pill)",
                    }}
                  >
                    {t.afterSpec.badge}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold mb-4">
                  {t.afterSpec.title}
                </h3>
                <ul className="space-y-2.5 mb-5">
                  {t.afterSpec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: "var(--color-ok)" }}
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {t.afterSpec.citations.map((c) => (
                    <span
                      key={c}
                      className="px-2.5 py-1 text-[11px] font-medium"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "var(--color-surface)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-pill)",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {/* 6. Monthly / Annual (-20%) Billing Toggle + 3-Tier Pricing Matrix */}
      <section
        id="pricing"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--color-accent-dark)",
                  marginBottom: "0.4rem",
                }}
              >
                {t.pricingEyebrow}
              </p>
              <h2
                style={{
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "-0.025em",
                }}
              >
                {t.pricingTitle}
              </h2>
            </div>

            {/* Billing Toggle */}
            <div
              className="inline-flex items-center gap-1 p-1 self-start"
              role="group"
              aria-label={t.billingAriaLabel}
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-pill)",
              }}
            >
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                aria-pressed={billing === "monthly"}
                className="cursor-pointer px-3.5 py-1.5 text-xs font-semibold"
                style={{
                  borderRadius: "var(--radius-pill)",
                  backgroundColor:
                    billing === "monthly"
                      ? "var(--color-surface-elevated)"
                      : "transparent",
                  color:
                    billing === "monthly"
                      ? "var(--color-text)"
                      : "var(--color-text-muted)",
                }}
              >
                {t.monthlyLabel}
              </button>
              <button
                type="button"
                onClick={() => setBilling("annual")}
                aria-pressed={billing === "annual"}
                className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
                style={{
                  borderRadius: "var(--radius-pill)",
                  backgroundColor:
                    billing === "annual"
                      ? "var(--color-surface-elevated)"
                      : "transparent",
                  color:
                    billing === "annual"
                      ? "var(--color-text)"
                      : "var(--color-text-muted)",
                }}
              >
                <span>{t.annualLabel}</span>
                <span
                  className="px-1.5 py-0.5 text-[10px]"
                  style={{
                    backgroundColor: "var(--color-surface-tint)",
                    color: "var(--color-accent-dark)",
                    borderRadius: "var(--radius-pill)",
                  }}
                >
                  {t.saveBadge}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.tiers.map((tier) => {
              const price =
                billing === "annual" ? tier.annualPrice : tier.monthlyPrice;
              const isSelected = selectedTier === tier.id;
              return (
                <article
                  key={tier.id}
                  className="flex flex-col justify-between p-6"
                  style={{
                    backgroundColor: "var(--color-surface-elevated)",
                    border: tier.highlighted
                      ? "2px solid var(--color-primary)"
                      : "1px solid var(--color-border)",
                    borderRadius: "var(--radius-window)",
                    boxShadow: tier.highlighted ? "var(--shadow-paper)" : "none",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-base font-semibold">{tier.name}</h3>
                      {isSelected && (
                        <span
                          className="px-2 py-0.5 text-[10px] font-semibold"
                          style={{
                            fontFamily: "var(--font-mono)",
                            backgroundColor: "var(--color-surface-tint)",
                            color: "var(--color-accent-dark)",
                            borderRadius: "var(--radius-pill)",
                          }}
                        >
                          {t.selectedPlanLabel}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1.5 mb-3">
                      <span
                        className="text-3xl font-semibold"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        {price}
                      </span>
                      <span
                        className="text-xs"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {t.perMonth}
                      </span>
                    </div>
                    <p
                      className="text-xs mb-6"
                      style={{
                        color: "var(--color-text-muted)",
                        lineHeight: "var(--leading-body)",
                      }}
                    >
                      {tier.desc}
                    </p>
                    <ul className="space-y-2.5 mb-7">
                      {tier.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-center gap-2 text-xs"
                          style={{ color: "var(--color-text)" }}
                        >
                          <Check
                            className="w-3.5 h-3.5 shrink-0"
                            style={{ color: "var(--color-accent-dark)" }}
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTier(tier.id)}
                    className="w-full cursor-pointer py-2.5 text-xs font-semibold transition-colors"
                    style={{
                      borderRadius: "var(--radius-button)",
                      backgroundColor: tier.highlighted
                        ? "var(--color-primary)"
                        : isSelected
                          ? "var(--color-surface-tint)"
                          : "var(--color-surface)",
                      color: tier.highlighted
                        ? "var(--color-on-primary)"
                        : isSelected
                          ? "var(--color-accent-dark)"
                          : "var(--color-text)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {tier.cta}
                  </button>
                </article>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 7. Smooth CSS Grid Accordion Product FAQ */}
      <section
        id="faq"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <Reveal>
          <div className="mb-8 max-w-xl">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--color-accent-dark)",
                marginBottom: "0.4rem",
              }}
            >
              {t.faqEyebrow}
            </p>
            <h2
              style={{
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "-0.025em",
              }}
            >
              {t.faqTitle}
            </h2>
          </div>

          <div
            className="divide-y"
            style={{
              backgroundColor: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-window)",
            }}
          >
            {t.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.q} style={{ borderColor: "var(--color-border)" }}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full cursor-pointer px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm sm:text-base font-medium">
                      {item.q}
                    </span>
                    <Plus
                      className="w-4 h-4 shrink-0"
                      style={{
                        color: isOpen
                          ? "var(--color-accent-dark)"
                          : "var(--color-text-muted)",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                        transition: "transform 220ms var(--ease-tactile)",
                      }}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={panelId}
                    className="ac-accordion-panel"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                    }}
                  >
                    <div style={{ overflow: "hidden" }}>
                      <p
                        className="px-5 sm:px-6 pb-5 text-sm"
                        style={{
                          color: "var(--color-text-muted)",
                          lineHeight: "var(--leading-body)",
                        }}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 8. Paper-Framed Final Callout + Multi-Column Product Footer */}
      <section
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "0 1.25rem var(--space-section)",
        }}
      >
        <Reveal>
          <div
            className="p-8 sm:p-12 text-center"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-window)",
              boxShadow: "var(--shadow-paper)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--color-accent-dark)",
                marginBottom: "0.5rem",
              }}
            >
              {t.calloutEyebrow}
            </p>
            <h2
              className="mx-auto max-w-2xl mb-3"
              style={{
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "-0.025em",
                lineHeight: 1.12,
              }}
            >
              {t.calloutTitle}
            </h2>
            <p
              className="mx-auto max-w-xl text-sm sm:text-base mb-7"
              style={{
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
              }}
            >
              {t.calloutDesc}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#live-editor"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold"
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "var(--color-on-primary)",
                  borderRadius: "var(--radius-button)",
                  padding: "11px 20px",
                }}
              >
                {t.calloutPrimary}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#pricing"
                className="text-xs sm:text-sm font-semibold"
                style={{
                  backgroundColor: "var(--color-surface-elevated)",
                  color: "var(--color-text)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-button)",
                  padding: "11px 20px",
                }}
              >
                {t.calloutSecondary}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "3.25rem 1.25rem 2.25rem",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2 font-semibold text-sm tracking-tight mb-3">
                <span
                  style={{
                    width: "16px",
                    height: "16px",
                    borderRadius: "4px",
                    backgroundColor: "var(--color-accent)",
                    display: "inline-block",
                  }}
                  aria-hidden="true"
                />
                Noteweave
              </div>
              <p
                className="text-xs max-w-sm mb-3"
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                }}
              >
                {t.footerCreed}
              </p>
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-medium"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-ok)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: "var(--color-ok)" }}
                  aria-hidden="true"
                />
                {t.footerStatus}
              </span>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.footerColumns.map((col, colIdx) => {
                const anchors =
                  colIdx === 0
                    ? ["#live-editor", "#workflow", "#commands", "#pricing"]
                    : colIdx === 1
                      ? ["#workflow", "#commands", "#comparison", "#faq"]
                      : ["#faq", "#faq", "#workflow", "#pricing"];
                return (
                  <div key={col.heading}>
                    <h4
                      className="text-[11px] font-semibold tracking-wider uppercase mb-3"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent-dark)",
                      }}
                    >
                      {col.heading}
                    </h4>
                    <ul className="space-y-2 text-xs">
                      {col.links.map((label, linkIdx) => (
                        <li key={label}>
                          <a
                            href={anchors[linkIdx] ?? "#sandbox"}
                            className="hover:underline underline-offset-4"
                            style={{ color: "var(--color-text-muted)" }}
                          >
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs"
            style={{
              borderTop: "1px solid var(--color-border)",
              color: "var(--color-text-muted)",
            }}
          >
            <span>{t.footer}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6875rem" }}>
              {t.versionTag}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
