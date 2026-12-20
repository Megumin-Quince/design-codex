"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Pause,
  Play,
  XCircle,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  PROGRESS_BARS_COPY,
  type ProgressSize,
  type ProgressStatus,
  type ProgressVariantId,
} from "./copy";

const PRESETS = [18, 64, 100] as const;
const STATUS_KEYS: ProgressStatus[] = ["active", "success", "warning", "error"];
const SIZE_KEYS: ProgressSize[] = ["sm", "md", "lg"];
const TOTAL_MB = 1280;
const TICK_MARKS = Array.from({ length: 41 }, (_, i) => i);
const CARDINAL_TICKS = Array.from({ length: 24 }, (_, i) => i * 15);
const BRUTAL_BLOCKS = Array.from({ length: 10 }, (_, i) => i);

const STATUS_THEME: Record<
  ProgressStatus,
  { color: string; end: string; soft: string; ink: string; dark: string }
> = {
  active: {
    color: "var(--color-accent, #0066ff)",
    end: "var(--color-accent-cyan, #38bdf8)",
    soft: "var(--color-accent-soft, rgba(0, 102, 255, 0.14))",
    ink: "#0052cc",
    dark: "#38bdf8",
  },
  success: {
    color: "var(--color-success, #10b981)",
    end: "#34d399",
    soft: "var(--color-success-soft, rgba(16, 185, 129, 0.14))",
    ink: "#047857",
    dark: "#34d399",
  },
  warning: {
    color: "var(--color-warning, #f59e0b)",
    end: "#fbbf24",
    soft: "var(--color-warning-soft, rgba(245, 158, 11, 0.16))",
    ink: "#b45309",
    dark: "#fbbf24",
  },
  error: {
    color: "var(--color-error, #ef4444)",
    end: "#f87171",
    soft: "var(--color-error-soft, rgba(239, 68, 68, 0.14))",
    ink: "#b91c1c",
    dark: "#f87171",
  },
};

const SIZE_METRICS: Record<
  ProgressSize,
  {
    track: number;
    ringSize: number;
    ringStroke: number;
    ringFont: string;
    blockH: number;
    telemetryH: number;
  }
> = {
  sm: {
    track: 8,
    ringSize: 108,
    ringStroke: 7,
    ringFont: "1.3rem",
    blockH: 20,
    telemetryH: 10,
  },
  md: {
    track: 13,
    ringSize: 138,
    ringStroke: 10,
    ringFont: "1.75rem",
    blockH: 28,
    telemetryH: 16,
  },
  lg: {
    track: 18,
    ringSize: 166,
    ringStroke: 13,
    ringFont: "2.1rem",
    blockH: 38,
    telemetryH: 22,
  },
};

function getVariantSnippet(
  id: ProgressVariantId,
  value: number,
  status: ProgressStatus,
  trackHeight: number,
  ringSize: number,
  ringStroke: number
): string {
  const pct = Math.round(value);
  const accentHex =
    status === "success"
      ? "#10b981"
      : status === "warning"
        ? "#f59e0b"
        : status === "error"
          ? "#ef4444"
          : "#0066ff";
  const buffered = Math.min(100, pct + (pct === 100 ? 0 : 18));
  const filledBlocks = Math.round(pct / 10);

  if (id === "liquid") {
    return `<div class="pb-liquid-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
  <div class="pb-liquid-fill" style="width:${pct}%">
    <span class="pb-liquid-sheen" aria-hidden="true"></span>
  </div>
  <span class="pb-liquid-pill" style="left:${Math.min(93, Math.max(7, pct))}%">${pct}%</span>
</div>
<style>
  .pb-liquid-track { position:relative; height:${trackHeight}px; border-radius:9999px; background:rgba(15,23,42,.08); backdrop-filter:blur(12px); }
  .pb-liquid-fill { position:relative; height:100%; border-radius:inherit; overflow:hidden; background:linear-gradient(90deg,${accentHex},#38bdf8); transition:width 420ms cubic-bezier(.22,1,.36,1); }
  .pb-liquid-sheen { position:absolute; inset:0; background:linear-gradient(115deg,transparent 20%,rgba(255,255,255,.55) 50%,transparent 80%); animation:pb-caustic 1.85s linear infinite; }
  .pb-liquid-pill { position:absolute; top:-28px; transform:translateX(-50%); padding:2px 8px; border-radius:9999px; background:#fff; border:1px solid #e2e8f0; font:600 11px/1.3 "JetBrains Mono",monospace; font-variant-numeric:tabular-nums; }
  @keyframes pb-caustic { from { transform:translateX(-120%); } to { transform:translateX(120%); } }
</style>`;
  }

  if (id === "ring") {
    const r = (ringSize - ringStroke * 2 - 12) / 2;
    const c = Number((2 * Math.PI * r).toFixed(2));
    const offset = Number((c * (1 - pct / 100)).toFixed(2));
    return `<div class="pb-ring" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
  <svg width="${ringSize}" height="${ringSize}" viewBox="0 0 ${ringSize} ${ringSize}">
    <circle cx="${ringSize / 2}" cy="${ringSize / 2}" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="${ringStroke}" />
    <circle cx="${ringSize / 2}" cy="${ringSize / 2}" r="${r}" fill="none" stroke="${accentHex}" stroke-width="${ringStroke}" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${offset}" transform="rotate(-90 ${ringSize / 2} ${ringSize / 2})" style="transition:stroke-dashoffset 480ms cubic-bezier(.22,1,.36,1)" />
  </svg>
  <span class="pb-ring-val">${pct}%</span>
</div>
<style>
  .pb-ring { position:relative; display:inline-grid; place-items:center; }
  .pb-ring-val { position:absolute; font:700 24px/1 "JetBrains Mono",monospace; font-variant-numeric:tabular-nums; color:#0f172a; }
</style>`;
  }

  if (id === "buffer") {
    return `<div class="pb-buf-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
  <div class="pb-buf-ahead" style="width:${buffered}%"></div>
  <div class="pb-buf-fill" style="width:${pct}%"></div>
</div>
<style>
  .pb-buf-track { position:relative; height:${trackHeight}px; border-radius:9999px; background:#e2e8f0; overflow:hidden; }
  .pb-buf-ahead { position:absolute; inset:0 auto 0 0; background:#cbd5e1; transition:width 480ms ease; }
  .pb-buf-fill { position:relative; height:100%; border-radius:inherit; background:${accentHex}; transition:width 420ms cubic-bezier(.22,1,.36,1); }
</style>`;
  }

  if (id === "indeterminate") {
    return `<div class="pb-ind-track" role="progressbar" aria-label="Loading" aria-busy="true">
  <span class="pb-ind-bar pb-ind-a"></span>
  <span class="pb-ind-bar pb-ind-b"></span>
</div>
<style>
  .pb-ind-track { position:relative; height:${trackHeight}px; border-radius:9999px; background:#e2e8f0; overflow:hidden; }
  .pb-ind-bar { position:absolute; top:0; bottom:0; border-radius:9999px; background:linear-gradient(90deg,transparent,${accentHex},#38bdf8,transparent); }
  .pb-ind-a { width:44%; animation:pb-glide 1.65s cubic-bezier(.65,0,.35,1) infinite; }
  .pb-ind-b { width:28%; animation:pb-glide 1.65s cubic-bezier(.65,0,.35,1) .55s infinite; opacity:.75; }
  @keyframes pb-glide { from { transform:translateX(-110%); } to { transform:translateX(360%); } }
</style>`;
  }

  if (id === "brutal") {
    const blocks = Array.from(
      { length: 10 },
      (_, i) => `  <span class="${i < filledBlocks ? "on" : ""}"></span>`
    ).join("\n");
    return `<div class="pb-brutal" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
${blocks}
</div>
<style>
  .pb-brutal { display:grid; grid-template-columns:repeat(10,1fr); gap:4px; padding:5px; border:2px solid #111; background:#fff; box-shadow:4px 4px 0 #111; }
  .pb-brutal span { height:28px; border:2px solid #111; background:#f8fafc; transition:background 140ms steps(2); }
  .pb-brutal span.on { background:${accentHex}; }
</style>`;
  }

  return `<div class="pb-tel-panel">
  <div class="pb-tel-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
    <div class="pb-tel-fill" style="width:${pct}%"></div>
  </div>
</div>
<style>
  .pb-tel-panel { padding:16px; border-radius:14px; background:#09090b; border:1px solid #27272a; }
  .pb-tel-track { position:relative; height:${trackHeight}px; border-radius:3px; background:#18181b; overflow:hidden; }
  .pb-tel-fill { height:100%; background:${status === "active" ? "#38bdf8" : accentHex}; box-shadow:0 0 18px rgba(56,189,248,.45); transition:width 360ms cubic-bezier(.22,1,.36,1); }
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

export default function ProgressBarsDemo({ lang = "en" }: { lang?: Locale }) {
  const copy = pickLocalized(PROGRESS_BARS_COPY, lang);

  const [value, setValue] = useState(64);
  const [isSimulating, setIsSimulating] = useState(false);
  const [status, setStatus] = useState<ProgressStatus>("active");
  const [size, setSize] = useState<ProgressSize>("md");
  const [copiedId, setCopiedId] = useState<ProgressVariantId | null>(null);
  const [expandedCode, setExpandedCode] = useState<
    Partial<Record<ProgressVariantId, boolean>>
  >({});

  const valueRef = useRef(value);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    if (!isSimulating) return;
    let current = valueRef.current;
    const timer = window.setInterval(() => {
      current = Math.min(100, current + 1.5);
      valueRef.current = current;
      setValue(current);
      if (current >= 100) {
        window.clearInterval(timer);
        setIsSimulating(false);
        setStatus("success");
      }
    }, 55);
    return () => window.clearInterval(timer);
  }, [isSimulating]);

  const rounded = Math.round(value);
  const bufferValue =
    rounded >= 100
      ? 100
      : Math.min(100, rounded + 14 + Math.round(((100 - rounded) * 0.1)));
  const transferredMb = Math.round((TOTAL_MB * rounded) / 100);
  const speedMbs =
    status === "error"
      ? 0
      : status === "warning"
        ? 14.2
        : rounded >= 100
          ? 0
          : Number((58.4 + Math.sin(rounded * 0.14) * 9.6).toFixed(1));
  const etaSeconds =
    speedMbs > 0 ? Math.max(1, Math.ceil((TOTAL_MB - transferredMb) / speedMbs)) : 0;
  const filledBlocks = Math.round(rounded / 10);
  const gbps = Number(((rounded / 100) * 9.4).toFixed(2));

  const effectiveTheme = STATUS_THEME[status];
  const metrics = SIZE_METRICS[size];
  const ringRadius = (metrics.ringSize - metrics.ringStroke * 2 - 14) / 2;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - value / 100);

  const handleToggleSimulate = () => {
    if (isSimulating) {
      setIsSimulating(false);
      return;
    }
    if (value >= 100) {
      setValue(0);
    }
    if (status === "success" || status === "error") {
      setStatus("active");
    }
    setIsSimulating(true);
  };

  const handlePreset = (preset: number) => {
    setIsSimulating(false);
    setValue(preset);
    if (preset === 100) setStatus("success");
    else if (status === "success") setStatus("active");
  };

  const handleCopy = (id: ProgressVariantId) => {
    const snippet = getVariantSnippet(
      id,
      value,
      status,
      metrics.track,
      metrics.ringSize,
      metrics.ringStroke
    );
    void copyTextFallback(snippet).then(() => {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1700);
    });
  };

  const renderStatusIcon = () => {
    if (status === "success") return <CheckCircle2 size={14} />;
    if (status === "warning") return <AlertTriangle size={14} />;
    if (status === "error") return <XCircle size={14} />;
    return null;
  };

  const stateCaption =
    status === "error"
      ? copy.failedText
      : status === "warning"
        ? copy.retryingText
        : rounded >= 100
          ? copy.completeText
          : isSimulating
            ? copy.statuses.active
            : copy.pausedText;

  return (
    <div className="pb-root">
      <style>{`
        .pb-root {
          min-height: 100vh;
          overflow-x: clip;
          background-color: var(--color-bg, #f8fafc);
          background-image:
            radial-gradient(60% 42% at 15% 0%, rgba(0, 102, 255, 0.08), transparent 65%),
            radial-gradient(48% 36% at 88% 8%, rgba(16, 185, 129, 0.08), transparent 62%),
            radial-gradient(circle at 1px 1px, rgba(15, 23, 42, 0.065) 1px, transparent 0);
          background-size: auto, auto, 24px 24px;
          color: var(--color-text, #0f172a);
          font-family: var(--font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
        }
        .pb-container {
          max-width: var(--container-max, 1180px);
          margin: 0 auto;
          padding: 0 clamp(1rem, 3vw, 2rem);
        }
        .pb-hero {
          padding: clamp(2.5rem, 5vw, 3.75rem) 0 1.75rem;
        }
        .pb-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.3rem 0.75rem;
          border-radius: 9999px;
          border: 1px solid var(--color-border, #e2e8f0);
          background: rgba(255, 255, 255, 0.85);
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--color-accent, #0066ff);
        }
        .pb-hero-title {
          margin: 1rem 0 0.65rem;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: var(--text-title, clamp(1.9rem, 4vw, 3rem));
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.08;
        }
        .pb-hero-sub {
          margin: 0;
          max-width: 64ch;
          font-size: 0.98rem;
          line-height: 1.6;
          color: var(--color-text-muted, #475569);
        }
        .pb-lab-bar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(248, 250, 252, 0.88);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-top: 1px solid rgba(15, 23, 42, 0.06);
          border-bottom: 1px solid var(--color-border, #e2e8f0);
        }
        .pb-lab-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem 1.1rem;
          padding: 0.8rem 0;
        }
        .pb-ctrl-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
        }
        .pb-ctrl-label {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.69rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--color-text-subtle, #64748b);
        }
        .pb-slider {
          width: 132px;
          accent-color: #0066ff;
          cursor: pointer;
        }
        .pb-readout-pill {
          min-width: 48px;
          text-align: center;
          padding: 0.25rem 0.55rem;
          border-radius: 9999px;
          background: #0f172a;
          color: #ffffff;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.75rem;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
        }
        .pb-seg {
          display: inline-flex;
          align-items: center;
          padding: 2px;
          border-radius: 9999px;
          background: var(--color-surface-muted, #f1f5f9);
          border: 1px solid var(--color-border, #e2e8f0);
        }
        .pb-seg-btn {
          border: none;
          background: transparent;
          color: var(--color-text-muted, #475569);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.3rem 0.65rem;
          border-radius: 9999px;
          cursor: pointer;
          transition: background 180ms ease, color 180ms ease;
          white-space: nowrap;
        }
        .pb-seg-btn[data-active="true"] {
          background: #ffffff;
          color: #0f172a;
          box-shadow: 0 1px 4px rgba(15, 23, 42, 0.12);
        }
        .pb-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.38rem;
          padding: 0.4rem 0.85rem;
          border-radius: 9999px;
          border: 1px solid #0f172a;
          background: #0f172a;
          color: #ffffff;
          font-size: 0.76rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 150ms ease, background 180ms ease;
          white-space: nowrap;
        }
        .pb-btn-primary[data-playing="true"] {
          background: #0066ff;
          border-color: #0066ff;
        }
        .pb-btn-primary:active {
          transform: scale(0.97);
        }
        .pb-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25rem;
          padding: 2rem 0 3.5rem;
        }
        .pb-card {
          display: flex;
          flex-direction: column;
          border-radius: var(--radius-card, 20px);
          background: var(--color-surface, #ffffff);
          border: 1px solid var(--color-border, #e2e8f0);
          box-shadow: var(--shadow-sheet, 0 12px 32px -20px rgba(15, 23, 42, 0.16));
          padding: clamp(1.1rem, 2.5vw, 1.5rem);
          min-width: 0;
        }
        .pb-card-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 1.1rem;
        }
        .pb-card-index {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--color-text-subtle, #64748b);
          margin-bottom: 0.35rem;
        }
        .pb-tag-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--color-accent, #0066ff);
        }
        .pb-card-title {
          margin: 0 0 0.25rem;
          font-size: 1.06rem;
          font-weight: 650;
          letter-spacing: -0.015em;
          color: var(--color-text, #0f172a);
        }
        .pb-card-desc {
          margin: 0;
          font-size: 0.84rem;
          line-height: 1.5;
          color: var(--color-text-muted, #475569);
        }
        .pb-stage {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: 186px;
          border-radius: 14px;
          border: 1px solid rgba(15, 23, 42, 0.06);
          background: linear-gradient(180deg, rgba(248, 250, 252, 0.9), rgba(241, 245, 249, 0.65));
          padding: 1.35rem clamp(0.9rem, 2.2vw, 1.35rem);
        }
        .pb-stage-dark {
          background: #09090b;
          border-color: #27272a;
          color: #f8fafc;
        }
        .pb-stage-liquid {
          background:
            radial-gradient(60% 90% at 15% 20%, rgba(125, 211, 252, 0.34), transparent 65%),
            radial-gradient(60% 90% at 85% 80%, rgba(167, 243, 208, 0.32), transparent 65%),
            #eef4ff;
          border-color: rgba(255, 255, 255, 0.9);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85);
        }
        .pb-stage-brutal {
          background: #fffdf7;
          border: 2px solid #111111;
          border-radius: 0;
        }
        .pb-card-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.6rem;
          margin-top: 1rem;
          padding-top: 0.85rem;
          border-top: 1px solid rgba(15, 23, 42, 0.07);
        }
        .pb-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.32rem;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.22rem 0.58rem;
          border-radius: 9999px;
          white-space: nowrap;
        }
        .pb-actions {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
        }
        .pb-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.34rem 0.65rem;
          border-radius: 8px;
          border: 1px solid var(--color-border, #e2e8f0);
          background: #ffffff;
          color: var(--color-text-muted, #475569);
          font-size: 0.74rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 150ms ease, color 150ms ease, border-color 150ms ease;
          white-space: nowrap;
        }
        .pb-btn-ghost:hover {
          background: #f1f5f9;
          color: #0f172a;
        }
        .pb-btn-copy[data-copied="true"] {
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.12);
          color: #047857;
        }
        .pb-code-drawer {
          margin-top: 0.75rem;
          padding: 0.85rem 1rem;
          border-radius: 12px;
          background: #0f172a;
          color: #e2e8f0;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.73rem;
          line-height: 1.55;
          overflow-x: auto;
          white-space: pre;
          margin-bottom: 0;
        }
        .pb-row-between {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 0.5rem;
        }
        .pb-sample-label {
          font-size: 0.86rem;
          font-weight: 600;
          color: #0f172a;
        }
        .pb-sample-meta {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          color: #475569;
          font-variant-numeric: tabular-nums;
        }
        .pb-liquid-track {
          position: relative;
          width: 100%;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.62);
          border: 1px solid rgba(255, 255, 255, 0.9);
          box-shadow:
            inset 0 2px 4px rgba(15, 23, 42, 0.08),
            0 6px 18px -10px rgba(15, 23, 42, 0.18);
          backdrop-filter: blur(14px);
          margin-top: 2.3rem;
        }
        .pb-liquid-fill {
          position: relative;
          height: 100%;
          border-radius: 9999px;
          overflow: hidden;
          transition:
            width var(--duration-fill, 420ms) var(--ease-progress, cubic-bezier(0.22, 1, 0.36, 1)),
            background 240ms ease;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55);
        }
        .pb-liquid-sheen {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            115deg,
            transparent 18%,
            rgba(255, 255, 255, 0.6) 50%,
            transparent 82%
          );
          animation: pb-caustic var(--duration-shimmer, 1850ms) linear infinite;
        }
        .pb-liquid-pill {
          position: absolute;
          top: -32px;
          transform: translateX(-50%);
          padding: 3px 9px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid rgba(15, 23, 42, 0.12);
          box-shadow: 0 6px 16px -6px rgba(15, 23, 42, 0.24);
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          color: #0f172a;
          transition: left var(--duration-fill, 420ms) var(--ease-progress, cubic-bezier(0.22, 1, 0.36, 1));
          white-space: nowrap;
        }
        .pb-ind-track {
          position: relative;
          width: 100%;
          border-radius: 9999px;
          background: rgba(15, 23, 42, 0.08);
          overflow: hidden;
        }
        .pb-ind-ribbon {
          position: absolute;
          top: 0;
          bottom: 0;
          border-radius: 9999px;
          will-change: transform;
        }
        .pb-ind-a {
          width: 46%;
          animation: pb-glide 1650ms cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        .pb-ind-b {
          width: 28%;
          opacity: 0.72;
          animation: pb-glide 1650ms cubic-bezier(0.65, 0, 0.35, 1) 540ms infinite;
        }
        .pb-brutal-frame {
          display: grid;
          grid-template-columns: repeat(10, minmax(0, 1fr));
          gap: 5px;
          padding: 6px;
          background: #ffffff;
          border: 2px solid #111111;
          box-shadow: var(--shadow-brutal, 4px 4px 0 #111111);
        }
        .pb-brutal-cell {
          border: 2px solid #111111;
          background: #f1f5f9;
          transition: background 140ms steps(2), transform 140ms ease;
        }
        .pb-brutal-cell[data-on="true"] {
          transform: translateY(-1px);
        }
        .pb-tel-track {
          position: relative;
          width: 100%;
          border-radius: 4px;
          background: #18181b;
          border: 1px solid #27272a;
          overflow: hidden;
        }
        .pb-tel-fill {
          position: relative;
          height: 100%;
          transition: width 360ms var(--ease-progress, cubic-bezier(0.22, 1, 0.36, 1));
        }
        .pb-tel-ruler {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-top: 6px;
        }
        .pb-tel-tick {
          width: 1px;
          background: #3f3f46;
        }
        .pb-footer {
          border-top: 1px solid var(--color-border, #e2e8f0);
          padding: 1.5rem 0 2.75rem;
          text-align: center;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          color: var(--color-text-subtle, #64748b);
        }
        @keyframes pb-caustic {
          from { transform: translate3d(-120%, 0, 0); }
          to { transform: translate3d(120%, 0, 0); }
        }
        @keyframes pb-glide {
          from { transform: translate3d(-120%, 0, 0); }
          to { transform: translate3d(380%, 0, 0); }
        }
        @media (max-width: 900px) {
          .pb-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        @media (max-width: 520px) {
          .pb-lab-inner {
            gap: 0.65rem;
          }
          .pb-slider {
            width: 108px;
          }
          .pb-card-foot {
            flex-wrap: wrap;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .pb-liquid-fill,
          .pb-liquid-pill,
          .pb-brutal-cell,
          .pb-tel-fill {
            transition-duration: 0.01ms !important;
          }
          .pb-liquid-sheen,
          .pb-ind-a,
          .pb-ind-b {
            animation: none !important;
          }
          .pb-ind-a {
            width: 55%;
            transform: translate3d(40%, 0, 0);
          }
          .pb-ind-b {
            display: none;
          }
        }
      `}</style>

      <header className="pb-hero">
        <div className="pb-container">
          <span className="pb-eyebrow">{copy.eyebrow}</span>
          <h1 className="pb-hero-title">{copy.title}</h1>
          <p className="pb-hero-sub">{copy.subtitle}</p>
        </div>
      </header>

      <section className="pb-lab-bar" aria-label={copy.controlsAria}>
        <div className="pb-container pb-lab-inner">
          <div className="pb-ctrl-group">
            <label htmlFor="pb-value-range" className="pb-ctrl-label">
              {copy.valueLabel}
            </label>
            <input
              id="pb-value-range"
              type="range"
              min={0}
              max={100}
              value={rounded}
              aria-label={copy.sliderAria}
              onChange={(e) => {
                setIsSimulating(false);
                const next = Number(e.target.value);
                setValue(next);
                if (next === 100) setStatus("success");
                else if (status === "success") setStatus("active");
              }}
              className="pb-slider"
            />
            <span className="pb-readout-pill">{rounded}%</span>
          </div>

          <div className="pb-ctrl-group" role="group" aria-label={copy.presetsLabel}>
            {PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                className="pb-seg-btn"
                data-active={rounded === preset}
                onClick={() => handlePreset(preset)}
                style={{
                  border: "1px solid var(--color-border, #e2e8f0)",
                  background: rounded === preset ? "#0f172a" : "#ffffff",
                  color: rounded === preset ? "#ffffff" : "#334155",
                  fontFamily: "var(--font-mono, monospace)",
                }}
              >
                {preset}%
              </button>
            ))}
            <button
              type="button"
              className="pb-btn-primary"
              data-playing={isSimulating}
              onClick={handleToggleSimulate}
            >
              {isSimulating ? <Pause size={13} /> : <Play size={13} />}
              {isSimulating ? copy.pauseLabel : copy.playLabel}
            </button>
          </div>

          <div className="pb-ctrl-group">
            <div className="pb-seg" role="group" aria-label={copy.statusLabel}>
              {STATUS_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  className="pb-seg-btn"
                  data-active={status === key}
                  onClick={() => setStatus(key)}
                >
                  {copy.statuses[key]}
                </button>
              ))}
            </div>
            <div className="pb-seg" role="group" aria-label={copy.sizeLabel}>
              {SIZE_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  className="pb-seg-btn"
                  data-active={size === key}
                  onClick={() => setSize(key)}
                >
                  {copy.sizes[key]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="pb-container">
        <div className="pb-grid">
          {copy.variants.map((variant) => {
            const isCopied = copiedId === variant.id;
            const isExpanded = Boolean(expandedCode[variant.id]);
            const snippet = getVariantSnippet(
              variant.id,
              value,
              status,
              metrics.track,
              metrics.ringSize,
              metrics.ringStroke
            );

            return (
              <article key={variant.id} className="pb-card">
                <div className="pb-card-head">
                  <div style={{ minWidth: 0 }}>
                    <div className="pb-card-index">
                      <span
                        className="pb-tag-dot"
                        style={{
                          background:
                            variant.id === "brutal"
                              ? "#111111"
                              : variant.id === "telemetry"
                                ? "#38bdf8"
                                : effectiveTheme.color,
                        }}
                      />
                      <span>
                        {variant.index} · {variant.tag}
                      </span>
                    </div>
                    <h2 className="pb-card-title">{variant.title}</h2>
                    <p className="pb-card-desc">{variant.description}</p>
                  </div>
                </div>

                {variant.id === "liquid" && (
                  <div className="pb-stage pb-stage-liquid">
                    <div className="pb-row-between">
                      <span className="pb-sample-label">{variant.sampleLabel}</span>
                      <span className="pb-sample-meta">{variant.sampleDetail}</span>
                    </div>
                    <div
                      className="pb-liquid-track"
                      style={{ height: metrics.track }}
                      role="progressbar"
                      aria-label={variant.sampleLabel}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={rounded}
                    >
                      <div
                        className="pb-liquid-fill"
                        style={{
                          width: `${value}%`,
                          background: `linear-gradient(90deg, ${effectiveTheme.color}, ${effectiveTheme.end})`,
                        }}
                      >
                        {status !== "error" && (
                          <span className="pb-liquid-sheen" aria-hidden="true" />
                        )}
                      </div>
                      <span
                        className="pb-liquid-pill"
                        style={{
                          left: `${Math.min(93, Math.max(7, value))}%`,
                          color: effectiveTheme.ink,
                        }}
                      >
                        {rounded}%
                      </span>
                    </div>
                  </div>
                )}

                {variant.id === "ring" && (
                  <div
                    className="pb-stage"
                    style={{
                      flexDirection: "row",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-around",
                      gap: "1rem",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        display: "inline-grid",
                        placeItems: "center",
                      }}
                      role="progressbar"
                      aria-label={variant.sampleLabel}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={rounded}
                    >
                      <svg
                        width={metrics.ringSize}
                        height={metrics.ringSize}
                        viewBox={`0 0 ${metrics.ringSize} ${metrics.ringSize}`}
                      >
                        {CARDINAL_TICKS.map((deg) => {
                          const rad = (deg * Math.PI) / 180;
                          const c = metrics.ringSize / 2;
                          const r1 = c - 3;
                          const r2 = deg % 90 === 0 ? c - 9 : c - 6;
                          return (
                            <line
                              key={deg}
                              x1={c + Math.cos(rad) * r1}
                              y1={c + Math.sin(rad) * r1}
                              x2={c + Math.cos(rad) * r2}
                              y2={c + Math.sin(rad) * r2}
                              stroke={deg % 90 === 0 ? "#94a3b8" : "#cbd5e1"}
                              strokeWidth={deg % 90 === 0 ? 1.5 : 1}
                              strokeLinecap="round"
                            />
                          );
                        })}
                        <circle
                          cx={metrics.ringSize / 2}
                          cy={metrics.ringSize / 2}
                          r={ringRadius}
                          fill="none"
                          stroke="#e2e8f0"
                          strokeWidth={metrics.ringStroke}
                        />
                        <circle
                          cx={metrics.ringSize / 2}
                          cy={metrics.ringSize / 2}
                          r={ringRadius}
                          fill="none"
                          stroke={effectiveTheme.color}
                          strokeWidth={metrics.ringStroke}
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringDashOffset}
                          transform={`rotate(-90 ${metrics.ringSize / 2} ${metrics.ringSize / 2})`}
                          style={{
                            transition:
                              "stroke-dashoffset 480ms cubic-bezier(0.22, 1, 0.36, 1), stroke 240ms ease",
                          }}
                        />
                      </svg>
                      <div
                        style={{
                          position: "absolute",
                          textAlign: "center",
                          lineHeight: 1.15,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "var(--font-mono, monospace)",
                            fontWeight: 700,
                            fontSize: metrics.ringFont,
                            fontVariantNumeric: "tabular-nums",
                            color: "#0f172a",
                          }}
                        >
                          {rounded}%
                        </div>
                        <div
                          style={{
                            fontSize: "0.66rem",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            color: "#64748b",
                          }}
                        >
                          {copy.ringCaption}
                        </div>
                      </div>
                    </div>
                    <div style={{ minWidth: 140 }}>
                      <div className="pb-sample-label" style={{ marginBottom: 4 }}>
                        {variant.sampleLabel}
                      </div>
                      <div className="pb-sample-meta" style={{ marginBottom: 10 }}>
                        {variant.sampleDetail}
                      </div>
                      <span
                        className="pb-badge"
                        style={{
                          background: effectiveTheme.soft,
                          color: effectiveTheme.ink,
                        }}
                      >
                        {renderStatusIcon()}
                        {copy.statuses[status]} · {stateCaption}
                      </span>
                    </div>
                  </div>
                )}

                {variant.id === "buffer" && (
                  <div className="pb-stage">
                    <div className="pb-row-between" style={{ marginBottom: 10 }}>
                      <span className="pb-sample-label">{variant.sampleLabel}</span>
                      <span
                        className="pb-sample-meta"
                        style={{ color: effectiveTheme.ink, fontWeight: 700 }}
                      >
                        {rounded}%
                      </span>
                    </div>
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: metrics.track,
                        borderRadius: 9999,
                        background: "#e2e8f0",
                        overflow: "hidden",
                      }}
                      role="progressbar"
                      aria-label={variant.sampleLabel}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={rounded}
                    >
                      <div
                        style={{
                          position: "absolute",
                          inset: "0 auto 0 0",
                          width: `${bufferValue}%`,
                          borderRadius: 9999,
                          background: "var(--color-buffer, #cbd5e1)",
                          transition: "width 520ms ease",
                        }}
                      />
                      <div
                        style={{
                          position: "relative",
                          height: "100%",
                          width: `${value}%`,
                          borderRadius: 9999,
                          background: effectiveTheme.color,
                          transition:
                            "width 420ms cubic-bezier(0.22, 1, 0.36, 1), background 240ms ease",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                        gap: "0.5rem",
                        marginTop: 14,
                        fontFamily: "var(--font-mono, monospace)",
                        fontSize: "0.72rem",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      <div>
                        <div style={{ color: "#64748b", fontSize: "0.64rem" }}>
                          {copy.bufferLabel}
                        </div>
                        <strong style={{ color: "#0f172a" }}>{bufferValue}%</strong>
                      </div>
                      <div>
                        <div style={{ color: "#64748b", fontSize: "0.64rem" }}>
                          {copy.speedLabel}
                        </div>
                        <strong style={{ color: "#0f172a" }}>
                          {speedMbs.toFixed(1)} MB/s
                        </strong>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ color: "#64748b", fontSize: "0.64rem" }}>
                          {copy.etaLabel}
                        </div>
                        <strong style={{ color: "#0f172a" }}>
                          {etaSeconds > 0 ? `${etaSeconds}s` : copy.completeText}
                        </strong>
                      </div>
                    </div>
                    <div
                      className="pb-sample-meta"
                      style={{ marginTop: 10, fontSize: "0.68rem" }}
                    >
                      {transferredMb} / {TOTAL_MB} MB · {variant.sampleDetail}
                    </div>
                  </div>
                )}

                {variant.id === "indeterminate" && (
                  <div className="pb-stage">
                    <div className="pb-row-between" style={{ marginBottom: 14 }}>
                      <span className="pb-sample-label">{variant.sampleLabel}</span>
                      <span
                        className="pb-badge"
                        style={{
                          background: effectiveTheme.soft,
                          color: effectiveTheme.ink,
                        }}
                      >
                        {copy.indeterminateLabel}
                      </span>
                    </div>
                    <div
                      className="pb-ind-track"
                      style={{ height: metrics.track }}
                      role="progressbar"
                      aria-label={copy.indeterminateHint}
                      aria-busy="true"
                    >
                      <span
                        className="pb-ind-ribbon pb-ind-a"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${effectiveTheme.color}, ${effectiveTheme.end}, transparent)`,
                        }}
                      />
                      <span
                        className="pb-ind-ribbon pb-ind-b"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${effectiveTheme.end}, transparent)`,
                        }}
                      />
                    </div>
                    <div
                      role="status"
                      style={{
                        marginTop: 14,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.78rem",
                        color: "#475569",
                      }}
                    >
                      <span>{copy.indeterminateHint}</span>
                      <span className="pb-sample-meta" style={{ fontSize: "0.68rem" }}>
                        {variant.sampleDetail}
                      </span>
                    </div>
                  </div>
                )}

                {variant.id === "brutal" && (
                  <div className="pb-stage pb-stage-brutal">
                    <div
                      className="pb-row-between"
                      style={{
                        marginBottom: 12,
                        fontFamily: "var(--font-mono, monospace)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 800,
                          letterSpacing: "0.06em",
                          color: "#111111",
                        }}
                      >
                        {variant.sampleLabel}
                      </span>
                      <span
                        style={{
                          fontSize: "0.95rem",
                          fontWeight: 800,
                          fontVariantNumeric: "tabular-nums",
                          padding: "1px 7px",
                          background: "#111111",
                          color: "#ffffff",
                        }}
                      >
                        {filledBlocks}/10 · {rounded}%
                      </span>
                    </div>
                    <div
                      className="pb-brutal-frame"
                      role="progressbar"
                      aria-label={variant.sampleLabel}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={rounded}
                    >
                      {BRUTAL_BLOCKS.map((idx) => {
                        const on = idx < filledBlocks;
                        return (
                          <span
                            key={idx}
                            className="pb-brutal-cell"
                            data-on={on}
                            style={{
                              height: metrics.blockH,
                              background: on
                                ? status === "active"
                                  ? "#0066ff"
                                  : effectiveTheme.color
                                : "#f1f5f9",
                              transitionDelay: on ? `${idx * 18}ms` : "0ms",
                            }}
                          />
                        );
                      })}
                    </div>
                    <div
                      className="pb-row-between"
                      style={{
                        marginTop: 12,
                        fontFamily: "var(--font-mono, monospace)",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        color: "#111111",
                      }}
                    >
                      <span>{variant.sampleDetail}</span>
                      <span>
                        {copy.blocksLabel}: {filledBlocks * 10}%
                      </span>
                    </div>
                  </div>
                )}

                {variant.id === "telemetry" && (
                  <div className="pb-stage pb-stage-dark">
                    <div className="pb-row-between" style={{ marginBottom: 10 }}>
                      <span
                        style={{
                          fontFamily: "var(--font-mono, monospace)",
                          fontSize: "0.74rem",
                          fontWeight: 600,
                          letterSpacing: "0.06em",
                          color: "#e2e8f0",
                        }}
                      >
                        {variant.sampleLabel}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-mono, monospace)",
                          fontSize: "0.95rem",
                          fontWeight: 700,
                          fontVariantNumeric: "tabular-nums",
                          color: effectiveTheme.dark,
                        }}
                      >
                        {gbps.toFixed(2)} Gbps
                      </span>
                    </div>
                    <div
                      className="pb-tel-track"
                      style={{ height: metrics.telemetryH }}
                      role="progressbar"
                      aria-label={variant.sampleLabel}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={rounded}
                    >
                      <div
                        className="pb-tel-fill"
                        style={{
                          width: `${value}%`,
                          background: `linear-gradient(90deg, ${effectiveTheme.dark}99, ${effectiveTheme.dark})`,
                          boxShadow: `0 0 18px ${effectiveTheme.dark}66`,
                        }}
                      />
                    </div>
                    <div className="pb-tel-ruler" aria-label={copy.telemetryScaleAria}>
                      {TICK_MARKS.map((tick) => {
                        const major = tick % 10 === 0;
                        const mid = tick % 5 === 0 && !major;
                        const activeTick = tick * 2.5 <= rounded;
                        return (
                          <span
                            key={tick}
                            className="pb-tel-tick"
                            style={{
                              height: major ? 10 : mid ? 6 : 4,
                              background: activeTick
                                ? effectiveTheme.dark
                                : major
                                  ? "#71717a"
                                  : "#27272a",
                            }}
                          />
                        );
                      })}
                    </div>
                    <div
                      className="pb-row-between"
                      style={{
                        marginTop: 6,
                        fontFamily: "var(--font-mono, monospace)",
                        fontSize: "0.64rem",
                        color: "#71717a",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      <span>0</span>
                      <span>25</span>
                      <span>50</span>
                      <span>75</span>
                      <span>100%</span>
                    </div>
                    <div
                      className="pb-row-between"
                      style={{
                        marginTop: 10,
                        fontFamily: "var(--font-mono, monospace)",
                        fontSize: "0.67rem",
                        color: "#a1a1aa",
                      }}
                    >
                      <span>{copy.throughputLabel}</span>
                      <span>
                        {rounded}% · {variant.sampleDetail}
                      </span>
                    </div>
                  </div>
                )}

                <div className="pb-card-foot">
                  <span
                    className="pb-badge"
                    style={{
                      background:
                        variant.id === "indeterminate"
                          ? "rgba(15, 23, 42, 0.06)"
                          : effectiveTheme.soft,
                      color:
                        variant.id === "indeterminate"
                          ? "#334155"
                          : effectiveTheme.ink,
                    }}
                  >
                    {variant.id === "indeterminate"
                      ? copy.indeterminateLabel
                      : `${copy.determinateLabel} · ${rounded}%`}
                  </span>
                  <div className="pb-actions">
                    <button
                      type="button"
                      className="pb-btn-ghost"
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
                      className="pb-btn-ghost pb-btn-copy"
                      data-copied={isCopied}
                      onClick={() => handleCopy(variant.id)}
                      aria-live="polite"
                    >
                      {isCopied ? <Check size={13} /> : <Copy size={13} />}
                      {isCopied ? copy.copied : copy.copyCode}
                    </button>
                  </div>
                </div>

                {isExpanded && <pre className="pb-code-drawer">{snippet}</pre>}
              </article>
            );
          })}
        </div>
      </main>

      <footer className="pb-footer">
        <div className="pb-container">{copy.footer}</div>
      </footer>
    </div>
  );
}
