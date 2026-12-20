"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Play,
  RotateCcw,
  Square,
  Terminal,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { STEP_INDICATORS_COPY, type StepVariantId } from "./copy";

const ROMAN = ["I", "II", "III", "IV"] as const;
const STEP_COUNT = 4;

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function getStepSnippet(
  id: StepVariantId,
  activeIdx: number,
  allDone: boolean,
  hasError: boolean
): string {
  const pct = allDone ? 100 : Math.round((activeIdx / (STEP_COUNT - 1)) * 100);
  const activeColor = hasError ? "#f87171" : "#38bdf8";

  if (id === "horizontal") {
    return `<nav class="si-stepper" aria-label="Progress">
  <div class="si-rail"><span style="width:${pct}%"></span></div>
  <ol>
    <li class="${allDone || activeIdx > 0 ? "done" : activeIdx === 0 ? "active" : ""}"><span>1</span>Account</li>
    <li class="${allDone || activeIdx > 1 ? "done" : activeIdx === 1 ? "active" : ""}"><span>2</span>Configure</li>
    <li class="${allDone || activeIdx > 2 ? "done" : activeIdx === 2 ? (hasError ? "err" : "active") : ""}"><span>3</span>Verify</li>
    <li class="${allDone ? "done" : activeIdx === 3 ? "active" : ""}"><span>4</span>Launch</li>
  </ol>
</nav>
<style>
  .si-stepper { position:relative; padding:1.5rem; background:#141821; border-radius:18px; color:#f8fafc; }
  .si-rail { position:absolute; left:12%; right:12%; top:2.4rem; height:2px; background:rgba(148,163,184,.24); }
  .si-rail span { display:block; height:100%; background:linear-gradient(90deg,#34d399,${activeColor}); transition:width 420ms cubic-bezier(.22,1,.36,1); }
  .si-stepper ol { position:relative; display:grid; grid-template-columns:repeat(4,1fr); list-style:none; padding:0; margin:0; text-align:center; }
  .si-stepper li span { width:32px; height:32px; margin:0 auto .5rem; display:grid; place-items:center; border-radius:9999px; background:#0b0d12; border:2px solid rgba(148,163,184,.25); }
  .si-stepper li.done span { background:#34d399; border-color:#34d399; color:#062b1f; }
  .si-stepper li.active span { border-color:#38bdf8; color:#38bdf8; box-shadow:0 0 0 5px rgba(56,189,248,.14); }
  .si-stepper li.err span { border-color:#f87171; color:#f87171; }
</style>`;
  }

  if (id === "pipeline") {
    return `<ol class="si-pipe">
  <li class="done"><span class="dot"></span>Install Dependencies <time>00:06</time></li>
  <li class="${allDone || activeIdx > 1 ? "done" : activeIdx === 1 ? "active" : ""}"><span class="dot"></span>Typecheck &amp; Lint <time>00:11</time></li>
  <li class="${hasError ? "err" : allDone || activeIdx > 2 ? "done" : activeIdx === 2 ? "active" : ""}"><span class="dot"></span>Build &amp; Integration <time>00:14</time></li>
  <li class="${allDone ? "done" : activeIdx === 3 ? "active" : ""}"><span class="dot"></span>Deploy to Edge <time>00:05</time></li>
</ol>
<style>
  .si-pipe { list-style:none; padding:0; margin:0; display:grid; gap:.75rem; font:500 13px/1.4 "Inter",sans-serif; color:#f8fafc; }
  .si-pipe li { display:flex; align-items:center; gap:.75rem; padding:.75rem 1rem; border-radius:12px; background:#141821; border:1px solid rgba(148,163,184,.16); }
  .si-pipe .dot { width:10px; height:10px; border-radius:9999px; background:#475569; }
  .si-pipe .done .dot { background:#34d399; }
  .si-pipe .active .dot { background:#38bdf8; box-shadow:0 0 0 4px rgba(56,189,248,.18); }
  .si-pipe .err .dot { background:#f87171; }
  .si-pipe time { margin-left:auto; font:600 12px/1 "JetBrains Mono",monospace; color:#94a3b8; }
</style>`;
  }

  if (id === "segmented") {
    return `<div class="si-seg" role="progressbar" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${Math.min(4, activeIdx + 1)}">
  <span class="${allDone || activeIdx >= 0 ? "on" : ""}"></span>
  <span class="${allDone || activeIdx >= 1 ? "on" : ""}"></span>
  <span class="${hasError ? "err" : allDone || activeIdx >= 2 ? "on" : ""}"></span>
  <span class="${allDone || activeIdx >= 3 ? "on" : ""}"></span>
</div>
<style>
  .si-seg { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; }
  .si-seg span { height:6px; border-radius:9999px; background:rgba(148,163,184,.24); transition:background 320ms ease; }
  .si-seg span.on { background:#38bdf8; }
  .si-seg span.err { background:#f87171; }
</style>`;
  }

  const editorialLabels = ["Prologue", "Architecture", "Review", "Launch"];
  const romanNums = ["I", "II", "III", "IV"];
  const buttons = editorialLabels
    .map((label, i) => {
      const current = activeIdx === i && !allDone ? ' aria-current="step"' : "";
      return `  <button${current}><span>${romanNums[i]}</span>${label}</button>`;
    })
    .join("\n");
  return `<nav class="si-roman" aria-label="Milestones">
${buttons}
</nav>
<style>
  .si-roman { display:grid; grid-template-columns:repeat(4,1fr); border-bottom:1px solid rgba(148,163,184,.2); }
  .si-roman button { padding:1rem .5rem; background:none; border:0; border-bottom:2px solid transparent; color:#94a3b8; text-align:left; cursor:pointer; }
  .si-roman button span { display:block; font:500 1.25rem/1 Georgia,serif; margin-bottom:.25rem; }
  .si-roman button[aria-current="step"] { color:#f8fafc; border-bottom-color:${activeColor}; }
</style>`;
}

function copyTextFallback(text: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    });
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  return Promise.resolve();
}

export default function StepIndicatorsDemo({ lang = "en" }: { lang?: Locale }) {
  const copy = pickLocalized(STEP_INDICATORS_COPY, lang);

  // currentStep: 0..3 active step index, 4 = all completed
  const [currentStep, setCurrentStep] = useState(1);
  const [simulateError, setSimulateError] = useState(false);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [logOpen, setLogOpen] = useState(true);
  const [elapsedTick, setElapsedTick] = useState(0);
  const [copiedId, setCopiedId] = useState<StepVariantId | null>(null);
  const [expandedCode, setExpandedCode] = useState<
    Partial<Record<StepVariantId, boolean>>
  >({});

  const stepRef = useRef(currentStep);
  const errorRef = useRef(simulateError);

  useEffect(() => {
    stepRef.current = currentStep;
  }, [currentStep]);

  useEffect(() => {
    errorRef.current = simulateError;
  }, [simulateError]);

  useEffect(() => {
    if (!isAutoRunning) return;
    const timer = window.setInterval(() => {
      const cur = stepRef.current;
      const errOn = errorRef.current;
      if (errOn && cur === 2) {
        window.clearInterval(timer);
        setIsAutoRunning(false);
        return;
      }
      if (cur >= STEP_COUNT) {
        window.clearInterval(timer);
        setIsAutoRunning(false);
        return;
      }
      const next = cur + 1;
      stepRef.current = next;
      setCurrentStep(next);
      if (errOn && next === 2) {
        window.clearInterval(timer);
        setIsAutoRunning(false);
        return;
      }
      if (next >= STEP_COUNT) {
        window.clearInterval(timer);
        setIsAutoRunning(false);
      }
    }, 1150);
    return () => window.clearInterval(timer);
  }, [isAutoRunning]);

  useEffect(() => {
    if (currentStep >= STEP_COUNT || (simulateError && currentStep === 2)) {
      return;
    }
    const tickTimer = window.setInterval(() => {
      setElapsedTick((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(tickTimer);
  }, [currentStep, simulateError]);

  const allDone = currentStep >= STEP_COUNT;
  const activeIdx = Math.min(STEP_COUNT - 1, currentStep);
  const errorIdx = simulateError && currentStep === 2 ? 2 : -1;
  const railPercent = allDone ? 100 : (activeIdx / (STEP_COUNT - 1)) * 100;

  const getStepState = (idx: number): "done" | "error" | "active" | "pending" => {
    if (errorIdx === idx) return "error";
    if (allDone || idx < currentStep) return "done";
    if (idx === currentStep) return "active";
    return "pending";
  };

  const handleSelectStep = (idx: number) => {
    setIsAutoRunning(false);
    setCurrentStep(idx);
    setElapsedTick(0);
  };

  const handlePrev = () => {
    setIsAutoRunning(false);
    setCurrentStep((prev) => Math.max(0, prev - 1));
    setElapsedTick(0);
  };

  const handleNext = () => {
    setIsAutoRunning(false);
    setCurrentStep((prev) => Math.min(STEP_COUNT, prev + 1));
    setElapsedTick(0);
  };

  const handleAutoRun = () => {
    if (isAutoRunning) {
      setIsAutoRunning(false);
      return;
    }
    if (currentStep >= STEP_COUNT || (simulateError && currentStep === 2)) {
      setCurrentStep(0);
    }
    setElapsedTick(0);
    setIsAutoRunning(true);
  };

  const handleReset = () => {
    setIsAutoRunning(false);
    setSimulateError(false);
    setCurrentStep(0);
    setElapsedTick(0);
  };

  const handleCopy = (id: StepVariantId) => {
    const snippet = getStepSnippet(id, activeIdx, allDone, errorIdx !== -1);
    void copyTextFallback(snippet).then(() => {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1700);
    });
  };

  const counterText =
    errorIdx !== -1
      ? `${copy.errorCounter} · ${errorIdx + 1}/${STEP_COUNT}`
      : allDone
        ? `${copy.doneCounter} · ${STEP_COUNT}/${STEP_COUNT}`
        : `${copy.stepCounter} ${activeIdx + 1}/${STEP_COUNT}`;

  return (
    <div className="si-root">
      <style>{`
        .si-root {
          min-height: 100vh;
          overflow-x: clip;
          background:
            radial-gradient(56% 42% at 12% 0%, rgba(56, 189, 248, 0.09), transparent 65%),
            radial-gradient(48% 36% at 88% 4%, rgba(52, 211, 153, 0.07), transparent 65%),
            var(--color-bg, #0b0d12);
          color: var(--color-text, #f8fafc);
          font-family: var(--font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
        }
        .si-container {
          max-width: var(--container-max, 1140px);
          margin: 0 auto;
          padding: 0 clamp(1rem, 3vw, 2rem);
        }
        .si-hero {
          padding: clamp(2.5rem, 5vw, 3.75rem) 0 1.75rem;
        }
        .si-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.28rem 0.72rem;
          border-radius: 9999px;
          border: 1px solid rgba(56, 189, 248, 0.28);
          background: rgba(56, 189, 248, 0.08);
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--color-accent, #38bdf8);
        }
        .si-title {
          margin: 1rem 0 0.65rem;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: var(--text-title, clamp(1.9rem, 4vw, 3rem));
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.08;
        }
        .si-sub {
          margin: 0;
          max-width: 64ch;
          font-size: 0.96rem;
          line-height: 1.6;
          color: var(--color-text-muted, #94a3b8);
        }
        .si-bar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(11, 13, 18, 0.88);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-top: 1px solid rgba(148, 163, 184, 0.12);
          border-bottom: 1px solid rgba(148, 163, 184, 0.18);
        }
        .si-bar-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.65rem 0.9rem;
          padding: 0.75rem 0;
        }
        .si-ctrl-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.45rem;
        }
        .si-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.4rem 0.75rem;
          border-radius: 9px;
          border: 1px solid rgba(148, 163, 184, 0.22);
          background: var(--color-surface, #141821);
          color: var(--color-text, #f8fafc);
          font-size: 0.76rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
        }
        .si-btn:hover:not(:disabled) {
          background: var(--color-surface-elevated, #1b202c);
          border-color: rgba(248, 250, 252, 0.32);
        }
        .si-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .si-btn-accent {
          background: #38bdf8;
          border-color: #38bdf8;
          color: #061826;
        }
        .si-btn-accent:hover:not(:disabled) {
          background: #7dd3fc;
          border-color: #7dd3fc;
        }
        .si-btn-err[data-active="true"] {
          background: rgba(248, 113, 113, 0.16);
          border-color: #f87171;
          color: #fca5a5;
        }
        .si-btn-copy[data-copied="true"] {
          border-color: #34d399;
          background: rgba(52, 211, 153, 0.15);
          color: #6ee7b7;
        }
        .si-counter {
          padding: 0.34rem 0.72rem;
          border-radius: 9999px;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          font-variant-numeric: tabular-nums;
          border: 1px solid rgba(56, 189, 248, 0.3);
          background: rgba(56, 189, 248, 0.12);
          color: #7dd3fc;
          white-space: nowrap;
        }
        .si-counter[data-state="done"] {
          border-color: rgba(52, 211, 153, 0.36);
          background: rgba(52, 211, 153, 0.12);
          color: #6ee7b7;
        }
        .si-counter[data-state="error"] {
          border-color: rgba(248, 113, 113, 0.42);
          background: rgba(248, 113, 113, 0.14);
          color: #fca5a5;
        }
        .si-stack {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          padding: 2rem 0 3.5rem;
        }
        .si-card {
          border-radius: var(--radius-card, 18px);
          background: var(--color-surface, #141821);
          border: 1px solid var(--color-border, rgba(148, 163, 184, 0.16));
          box-shadow: var(--shadow-panel, 0 18px 42px -24px rgba(0, 0, 0, 0.72));
          padding: clamp(1.15rem, 2.8vw, 1.75rem);
        }
        .si-card-head {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.85rem;
          margin-bottom: 1.4rem;
        }
        .si-idx {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--color-text-subtle, #64748b);
          margin-bottom: 0.25rem;
        }
        .si-card-title {
          margin: 0 0 0.25rem;
          font-size: 1.12rem;
          font-weight: 650;
          letter-spacing: -0.015em;
        }
        .si-card-desc {
          margin: 0;
          font-size: 0.85rem;
          line-height: 1.5;
          color: var(--color-text-muted, #94a3b8);
          max-width: 62ch;
        }
        .si-stage {
          border-radius: 14px;
          background: #0d1017;
          border: 1px solid rgba(148, 163, 184, 0.12);
          padding: clamp(1.1rem, 3vw, 1.85rem);
        }
        .si-horiz-wrap {
          position: relative;
        }
        .si-horiz-rail {
          position: absolute;
          left: 12.5%;
          right: 12.5%;
          top: 19px;
          height: 2px;
          background: rgba(148, 163, 184, 0.24);
          border-radius: 9999px;
          overflow: hidden;
        }
        .si-horiz-rail-fill {
          display: block;
          height: 100%;
          transition: width var(--duration-rail, 420ms) var(--ease-step, cubic-bezier(0.22, 1, 0.36, 1));
        }
        .si-horiz-list {
          position: relative;
          z-index: 1;
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.75rem;
        }
        .si-horiz-btn {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.55rem;
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          color: inherit;
          text-align: center;
        }
        .si-node {
          width: 40px;
          height: 40px;
          border-radius: 9999px;
          display: grid;
          place-items: center;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.85rem;
          font-weight: 700;
          background: #0b0d12;
          border: 2px solid rgba(148, 163, 184, 0.28);
          color: #94a3b8;
          transition:
            transform 240ms cubic-bezier(0.22, 1, 0.36, 1),
            background 240ms ease,
            border-color 240ms ease,
            color 240ms ease,
            box-shadow 240ms ease;
        }
        .si-node[data-state="done"] {
          background: var(--color-verified, #34d399);
          border-color: var(--color-verified, #34d399);
          color: #05281c;
        }
        .si-node[data-state="active"] {
          border-color: var(--color-accent, #38bdf8);
          color: var(--color-accent, #38bdf8);
          box-shadow: 0 0 0 6px rgba(56, 189, 248, 0.14);
          animation: si-pulse 1.9s ease-in-out infinite;
        }
        .si-node[data-state="error"] {
          background: rgba(248, 113, 113, 0.16);
          border-color: var(--color-error, #f87171);
          color: var(--color-error, #f87171);
          box-shadow: 0 0 0 6px rgba(248, 113, 113, 0.14);
        }
        .si-pipe-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .si-pipe-item {
          border-radius: 12px;
          border: 1px solid rgba(148, 163, 184, 0.14);
          background: #141821;
          overflow: hidden;
          transition: border-color 220ms ease;
        }
        .si-pipe-item[data-state="active"] {
          border-color: rgba(56, 189, 248, 0.45);
        }
        .si-pipe-item[data-state="done"] {
          border-color: rgba(52, 211, 153, 0.28);
        }
        .si-pipe-item[data-state="error"] {
          border-color: rgba(248, 113, 113, 0.5);
        }
        .si-pipe-row {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 1rem;
          background: transparent;
          border: none;
          color: inherit;
          text-align: left;
          cursor: pointer;
        }
        .si-log-box {
          padding: 0.8rem 1rem;
          background: var(--color-surface-terminal, #090b10);
          border-top: 1px solid rgba(148, 163, 184, 0.12);
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.73rem;
          line-height: 1.65;
          color: #cbd5e1;
          overflow-x: auto;
        }
        .si-seg-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.5rem;
          margin: 1rem 0 1.25rem;
        }
        .si-seg-pill {
          height: 8px;
          padding: 0;
          border: none;
          border-radius: 9999px;
          background: rgba(148, 163, 184, 0.2);
          cursor: pointer;
          overflow: hidden;
          position: relative;
        }
        .si-seg-fill {
          display: block;
          height: 100%;
          border-radius: 9999px;
          transition: width 360ms var(--ease-step, cubic-bezier(0.22, 1, 0.36, 1)), background 240ms ease;
        }
        .si-roman-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border-top: 1px solid rgba(148, 163, 184, 0.18);
          border-bottom: 1px solid rgba(148, 163, 184, 0.18);
        }
        .si-roman-btn {
          position: relative;
          background: transparent;
          border: none;
          border-right: 1px solid rgba(148, 163, 184, 0.12);
          padding: 1.1rem 0.9rem;
          text-align: left;
          color: inherit;
          cursor: pointer;
          transition: background 200ms ease;
        }
        .si-roman-btn:last-child {
          border-right: none;
        }
        .si-roman-btn:hover {
          background: rgba(255, 255, 255, 0.025);
        }
        .si-roman-line {
          position: absolute;
          left: 0;
          right: 0;
          bottom: -1px;
          height: 2px;
          transition: transform 320ms var(--ease-step, cubic-bezier(0.22, 1, 0.36, 1)), background 220ms ease;
          transform-origin: left;
        }
        .si-code-drawer {
          margin: 1rem 0 0;
          padding: 0.9rem 1rem;
          border-radius: 12px;
          background: #07090d;
          border: 1px solid rgba(148, 163, 184, 0.14);
          color: #e2e8f0;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          line-height: 1.55;
          overflow-x: auto;
          white-space: pre;
        }
        .si-footer {
          border-top: 1px solid rgba(148, 163, 184, 0.14);
          padding: 1.5rem 0 2.75rem;
          text-align: center;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          letter-spacing: 0.06em;
          color: #64748b;
        }
        @keyframes si-pulse {
          0%, 100% { box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.12); }
          50% { box-shadow: 0 0 0 9px rgba(56, 189, 248, 0.22); }
        }
        @media (max-width: 680px) {
          .si-roman-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .si-roman-btn:nth-child(2) {
            border-right: none;
          }
          .si-roman-btn:nth-child(-n+2) {
            border-bottom: 1px solid rgba(148, 163, 184, 0.12);
          }
        }
        @media (max-width: 580px) {
          .si-horiz-rail {
            display: none;
          }
          .si-horiz-list {
            grid-template-columns: minmax(0, 1fr);
            gap: 0.65rem;
          }
          .si-horiz-btn {
            flex-direction: row;
            text-align: left;
            padding: 0.45rem 0.55rem;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.025);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .si-node,
          .si-horiz-rail-fill,
          .si-seg-fill,
          .si-roman-line {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <header className="si-hero">
        <div className="si-container">
          <span className="si-eyebrow">{copy.eyebrow}</span>
          <h1 className="si-title">{copy.title}</h1>
          <p className="si-sub">{copy.subtitle}</p>
        </div>
      </header>

      <section className="si-bar" aria-label={copy.controlsAria}>
        <div className="si-container si-bar-inner">
          <div className="si-ctrl-row">
            <button
              type="button"
              className="si-btn"
              onClick={handlePrev}
              disabled={currentStep <= 0}
            >
              <ChevronLeft size={14} />
              {copy.prevStep}
            </button>
            <button
              type="button"
              className="si-btn"
              onClick={handleNext}
              disabled={currentStep >= STEP_COUNT}
            >
              {copy.nextStep}
              <ChevronRight size={14} />
            </button>
            <button
              type="button"
              className="si-btn si-btn-accent"
              onClick={handleAutoRun}
            >
              {isAutoRunning ? <Square size={12} /> : <Play size={12} />}
              {isAutoRunning ? copy.stopRun : copy.autoRun}
            </button>
          </div>

          <div className="si-ctrl-row">
            <button
              type="button"
              className="si-btn si-btn-err"
              data-active={simulateError}
              aria-pressed={simulateError}
              onClick={() => {
                const next = !simulateError;
                setSimulateError(next);
                if (next && currentStep > 2) setCurrentStep(2);
              }}
            >
              <AlertTriangle size={13} />
              {copy.simulateError}
            </button>
            <button type="button" className="si-btn" onClick={handleReset}>
              <RotateCcw size={13} />
              {copy.reset}
            </button>
            <span
              className="si-counter"
              role="status"
              data-state={errorIdx !== -1 ? "error" : allDone ? "done" : "active"}
            >
              {counterText}
            </span>
          </div>
        </div>
      </section>

      <main className="si-container">
        <div className="si-stack">
          {copy.variants.map((variant) => {
            const isCopied = copiedId === variant.id;
            const isExpanded = Boolean(expandedCode[variant.id]);
            const snippet = getStepSnippet(
              variant.id,
              activeIdx,
              allDone,
              errorIdx !== -1
            );

            return (
              <article key={variant.id} className="si-card">
                <div className="si-card-head">
                  <div>
                    <div className="si-idx">
                      {variant.index} · {variant.tag}
                    </div>
                    <h2 className="si-card-title">{variant.title}</h2>
                    <p className="si-card-desc">{variant.description}</p>
                  </div>
                  <div className="si-ctrl-row">
                    <button
                      type="button"
                      className="si-btn"
                      onClick={() =>
                        setExpandedCode((prev) => ({
                          ...prev,
                          [variant.id]: !prev[variant.id],
                        }))
                      }
                    >
                      {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                      {isExpanded ? copy.hideCode : copy.showCode}
                    </button>
                    <button
                      type="button"
                      className="si-btn si-btn-copy"
                      data-copied={isCopied}
                      onClick={() => handleCopy(variant.id)}
                      aria-live="polite"
                    >
                      {isCopied ? <Check size={13} /> : <Copy size={13} />}
                      {isCopied ? copy.copied : copy.copyCode}
                    </button>
                  </div>
                </div>

                {variant.id === "horizontal" && (
                  <div className="si-stage">
                    <nav className="si-horiz-wrap" aria-label={variant.title}>
                      <div className="si-horiz-rail" aria-hidden="true">
                        <span
                          className="si-horiz-rail-fill"
                          style={{
                            width: `${railPercent}%`,
                            background:
                              errorIdx !== -1
                                ? "linear-gradient(90deg, #34d399, #f87171)"
                                : "linear-gradient(90deg, #34d399, #38bdf8)",
                          }}
                        />
                      </div>
                      <ol className="si-horiz-list">
                        {copy.steps.map((st, idx) => {
                          const state = getStepState(idx);
                          return (
                            <li key={st.title}>
                              <button
                                type="button"
                                className="si-horiz-btn"
                                aria-current={state === "active" ? "step" : undefined}
                                onClick={() => handleSelectStep(idx)}
                              >
                                <span className="si-node" data-state={state}>
                                  {state === "done" ? (
                                    <Check size={16} strokeWidth={2.8} />
                                  ) : state === "error" ? (
                                    <AlertTriangle size={16} />
                                  ) : (
                                    idx + 1
                                  )}
                                </span>
                                <div>
                                  <div
                                    style={{
                                      fontSize: "0.88rem",
                                      fontWeight:
                                        state === "active" || state === "done"
                                          ? 650
                                          : 500,
                                      color:
                                        state === "error"
                                          ? "#fca5a5"
                                          : state === "pending"
                                            ? "#94a3b8"
                                            : "#f8fafc",
                                    }}
                                  >
                                    {st.title}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "0.74rem",
                                      color: "#64748b",
                                    }}
                                  >
                                    {st.subtitle}
                                  </div>
                                </div>
                              </button>
                            </li>
                          );
                        })}
                      </ol>
                    </nav>
                  </div>
                )}

                {variant.id === "pipeline" && (
                  <div className="si-stage">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "0.85rem",
                        gap: "0.5rem",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono, monospace)",
                          fontSize: "0.72rem",
                          color: "#94a3b8",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {copy.elapsedLabel}: {formatDuration(
                          copy.steps
                            .slice(0, allDone ? STEP_COUNT : activeIdx)
                            .reduce((acc, s) => acc + s.durationSec, 0) +
                            (allDone ? 0 : elapsedTick)
                        )}
                      </span>
                      <button
                        type="button"
                        className="si-btn"
                        style={{ padding: "0.28rem 0.6rem", fontSize: "0.7rem" }}
                        onClick={() => setLogOpen((prev) => !prev)}
                      >
                        <Terminal size={12} />
                        {logOpen ? copy.hideLogs : copy.showLogs}
                      </button>
                    </div>
                    <ol className="si-pipe-list" aria-label={variant.title}>
                      {copy.steps.map((st, idx) => {
                        const state = getStepState(idx);
                        const isFocused = idx === activeIdx && !allDone;
                        const statusLabel =
                          state === "done"
                            ? copy.statusDone
                            : state === "error"
                              ? copy.statusError
                              : state === "active"
                                ? copy.statusActive
                                : copy.statusPending;
                        const timeText =
                          state === "done"
                            ? formatDuration(st.durationSec)
                            : state === "active" || state === "error"
                              ? formatDuration(elapsedTick)
                              : "--:--";

                        return (
                          <li
                            key={st.pipelineName}
                            className="si-pipe-item"
                            data-state={state}
                          >
                            <button
                              type="button"
                              className="si-pipe-row"
                              aria-current={state === "active" ? "step" : undefined}
                              onClick={() => handleSelectStep(idx)}
                            >
                              <span
                                className="si-node"
                                data-state={state}
                                style={{ width: 26, height: 26, fontSize: "0.72rem" }}
                              >
                                {state === "done" ? (
                                  <Check size={13} strokeWidth={3} />
                                ) : state === "error" ? (
                                  <AlertTriangle size={12} />
                                ) : (
                                  idx + 1
                                )}
                              </span>
                              <span
                                style={{
                                  fontSize: "0.88rem",
                                  fontWeight: 600,
                                  color:
                                    state === "pending" ? "#94a3b8" : "#f8fafc",
                                }}
                              >
                                {st.pipelineName}
                              </span>
                              <span
                                style={{
                                  marginLeft: "auto",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "0.65rem",
                                  fontFamily: "var(--font-mono, monospace)",
                                  fontSize: "0.7rem",
                                  fontVariantNumeric: "tabular-nums",
                                }}
                              >
                                <span
                                  style={{
                                    color:
                                      state === "done"
                                        ? "#34d399"
                                        : state === "error"
                                          ? "#f87171"
                                          : state === "active"
                                            ? "#38bdf8"
                                            : "#64748b",
                                  }}
                                >
                                  {statusLabel}
                                </span>
                                <span style={{ color: "#94a3b8" }}>{timeText}</span>
                              </span>
                            </button>
                            {logOpen && isFocused && (
                              <div className="si-log-box" role="status">
                                {st.pipelineLogs.map((line, i) => (
                                  <div key={line} style={{ color: i === 2 && state === "done" ? "#34d399" : "#cbd5e1" }}>
                                    <span style={{ color: "#64748b", marginRight: 8 }}>
                                      $
                                    </span>
                                    {line}
                                  </div>
                                ))}
                                {state === "error" && (
                                  <div style={{ color: "#fca5a5", marginTop: 4 }}>
                                    {copy.errorLogLine}
                                  </div>
                                )}
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}

                {variant.id === "segmented" && (
                  <div className="si-stage">
                    <div
                      style={{
                        maxWidth: 520,
                        margin: "0 auto",
                        padding: "1.25rem 1.35rem",
                        borderRadius: 16,
                        background: "#141821",
                        border: "1px solid rgba(148, 163, 184, 0.16)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          gap: "0.75rem",
                        }}
                      >
                        <span style={{ fontWeight: 650, fontSize: "0.96rem" }}>
                          {copy.modalTitle}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-mono, monospace)",
                            fontSize: "0.72rem",
                            fontVariantNumeric: "tabular-nums",
                            color:
                              errorIdx !== -1
                                ? "#fca5a5"
                                : allDone
                                  ? "#34d399"
                                  : "#38bdf8",
                          }}
                        >
                          {counterText}
                        </span>
                      </div>
                      <div
                        className="si-seg-grid"
                        role="progressbar"
                        aria-label={copy.modalTitle}
                        aria-valuemin={1}
                        aria-valuemax={STEP_COUNT}
                        aria-valuenow={allDone ? STEP_COUNT : activeIdx + 1}
                      >
                        {copy.steps.map((st, idx) => {
                          const state = getStepState(idx);
                          return (
                            <button
                              key={st.title}
                              type="button"
                              className="si-seg-pill"
                              aria-label={`${idx + 1}. ${st.title}`}
                              aria-current={state === "active" ? "step" : undefined}
                              onClick={() => handleSelectStep(idx)}
                            >
                              <span
                                className="si-seg-fill"
                                style={{
                                  width:
                                    state === "done" ||
                                    state === "active" ||
                                    state === "error"
                                      ? "100%"
                                      : "0%",
                                  background:
                                    state === "error"
                                      ? "#f87171"
                                      : state === "done"
                                        ? "#34d399"
                                        : "#38bdf8",
                                }}
                              />
                            </button>
                          );
                        })}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: "0.82rem",
                        }}
                      >
                        <strong style={{ color: "#f8fafc" }}>
                          {allDone
                            ? copy.doneCounter
                            : copy.steps[activeIdx].title}
                        </strong>
                        <span style={{ color: "#94a3b8" }}>
                          {allDone
                            ? copy.statusDone
                            : copy.steps[activeIdx].subtitle}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {variant.id === "editorial" && (
                  <div className="si-stage">
                    <nav className="si-roman-grid" aria-label={variant.title}>
                      {copy.steps.map((st, idx) => {
                        const state = getStepState(idx);
                        return (
                          <button
                            key={st.editorialTitle}
                            type="button"
                            className="si-roman-btn"
                            aria-current={state === "active" ? "step" : undefined}
                            onClick={() => handleSelectStep(idx)}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "baseline",
                                marginBottom: "0.55rem",
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: "var(--font-serif, Georgia, serif)",
                                  fontSize: "1.65rem",
                                  lineHeight: 1,
                                  color:
                                    state === "error"
                                      ? "#f87171"
                                      : state === "done"
                                        ? "#34d399"
                                        : state === "active"
                                          ? "#f8fafc"
                                          : "#475569",
                                }}
                              >
                                {ROMAN[idx]}
                              </span>
                              <span
                                style={{
                                  fontFamily: "var(--font-mono, monospace)",
                                  fontSize: "0.62rem",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.08em",
                                  color:
                                    state === "error"
                                      ? "#fca5a5"
                                      : state === "done"
                                        ? "#34d399"
                                        : state === "active"
                                          ? "#38bdf8"
                                          : "#64748b",
                                }}
                              >
                                {state === "done"
                                  ? copy.statusDone
                                  : state === "error"
                                    ? copy.statusError
                                    : state === "active"
                                      ? copy.statusActive
                                      : copy.statusPending}
                              </span>
                            </div>
                            <div
                              style={{
                                fontSize: "0.86rem",
                                fontWeight: 600,
                                color:
                                  state === "pending" ? "#94a3b8" : "#f8fafc",
                                marginBottom: "0.3rem",
                              }}
                            >
                              {st.editorialTitle}
                            </div>
                            <p
                              style={{
                                margin: 0,
                                fontSize: "0.75rem",
                                lineHeight: 1.5,
                                color: "#64748b",
                              }}
                            >
                              {st.editorialNote}
                            </p>
                            <span
                              className="si-roman-line"
                              style={{
                                transform:
                                  state === "done" ||
                                  state === "active" ||
                                  state === "error"
                                    ? "scaleX(1)"
                                    : "scaleX(0)",
                                background:
                                  state === "error"
                                    ? "#f87171"
                                    : state === "done"
                                      ? "#34d399"
                                      : "#38bdf8",
                              }}
                            />
                          </button>
                        );
                      })}
                    </nav>
                  </div>
                )}

                {isExpanded && <pre className="si-code-drawer">{snippet}</pre>}
              </article>
            );
          })}
        </div>
      </main>

      <footer className="si-footer">
        <div className="si-container">{copy.footer}</div>
      </footer>
    </div>
  );
}
