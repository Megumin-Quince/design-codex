"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, ChevronUp, Copy, Moon, Sun } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  LOADING_ORBITALS_COPY,
  type LoaderVariantId,
  type StageSurface,
} from "./copy";

const SPEEDS = [0.6, 1, 1.8] as const;
const SIZES = [24, 40, 56] as const;
const ACCENTS = ["#38BDF8", "#CCFF00", "#0066FF", "#FF3366", "#C9A96E"] as const;
const BRAILLE_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"] as const;
const EQ_DELAYS = [0, 140, 280, 110, 230] as const;
const DOT_DELAYS = [0, 150, 300] as const;

function getLoaderSnippet(
  id: LoaderVariantId,
  size: number,
  speed: number,
  accent: string
): string {
  const d = (ms: number) => `${Math.round(ms / speed)}ms`;
  if (id === "dual-arc") {
    return `<svg role="status" aria-label="Loading" width="${size}" height="${size}" viewBox="0 0 48 48" class="lo-dual">
  <circle cx="24" cy="24" r="19" class="lo-track" />
  <circle cx="24" cy="24" r="19" class="lo-outer" />
  <circle cx="24" cy="24" r="12" class="lo-inner" />
</svg>
<style>
  .lo-dual circle { fill:none; stroke-linecap:round; transform-origin:24px 24px; }
  .lo-track { stroke:rgba(255,255,255,.14); stroke-width:2.5; }
  .lo-outer { stroke:${accent}; stroke-width:3; stroke-dasharray:42 78; animation:lo-spin ${d(1100)} linear infinite; }
  .lo-inner { stroke:${accent}; stroke-width:2.2; stroke-dasharray:24 52; opacity:.7; animation:lo-spin ${d(820)} linear infinite reverse; }
  @keyframes lo-spin { to { transform:rotate(360deg); } }
</style>`;
  }
  if (id === "glass-ring") {
    return `<div role="status" aria-label="Loading" class="lo-glass" style="--s:${size}px;--c:${accent}"></div>
<style>
  .lo-glass { width:var(--s); height:var(--s); border-radius:9999px; background:conic-gradient(from 0deg,transparent 15%,var(--c) 82%,#fff 100%); -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px)); mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px)); animation:lo-spin ${d(980)} linear infinite; }
  @keyframes lo-spin { to { transform:rotate(360deg); } }
</style>`;
  }
  if (id === "neural-pulse") {
    return `<div role="status" aria-label="Thinking" class="lo-neural">
  <span></span><span></span><span></span>
</div>
<style>
  .lo-neural { display:inline-flex; gap:6px; align-items:center; }
  .lo-neural span { width:${Math.round(size * 0.22)}px; height:${Math.round(size * 0.22)}px; border-radius:9999px; background:${accent}; animation:lo-npulse ${d(1250)} ease-in-out infinite; }
  .lo-neural span:nth-child(2){ animation-delay:${d(160)}; }
  .lo-neural span:nth-child(3){ animation-delay:${d(320)}; }
  @keyframes lo-npulse { 0%,100%{ transform:scale(.62); opacity:.35; } 50%{ transform:scale(1.15); opacity:1; } }
</style>`;
  }
  if (id === "equalizer") {
    return `<div role="status" aria-label="Listening" class="lo-eq" style="height:${size}px">
  <span></span><span></span><span></span><span></span><span></span>
</div>
<style>
  .lo-eq { display:inline-flex; align-items:flex-end; gap:4px; }
  .lo-eq span { width:${Math.max(3, Math.round(size * 0.11))}px; height:100%; border-radius:9999px; background:${accent}; transform-origin:bottom; animation:lo-eq ${d(920)} ease-in-out infinite; }
  .lo-eq span:nth-child(2){ animation-delay:${d(140)}; } .lo-eq span:nth-child(3){ animation-delay:${d(280)}; }
  .lo-eq span:nth-child(4){ animation-delay:${d(110)}; } .lo-eq span:nth-child(5){ animation-delay:${d(230)}; }
  @keyframes lo-eq { 0%,100%{ transform:scaleY(.28); opacity:.55; } 50%{ transform:scaleY(1); opacity:1; } }
</style>`;
  }
  if (id === "elastic-dots") {
    return `<div role="status" aria-label="Loading" class="lo-dots">
  <span></span><span></span><span></span>
</div>
<style>
  .lo-dots { display:inline-flex; gap:${Math.round(size * 0.16)}px; align-items:center; }
  .lo-dots span { width:${Math.round(size * 0.24)}px; height:${Math.round(size * 0.24)}px; border-radius:9999px; background:${accent}; animation:lo-bounce ${d(1050)} cubic-bezier(.34,1.56,.64,1) infinite; }
  .lo-dots span:nth-child(2){ animation-delay:${d(150)}; } .lo-dots span:nth-child(3){ animation-delay:${d(300)}; }
  @keyframes lo-bounce { 0%,100%{ transform:translateY(0) scale(.9); opacity:.65; } 40%{ transform:translateY(-${Math.round(size * 0.3)}px) scale(1.06); opacity:1; } }
</style>`;
  }
  if (id === "terminal-matrix") {
    return `<span role="status" aria-live="polite" class="lo-cli">⠋ syncing</span>
<style>
  .lo-cli { font:600 ${Math.max(12, Math.round(size * 0.36))}px/1 "JetBrains Mono",monospace; color:${accent}; }
</style>
<!-- Cycle ["⠋","⠙","⠹","⠸","⠼","⠴","⠦","⠧","⠇","⠏"] every ${d(85)} -->`;
  }
  if (id === "brutal-blocks") {
    return `<div role="status" aria-label="Loading" class="lo-brut" style="width:${size}px;height:${size}px">
  <span></span><span></span><span></span><span></span>
</div>
<style>
  .lo-brut { display:grid; grid-template-columns:1fr 1fr; gap:3px; animation:lo-step ${d(1600)} steps(4,end) infinite; }
  .lo-brut span { background:${accent}; border:2px solid #111; }
  .lo-brut span:nth-child(2),.lo-brut span:nth-child(3){ background:#fff; }
  @keyframes lo-step { to { transform:rotate(360deg); } }
</style>`;
  }
  return `<div role="status" aria-label="Scanning" class="lo-radar" style="width:${size}px;height:${size}px;--c:${accent}">
  <span class="lo-ping"></span><span class="lo-sweep"></span><span class="lo-core"></span>
</div>
<style>
  .lo-radar { position:relative; border-radius:9999px; border:1px solid color-mix(in srgb,var(--c) 35%,transparent); display:grid; place-items:center; }
  .lo-ping { position:absolute; inset:0; border-radius:9999px; border:1.5px solid var(--c); animation:lo-ping ${d(1800)} ease-out infinite; }
  .lo-sweep { position:absolute; inset:2px; border-radius:9999px; background:conic-gradient(from 0deg,transparent 72%,color-mix(in srgb,var(--c) 55%,transparent) 100%); animation:lo-spin ${d(2200)} linear infinite; }
  .lo-core { width:6px; height:6px; border-radius:9999px; background:var(--c); position:relative; }
  @keyframes lo-ping { 0%{ transform:scale(.35); opacity:.9; } 100%{ transform:scale(1.18); opacity:0; } }
  @keyframes lo-spin { to { transform:rotate(360deg); } }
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

export default function LoadingOrbitalsDemo({ lang = "en" }: { lang?: Locale }) {
  const copy = pickLocalized(LOADING_ORBITALS_COPY, lang);

  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1);
  const [size, setSize] = useState<(typeof SIZES)[number]>(40);
  const [accent, setAccent] = useState<(typeof ACCENTS)[number]>("#38BDF8");
  const [surface, setSurface] = useState<StageSurface>("dark");
  const [frameIdx, setFrameIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<LoaderVariantId | null>(null);
  const [expanded, setExpanded] = useState<Partial<Record<LoaderVariantId, boolean>>>(
    {}
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const ms = Math.round(85 / speed);
    const id = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % BRAILLE_FRAMES.length);
    }, ms);
    return () => window.clearInterval(id);
  }, [speed]);

  const isLight = surface === "light";
  const limeOnLight = isLight && accent === "#CCFF00";
  const effectiveInk = limeOnLight ? "#4d7c0f" : accent;
  const dur = (ms: number) => `${Math.round(ms / speed)}ms`;

  const handleCopy = (id: LoaderVariantId) => {
    const snippet = getLoaderSnippet(id, size, speed, accent);
    void copyTextFallback(snippet).then(() => {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1700);
    });
  };

  return (
    <div className="lo-root" data-surface={surface}>
      <style>{`
        .lo-root {
          min-height: 100vh;
          overflow-x: clip;
          background:
            radial-gradient(50% 40% at 18% 0%, rgba(56, 189, 248, 0.12), transparent 65%),
            radial-gradient(45% 38% at 86% 6%, rgba(204, 255, 0, 0.06), transparent 65%),
            var(--color-bg, #09090b);
          color: var(--color-text, #f8fafc);
          font-family: var(--font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
          transition: background-color 260ms ease, color 260ms ease;
        }
        .lo-root[data-surface="light"] {
          background:
            radial-gradient(52% 40% at 18% 0%, rgba(0, 102, 255, 0.08), transparent 65%),
            var(--color-surface-light, #f8fafc);
          color: var(--color-text-light, #0f172a);
        }
        .lo-container {
          max-width: var(--container-max, 1200px);
          margin: 0 auto;
          padding: 0 clamp(1rem, 3vw, 2rem);
        }
        .lo-hero {
          padding: clamp(2.5rem, 5vw, 3.75rem) 0 1.75rem;
        }
        .lo-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.28rem 0.72rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.05);
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: ${effectiveInk};
        }
        .lo-root[data-surface="light"] .lo-eyebrow {
          background: #ffffff;
          border-color: #e2e8f0;
        }
        .lo-title {
          margin: 1rem 0 0.65rem;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: var(--text-title, clamp(1.9rem, 4vw, 3rem));
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.08;
        }
        .lo-sub {
          margin: 0;
          max-width: 64ch;
          font-size: 0.96rem;
          line-height: 1.6;
          color: var(--color-text-muted, #a1a1aa);
        }
        .lo-root[data-surface="light"] .lo-sub {
          color: #475569;
        }
        .lo-bar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(9, 9, 11, 0.84);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          border-bottom: 1px solid rgba(255, 255, 255, 0.09);
        }
        .lo-root[data-surface="light"] .lo-bar {
          background: rgba(248, 250, 252, 0.88);
          border-color: #e2e8f0;
        }
        .lo-bar-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.7rem 1rem;
          padding: 0.75rem 0;
        }
        .lo-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.45rem;
        }
        .lo-lbl {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #71717a;
        }
        .lo-seg {
          display: inline-flex;
          padding: 2px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .lo-root[data-surface="light"] .lo-seg {
          background: #f1f5f9;
          border-color: #e2e8f0;
        }
        .lo-seg-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          border: none;
          background: transparent;
          color: #a1a1aa;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.28rem 0.65rem;
          border-radius: 9999px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 160ms ease, color 160ms ease;
        }
        .lo-root[data-surface="light"] .lo-seg-btn {
          color: #475569;
        }
        .lo-seg-btn[data-active="true"] {
          background: #f8fafc;
          color: #09090b;
        }
        .lo-root[data-surface="light"] .lo-seg-btn[data-active="true"] {
          background: #0f172a;
          color: #ffffff;
        }
        .lo-swatch {
          width: 24px;
          height: 24px;
          border-radius: 9999px;
          border: 2px solid transparent;
          cursor: pointer;
          padding: 0;
          transition: transform 150ms ease, border-color 150ms ease;
        }
        .lo-swatch:hover {
          transform: scale(1.1);
        }
        .lo-swatch[aria-pressed="true"] {
          border-color: #f8fafc;
          box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.22);
        }
        .lo-root[data-surface="light"] .lo-swatch[aria-pressed="true"] {
          border-color: #0f172a;
          box-shadow: 0 0 0 2px rgba(15, 23, 42, 0.14);
        }
        .lo-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.05rem;
          padding: 2rem 0 3.5rem;
        }
        .lo-card {
          display: flex;
          flex-direction: column;
          border-radius: var(--radius-card, 18px);
          background: var(--color-surface, #13131a);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: var(--shadow-stage, 0 18px 44px -26px rgba(0, 0, 0, 0.65));
          padding: 1.15rem;
          min-width: 0;
          transition: background 240ms ease, border-color 240ms ease;
        }
        .lo-root[data-surface="light"] .lo-card {
          background: #ffffff;
          border-color: #e2e8f0;
          box-shadow: 0 10px 28px -18px rgba(15, 23, 42, 0.14);
        }
        .lo-idx {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.66rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: #71717a;
          margin-bottom: 0.25rem;
        }
        .lo-card-title {
          margin: 0 0 0.25rem;
          font-size: 0.96rem;
          font-weight: 650;
          letter-spacing: -0.015em;
          line-height: 1.3;
        }
        .lo-card-desc {
          margin: 0 0 0.95rem;
          font-size: 0.78rem;
          line-height: 1.48;
          color: #a1a1aa;
          min-height: 2.3em;
        }
        .lo-root[data-surface="light"] .lo-card-desc {
          color: #475569;
        }
        .lo-stage-box {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          min-height: 148px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          background:
            radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.03), transparent 72%),
            #0b0b0f;
          padding: 1rem;
        }
        .lo-root[data-surface="light"] .lo-stage-box {
          background:
            radial-gradient(circle at 50% 45%, rgba(15, 23, 42, 0.025), transparent 72%),
            #f8fafc;
          border-color: #e2e8f0;
        }
        .lo-status-pill {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.64rem;
          font-weight: 600;
          letter-spacing: 0.09em;
          color: #a1a1aa;
        }
        .lo-root[data-surface="light"] .lo-status-pill {
          color: #475569;
        }
        .lo-card-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.4rem;
          margin-top: 0.9rem;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }
        .lo-root[data-surface="light"] .lo-card-foot {
          border-top-color: #e2e8f0;
        }
        .lo-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.32rem 0.62rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.05);
          color: #e4e4e7;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: background 150ms ease, border-color 150ms ease;
        }
        .lo-btn:hover {
          background: rgba(255, 255, 255, 0.12);
        }
        .lo-root[data-surface="light"] .lo-btn {
          background: #ffffff;
          border-color: #cbd5e1;
          color: #0f172a;
        }
        .lo-root[data-surface="light"] .lo-btn:hover {
          background: #f1f5f9;
        }
        .lo-btn[data-copied="true"] {
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.16);
          color: #34d399;
        }
        .lo-root[data-surface="light"] .lo-btn[data-copied="true"] {
          color: #047857;
          background: rgba(16, 185, 129, 0.12);
        }
        .lo-code {
          margin: 0.7rem 0 0;
          padding: 0.75rem 0.85rem;
          border-radius: 10px;
          background: #050507;
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #e2e8f0;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          line-height: 1.5;
          overflow-x: auto;
          white-space: pre;
        }
        .lo-footer {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 1.5rem 0 2.75rem;
          text-align: center;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          letter-spacing: 0.06em;
          color: #71717a;
        }
        .lo-root[data-surface="light"] .lo-footer {
          border-top-color: #e2e8f0;
        }
        @keyframes lo-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes lo-spin-rev {
          to { transform: rotate(-360deg); }
        }
        @keyframes lo-neural-pulse {
          0%, 100% { transform: scale(0.64); opacity: 0.34; }
          50% { transform: scale(1.16); opacity: 1; }
        }
        @keyframes lo-token-scan {
          0%, 100% { transform: scaleX(0.32); opacity: 0.35; }
          50% { transform: scaleX(1); opacity: 0.92; }
        }
        @keyframes lo-eq-wave {
          0%, 100% { transform: scaleY(0.28); opacity: 0.5; }
          50% { transform: scaleY(1); opacity: 1; }
        }
        @keyframes lo-elastic-bounce {
          0%, 100% { transform: translateY(0) scale(0.92); opacity: 0.65; }
          40% { transform: translateY(-38%) scale(1.06); opacity: 1; }
        }
        @keyframes lo-brutal-step {
          to { transform: rotate(360deg); }
        }
        @keyframes lo-sonar-ping {
          0% { transform: scale(0.34); opacity: 0.92; }
          100% { transform: scale(1.18); opacity: 0; }
        }
        @media (max-width: 1120px) {
          .lo-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 620px) {
          .lo-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .lo-anim {
            animation: none !important;
          }
        }
      `}</style>

      <header className="lo-hero">
        <div className="lo-container">
          <span className="lo-eyebrow">{copy.eyebrow}</span>
          <h1 className="lo-title">{copy.title}</h1>
          <p className="lo-sub">{copy.subtitle}</p>
        </div>
      </header>

      <section className="lo-bar" aria-label={copy.controlsAria}>
        <div className="lo-container lo-bar-inner">
          <div className="lo-group">
            <span className="lo-lbl">{copy.speedLabel}</span>
            <div className="lo-seg" role="group" aria-label={copy.speedLabel}>
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="lo-seg-btn"
                  data-active={speed === s}
                  onClick={() => setSpeed(s)}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>

          <div className="lo-group">
            <span className="lo-lbl">{copy.sizeLabel}</span>
            <div className="lo-seg" role="group" aria-label={copy.sizeLabel}>
              {SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className="lo-seg-btn"
                  data-active={size === sz}
                  onClick={() => setSize(sz)}
                >
                  {sz}px
                </button>
              ))}
            </div>
          </div>

          <div className="lo-group" role="group" aria-label={copy.accentLabel}>
            <span className="lo-lbl">{copy.accentLabel}</span>
            {ACCENTS.map((hex) => (
              <button
                key={hex}
                type="button"
                className="lo-swatch"
                style={{
                  background: hex,
                  boxShadow:
                    hex === "#CCFF00" && isLight
                      ? "inset 0 0 0 1px rgba(15,23,42,0.35)"
                      : undefined,
                }}
                aria-label={`${copy.accentNames[hex]} ${hex}`}
                aria-pressed={accent === hex}
                onClick={() => setAccent(hex)}
              />
            ))}
          </div>

          <div className="lo-group">
            <div className="lo-seg" role="group" aria-label={copy.surfaceLabel}>
              <button
                type="button"
                className="lo-seg-btn"
                data-active={surface === "dark"}
                onClick={() => setSurface("dark")}
              >
                <Moon size={12} />
                {copy.darkStage}
              </button>
              <button
                type="button"
                className="lo-seg-btn"
                data-active={surface === "light"}
                onClick={() => setSurface("light")}
              >
                <Sun size={12} />
                {copy.lightStage}
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="lo-container">
        <div className="lo-grid">
          {copy.variants.map((v) => {
            const isCopied = copiedId === v.id;
            const isOpen = Boolean(expanded[v.id]);
            const snippet = getLoaderSnippet(v.id, size, speed, accent);

            return (
              <article key={v.id} className="lo-card">
                <div className="lo-idx">
                  {v.index} · {v.tag}
                </div>
                <h2 className="lo-card-title">{v.title}</h2>
                <p className="lo-card-desc">{v.description}</p>

                <div className="lo-stage-box" role="status" aria-live="polite" aria-label={`${v.title}: ${copy.loadingSr}`}>
                  {v.id === "dual-arc" && (
                    <svg
                      width={size}
                      height={size}
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                      style={{ overflow: "visible" }}
                    >
                      <circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke={
                          isLight
                            ? "rgba(15, 23, 42, 0.14)"
                            : "rgba(255, 255, 255, 0.14)"
                        }
                        strokeWidth="2.5"
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke={effectiveInk}
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeDasharray="44 76"
                        className="lo-anim"
                        style={{
                          transformOrigin: "24px 24px",
                          animation: `lo-spin ${dur(1100)} linear infinite`,
                        }}
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="12"
                        fill="none"
                        stroke={effectiveInk}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeDasharray="24 52"
                        opacity={0.72}
                        className="lo-anim"
                        style={{
                          transformOrigin: "24px 24px",
                          animation: `lo-spin-rev ${dur(820)} linear infinite`,
                        }}
                      />
                    </svg>
                  )}

                  {v.id === "glass-ring" && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: "relative",
                        width: size,
                        height: size,
                        borderRadius: "9999px",
                        display: "grid",
                        placeItems: "center",
                        boxShadow: isLight
                          ? "inset 0 0 0 1px rgba(15,23,42,0.12)"
                          : `0 0 22px -6px ${accent}55`,
                      }}
                    >
                      <div
                        className="lo-anim"
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "9999px",
                          background: `conic-gradient(from 0deg, transparent 10%, ${effectiveInk} 78%, ${isLight ? "#0f172a" : "#ffffff"} 100%)`,
                          WebkitMask: `radial-gradient(farthest-side, transparent calc(100% - ${Math.max(4, Math.round(size * 0.14))}px), #000 calc(100% - ${Math.max(3, Math.round(size * 0.11))}px))`,
                          mask: `radial-gradient(farthest-side, transparent calc(100% - ${Math.max(4, Math.round(size * 0.14))}px), #000 calc(100% - ${Math.max(3, Math.round(size * 0.11))}px))`,
                          animation: `lo-spin ${dur(980)} linear infinite`,
                        }}
                      />
                      <div
                        style={{
                          width: Math.max(8, Math.round(size * 0.44)),
                          height: Math.max(8, Math.round(size * 0.44)),
                          borderRadius: "9999px",
                          background: isLight
                            ? "rgba(255, 255, 255, 0.78)"
                            : "rgba(255, 255, 255, 0.08)",
                          border: isLight
                            ? "1px solid rgba(15,23,42,0.08)"
                            : "1px solid rgba(255,255,255,0.22)",
                          backdropFilter: "blur(8px)",
                        }}
                      />
                    </div>
                  )}

                  {v.id === "neural-pulse" && (
                    <div
                      aria-hidden="true"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 10,
                        width: "100%",
                        maxWidth: 168,
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: Math.max(5, Math.round(size * 0.16)),
                        }}
                      >
                        {DOT_DELAYS.map((delay) => (
                          <span
                            key={delay}
                            className="lo-anim"
                            style={{
                              width: Math.max(6, Math.round(size * 0.24)),
                              height: Math.max(6, Math.round(size * 0.24)),
                              borderRadius: "9999px",
                              background: effectiveInk,
                              boxShadow: isLight
                                ? undefined
                                : `0 0 12px ${accent}88`,
                              animation: `lo-neural-pulse ${dur(1280)} ease-in-out ${dur(delay)} infinite`,
                            }}
                          />
                        ))}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 5,
                          width: "84%",
                        }}
                      >
                        <span
                          className="lo-anim"
                          style={{
                            height: 4,
                            borderRadius: 9999,
                            background: isLight
                              ? "rgba(15,23,42,0.16)"
                              : "rgba(255,255,255,0.2)",
                            transformOrigin: "left",
                            animation: `lo-token-scan ${dur(1400)} ease-in-out infinite`,
                          }}
                        />
                        <span
                          className="lo-anim"
                          style={{
                            height: 4,
                            width: "70%",
                            borderRadius: 9999,
                            background: effectiveInk,
                            opacity: 0.72,
                            transformOrigin: "left",
                            animation: `lo-token-scan ${dur(1400)} ease-in-out ${dur(260)} infinite`,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono, monospace)",
                          fontSize: "0.66rem",
                          color: isLight ? "#475569" : "#a1a1aa",
                        }}
                      >
                        {copy.aiStreamLabel}
                      </span>
                    </div>
                  )}

                  {v.id === "equalizer" && (
                    <div
                      aria-hidden="true"
                      style={{
                        display: "inline-flex",
                        alignItems: "flex-end",
                        gap: Math.max(3, Math.round(size * 0.11)),
                        height: size,
                      }}
                    >
                      {EQ_DELAYS.map((delay, i) => (
                        <span
                          key={i}
                          className="lo-anim"
                          style={{
                            width: Math.max(3, Math.round(size * 0.12)),
                            height: "100%",
                            borderRadius: 9999,
                            background: effectiveInk,
                            transformOrigin: "bottom",
                            animation: `lo-eq-wave ${dur(920)} ease-in-out ${dur(delay)} infinite`,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {v.id === "elastic-dots" && (
                    <div
                      aria-hidden="true"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: Math.max(6, Math.round(size * 0.18)),
                        height: size,
                      }}
                    >
                      {DOT_DELAYS.map((delay) => (
                        <span
                          key={delay}
                          className="lo-anim"
                          style={{
                            width: Math.max(7, Math.round(size * 0.25)),
                            height: Math.max(7, Math.round(size * 0.25)),
                            borderRadius: "9999px",
                            background: effectiveInk,
                            animation: `lo-elastic-bounce ${dur(1050)} cubic-bezier(0.34, 1.56, 0.64, 1) ${dur(delay)} infinite`,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {v.id === "terminal-matrix" && (
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "0.55rem 0.85rem",
                        borderRadius: 10,
                        background: isLight ? "#0f172a" : "#050507",
                        border: "1px solid rgba(255,255,255,0.12)",
                        fontFamily: "var(--font-mono, monospace)",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          fontSize: Math.max(15, Math.round(size * 0.45)),
                          lineHeight: 1,
                          color: accent,
                        }}
                      >
                        {BRAILLE_FRAMES[frameIdx]}
                      </span>
                      <span
                        style={{
                          fontSize: "0.72rem",
                          color: "#e2e8f0",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {copy.terminalCmd}
                      </span>
                    </div>
                  )}

                  {v.id === "brutal-blocks" && (
                    <div
                      aria-hidden="true"
                      className="lo-anim"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: Math.max(2, Math.round(size * 0.08)),
                        width: size,
                        height: size,
                        animation: `lo-brutal-step ${dur(1600)} steps(4, end) infinite`,
                      }}
                    >
                      <span
                        style={{
                          background: accent,
                          border: "2px solid #111111",
                        }}
                      />
                      <span
                        style={{
                          background: isLight ? "#ffffff" : "#f8fafc",
                          border: "2px solid #111111",
                        }}
                      />
                      <span
                        style={{
                          background: isLight ? "#ffffff" : "#f8fafc",
                          border: "2px solid #111111",
                        }}
                      />
                      <span
                        style={{
                          background: accent,
                          border: "2px solid #111111",
                        }}
                      />
                    </div>
                  )}

                  {v.id === "radar-ping" && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: "relative",
                        width: size,
                        height: size,
                        borderRadius: "9999px",
                        border: `1px solid ${effectiveInk}55`,
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <span
                        className="lo-anim"
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "9999px",
                          border: `1.5px solid ${effectiveInk}`,
                          animation: `lo-sonar-ping ${dur(1800)} ease-out infinite`,
                        }}
                      />
                      <span
                        className="lo-anim"
                        style={{
                          position: "absolute",
                          inset: 2,
                          borderRadius: "9999px",
                          background: `conic-gradient(from 0deg, transparent 70%, ${effectiveInk}88 100%)`,
                          animation: `lo-spin ${dur(2200)} linear infinite`,
                        }}
                      />
                      <span
                        style={{
                          position: "relative",
                          width: Math.max(5, Math.round(size * 0.14)),
                          height: Math.max(5, Math.round(size * 0.14)),
                          borderRadius: "9999px",
                          background: effectiveInk,
                        }}
                      />
                    </div>
                  )}

                  <span className="lo-status-pill">{v.statusText}</span>
                </div>

                <div className="lo-card-foot">
                  <button
                    type="button"
                    className="lo-btn"
                    onClick={() =>
                      setExpanded((prev) => ({ ...prev, [v.id]: !prev[v.id] }))
                    }
                  >
                    {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    {isOpen ? copy.hideCode : copy.showCode}
                  </button>
                  <button
                    type="button"
                    className="lo-btn"
                    data-copied={isCopied}
                    onClick={() => handleCopy(v.id)}
                    aria-live="polite"
                  >
                    {isCopied ? <Check size={12} /> : <Copy size={12} />}
                    {isCopied ? copy.copied : copy.copyCode}
                  </button>
                </div>

                {isOpen && <pre className="lo-code">{snippet}</pre>}
              </article>
            );
          })}
        </div>
      </main>

      <footer className="lo-footer">
        <div className="lo-container">{copy.footer}</div>
      </footer>
    </div>
  );
}
