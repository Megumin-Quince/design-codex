"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, Copy, Sparkles, Star } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  SKELETON_COPY,
  type ShimmerEffect,
  type ShimmerSpeed,
} from "./copy";

const SPEED_MS: Record<ShimmerSpeed, number> = {
  slow: 2200,
  normal: 1400,
  fast: 850,
};

type PatternId = "editorial" | "ecommerce" | "table" | "aiChat" | "glassProfile";

const PATTERN_SNIPPETS: Record<PatternId, string> = {
  editorial: `<!-- Editorial Article Skeleton (Zero CLS) -->
<article class="sk-card" aria-busy="true">
  <div class="sk-media sk-shimmer"></div>
  <div class="sk-body">
    <div class="sk-pill sk-shimmer"></div>
    <div class="sk-line sk-lg sk-shimmer"></div>
    <div class="sk-line sk-w80 sk-shimmer"></div>
    <div class="sk-line sk-w60 sk-shimmer"></div>
    <div class="sk-row">
      <div class="sk-avatar sk-shimmer"></div>
      <div class="sk-stack">
        <div class="sk-line sk-w40 sk-shimmer"></div>
        <div class="sk-line sk-xs sk-w25 sk-shimmer"></div>
      </div>
    </div>
  </div>
</article>
<style>
  .sk-card { background: var(--color-surface, #fff); border: 1px solid var(--color-border, #e2e8f0); border-radius: var(--radius-card, 18px); overflow: hidden; }
  .sk-media { aspect-ratio: 16/9; background: var(--sk-base, #e9edf3); }
  .sk-body { padding: 1.25rem; display: grid; gap: 0.65rem; }
  .sk-pill { width: 72px; height: 22px; border-radius: 9999px; background: var(--sk-base, #e9edf3); }
  .sk-line { height: 12px; border-radius: var(--radius-bar, 6px); background: var(--sk-base, #e9edf3); }
  .sk-lg { height: 20px; width: 92%; } .sk-xs { height: 10px; }
  .sk-w80 { width: 80%; } .sk-w60 { width: 60%; } .sk-w40 { width: 120px; } .sk-w25 { width: 72px; }
  .sk-row { display: flex; align-items: center; gap: 0.75rem; margin-top: 0.35rem; }
  .sk-avatar { width: 36px; height: 36px; border-radius: 9999px; background: var(--sk-base, #e9edf3); }
  .sk-stack { display: grid; gap: 0.35rem; }
  .sk-shimmer { position: relative; overflow: hidden; }
  .sk-shimmer::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, var(--sk-highlight, #f8fafc), transparent); transform: translateX(-100%); animation: sk-wave var(--sk-duration, 1400ms) linear infinite; }
  @keyframes sk-wave { to { transform: translateX(100%); } }
  @media (prefers-reduced-motion: reduce) { .sk-shimmer::after { animation: none; opacity: 0; } }
</style>`,
  ecommerce: `<!-- E-Commerce 3-Column Product Shelf Skeleton -->
<div class="sk-shelf" aria-busy="true">
  <div class="sk-product"><div class="sk-sq sk-shimmer"></div><div class="sk-line sk-shimmer"></div><div class="sk-line sk-half sk-shimmer"></div></div>
  <div class="sk-product"><div class="sk-sq sk-shimmer"></div><div class="sk-line sk-shimmer"></div><div class="sk-line sk-half sk-shimmer"></div></div>
  <div class="sk-product"><div class="sk-sq sk-shimmer"></div><div class="sk-line sk-shimmer"></div><div class="sk-line sk-half sk-shimmer"></div></div>
</div>
<style>
  .sk-shelf { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
  .sk-product { display: grid; gap: 0.6rem; padding: 0.85rem; background: var(--color-surface, #fff); border: 1px solid var(--color-border, #e2e8f0); border-radius: 14px; }
  .sk-sq { aspect-ratio: 1; border-radius: 10px; background: var(--sk-base, #e9edf3); }
  .sk-line { height: 12px; border-radius: var(--radius-bar, 6px); background: var(--sk-base, #e9edf3); }
  .sk-half { width: 55%; }
  .sk-shimmer { position: relative; overflow: hidden; }
  .sk-shimmer::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, var(--sk-highlight, #f8fafc), transparent); transform: translateX(-100%); animation: sk-wave var(--sk-duration, 1400ms) linear infinite; }
  @media (max-width: 680px) { .sk-shelf { grid-template-columns: 1fr; } }
  @keyframes sk-wave { to { transform: translateX(100%); } }
</style>`,
  table: `<!-- SaaS Structured Data Table Skeleton (4 Rows) -->
<div class="sk-table" aria-busy="true">
  <div class="sk-tr"><span class="sk-dot sk-shimmer"></span><span class="sk-cell sk-shimmer"></span><span class="sk-pill sk-shimmer"></span><span class="sk-cell sk-sm sk-shimmer"></span></div>
  <div class="sk-tr"><span class="sk-dot sk-shimmer"></span><span class="sk-cell sk-shimmer"></span><span class="sk-pill sk-shimmer"></span><span class="sk-cell sk-sm sk-shimmer"></span></div>
  <div class="sk-tr"><span class="sk-dot sk-shimmer"></span><span class="sk-cell sk-shimmer"></span><span class="sk-pill sk-shimmer"></span><span class="sk-cell sk-sm sk-shimmer"></span></div>
  <div class="sk-tr"><span class="sk-dot sk-shimmer"></span><span class="sk-cell sk-shimmer"></span><span class="sk-pill sk-shimmer"></span><span class="sk-cell sk-sm sk-shimmer"></span></div>
</div>
<style>
  .sk-table { border: 1px solid var(--color-border, #e2e8f0); border-radius: 14px; background: var(--color-surface, #fff); overflow: hidden; }
  .sk-tr { display: grid; grid-template-columns: 32px 1.4fr 0.7fr 0.8fr; align-items: center; gap: 0.9rem; padding: 0.9rem 1rem; border-bottom: 1px solid var(--color-border, #e2e8f0); }
  .sk-tr:last-child { border-bottom: 0; }
  .sk-dot { width: 28px; height: 28px; border-radius: 8px; background: var(--sk-base, #e9edf3); }
  .sk-pill { width: 68px; height: 22px; border-radius: 9999px; background: var(--sk-base, #e9edf3); }
  .sk-cell { height: 12px; width: 78%; border-radius: 6px; background: var(--sk-base, #e9edf3); }
  .sk-sm { width: 54%; justify-self: end; }
  .sk-shimmer { position: relative; overflow: hidden; }
  .sk-shimmer::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, var(--sk-highlight, #f8fafc), transparent); transform: translateX(-100%); animation: sk-wave var(--sk-duration, 1400ms) linear infinite; }
  @keyframes sk-wave { to { transform: translateX(100%); } }
</style>`,
  aiChat: `<!-- AI Streaming Chat Response Skeleton -->
<div class="sk-ai" aria-busy="true" role="status" aria-live="polite">
  <div class="sk-ai-line sk-shimmer" style="width:96%"></div>
  <div class="sk-ai-line sk-shimmer" style="width:88%;animation-delay:90ms"></div>
  <div class="sk-ai-line sk-shimmer" style="width:74%;animation-delay:180ms"></div>
  <div class="sk-ai-line sk-shimmer" style="width:48%;animation-delay:270ms"></div>
</div>
<style>
  .sk-ai { display: grid; gap: 0.6rem; padding: 1.15rem; border-radius: 16px; background: var(--color-surface, #fff); border: 1px solid var(--color-border, #e2e8f0); }
  .sk-ai-line { height: 12px; border-radius: 6px; background: var(--sk-base, #e9edf3); position: relative; overflow: hidden; }
  .sk-ai-line::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, var(--sk-highlight, #f8fafc), transparent); transform: translateX(-100%); animation: sk-wave var(--sk-duration, 1400ms) linear infinite; animation-delay: inherit; }
  @keyframes sk-wave { to { transform: translateX(100%); } }
</style>`,
  glassProfile: `<!-- Liquid Glass Profile & Metrics Skeleton -->
<div class="sk-glass-stage">
  <div class="sk-glass-card" aria-busy="true">
    <div class="sk-glass-head">
      <div class="sk-glass-avatar sk-glass-bar"></div>
      <div class="sk-glass-meta">
        <div class="sk-glass-line sk-glass-bar" style="width:140px;height:16px"></div>
        <div class="sk-glass-line sk-glass-bar" style="width:96px"></div>
      </div>
    </div>
    <div class="sk-glass-kpis">
      <div class="sk-glass-tile sk-glass-bar"></div>
      <div class="sk-glass-tile sk-glass-bar"></div>
      <div class="sk-glass-tile sk-glass-bar"></div>
    </div>
  </div>
</div>
<style>
  .sk-glass-stage { padding: 2rem; border-radius: 20px; background: radial-gradient(circle at 20% 20%, #bfdbfe, transparent 60%), radial-gradient(circle at 80% 80%, #ddd6fe, transparent 58%), #eff6ff; }
  .sk-glass-card { padding: 1.5rem; border-radius: 20px; background: var(--sk-glass-bg, rgba(255,255,255,0.62)); backdrop-filter: blur(22px) saturate(180%); border: 1px solid var(--sk-glass-border, rgba(255,255,255,0.85)); box-shadow: var(--shadow-glass); display: grid; gap: 1.25rem; }
  .sk-glass-head { display: flex; align-items: center; gap: 1rem; }
  .sk-glass-avatar { width: 56px; height: 56px; border-radius: 9999px; background: var(--sk-glass-base, rgba(15,23,42,0.08)); }
  .sk-glass-meta { display: grid; gap: 0.45rem; }
  .sk-glass-line { height: 11px; border-radius: 6px; background: var(--sk-glass-base, rgba(15,23,42,0.08)); }
  .sk-glass-kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; }
  .sk-glass-tile { height: 58px; border-radius: 12px; background: var(--sk-glass-base, rgba(15,23,42,0.08)); }
  .sk-glass-bar { position: relative; overflow: hidden; }
  .sk-glass-bar::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, var(--sk-glass-highlight, rgba(255,255,255,0.65)), transparent); transform: translateX(-100%); animation: sk-wave var(--sk-duration, 1400ms) linear infinite; }
  @keyframes sk-wave { to { transform: translateX(100%); } }
</style>`,
};

function writeClipboard(text: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => {
      fallbackCopy(text);
    });
  }
  fallbackCopy(text);
  return Promise.resolve();
}

function fallbackCopy(text: string) {
  if (typeof document === "undefined") return;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export default function SkeletonShimmerDemo({ lang = "en" }: { lang?: Locale }) {
  const copy = pickLocalized(SKELETON_COPY, lang);
  const [isLoading, setIsLoading] = useState(true);
  const [effect, setEffect] = useState<ShimmerEffect>("wave");
  const [speed, setSpeed] = useState<ShimmerSpeed>("normal");
  const [copiedId, setCopiedId] = useState<PatternId | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = (id: PatternId) => {
    void writeClipboard(PATTERN_SNIPPETS[id]);
    setCopiedId(id);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  const durationMs = SPEED_MS[speed];
  const animClass = effect === "wave" ? "skk-wave" : "skk-pulse";
  const glassAnimClass = effect === "wave" ? "skk-glass-wave" : "skk-pulse";

  const rootVars = {
    "--sk-duration": `${durationMs}ms`,
  } as CSSProperties;

  const renderCopyBtn = (id: PatternId, label: string) => {
    const isCopied = copiedId === id;
    return (
      <button
        type="button"
        onClick={() => handleCopy(id)}
        className={`skk-copy-btn${isCopied ? " is-copied" : ""}`}
        aria-label={`${copy.copyAriaPrefix} ${label}`}
      >
        {isCopied ? <Check size={14} strokeWidth={2.4} /> : <Copy size={14} strokeWidth={2} />}
        <span>{isCopied ? copy.copied : copy.copyCode}</span>
      </button>
    );
  };

  return (
    <div
      className="skk-root"
      style={{ overflowX: "clip", ...rootVars }}
      data-loading={isLoading ? "true" : "false"}
    >
      <style>{`
        .skk-root {
          min-height: 100vh;
          background: var(--color-bg, #fafafa);
          color: var(--color-text, #0f172a);
          font-family: var(--font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
          padding-bottom: 5rem;
        }
        .skk-sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
        }
        .skk-sticky-bar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(250, 250, 250, 0.86);
          backdrop-filter: blur(14px) saturate(160%);
          -webkit-backdrop-filter: blur(14px) saturate(160%);
          border-bottom: 1px solid var(--color-border, #e2e8f0);
        }
        .skk-sticky-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0.75rem 1rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .skk-control-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
        }
        .skk-control-label {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 0.6875rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--color-text-subtle, #64748b);
          font-weight: 600;
        }
        .skk-seg {
          display: inline-flex;
          align-items: center;
          padding: 3px;
          background: var(--color-surface-muted, #f1f5f9);
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: var(--radius-pill, 9999px);
          gap: 2px;
        }
        .skk-seg-btn {
          border: 0;
          background: transparent;
          color: var(--color-text-muted, #475569);
          font-size: 0.78125rem;
          font-weight: 600;
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-pill, 9999px);
          cursor: pointer;
          transition: background 180ms var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
            color 180ms var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
            box-shadow 180ms var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
          white-space: nowrap;
        }
        .skk-seg-btn:hover { color: var(--color-text, #0f172a); }
        .skk-seg-btn.is-active {
          background: var(--color-surface, #ffffff);
          color: var(--color-text, #0f172a);
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(15, 23, 42, 0.04);
        }
        .skk-seg-btn.is-primary.is-active {
          background: var(--color-accent, #2563eb);
          color: #ffffff;
          box-shadow: 0 2px 8px -2px rgba(37, 99, 235, 0.45);
        }
        .skk-container {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        .skk-hero {
          padding: 2.75rem 0 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          border-bottom: 1px solid var(--color-border, #e2e8f0);
          margin-bottom: 2rem;
        }
        .skk-eyebrow-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.6rem;
        }
        .skk-eyebrow {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: var(--color-accent, #2563eb);
        }
        .skk-cls-pill {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 0.6875rem;
          font-weight: 600;
          color: #047857;
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          padding: 0.15rem 0.55rem;
          border-radius: 9999px;
        }
        .skk-hero h1 {
          margin: 0;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: var(--text-hero, clamp(1.75rem, 3.6vw, 2.75rem));
          letter-spacing: -0.03em;
          line-height: 1.08;
          font-weight: 700;
        }
        .skk-hero p {
          margin: 0;
          max-width: 64ch;
          color: var(--color-text-muted, #475569);
          line-height: 1.6;
          font-size: 0.96875rem;
        }
        .skk-gallery {
          display: grid;
          gap: 1.5rem;
        }
        .skk-section {
          background: var(--color-surface, #ffffff);
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: var(--radius-card, 18px);
          box-shadow: var(--shadow-card, 0 1px 2px rgba(15, 23, 42, 0.04));
          overflow: hidden;
        }
        .skk-section-head {
          padding: 1rem 1.25rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          border-bottom: 1px solid var(--color-border, #e2e8f0);
          background: #fcfcfd;
        }
        .skk-section-title-group {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          min-width: 0;
        }
        .skk-index {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--color-accent, #2563eb);
          background: var(--color-accent-soft, #eff6ff);
          border: 1px solid #bfdbfe;
          border-radius: 8px;
          padding: 0.2rem 0.45rem;
          flex-shrink: 0;
        }
        .skk-section-title {
          margin: 0;
          font-size: 0.98rem;
          font-weight: 650;
          letter-spacing: -0.015em;
        }
        .skk-section-sub {
          margin: 0.15rem 0 0;
          font-size: 0.8125rem;
          color: var(--color-text-muted, #475569);
        }
        .skk-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: 9999px;
          border: 1px solid var(--color-border-strong, #cbd5e1);
          background: var(--color-surface, #ffffff);
          color: var(--color-text, #0f172a);
          cursor: pointer;
          white-space: nowrap;
          transition: all 180ms var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
        }
        .skk-copy-btn:hover {
          border-color: var(--color-accent, #2563eb);
          color: var(--color-accent, #2563eb);
        }
        .skk-copy-btn.is-copied {
          background: #ecfdf5;
          border-color: #10b981;
          color: #047857;
        }
        .skk-stage {
          padding: 1.5rem 1.25rem;
          background: #fafafa;
        }
        .skk-stack {
          display: grid;
        }
        .skk-layer {
          grid-area: 1 / 1;
          transition: opacity var(--sk-fade-duration, 320ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
            visibility var(--sk-fade-duration, 320ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
        }
        .skk-layer.is-hidden {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        .skk-layer.is-visible {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }

        /* Shimmer & Pulse primitives */
        .skk-bar {
          background: var(--sk-base, #e9edf3);
          border-radius: var(--radius-bar, 6px);
        }
        .skk-glass-bar {
          background: var(--sk-glass-base, rgba(15, 23, 42, 0.08));
          border-radius: var(--radius-bar, 6px);
        }
        .skk-wave,
        .skk-glass-wave {
          position: relative;
          overflow: hidden;
        }
        .skk-wave::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            transparent 0%,
            var(--sk-highlight, #f8fafc) 50%,
            transparent 100%
          );
          transform: translateX(-100%);
          animation: skk-sweep var(--sk-duration, 1400ms) linear infinite;
          animation-delay: var(--sk-delay, 0ms);
        }
        .skk-glass-wave::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            transparent 0%,
            var(--sk-glass-highlight, rgba(255, 255, 255, 0.65)) 50%,
            transparent 100%
          );
          transform: translateX(-100%);
          animation: skk-sweep var(--sk-duration, 1400ms) linear infinite;
          animation-delay: var(--sk-delay, 0ms);
        }
        .skk-pulse {
          animation: skk-pulse var(--sk-duration, 1400ms) var(--ease-pulse, cubic-bezier(0.4, 0, 0.2, 1)) infinite;
          animation-delay: var(--sk-delay, 0ms);
        }
        @keyframes skk-sweep {
          to { transform: translateX(100%); }
        }
        @keyframes skk-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.48; }
        }

        /* Pattern 1: Editorial Card */
        .skk-editorial-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
          gap: 1.5rem;
          background: var(--color-surface, #ffffff);
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: 16px;
          padding: 1rem;
          align-items: center;
        }
        .skk-editorial-media {
          aspect-ratio: 16 / 9;
          border-radius: 12px;
          overflow: hidden;
          position: relative;
        }
        .skk-editorial-art {
          width: 100%;
          height: 100%;
          background:
            radial-gradient(60% 80% at 75% 25%, rgba(255, 255, 255, 0.78), transparent 65%),
            radial-gradient(50% 65% at 18% 85%, rgba(37, 99, 235, 0.26), transparent 68%),
            linear-gradient(135deg, #dbeafe 0%, #eff6ff 48%, #e2e8f0 100%);
          display: flex;
          align-items: flex-end;
          padding: 1rem;
        }
        .skk-editorial-art-chip {
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          font-weight: 600;
          color: #0f172a;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.9);
          padding: 0.3rem 0.65rem;
          border-radius: 9999px;
        }
        .skk-editorial-body {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 0.25rem 0.25rem 0.25rem 0;
        }
        .skk-cat-pill {
          align-self: flex-start;
          font-family: var(--font-mono, monospace);
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--color-accent, #2563eb);
          background: var(--color-accent-soft, #eff6ff);
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
        }
        .skk-ed-title {
          margin: 0;
          font-size: 1.25rem;
          line-height: 1.28;
          letter-spacing: -0.02em;
          font-weight: 700;
        }
        .skk-ed-excerpt {
          margin: 0;
          font-size: 0.875rem;
          line-height: 1.55;
          color: var(--color-text-muted, #475569);
        }
        .skk-author-row {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          margin-top: 0.35rem;
        }
        .skk-avatar {
          width: 36px;
          height: 36px;
          border-radius: 9999px;
          flex-shrink: 0;
        }
        .skk-avatar-real {
          background: linear-gradient(135deg, #2563eb, #60a5fa);
          color: #ffffff;
          display: grid;
          place-items: center;
          font-size: 0.78rem;
          font-weight: 700;
        }

        /* Pattern 2: E-commerce shelf */
        .skk-shelf {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }
        .skk-product-card {
          background: var(--color-surface, #ffffff);
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: 16px;
          padding: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }
        .skk-product-media {
          aspect-ratio: 4 / 3;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 0.75rem;
          position: relative;
        }
        .skk-product-disc {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.9);
          box-shadow: 0 8px 18px -10px rgba(15, 23, 42, 0.28);
          align-self: center;
          margin: auto 0;
        }
        .skk-stock-badge {
          align-self: flex-start;
          font-family: var(--font-mono, monospace);
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          padding: 0.18rem 0.5rem;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.88);
          color: #0f172a;
        }
        .skk-product-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          margin-top: auto;
        }
        .skk-price {
          font-family: var(--font-mono, monospace);
          font-variant-numeric: tabular-nums;
          font-weight: 700;
          font-size: 0.95rem;
        }
        .skk-add-pill {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.3rem 0.7rem;
          border-radius: 9999px;
          background: var(--color-text, #0f172a);
          color: #ffffff;
        }

        /* Pattern 3: SaaS Table */
        .skk-table-wrap {
          background: var(--color-surface, #ffffff);
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: 16px;
          overflow: hidden;
        }
        .skk-table-bar {
          padding: 0.85rem 1.1rem;
          border-bottom: 1px solid var(--color-border, #e2e8f0);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .skk-table-scroll {
          overflow-x: auto;
        }
        .skk-table-inner {
          min-width: 560px;
        }
        .skk-trow {
          display: grid;
          grid-template-columns: 1.55fr 0.85fr 1.2fr 0.75fr;
          align-items: center;
          gap: 0.75rem;
          padding: 0.82rem 1.1rem;
          border-bottom: 1px solid var(--color-border, #e2e8f0);
        }
        .skk-trow:last-child { border-bottom: 0; }
        .skk-thead {
          background: #f8fafc;
          padding: 0.58rem 1.1rem;
          font-family: var(--font-mono, monospace);
          font-size: 0.6875rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--color-text-subtle, #64748b);
          font-weight: 600;
        }
        .skk-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.2rem 0.6rem;
          border-radius: 9999px;
          width: fit-content;
        }
        .skk-status-ok { background: #ecfdf5; color: #047857; }
        .skk-status-sync { background: #eff6ff; color: #1d4ed8; }
        .skk-status-warn { background: #fffbeb; color: #b45309; }
        .skk-dot { width: 6px; height: 6px; border-radius: 9999px; background: currentColor; }

        /* Pattern 4: AI Chat */
        .skk-chat-box {
          display: grid;
          gap: 1rem;
          max-width: 780px;
        }
        .skk-bubble-user {
          justify-self: end;
          background: var(--color-text, #0f172a);
          color: #ffffff;
          padding: 0.7rem 1rem;
          border-radius: 16px 16px 4px 16px;
          max-width: 82%;
          font-size: 0.875rem;
          line-height: 1.5;
        }
        .skk-assistant-card {
          background: var(--color-surface, #ffffff);
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: 16px;
          padding: 1.15rem;
          display: grid;
          gap: 0.85rem;
        }
        .skk-ai-badge {
          width: 28px;
          height: 28px;
          border-radius: 9px;
          background: var(--color-accent-soft, #eff6ff);
          color: var(--color-accent, #2563eb);
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }
        .skk-cite-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }
        .skk-cite-pill {
          font-family: var(--font-mono, monospace);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--color-text-muted, #475569);
          background: var(--color-surface-muted, #f1f5f9);
          border: 1px solid var(--color-border, #e2e8f0);
          padding: 0.2rem 0.6rem;
          border-radius: 9999px;
        }
        .skk-callout {
          background: #f8fafc;
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: 12px;
          padding: 0.8rem 1rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        /* Pattern 5: Liquid Glass Profile */
        .skk-glass-stage {
          border-radius: 20px;
          padding: clamp(1.25rem, 4vw, 2.5rem);
          background:
            radial-gradient(46% 62% at 18% 18%, rgba(56, 189, 248, 0.42), transparent 68%),
            radial-gradient(48% 58% at 84% 24%, rgba(99, 102, 241, 0.34), transparent 68%),
            radial-gradient(45% 58% at 62% 88%, rgba(45, 212, 191, 0.36), transparent 68%),
            #eaf2ff;
          display: grid;
          place-items: center;
        }
        .skk-glass-card {
          width: 100%;
          max-width: 520px;
          border-radius: 24px;
          padding: 1.5rem;
          background: var(--sk-glass-bg, rgba(255, 255, 255, 0.62));
          backdrop-filter: blur(22px) saturate(180%);
          -webkit-backdrop-filter: blur(22px) saturate(180%);
          border: 1px solid var(--sk-glass-border, rgba(255, 255, 255, 0.85));
          box-shadow: var(--shadow-glass, 0 22px 48px -24px rgba(15, 23, 42, 0.22));
        }
        .skk-glass-avatar {
          width: 60px;
          height: 60px;
          border-radius: 9999px;
          flex-shrink: 0;
          position: relative;
        }
        .skk-glass-avatar-real {
          background: linear-gradient(135deg, #2563eb 0%, #6366f1 100%);
          color: #ffffff;
          display: grid;
          place-items: center;
          font-size: 1.1rem;
          font-weight: 700;
          box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.85);
        }
        .skk-online-dot {
          position: absolute;
          bottom: 1px;
          right: 1px;
          width: 14px;
          height: 14px;
          border-radius: 9999px;
          background: #10b981;
          border: 2.5px solid #ffffff;
        }
        .skk-glass-kpis {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.65rem;
        }
        .skk-kpi-tile {
          background: rgba(255, 255, 255, 0.56);
          border: 1px solid rgba(255, 255, 255, 0.82);
          border-radius: 14px;
          padding: 0.7rem 0.65rem;
          display: grid;
          gap: 0.2rem;
          text-align: center;
        }
        .skk-kpi-val {
          font-family: var(--font-mono, monospace);
          font-variant-numeric: tabular-nums;
          font-size: 1.05rem;
          font-weight: 700;
        }
        .skk-kpi-lbl {
          font-size: 0.72rem;
          color: var(--color-text-muted, #475569);
        }
        .skk-glass-actions {
          display: flex;
          gap: 0.6rem;
        }
        .skk-btn-follow {
          flex: 1;
          padding: 0.55rem 1rem;
          border-radius: 9999px;
          background: var(--color-accent, #2563eb);
          color: #ffffff;
          font-size: 0.8125rem;
          font-weight: 600;
          text-align: center;
        }
        .skk-btn-msg {
          flex: 1;
          padding: 0.55rem 1rem;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(15, 23, 42, 0.12);
          color: var(--color-text, #0f172a);
          font-size: 0.8125rem;
          font-weight: 600;
          text-align: center;
        }

        .skk-footer {
          margin-top: 2rem;
          text-align: center;
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          color: var(--color-text-subtle, #64748b);
        }

        @media (max-width: 780px) {
          .skk-editorial-grid { grid-template-columns: 1fr; }
          .skk-shelf { grid-template-columns: 1fr; }
          .skk-sticky-inner { padding: 0.65rem 0.9rem; gap: 0.55rem; }
          .skk-stage { padding: 1rem 0.85rem; }
        }
        @media (max-width: 480px) {
          .skk-glass-kpis { gap: 0.4rem; }
          .skk-kpi-tile { padding: 0.6rem 0.35rem; }
          .skk-seg-btn { padding: 0.32rem 0.58rem; font-size: 0.74rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .skk-wave::after,
          .skk-glass-wave::after {
            animation: none !important;
            opacity: 0 !important;
          }
          .skk-pulse {
            animation: none !important;
          }
          .skk-layer {
            transition-duration: 0ms !important;
          }
        }
      `}</style>

      {/* Screen-reader live region */}
      <div className="skk-sr-only" role="status" aria-live="polite">
        {isLoading ? copy.srLoadingAnnouncement : copy.srLoadedAnnouncement}
      </div>

      {/* Sticky Component Lab Control Bar */}
      <header className="skk-sticky-bar" aria-label={copy.controlsAria}>
        <div className="skk-sticky-inner">
          <div className="skk-control-group">
            <span className="skk-control-label">{copy.stateLabel}</span>
            <div className="skk-seg" role="group" aria-label={copy.stateLabel}>
              <button
                type="button"
                className={`skk-seg-btn is-primary${isLoading ? " is-active" : ""}`}
                aria-pressed={isLoading}
                onClick={() => setIsLoading(true)}
              >
                {copy.stateLoading}
              </button>
              <button
                type="button"
                className={`skk-seg-btn is-primary${!isLoading ? " is-active" : ""}`}
                aria-pressed={!isLoading}
                onClick={() => setIsLoading(false)}
              >
                {copy.stateLoaded}
              </button>
            </div>
          </div>

          <div className="skk-control-group">
            <span className="skk-control-label">{copy.effectLabel}</span>
            <div className="skk-seg" role="group" aria-label={copy.effectLabel}>
              <button
                type="button"
                className={`skk-seg-btn${effect === "wave" ? " is-active" : ""}`}
                aria-pressed={effect === "wave"}
                onClick={() => setEffect("wave")}
              >
                {copy.effectWave}
              </button>
              <button
                type="button"
                className={`skk-seg-btn${effect === "pulse" ? " is-active" : ""}`}
                aria-pressed={effect === "pulse"}
                onClick={() => setEffect("pulse")}
              >
                {copy.effectPulse}
              </button>
            </div>
          </div>

          <div className="skk-control-group">
            <span className="skk-control-label">{copy.speedLabel}</span>
            <div className="skk-seg" role="group" aria-label={copy.speedLabel}>
              {(["slow", "normal", "fast"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`skk-seg-btn${speed === s ? " is-active" : ""}`}
                  aria-pressed={speed === s}
                  onClick={() => setSpeed(s)}
                >
                  {copy.speeds[s]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="skk-container">
        <div className="skk-hero">
          <div className="skk-eyebrow-row">
            <span className="skk-eyebrow">{copy.eyebrow}</span>
            <span className="skk-cls-pill">{copy.zeroClsTag}</span>
          </div>
          <h1>{copy.title}</h1>
          <p>{copy.subtitle}</p>
        </div>

        <div className="skk-gallery">
          {/* Pattern 1: Editorial Article & Media Card */}
          <section className="skk-section" aria-busy={isLoading}>
            <div className="skk-section-head">
              <div className="skk-section-title-group">
                <span className="skk-index">{copy.patterns.editorial.index}</span>
                <div>
                  <h2 className="skk-section-title">{copy.patterns.editorial.title}</h2>
                  <p className="skk-section-sub">{copy.patterns.editorial.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("editorial", copy.patterns.editorial.title)}
            </div>
            <div className="skk-stage">
              <div className="skk-stack">
                {/* Skeleton layer */}
                <div
                  className={`skk-layer ${isLoading ? "is-visible" : "is-hidden"}`}
                  aria-hidden={!isLoading}
                >
                  <div className="skk-editorial-grid">
                    <div className={`skk-editorial-media skk-bar ${animClass}`} />
                    <div className="skk-editorial-body">
                      <div className={`skk-bar ${animClass}`} style={{ width: 84, height: 22, borderRadius: 9999 }} />
                      <div className={`skk-bar ${animClass}`} style={{ width: "92%", height: 22 }} />
                      <div className={`skk-bar ${animClass}`} style={{ width: "68%", height: 22 }} />
                      <div className={`skk-bar ${animClass}`} style={{ width: "95%", height: 13 }} />
                      <div className={`skk-bar ${animClass}`} style={{ width: "78%", height: 13 }} />
                      <div className="skk-author-row">
                        <div className={`skk-avatar skk-bar ${animClass}`} />
                        <div style={{ display: "grid", gap: 6 }}>
                          <div className={`skk-bar ${animClass}`} style={{ width: 112, height: 12 }} />
                          <div className={`skk-bar ${animClass}`} style={{ width: 88, height: 10 }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Loaded layer */}
                <div
                  className={`skk-layer ${!isLoading ? "is-visible" : "is-hidden"}`}
                  aria-hidden={isLoading}
                >
                  <article className="skk-editorial-grid">
                    <div className="skk-editorial-media">
                      <div className="skk-editorial-art">
                        <span className="skk-editorial-art-chip">{copy.patterns.editorial.mediaLabel}</span>
                      </div>
                    </div>
                    <div className="skk-editorial-body">
                      <span className="skk-cat-pill">{copy.patterns.editorial.category}</span>
                      <h3 className="skk-ed-title">{copy.patterns.editorial.headline}</h3>
                      <p className="skk-ed-excerpt">{copy.patterns.editorial.excerpt}</p>
                      <div className="skk-author-row">
                        <div className="skk-avatar skk-avatar-real">HL</div>
                        <div>
                          <div style={{ fontSize: "0.84rem", fontWeight: 600 }}>
                            {copy.patterns.editorial.author}
                          </div>
                          <div style={{ fontSize: "0.74rem", color: "var(--color-text-subtle, #64748b)" }}>
                            {copy.patterns.editorial.date} · {copy.patterns.editorial.readTime}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>

          {/* Pattern 2: E-Commerce 3-Column Product Shelf */}
          <section className="skk-section" aria-busy={isLoading}>
            <div className="skk-section-head">
              <div className="skk-section-title-group">
                <span className="skk-index">{copy.patterns.ecommerce.index}</span>
                <div>
                  <h2 className="skk-section-title">{copy.patterns.ecommerce.title}</h2>
                  <p className="skk-section-sub">{copy.patterns.ecommerce.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("ecommerce", copy.patterns.ecommerce.title)}
            </div>
            <div className="skk-stage">
              <div className="skk-stack">
                <div
                  className={`skk-layer ${isLoading ? "is-visible" : "is-hidden"}`}
                  aria-hidden={!isLoading}
                >
                  <div className="skk-shelf">
                    {copy.patterns.ecommerce.items.map((item, idx) => (
                      <div
                        key={item.id}
                        className="skk-product-card"
                        style={{ "--sk-delay": `${idx * 70}ms` } as CSSProperties}
                      >
                        <div
                          className={`skk-product-media skk-bar ${animClass}`}
                          style={{ "--sk-delay": `${idx * 70}ms` } as CSSProperties}
                        />
                        <div className={`skk-bar ${animClass}`} style={{ width: "42%", height: 10 }} />
                        <div className={`skk-bar ${animClass}`} style={{ width: "86%", height: 16 }} />
                        <div className={`skk-bar ${animClass}`} style={{ width: "64%", height: 12 }} />
                        <div className="skk-product-foot">
                          <div className={`skk-bar ${animClass}`} style={{ width: 62, height: 18 }} />
                          <div className={`skk-bar ${animClass}`} style={{ width: 58, height: 28, borderRadius: 9999 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`skk-layer ${!isLoading ? "is-visible" : "is-hidden"}`}
                  aria-hidden={isLoading}
                >
                  <div className="skk-shelf">
                    {copy.patterns.ecommerce.items.map((item) => (
                      <article key={item.id} className="skk-product-card">
                        <div className="skk-product-media" style={{ background: item.gradient }}>
                          <span className="skk-stock-badge">{copy.patterns.ecommerce.badge}</span>
                          <div className="skk-product-disc" />
                          <span
                            style={{
                              alignSelf: "flex-end",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              background: "rgba(255,255,255,0.88)",
                              padding: "0.15rem 0.48rem",
                              borderRadius: 9999,
                              fontFamily: "var(--font-mono, monospace)",
                            }}
                          >
                            <Star size={11} fill="#f59e0b" color="#f59e0b" />
                            {item.rating}
                          </span>
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--font-mono, monospace)",
                            fontSize: "0.66rem",
                            letterSpacing: "0.08em",
                            color: "var(--color-text-subtle, #64748b)",
                            fontWeight: 600,
                          }}
                        >
                          {item.brand}
                        </div>
                        <h3 style={{ margin: 0, fontSize: "0.95rem", fontWeight: 650 }}>
                          {item.title}
                        </h3>
                        <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted, #475569)" }}>
                          {item.variant}
                        </div>
                        <div className="skk-product-foot">
                          <span className="skk-price">{item.price}</span>
                          <span className="skk-add-pill">{item.cta}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pattern 3: SaaS Structured Data Table (4 rows) */}
          <section className="skk-section" aria-busy={isLoading}>
            <div className="skk-section-head">
              <div className="skk-section-title-group">
                <span className="skk-index">{copy.patterns.table.index}</span>
                <div>
                  <h2 className="skk-section-title">{copy.patterns.table.title}</h2>
                  <p className="skk-section-sub">{copy.patterns.table.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("table", copy.patterns.table.title)}
            </div>
            <div className="skk-stage">
              <div className="skk-table-wrap">
                <div className="skk-table-bar">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                    <span style={{ fontWeight: 650, fontSize: "0.9rem" }}>
                      {copy.patterns.table.toolbarTitle}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono, monospace)",
                        fontSize: "0.72rem",
                        color: "var(--color-text-subtle, #64748b)",
                      }}
                    >
                      {copy.patterns.table.toolbarMeta}
                    </span>
                  </div>
                  <span className="skk-status-pill skk-status-ok">
                    <span className="skk-dot" />
                    {copy.patterns.table.filterPill}
                  </span>
                </div>

                <div className="skk-table-scroll">
                  <div className="skk-table-inner">
                    <div className="skk-trow skk-thead">
                      <span>{copy.patterns.table.headers[0]}</span>
                      <span>{copy.patterns.table.headers[1]}</span>
                      <span>{copy.patterns.table.headers[2]}</span>
                      <span style={{ textAlign: "right" }}>{copy.patterns.table.headers[3]}</span>
                    </div>

                    <div className="skk-stack">
                      <div
                        className={`skk-layer ${isLoading ? "is-visible" : "is-hidden"}`}
                        aria-hidden={!isLoading}
                      >
                        {copy.patterns.table.rows.map((row, idx) => (
                          <div key={row.id} className="skk-trow">
                            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                              <div
                                className={`skk-bar ${animClass}`}
                                style={{
                                  width: 32,
                                  height: 32,
                                  borderRadius: 9,
                                  flexShrink: 0,
                                  "--sk-delay": `${idx * 65}ms`,
                                } as CSSProperties}
                              />
                              <div style={{ display: "grid", gap: 5, flex: 1 }}>
                                <div
                                  className={`skk-bar ${animClass}`}
                                  style={{ width: "70%", height: 12, "--sk-delay": `${idx * 65}ms` } as CSSProperties}
                                />
                                <div
                                  className={`skk-bar ${animClass}`}
                                  style={{ width: "45%", height: 10, "--sk-delay": `${idx * 65}ms` } as CSSProperties}
                                />
                              </div>
                            </div>
                            <div
                              className={`skk-bar ${animClass}`}
                              style={{ width: 76, height: 24, borderRadius: 9999, "--sk-delay": `${idx * 65}ms` } as CSSProperties}
                            />
                            <div
                              className={`skk-bar ${animClass}`}
                              style={{ width: "76%", height: 12, "--sk-delay": `${idx * 65}ms` } as CSSProperties}
                            />
                            <div
                              className={`skk-bar ${animClass}`}
                              style={{ width: 64, height: 12, justifySelf: "end", "--sk-delay": `${idx * 65}ms` } as CSSProperties}
                            />
                          </div>
                        ))}
                      </div>

                      <div
                        className={`skk-layer ${!isLoading ? "is-visible" : "is-hidden"}`}
                        aria-hidden={isLoading}
                      >
                        {copy.patterns.table.rows.map((row) => {
                          const toneClass =
                            row.statusTone === "ok"
                              ? "skk-status-ok"
                              : row.statusTone === "sync"
                                ? "skk-status-sync"
                                : "skk-status-warn";
                          return (
                            <div key={row.id} className="skk-trow">
                              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                                <span
                                  style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: 9,
                                    background: "#f1f5f9",
                                    border: "1px solid #e2e8f0",
                                    display: "grid",
                                    placeItems: "center",
                                    fontFamily: "var(--font-mono, monospace)",
                                    fontSize: "0.68rem",
                                    fontWeight: 700,
                                    flexShrink: 0,
                                  }}
                                >
                                  {row.initials}
                                </span>
                                <div>
                                  <div
                                    style={{
                                      fontFamily: "var(--font-mono, monospace)",
                                      fontSize: "0.82rem",
                                      fontWeight: 600,
                                    }}
                                  >
                                    {row.service}
                                  </div>
                                  <div style={{ fontSize: "0.73rem", color: "var(--color-text-subtle, #64748b)" }}>
                                    {row.owner}
                                  </div>
                                </div>
                              </div>
                              <span className={`skk-status-pill ${toneClass}`}>
                                <span className="skk-dot" />
                                {row.status}
                              </span>
                              <span
                                style={{
                                  fontFamily: "var(--font-mono, monospace)",
                                  fontVariantNumeric: "tabular-nums",
                                  fontSize: "0.78rem",
                                  color: "var(--color-text-muted, #475569)",
                                }}
                              >
                                {row.region}
                              </span>
                              <span
                                style={{
                                  textAlign: "right",
                                  fontSize: "0.78rem",
                                  color: "var(--color-text-subtle, #64748b)",
                                }}
                              >
                                {row.deployed}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pattern 4: AI Streaming Chat Response Skeleton */}
          <section className="skk-section" aria-busy={isLoading}>
            <div className="skk-section-head">
              <div className="skk-section-title-group">
                <span className="skk-index">{copy.patterns.aiChat.index}</span>
                <div>
                  <h2 className="skk-section-title">{copy.patterns.aiChat.title}</h2>
                  <p className="skk-section-sub">{copy.patterns.aiChat.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("aiChat", copy.patterns.aiChat.title)}
            </div>
            <div className="skk-stage">
              <div className="skk-chat-box">
                <div className="skk-bubble-user">{copy.patterns.aiChat.userPrompt}</div>

                <div className="skk-assistant-card">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <span className="skk-ai-badge">
                      <Sparkles size={15} />
                    </span>
                    <span style={{ fontWeight: 650, fontSize: "0.86rem" }}>
                      {copy.patterns.aiChat.assistantLabel}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono, monospace)",
                        fontSize: "0.72rem",
                        color: isLoading ? "var(--color-accent, #2563eb)" : "#047857",
                        marginLeft: "auto",
                      }}
                    >
                      {isLoading ? copy.patterns.aiChat.thinkingStatus : copy.patterns.aiChat.readyStatus}
                    </span>
                  </div>

                  <div className="skk-stack">
                    <div
                      className={`skk-layer ${isLoading ? "is-visible" : "is-hidden"}`}
                      aria-hidden={!isLoading}
                      style={{ display: "grid", gap: "0.62rem" }}
                    >
                      <div className={`skk-bar ${animClass}`} style={{ width: "96%", height: 13 }} />
                      <div
                        className={`skk-bar ${animClass}`}
                        style={{ width: "88%", height: 13, "--sk-delay": "90ms" } as CSSProperties}
                      />
                      <div
                        className={`skk-bar ${animClass}`}
                        style={{ width: "74%", height: 13, "--sk-delay": "180ms" } as CSSProperties}
                      />
                      <div
                        className={`skk-bar ${animClass}`}
                        style={{ width: "48%", height: 13, "--sk-delay": "270ms" } as CSSProperties}
                      />
                      <div className="skk-cite-row" style={{ marginTop: "0.25rem" }}>
                        <div className={`skk-bar ${animClass}`} style={{ width: 78, height: 24, borderRadius: 9999 }} />
                        <div className={`skk-bar ${animClass}`} style={{ width: 92, height: 24, borderRadius: 9999 }} />
                        <div className={`skk-bar ${animClass}`} style={{ width: 74, height: 24, borderRadius: 9999 }} />
                      </div>
                      <div
                        className={`skk-bar ${animClass}`}
                        style={{ width: "100%", height: 58, borderRadius: 12, "--sk-delay": "180ms" } as CSSProperties}
                      />
                    </div>

                    <div
                      className={`skk-layer ${!isLoading ? "is-visible" : "is-hidden"}`}
                      aria-hidden={isLoading}
                      style={{ display: "grid", gap: "0.75rem" }}
                    >
                      <div style={{ display: "grid", gap: "0.45rem", fontSize: "0.875rem", lineHeight: 1.55, color: "var(--color-text-muted, #475569)" }}>
                        {copy.patterns.aiChat.lines.map((line) => (
                          <p key={line} style={{ margin: 0 }}>{line}</p>
                        ))}
                      </div>
                      <div className="skk-cite-row">
                        {copy.patterns.aiChat.citations.map((cite) => (
                          <span key={cite} className="skk-cite-pill">{cite}</span>
                        ))}
                      </div>
                      <div className="skk-callout">
                        <div>
                          <div style={{ fontSize: "0.78rem", fontWeight: 650 }}>{copy.patterns.aiChat.calloutTitle}</div>
                          <div style={{ fontSize: "0.74rem", color: "var(--color-text-subtle, #64748b)" }}>
                            {copy.patterns.aiChat.calloutNote}
                          </div>
                        </div>
                        <span
                          style={{
                            fontFamily: "var(--font-mono, monospace)",
                            fontVariantNumeric: "tabular-nums",
                            fontSize: "0.95rem",
                            fontWeight: 700,
                            color: "var(--color-accent, #2563eb)",
                          }}
                        >
                          {copy.patterns.aiChat.calloutMetric}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pattern 5: Liquid Glass Profile & Metrics Card */}
          <section className="skk-section" aria-busy={isLoading}>
            <div className="skk-section-head">
              <div className="skk-section-title-group">
                <span className="skk-index">{copy.patterns.glassProfile.index}</span>
                <div>
                  <h2 className="skk-section-title">{copy.patterns.glassProfile.title}</h2>
                  <p className="skk-section-sub">{copy.patterns.glassProfile.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("glassProfile", copy.patterns.glassProfile.title)}
            </div>
            <div className="skk-stage">
              <div className="skk-glass-stage">
                <div className="skk-glass-card">
                  <div className="skk-stack">
                    <div
                      className={`skk-layer ${isLoading ? "is-visible" : "is-hidden"}`}
                      aria-hidden={!isLoading}
                      style={{ display: "grid", gap: "1.15rem" }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <div className={`skk-glass-avatar skk-glass-bar ${glassAnimClass}`} />
                        <div style={{ display: "grid", gap: "0.45rem", flex: 1 }}>
                          <div className={`skk-glass-bar ${glassAnimClass}`} style={{ width: "52%", height: 18 }} />
                          <div className={`skk-glass-bar ${glassAnimClass}`} style={{ width: "36%", height: 12 }} />
                          <div className={`skk-glass-bar ${glassAnimClass}`} style={{ width: "68%", height: 11 }} />
                        </div>
                      </div>
                      <div style={{ display: "grid", gap: "0.45rem" }}>
                        <div className={`skk-glass-bar ${glassAnimClass}`} style={{ width: "92%", height: 12 }} />
                        <div className={`skk-glass-bar ${glassAnimClass}`} style={{ width: "74%", height: 12 }} />
                      </div>
                      <div className="skk-glass-kpis">
                        {[0, 1, 2].map((i) => (
                          <div
                            key={i}
                            className={`skk-glass-bar ${glassAnimClass}`}
                            style={{ height: 60, borderRadius: 14, "--sk-delay": `${i * 80}ms` } as CSSProperties}
                          />
                        ))}
                      </div>
                      <div className="skk-glass-actions">
                        <div className={`skk-glass-bar ${glassAnimClass}`} style={{ flex: 1, height: 36, borderRadius: 9999 }} />
                        <div className={`skk-glass-bar ${glassAnimClass}`} style={{ flex: 1, height: 36, borderRadius: 9999 }} />
                      </div>
                    </div>

                    <div
                      className={`skk-layer ${!isLoading ? "is-visible" : "is-hidden"}`}
                      aria-hidden={isLoading}
                      style={{ display: "grid", gap: "1.15rem" }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <div className="skk-glass-avatar skk-glass-avatar-real">
                          MS
                          <span className="skk-online-dot" />
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
                            {copy.patterns.glassProfile.name}
                          </div>
                          <div
                            style={{
                              fontFamily: "var(--font-mono, monospace)",
                              fontSize: "0.75rem",
                              color: "var(--color-accent, #2563eb)",
                            }}
                          >
                            {copy.patterns.glassProfile.handle}
                          </div>
                          <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted, #475569)" }}>
                            {copy.patterns.glassProfile.role}
                          </div>
                        </div>
                      </div>
                      <p style={{ margin: 0, fontSize: "0.875rem", lineHeight: 1.55, color: "#1e293b" }}>
                        {copy.patterns.glassProfile.bio}
                      </p>
                      <div className="skk-glass-kpis">
                        {copy.patterns.glassProfile.metrics.map((metric) => (
                          <div key={metric.label} className="skk-kpi-tile">
                            <span className="skk-kpi-val">{metric.value}</span>
                            <span className="skk-kpi-lbl">{metric.label}</span>
                          </div>
                        ))}
                      </div>
                      <div className="skk-glass-actions">
                        <span className="skk-btn-follow">{copy.patterns.glassProfile.followCta}</span>
                        <span className="skk-btn-msg">{copy.patterns.glassProfile.messageCta}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <p className="skk-footer">{copy.footerNote}</p>
      </main>
    </div>
  );
}
