"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  Activity,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Cpu,
  Download,
  Gauge,
  Globe,
  Pause,
  Play,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  SPOTLIGHT_CARDS_COPY,
  type BeamSpeed,
  type GlowLevel,
  type SpotlightAccentHex,
  type SpotlightCardId,
} from "./copy";

const ACCENTS: readonly SpotlightAccentHex[] = [
  "#38BDF8",
  "#A78BFA",
  "#CCFF00",
  "#FB7185",
];

const GLOW_LEVELS: readonly GlowLevel[] = ["low", "med", "high"];
const BEAM_SPEEDS: readonly BeamSpeed[] = ["1x", "2x", "pause"];

const GLOW_CONFIG: Record<
  GlowLevel,
  {
    borderAlpha: number;
    fillAlpha: number;
    radius: number;
    foilOpacity: number;
    glareAlpha: number;
    beamGlowOpacity: number;
    beamBlur: number;
    lensAlpha: number;
  }
> = {
  low: {
    borderAlpha: 0.5,
    fillAlpha: 0.08,
    radius: 220,
    foilOpacity: 0.25,
    glareAlpha: 0.22,
    beamGlowOpacity: 0.28,
    beamBlur: 10,
    lensAlpha: 0.6,
  },
  med: {
    borderAlpha: 0.85,
    fillAlpha: 0.14,
    radius: 300,
    foilOpacity: 0.44,
    glareAlpha: 0.36,
    beamGlowOpacity: 0.52,
    beamBlur: 18,
    lensAlpha: 0.85,
  },
  high: {
    borderAlpha: 1,
    fillAlpha: 0.22,
    radius: 390,
    foilOpacity: 0.64,
    glareAlpha: 0.52,
    beamGlowOpacity: 0.8,
    beamBlur: 28,
    lensAlpha: 1,
  },
};

const BEAM_SPARK = [34, 52, 41, 68, 59, 82, 74, 96, 84, 100] as const;
const XRAY_BARS = [42, 68, 54, 86, 72, 95, 64] as const;

function hexToRgb(hex: string): string {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function copyTextFallback(text: string): Promise<void> {
  const legacyCopy = () => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  };

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(legacyCopy);
  }
  legacyCopy();
  return Promise.resolve();
}

function getSpotlightSnippet(
  id: SpotlightCardId,
  accent: SpotlightAccentHex,
  glow: GlowLevel,
  beamSpeed: BeamSpeed
): string {
  const cfg = GLOW_CONFIG[glow];
  const rgb = hexToRgb(accent);
  const dur = beamSpeed === "2x" ? "1800ms" : "3600ms";
  const playState = beamSpeed === "pause" ? "paused" : "running";

  if (id === "proximity-trio") {
    return `<div class="sc-trio" id="trio">
  <div class="sc-spot"><div class="sc-spot-in">Compute · 128 vCPU</div></div>
  <div class="sc-spot"><div class="sc-spot-in">Latency · 11.4 ms</div></div>
  <div class="sc-spot"><div class="sc-spot-in">Uptime · 99.99%</div></div>
</div>
<style>
  .sc-trio { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }
  .sc-spot { position:relative; padding:1px; border-radius:14px; background:radial-gradient(${cfg.radius}px circle at var(--mx,50%) var(--my,50%),rgba(${rgb},${cfg.borderAlpha}),transparent 60%),rgba(255,255,255,.08); }
  .sc-spot-in { border-radius:13px; padding:20px; background:radial-gradient(${Math.round(cfg.radius * 0.9)}px circle at var(--mx,50%) var(--my,50%),rgba(${rgb},${cfg.fillAlpha}),transparent 65%),#13131c; color:#f4f4f8; }
</style>
<script>
  const trio = document.getElementById("trio");
  trio.addEventListener("pointermove", (e) => {
    for (const card of trio.querySelectorAll(".sc-spot")) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }
  });
</script>`;
  }

  if (id === "holo-foil") {
    return `<div class="sc-stage">
  <div class="sc-foil-card">
    <div class="sc-sheen"></div>
    <span>CODEX PASS · ED. 04</span>
  </div>
</div>
<style>
  .sc-stage { perspective:900px; }
  .sc-foil-card { position:relative; width:300px; aspect-ratio:1.586; border-radius:18px; background:#14141f; border:1px solid rgba(255,255,255,.16); transform-style:preserve-3d; transition:transform 560ms cubic-bezier(.22,1,.36,1); }
  .sc-sheen { position:absolute; inset:0; border-radius:inherit; pointer-events:none; mix-blend-mode:color-dodge; opacity:${cfg.foilOpacity}; background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,${cfg.glareAlpha}),transparent 52%),linear-gradient(115deg,#38bdf8,#a78bfa,#fb7185,#ccff00); }
</style>`;
  }

  if (id === "laser-beam") {
    return `<article class="sc-beam">
  <div class="sc-beam-rot" aria-hidden="true"></div>
  <div class="sc-beam-body"><strong>99.98%</strong><span>us-west-2 · 14ms</span></div>
</article>
<style>
  .sc-beam { position:relative; width:280px; padding:1px; border-radius:18px; overflow:hidden; background:rgba(255,255,255,.08); }
  .sc-beam-rot { position:absolute; inset:-65%; background:conic-gradient(from 0deg,transparent 230deg,${accent} 296deg,#fff 320deg,transparent 360deg); animation:sc-orbit ${dur} linear infinite; animation-play-state:${playState}; }
  .sc-beam-body { position:relative; border-radius:17px; padding:24px; background:#13131c; color:#f4f4f8; display:flex; flex-direction:column; gap:8px; }
  @keyframes sc-orbit { to { transform:rotate(360deg); } }
</style>`;
  }

  return `<div class="sc-xray" style="--lx:58%;--ly:48%;--accent:${accent}">
  <div class="sc-xray-ui">Revenue Pulse · $128,450</div>
  <div class="sc-xray-bp" aria-hidden="true">--radius: 16px · gap: 16px</div>
</div>
<style>
  .sc-xray { position:relative; border-radius:16px; overflow:hidden; min-height:220px; }
  .sc-xray-ui { position:absolute; inset:0; background:#13131c; color:#f4f4f8; padding:24px; }
  .sc-xray-bp { position:absolute; inset:0; background:repeating-linear-gradient(0deg,rgba(${rgb},.16) 0 1px,transparent 1px 20px),repeating-linear-gradient(90deg,rgba(${rgb},.16) 0 1px,transparent 1px 20px),#090d14; color:${accent}; padding:24px; clip-path:circle(92px at var(--lx) var(--ly)); pointer-events:none; }
</style>`;
}

export default function SpotlightCardsDemo({ lang = "en" }: { lang?: Locale }) {
  const copy = pickLocalized(SPOTLIGHT_CARDS_COPY, lang);

  const [accent, setAccent] = useState<SpotlightAccentHex>("#38BDF8");
  const [glow, setGlow] = useState<GlowLevel>("med");
  const [beamSpeed, setBeamSpeed] = useState<BeamSpeed>("1x");
  const [resetFlash, setResetFlash] = useState(false);

  const [trioActive, setTrioActive] = useState(false);
  const trioItemRefs = useRef<Array<HTMLDivElement | null>>([null, null, null]);

  const [tilt, setTilt] = useState({
    rx: -5,
    ry: 8,
    gx: 62,
    gy: 34,
    dragging: false,
  });
  const [flipped, setFlipped] = useState(false);

  const xrayRef = useRef<HTMLDivElement | null>(null);
  const [lensPos, setLensPos] = useState({ x: 58, y: 48 });

  const [copiedId, setCopiedId] = useState<SpotlightCardId | null>(null);
  const [expanded, setExpanded] = useState<
    Partial<Record<SpotlightCardId, boolean>>
  >({});

  const copyTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const rgb = hexToRgb(accent);
  const cfg = GLOW_CONFIG[glow];
  const beamDuration = beamSpeed === "2x" ? "1800ms" : "3600ms";
  const beamPlayState = beamSpeed === "pause" ? "paused" : "running";

  const applyTrioDefaultCoords = () => {
    const presets: Array<[string, string]> = [
      ["112%", "48%"],
      ["50%", "48%"],
      ["-12%", "48%"],
    ];
    trioItemRefs.current.forEach((node, idx) => {
      if (!node) return;
      node.style.setProperty("--mx", presets[idx][0]);
      node.style.setProperty("--my", presets[idx][1]);
    });
  };

  useEffect(() => {
    applyTrioDefaultCoords();
  }, []);

  const handleTrioMove = (e: PointerEvent<HTMLDivElement>) => {
    setTrioActive(true);
    for (const node of trioItemRefs.current) {
      if (!node) continue;
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
      node.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    }
  };

  const handleTrioLeave = () => {
    setTrioActive(false);
    applyTrioDefaultCoords();
  };

  const handleHoloMove = (e: PointerEvent<HTMLDivElement>) => {
    if (flipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    const rx = (0.5 - py) * 26;
    const ry = (px - 0.5) * 28;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      dragging: true,
    });
  };

  const handleHoloLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, dragging: false });
  };

  const handleHoloKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((prev) => !prev);
    }
  };

  const handleResetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, dragging: false });
    setFlipped(false);
    setBeamSpeed("1x");
    setLensPos({ x: 58, y: 48 });
    applyTrioDefaultCoords();
    setResetFlash(true);
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => setResetFlash(false), 1100);
  };

  const updateLensFromPointer = (clientX: number, clientY: number) => {
    const el = xrayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setLensPos({ x, y });
  };

  const handleCopy = (id: SpotlightCardId) => {
    const snippet = getSpotlightSnippet(id, accent, glow, beamSpeed);
    void copyTextFallback(snippet).then(() => {
      setCopiedId(id);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1700);
    });
  };

  const toggleDrawer = (id: SpotlightCardId) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderCardFooter = (id: SpotlightCardId) => {
    const isOpen = Boolean(expanded[id]);
    const snippet = getSpotlightSnippet(id, accent, glow, beamSpeed);
    return (
      <div className="sc-drawer-wrap">
        <button
          type="button"
          className="sc-drawer-toggle"
          aria-expanded={isOpen}
          onClick={() => toggleDrawer(id)}
        >
          <span className="sc-drawer-label">
            <Code2 size={13} />
            {copy.codeToggle}
          </span>
          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        {isOpen && (
          <pre className="sc-code-box">
            <code>{snippet}</code>
          </pre>
        )}
      </div>
    );
  };

  const renderHeader = (id: SpotlightCardId, index: string, title: string) => {
    const isCopied = copiedId === id;
    return (
      <div className="sc-card-head">
        <div className="sc-card-title-row">
          <span className="sc-idx">{index}</span>
          <h2 className="sc-card-title">{title}</h2>
        </div>
        <button
          type="button"
          className="sc-copy-btn"
          data-copied={isCopied}
          aria-label={`${copy.copyAriaPrefix} ${title}`}
          onClick={() => handleCopy(id)}
        >
          {isCopied ? <Check size={13} /> : <Copy size={13} />}
          <span>{isCopied ? copy.copied : copy.copyCode}</span>
        </button>
      </div>
    );
  };

  const trioIcons = [Cpu, Activity, Globe] as const;

  return (
    <div
      className="sc-root"
      style={
        {
          "--sc-active-accent": accent,
          "--sc-active-rgb": rgb,
          "--sc-active-border-alpha": cfg.borderAlpha,
          "--sc-active-fill-alpha": cfg.fillAlpha,
          "--sc-active-radius": `${cfg.radius}px`,
          "--sc-active-foil": cfg.foilOpacity,
          "--sc-active-glare": cfg.glareAlpha,
          "--sc-active-beam-glow": cfg.beamGlowOpacity,
          "--sc-active-beam-blur": `${cfg.beamBlur}px`,
          "--sc-active-beam-dur": beamDuration,
          "--sc-active-beam-play": beamPlayState,
          "--sc-active-lens-alpha": cfg.lensAlpha,
        } as React.CSSProperties
      }
    >
      <style>{`
        .sc-root {
          min-height: 100vh;
          overflow-x: clip;
          background:
            radial-gradient(48% 36% at 15% 0%, rgba(var(--sc-active-rgb), 0.14), transparent 65%),
            radial-gradient(42% 32% at 88% 8%, rgba(167, 139, 250, 0.08), transparent 65%),
            var(--sc-bg, #07070b);
          color: var(--sc-text, #f4f4f8);
          font-family: var(--sc-font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
        }
        .sc-container {
          max-width: var(--sc-container-max, 1200px);
          margin: 0 auto;
          padding: 0 clamp(1rem, 3vw, 2rem);
        }
        .sc-hero {
          padding: clamp(1.4rem, 3vw, 2.2rem) 0 1.05rem;
        }
        .sc-title {
          margin: 0;
          font-family: var(--sc-font-display, "Inter", sans-serif);
          font-size: var(--sc-text-title, clamp(1.85rem, 3.8vw, 2.8rem));
          font-weight: 700;
          letter-spacing: -0.032em;
          line-height: 1.08;
        }
        .sc-bar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(7, 7, 11, 0.84);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .sc-bar-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.7rem 1rem;
          padding: 0.75rem 0;
        }
        .sc-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
        }
        .sc-lbl {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: var(--sc-text-subtle, #646478);
        }
        .sc-swatch-row {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
        }
        .sc-swatch {
          width: 24px;
          height: 24px;
          border-radius: 9999px;
          border: 2px solid transparent;
          padding: 0;
          cursor: pointer;
          transition: transform 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
        }
        .sc-swatch:hover {
          transform: scale(1.1);
        }
        .sc-swatch[aria-pressed="true"] {
          border-color: #ffffff;
          box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.22);
        }
        .sc-seg {
          display: inline-flex;
          padding: 2px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .sc-seg-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          border: none;
          background: transparent;
          color: var(--sc-text-muted, #9898aa);
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.3rem 0.72rem;
          border-radius: 9999px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 150ms ease, color 150ms ease;
        }
        .sc-seg-btn[data-active="true"] {
          background: var(--sc-active-accent);
          color: #07070b;
        }
        .sc-reset-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.36rem 0.85rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.05);
          color: var(--sc-text, #f4f4f8);
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          transition: border-color 150ms ease, background 150ms ease, color 150ms ease;
        }
        .sc-reset-btn:hover {
          border-color: var(--sc-active-accent);
          background: rgba(var(--sc-active-rgb), 0.12);
        }
        .sc-reset-btn[data-flashed="true"] {
          border-color: var(--sc-active-accent);
          color: var(--sc-active-accent);
        }
        .sc-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.2rem;
          padding: 1.8rem 0 3.2rem;
        }
        .sc-card {
          display: flex;
          flex-direction: column;
          border-radius: var(--sc-radius-card, 18px);
          background: var(--sc-surface, #0e0e14);
          border: 1px solid var(--sc-border, rgba(255, 255, 255, 0.08));
          box-shadow: var(--sc-shadow-card, 0 24px 60px -30px rgba(0, 0, 0, 0.78));
          padding: 1.2rem;
          gap: 1rem;
          min-width: 0;
        }
        .sc-card-wide {
          grid-column: 1 / -1;
        }
        .sc-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          min-width: 0;
        }
        .sc-card-title-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          min-width: 0;
        }
        .sc-idx {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: var(--sc-text-index, 0.72rem);
          font-weight: 700;
          color: var(--sc-active-accent);
          background: rgba(var(--sc-active-rgb), 0.12);
          border: 1px solid rgba(var(--sc-active-rgb), 0.28);
          border-radius: 7px;
          padding: 0.16rem 0.45rem;
          flex-shrink: 0;
        }
        .sc-card-title {
          margin: 0;
          font-size: 0.98rem;
          font-weight: 600;
          letter-spacing: -0.015em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .sc-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          flex-shrink: 0;
          border-radius: 9px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--sc-text-muted, #9898aa);
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.32rem 0.62rem;
          cursor: pointer;
          white-space: nowrap;
          transition: border-color 150ms ease, color 150ms ease, background 150ms ease;
        }
        .sc-copy-btn:hover {
          border-color: rgba(255, 255, 255, 0.28);
          color: var(--sc-text, #f4f4f8);
        }
        .sc-copy-btn[data-copied="true"] {
          border-color: var(--sc-active-accent);
          background: rgba(var(--sc-active-rgb), 0.14);
          color: var(--sc-active-accent);
        }
        .sc-stage {
          position: relative;
          border-radius: var(--sc-radius-inner, 14px);
          background:
            radial-gradient(60% 70% at 50% 0%, rgba(255, 255, 255, 0.03), transparent 70%),
            #09090d;
          border: 1px solid rgba(255, 255, 255, 0.06);
          padding: clamp(1rem, 2.4vw, 1.5rem);
          min-height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* 01 Proximity Glow Trio */
        .sc-trio-wrap {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.85rem;
          width: 100%;
          touch-action: none;
        }
        .sc-trio-shell {
          position: relative;
          padding: 1px;
          border-radius: 15px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
          isolation: isolate;
        }
        .sc-trio-shell::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0.72;
          background: radial-gradient(
            var(--sc-active-radius) circle at var(--mx, 50%) var(--my, 50%),
            rgba(var(--sc-active-rgb), var(--sc-active-border-alpha)),
            transparent 58%
          );
          transition: opacity 220ms ease;
        }
        .sc-trio-wrap[data-active="true"] .sc-trio-shell::before {
          opacity: 1;
        }
        .sc-trio-inner {
          position: relative;
          z-index: 1;
          border-radius: 14px;
          height: 100%;
          min-height: 152px;
          padding: 1.25rem;
          background:
            radial-gradient(
              calc(var(--sc-active-radius) * 0.92) circle at var(--mx, 50%) var(--my, 50%),
              rgba(var(--sc-active-rgb), var(--sc-active-fill-alpha)),
              transparent 62%
            ),
            var(--sc-surface-card, #13131c);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.25rem;
        }
        .sc-trio-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .sc-trio-icon {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          background: rgba(var(--sc-active-rgb), 0.12);
          border: 1px solid rgba(var(--sc-active-rgb), 0.28);
          color: var(--sc-active-accent);
        }
        .sc-trio-chip {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.64rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--sc-text-muted, #9898aa);
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          border-radius: 9999px;
          padding: 0.18rem 0.52rem;
          white-space: nowrap;
        }
        .sc-trio-bottom {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .sc-trio-label {
          font-size: 0.78rem;
          color: var(--sc-text-muted, #9898aa);
          font-weight: 500;
        }
        .sc-trio-value {
          font-size: var(--sc-text-metric, clamp(1.65rem, 3vw, 2.2rem));
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1.05;
          font-variant-numeric: tabular-nums;
          color: var(--sc-text, #f4f4f8);
        }

        /* 02 3D Holographic Foil Card */
        .sc-holo-stage {
          min-height: 280px;
          perspective: var(--sc-perspective, 900px);
          overflow: visible;
        }
        .sc-holo-slot {
          width: min(100%, 340px);
          aspect-ratio: 1.586 / 1;
          perspective: var(--sc-perspective, 900px);
          cursor: pointer;
          outline: none;
        }
        .sc-holo-slot:focus-visible .sc-holo-face-front,
        .sc-holo-slot:focus-visible .sc-holo-face-back {
          box-shadow: 0 0 0 2px var(--sc-active-accent), 0 26px 60px -24px rgba(0, 0, 0, 0.9);
        }
        .sc-holo-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          will-change: transform;
        }
        .sc-holo-face {
          position: absolute;
          inset: 0;
          border-radius: 18px;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border: 1px solid rgba(255, 255, 255, 0.16);
          box-shadow: 0 24px 55px -24px rgba(0, 0, 0, 0.9);
          overflow: hidden;
          padding: 1.25rem 1.35rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .sc-holo-face-front {
          background:
            repeating-linear-gradient(
              -35deg,
              rgba(255, 255, 255, 0.025) 0px,
              rgba(255, 255, 255, 0.025) 1px,
              transparent 1px,
              transparent 9px
            ),
            linear-gradient(145deg, #1a1b28 0%, #0d0e16 58%, #161824 100%);
        }
        .sc-holo-foil {
          position: absolute;
          inset: 0;
          pointer-events: none;
          mix-blend-mode: color-dodge;
          opacity: var(--sc-active-foil);
          background-image: linear-gradient(
            118deg,
            transparent 12%,
            rgba(56, 189, 248, 0.65) 28%,
            rgba(167, 139, 250, 0.68) 44%,
            rgba(251, 113, 133, 0.62) 60%,
            rgba(204, 255, 0, 0.58) 74%,
            transparent 88%
          );
          background-size: 220% 220%;
        }
        .sc-holo-glare {
          position: absolute;
          inset: 0;
          pointer-events: none;
          mix-blend-mode: screen;
        }
        .sc-holo-top {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .sc-holo-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #f4f4f8;
        }
        .sc-holo-ed {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.66rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--sc-active-accent);
          border: 1px solid rgba(var(--sc-active-rgb), 0.35);
          background: rgba(var(--sc-active-rgb), 0.1);
          padding: 0.18rem 0.5rem;
          border-radius: 9999px;
        }
        .sc-holo-mid {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .sc-holo-chip {
          width: 40px;
          height: 29px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.34);
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.04));
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
          overflow: hidden;
        }
        .sc-holo-chip span {
          border: 0.5px solid rgba(255, 255, 255, 0.24);
        }
        .sc-holo-bottom {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .sc-holo-holder {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: rgba(244, 244, 248, 0.9);
        }
        .sc-holo-flip-pill {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.64rem;
          font-weight: 600;
          color: #f4f4f8;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 9999px;
          padding: 0.2rem 0.55rem;
        }
        .sc-holo-face-back {
          transform: rotateY(180deg);
          background: linear-gradient(160deg, #10111a 0%, #171825 100%);
        }
        .sc-holo-stripe {
          position: absolute;
          top: 20px;
          left: 0;
          right: 0;
          height: 30px;
          background: linear-gradient(90deg, #06060a, #1d1e2b 50%, #06060a);
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .sc-holo-back-content {
          margin-top: 48px;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .sc-holo-back-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--sc-active-accent);
        }
        .sc-holo-specs {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.5rem 0.75rem;
        }
        .sc-holo-spec {
          display: flex;
          flex-direction: column;
          gap: 0.12rem;
          padding: 0.35rem 0.5rem;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.07);
        }
        .sc-holo-spec-k {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.58rem;
          letter-spacing: 0.08em;
          color: var(--sc-text-subtle, #646478);
        }
        .sc-holo-spec-v {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          color: var(--sc-text, #f4f4f8);
        }

        /* 03 Rotating Laser Border Beam */
        .sc-beam-stage {
          min-height: 280px;
          flex-direction: column;
          gap: 1.15rem;
        }
        .sc-beam-outer {
          position: relative;
          width: min(100%, 330px);
          isolation: isolate;
        }
        .sc-beam-halo {
          position: absolute;
          inset: -2px;
          border-radius: 20px;
          overflow: hidden;
          filter: blur(var(--sc-active-beam-blur));
          opacity: var(--sc-active-beam-glow);
          pointer-events: none;
          z-index: 0;
        }
        .sc-beam-frame {
          position: relative;
          z-index: 1;
          padding: 1px;
          border-radius: 18px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.08);
        }
        .sc-beam-rotor {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 180%;
          aspect-ratio: 1 / 1;
          transform: translate(-50%, -50%) rotate(0deg);
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            transparent 215deg,
            rgba(var(--sc-active-rgb), 0.25) 260deg,
            var(--sc-active-accent) 298deg,
            #ffffff 320deg,
            transparent 356deg
          );
          animation: sc-beam-spin var(--sc-active-beam-dur) linear infinite;
          animation-play-state: var(--sc-active-beam-play);
        }
        .sc-beam-body {
          position: relative;
          z-index: 1;
          border-radius: 17px;
          background: linear-gradient(165deg, #161622 0%, #0f0f17 100%);
          padding: 1.25rem 1.35rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .sc-beam-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .sc-live-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.42rem;
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--sc-active-accent);
        }
        .sc-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          background: var(--sc-active-accent);
          box-shadow: 0 0 10px var(--sc-active-accent);
        }
        .sc-beam-metric-block {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .sc-beam-label {
          font-size: 0.8rem;
          color: var(--sc-text-muted, #9898aa);
        }
        .sc-beam-value {
          font-size: 2.15rem;
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1;
          font-variant-numeric: tabular-nums;
          color: var(--sc-text, #f4f4f8);
        }
        .sc-beam-spark {
          display: flex;
          align-items: flex-end;
          gap: 5px;
          height: 36px;
        }
        .sc-beam-spark span {
          flex: 1;
          border-radius: 4px 4px 2px 2px;
          background: linear-gradient(
            180deg,
            var(--sc-active-accent) 0%,
            rgba(var(--sc-active-rgb), 0.16) 100%
          );
        }
        .sc-beam-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          color: var(--sc-text-muted, #9898aa);
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 0.7rem;
        }
        @keyframes sc-beam-spin {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        /* 04 Optical X-Ray Blueprint Lens */
        .sc-xray-stage {
          flex-direction: column;
          gap: 0.95rem;
          align-items: stretch;
          min-height: 310px;
        }
        .sc-xray-frame {
          --sc-lens-r: 94px;
          position: relative;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          min-height: 256px;
          cursor: crosshair;
          touch-action: none;
          user-select: none;
        }
        .sc-xray-layer {
          padding: clamp(1rem, 2.5vw, 1.5rem);
          min-height: 256px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.15rem;
        }
        .sc-xray-ui {
          background:
            radial-gradient(50% 80% at 80% 10%, rgba(var(--sc-active-rgb), 0.12), transparent 65%),
            linear-gradient(155deg, #161621 0%, #0f1017 100%);
        }
        .sc-xray-head {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .sc-xray-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 1rem;
          font-weight: 600;
          color: var(--sc-text, #f4f4f8);
        }
        .sc-xray-mark {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: rgba(var(--sc-active-rgb), 0.16);
          border: 1px solid rgba(var(--sc-active-rgb), 0.35);
          display: grid;
          place-items: center;
          color: var(--sc-active-accent);
        }
        .sc-xray-nav {
          display: inline-flex;
          gap: 0.3rem;
          padding: 3px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .sc-xray-nav span {
          font-size: 0.72rem;
          font-weight: 500;
          padding: 0.22rem 0.65rem;
          border-radius: 9999px;
          color: var(--sc-text-muted, #9898aa);
        }
        .sc-xray-nav span:first-child {
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
        }
        .sc-xray-mid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
          gap: 1rem;
          align-items: end;
        }
        .sc-xray-kpi {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .sc-xray-kpi-lbl {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          color: var(--sc-text-muted, #9898aa);
          letter-spacing: 0.08em;
        }
        .sc-xray-kpi-row {
          display: flex;
          align-items: baseline;
          gap: 0.6rem;
          flex-wrap: wrap;
        }
        .sc-xray-kpi-num {
          font-size: clamp(1.65rem, 3.2vw, 2.35rem);
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1;
          font-variant-numeric: tabular-nums;
          color: #ffffff;
        }
        .sc-xray-delta {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--sc-active-accent);
          background: rgba(var(--sc-active-rgb), 0.14);
          border: 1px solid rgba(var(--sc-active-rgb), 0.3);
          border-radius: 9999px;
          padding: 0.16rem 0.5rem;
        }
        .sc-xray-bars {
          display: flex;
          align-items: flex-end;
          gap: 0.55rem;
          height: 82px;
          padding: 0.5rem 0.65rem 0;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        .sc-xray-bar {
          flex: 1;
          border-radius: 6px 6px 0 0;
          background: linear-gradient(
            180deg,
            var(--sc-active-accent) 0%,
            rgba(var(--sc-active-rgb), 0.25) 100%
          );
        }
        .sc-xray-foot {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .sc-xray-toggle {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.76rem;
          color: var(--sc-text-muted, #9898aa);
        }
        .sc-xray-switch {
          width: 34px;
          height: 19px;
          border-radius: 9999px;
          background: var(--sc-active-accent);
          padding: 2px;
          display: flex;
          justify-content: flex-end;
          align-items: center;
        }
        .sc-xray-switch span {
          width: 15px;
          height: 15px;
          border-radius: 9999px;
          background: #07070b;
        }
        .sc-xray-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          height: 34px;
          padding: 0 0.9rem;
          border-radius: 9999px;
          background: var(--sc-active-accent);
          color: #07070b;
          font-size: 0.76rem;
          font-weight: 700;
        }

        /* Blueprint Overlay */
        .sc-xray-bp {
          position: absolute;
          inset: 0;
          background:
            repeating-linear-gradient(
              0deg,
              rgba(var(--sc-active-rgb), 0.14) 0 1px,
              transparent 1px 22px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(var(--sc-active-rgb), 0.14) 0 1px,
              transparent 1px 22px
            ),
            #050a12;
          pointer-events: none;
        }
        .sc-bp-box {
          border: 1px dashed rgba(var(--sc-active-rgb), 0.75);
          background: rgba(var(--sc-active-rgb), 0.05);
          border-radius: 8px;
          position: relative;
        }
        .sc-bp-tag {
          position: absolute;
          top: -9px;
          left: 6px;
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.56rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          padding: 0 4px;
          background: #050a12;
          color: var(--sc-active-accent);
          white-space: nowrap;
        }
        .sc-xray-bp .sc-xray-mark {
          border-style: dashed;
          background: transparent;
          border-radius: 10px;
        }
        .sc-xray-bp .sc-xray-nav {
          border-style: dashed;
          border-color: rgba(var(--sc-active-rgb), 0.7);
          background: transparent;
        }
        .sc-xray-bp .sc-xray-nav span {
          color: var(--sc-active-accent);
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.64rem;
        }
        .sc-xray-bp .sc-xray-nav span:first-child {
          background: rgba(var(--sc-active-rgb), 0.14);
          border: 1px solid rgba(var(--sc-active-rgb), 0.5);
        }
        .sc-xray-bp .sc-xray-kpi-num {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          color: transparent;
          -webkit-text-stroke: 1px var(--sc-active-accent);
        }
        .sc-xray-bp .sc-xray-bars {
          border-style: dashed;
          border-color: rgba(var(--sc-active-rgb), 0.7);
          background: transparent;
        }
        .sc-xray-bp .sc-xray-bar {
          background: transparent;
          border: 1px solid var(--sc-active-accent);
          border-bottom: none;
        }
        .sc-xray-bp .sc-xray-switch {
          background: transparent;
          border: 1px dashed var(--sc-active-accent);
        }
        .sc-xray-bp .sc-xray-switch span {
          background: var(--sc-active-accent);
        }
        .sc-xray-bp .sc-xray-cta {
          background: transparent;
          border: 1px dashed var(--sc-active-accent);
          color: var(--sc-active-accent);
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
        }

        /* Lens Reticle Ring */
        .sc-lens-ring {
          position: absolute;
          width: 188px;
          height: 188px;
          border-radius: 9999px;
          transform: translate(-50%, -50%);
          border: 1.5px solid rgba(var(--sc-active-rgb), var(--sc-active-lens-alpha));
          box-shadow:
            0 0 0 1px rgba(255, 255, 255, 0.2) inset,
            0 0 28px rgba(var(--sc-active-rgb), calc(var(--sc-active-lens-alpha) * 0.35));
          pointer-events: none;
          display: flex;
          align-items: flex-start;
          justify-content: center;
        }
        .sc-lens-pill {
          transform: translateY(-50%);
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.14rem 0.5rem;
          border-radius: 9999px;
          background: #050a12;
          border: 1px solid var(--sc-active-accent);
          color: var(--sc-active-accent);
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.58rem;
          font-weight: 700;
          letter-spacing: 0.08em;
        }
        .sc-lens-cross-h,
        .sc-lens-cross-v {
          position: absolute;
          background: rgba(var(--sc-active-rgb), 0.35);
          pointer-events: none;
        }
        .sc-lens-cross-h {
          top: 50%;
          left: 16%;
          right: 16%;
          height: 1px;
        }
        .sc-lens-cross-v {
          left: 50%;
          top: 16%;
          bottom: 16%;
          width: 1px;
        }

        /* Range Slider */
        .sc-slider-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .sc-slider {
          flex: 1;
          appearance: none;
          -webkit-appearance: none;
          height: 4px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.14);
          outline: none;
          cursor: pointer;
        }
        .sc-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 9999px;
          background: var(--sc-active-accent);
          border: 2px solid #07070b;
          box-shadow: 0 0 12px rgba(var(--sc-active-rgb), 0.65);
          cursor: grab;
        }
        .sc-slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 9999px;
          background: var(--sc-active-accent);
          border: 2px solid #07070b;
          box-shadow: 0 0 12px rgba(var(--sc-active-rgb), 0.65);
          cursor: grab;
        }
        .sc-slider-readout {
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-variant-numeric: tabular-nums;
          color: var(--sc-text-muted, #9898aa);
          min-width: 72px;
          text-align: right;
        }

        /* Expandable Code Drawer */
        .sc-drawer-wrap {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 0.7rem;
        }
        .sc-drawer-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          border: none;
          background: transparent;
          color: var(--sc-text-muted, #9898aa);
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.15rem 0;
          cursor: pointer;
          transition: color 150ms ease;
        }
        .sc-drawer-toggle:hover {
          color: var(--sc-text, #f4f4f8);
        }
        .sc-drawer-label {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
        .sc-code-box {
          margin: 0.65rem 0 0;
          padding: 0.85rem 1rem;
          border-radius: 10px;
          background: #06060a;
          border: 1px solid rgba(255, 255, 255, 0.09);
          font-family: var(--sc-font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          line-height: 1.55;
          color: #d6deeb;
          overflow-x: auto;
          max-height: 220px;
        }

        @media (max-width: 959px) {
          .sc-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .sc-card-wide {
            grid-column: auto;
          }
        }
        @media (max-width: 639px) {
          .sc-trio-wrap {
            grid-template-columns: minmax(0, 1fr);
          }
          .sc-trio-inner {
            min-height: 120px;
          }
          .sc-xray-mid {
            grid-template-columns: minmax(0, 1fr);
          }
          .sc-xray-frame {
            --sc-lens-r: 74px;
          }
          .sc-lens-ring {
            width: 148px;
            height: 148px;
          }
          .sc-card-head {
            gap: 0.45rem;
          }
          .sc-card-title {
            font-size: 0.9rem;
          }
          .sc-copy-btn {
            padding: 0.28rem 0.5rem;
          }
          .sc-slider-readout {
            min-width: 58px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .sc-beam-rotor {
            animation: none;
          }
          .sc-holo-inner {
            transition: none !important;
          }
        }
      `}</style>

      <header className="sc-hero">
        <div className="sc-container">
          <h1 className="sc-title">{copy.title}</h1>
        </div>
      </header>

      <section className="sc-bar" aria-label={copy.controlsAria}>
        <div className="sc-container sc-bar-inner">
          <div className="sc-group" role="group" aria-label={copy.accentLabel}>
            <span className="sc-lbl">{copy.accentLabel}</span>
            <div className="sc-swatch-row">
              {ACCENTS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  className="sc-swatch"
                  style={{ background: hex }}
                  aria-label={`${copy.accentNames[hex]} ${hex}`}
                  aria-pressed={accent === hex}
                  onClick={() => setAccent(hex)}
                />
              ))}
            </div>
          </div>

          <div className="sc-group">
            <span className="sc-lbl">{copy.glowLabel}</span>
            <div className="sc-seg" role="group" aria-label={copy.glowLabel}>
              {GLOW_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className="sc-seg-btn"
                  data-active={glow === lvl}
                  onClick={() => setGlow(lvl)}
                >
                  {copy.glowLevels[lvl]}
                </button>
              ))}
            </div>
          </div>

          <div className="sc-group">
            <button
              type="button"
              className="sc-reset-btn"
              data-flashed={resetFlash}
              onClick={handleResetTilt}
            >
              {resetFlash ? <Check size={13} /> : <RotateCcw size={13} />}
              <span>{resetFlash ? copy.resetDone : copy.resetTilt}</span>
            </button>
          </div>
        </div>
      </section>

      <main className="sc-container">
        <div className="sc-grid">
          {/* 01 Proximity Glow Trio */}
          <article className="sc-card sc-card-wide">
            {renderHeader(
              "proximity-trio",
              copy.cards.proximityTrio.index,
              copy.cards.proximityTrio.title
            )}
            <div className="sc-stage">
              <div
                className="sc-trio-wrap"
                data-active={trioActive}
                onPointerMove={handleTrioMove}
                onPointerDown={handleTrioMove}
                onPointerLeave={handleTrioLeave}
              >
                {copy.cards.proximityTrio.items.map((item, idx) => {
                  const Icon = trioIcons[idx];
                  return (
                    <div
                      key={item.chip}
                      className="sc-trio-shell"
                      ref={(el) => {
                        trioItemRefs.current[idx] = el;
                      }}
                    >
                      <div className="sc-trio-inner">
                        <div className="sc-trio-top">
                          <span className="sc-trio-icon" aria-hidden="true">
                            <Icon size={17} />
                          </span>
                          <span className="sc-trio-chip">{item.chip}</span>
                        </div>
                        <div className="sc-trio-bottom">
                          <span className="sc-trio-label">{item.label}</span>
                          <strong className="sc-trio-value">{item.value}</strong>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            {renderCardFooter("proximity-trio")}
          </article>

          {/* 02 3D Holographic Foil Card */}
          <article className="sc-card">
            {renderHeader(
              "holo-foil",
              copy.cards.holoFoil.index,
              copy.cards.holoFoil.title
            )}
            <div className="sc-stage sc-holo-stage">
              <div
                className="sc-holo-slot"
                role="button"
                tabIndex={0}
                aria-label={copy.cards.holoFoil.flipAria}
                aria-pressed={flipped}
                onPointerMove={handleHoloMove}
                onPointerLeave={handleHoloLeave}
                onClick={() => setFlipped((prev) => !prev)}
                onKeyDown={handleHoloKey}
              >
                <div
                  className="sc-holo-inner"
                  style={{
                    transform: flipped
                      ? "rotateY(180deg)"
                      : `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                    transition: flipped
                      ? "transform 640ms cubic-bezier(0.22, 1, 0.36, 1)"
                      : tilt.dragging
                        ? "transform 70ms linear"
                        : "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <div className="sc-holo-face sc-holo-face-front">
                    <div
                      className="sc-holo-foil"
                      style={{
                        backgroundPosition: `${Math.round(tilt.gx)}% ${Math.round(tilt.gy)}%`,
                      }}
                    />
                    <div
                      className="sc-holo-glare"
                      style={{
                        background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, ${cfg.glareAlpha}), transparent 56%)`,
                      }}
                    />
                    <div className="sc-holo-top">
                      <span className="sc-holo-brand">
                        <Sparkles size={13} color={accent} />
                        {copy.cards.holoFoil.passLabel}
                      </span>
                      <span className="sc-holo-ed">
                        {copy.cards.holoFoil.edition}
                      </span>
                    </div>
                    <div className="sc-holo-mid">
                      <div className="sc-holo-chip" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                      <ShieldCheck
                        size={26}
                        color={accent}
                        style={{ opacity: 0.9 }}
                      />
                    </div>
                    <div className="sc-holo-bottom">
                      <span className="sc-holo-holder">
                        {copy.cards.holoFoil.holder}
                      </span>
                      <span className="sc-holo-flip-pill">
                        {copy.cards.holoFoil.frontHint}
                      </span>
                    </div>
                  </div>

                  <div className="sc-holo-face sc-holo-face-back">
                    <div className="sc-holo-stripe" aria-hidden="true" />
                    <div className="sc-holo-back-content">
                      <div className="sc-holo-back-head">
                        <span>{copy.cards.holoFoil.backTitle}</span>
                        <span>ED. 04</span>
                      </div>
                      <div className="sc-holo-specs">
                        {copy.cards.holoFoil.backSpecs.map((spec) => (
                          <div key={spec.label} className="sc-holo-spec">
                            <span className="sc-holo-spec-k">{spec.label}</span>
                            <span className="sc-holo-spec-v">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {renderCardFooter("holo-foil")}
          </article>

          {/* 03 Rotating Laser Border Beam */}
          <article className="sc-card">
            {renderHeader(
              "laser-beam",
              copy.cards.laserBeam.index,
              copy.cards.laserBeam.title
            )}
            <div className="sc-stage sc-beam-stage">
              <div className="sc-beam-outer">
                <div className="sc-beam-halo" aria-hidden="true">
                  <div className="sc-beam-rotor" />
                </div>
                <div className="sc-beam-frame">
                  <div className="sc-beam-rotor" aria-hidden="true" />
                  <div className="sc-beam-body">
                    <div className="sc-beam-top">
                      <span className="sc-live-badge">
                        <span className="sc-live-dot" aria-hidden="true" />
                        {copy.cards.laserBeam.liveBadge}
                      </span>
                      <Gauge size={16} color={accent} />
                    </div>
                    <div className="sc-beam-metric-block">
                      <span className="sc-beam-label">
                        {copy.cards.laserBeam.metricLabel}
                      </span>
                      <strong className="sc-beam-value">
                        {copy.cards.laserBeam.metricValue}
                      </strong>
                    </div>
                    <div className="sc-beam-spark" aria-hidden="true">
                      {BEAM_SPARK.map((h, i) => (
                        <span key={i} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    <div className="sc-beam-foot">
                      <span>{copy.cards.laserBeam.regionChip}</span>
                      <span>{copy.cards.laserBeam.latencyChip}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="sc-seg"
                role="group"
                aria-label={copy.cards.laserBeam.title}
              >
                {BEAM_SPEEDS.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    className="sc-seg-btn"
                    data-active={beamSpeed === sp}
                    onClick={() => setBeamSpeed(sp)}
                  >
                    {sp === "pause" ? <Pause size={11} /> : <Play size={11} />}
                    {copy.cards.laserBeam.speeds[sp]}
                  </button>
                ))}
              </div>
            </div>
            {renderCardFooter("laser-beam")}
          </article>

          {/* 04 Optical X-Ray Blueprint Lens */}
          <article className="sc-card sc-card-wide">
            {renderHeader(
              "xray-lens",
              copy.cards.xrayLens.index,
              copy.cards.xrayLens.title
            )}
            <div className="sc-stage sc-xray-stage">
              <div
                ref={xrayRef}
                className="sc-xray-frame"
                onPointerMove={(e) =>
                  updateLensFromPointer(e.clientX, e.clientY)
                }
                onPointerDown={(e) =>
                  updateLensFromPointer(e.clientX, e.clientY)
                }
              >
                {/* Polished UI Layer */}
                <div className="sc-xray-layer sc-xray-ui">
                  <div className="sc-xray-head">
                    <div className="sc-xray-brand">
                      <span className="sc-xray-mark" aria-hidden="true">
                        <Activity size={16} />
                      </span>
                      <span>{copy.cards.xrayLens.uiTitle}</span>
                    </div>
                    <div className="sc-xray-nav">
                      {copy.cards.xrayLens.uiNav.map((tab) => (
                        <span key={tab}>{tab}</span>
                      ))}
                    </div>
                  </div>

                  <div className="sc-xray-mid">
                    <div className="sc-xray-kpi">
                      <span className="sc-xray-kpi-lbl">
                        {copy.cards.xrayLens.uiMetricLabel}
                      </span>
                      <div className="sc-xray-kpi-row">
                        <strong className="sc-xray-kpi-num">$128,450</strong>
                        <span className="sc-xray-delta">+24.8%</span>
                      </div>
                    </div>
                    <div className="sc-xray-bars" aria-hidden="true">
                      {XRAY_BARS.map((h, idx) => (
                        <span
                          key={idx}
                          className="sc-xray-bar"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="sc-xray-foot">
                    <div className="sc-xray-toggle">
                      <span className="sc-xray-switch" aria-hidden="true">
                        <span />
                      </span>
                      <span>{copy.cards.xrayLens.uiToggleLabel}</span>
                    </div>
                    <span className="sc-xray-cta">
                      <Download size={13} />
                      {copy.cards.xrayLens.uiAction}
                    </span>
                  </div>
                </div>

                {/* Wireframe Blueprint Reveal Layer */}
                <div
                  className="sc-xray-layer sc-xray-bp"
                  aria-hidden="true"
                  style={{
                    clipPath: `circle(var(--sc-lens-r, 94px) at ${lensPos.x.toFixed(1)}% ${lensPos.y.toFixed(1)}%)`,
                  }}
                >
                  <div className="sc-xray-head">
                    <div className="sc-xray-brand sc-bp-box" style={{ padding: "0.2rem 0.5rem" }}>
                      <span className="sc-bp-tag">flex-row · gap:10px</span>
                      <span className="sc-xray-mark">
                        <Activity size={16} />
                      </span>
                      <span>{copy.cards.xrayLens.uiTitle}</span>
                    </div>
                    <div className="sc-xray-nav sc-bp-box">
                      <span className="sc-bp-tag">r:9999px</span>
                      {copy.cards.xrayLens.uiNav.map((tab) => (
                        <span key={tab}>{tab}</span>
                      ))}
                    </div>
                  </div>

                  <div className="sc-xray-mid">
                    <div className="sc-xray-kpi sc-bp-box" style={{ padding: "0.45rem 0.6rem" }}>
                      <span className="sc-bp-tag">tabular-nums</span>
                      <span className="sc-xray-kpi-lbl">
                        {copy.cards.xrayLens.uiMetricLabel}
                      </span>
                      <div className="sc-xray-kpi-row">
                        <strong className="sc-xray-kpi-num">$128,450</strong>
                        <span className="sc-xray-delta">+24.8%</span>
                      </div>
                    </div>
                    <div className="sc-xray-bars sc-bp-box">
                      <span className="sc-bp-tag">h:82px · 7 bars</span>
                      {XRAY_BARS.map((h, idx) => (
                        <span
                          key={idx}
                          className="sc-xray-bar"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="sc-xray-foot">
                    <div className="sc-xray-toggle sc-bp-box" style={{ padding: "0.2rem 0.5rem" }}>
                      <span className="sc-bp-tag">34×19px</span>
                      <span className="sc-xray-switch">
                        <span />
                      </span>
                      <span>{copy.cards.xrayLens.uiToggleLabel}</span>
                    </div>
                    <span className="sc-xray-cta sc-bp-box">
                      <span className="sc-bp-tag">h:34px</span>
                      <Download size={13} />
                      {copy.cards.xrayLens.uiAction}
                    </span>
                  </div>
                </div>

                {/* Circular Reticle Lens Frame */}
                <div
                  className="sc-lens-ring"
                  aria-hidden="true"
                  style={{
                    left: `${lensPos.x.toFixed(1)}%`,
                    top: `${lensPos.y.toFixed(1)}%`,
                  }}
                >
                  <span className="sc-lens-pill">
                    <ScanLine size={10} />
                    {copy.cards.xrayLens.lensLabel}
                  </span>
                  <span className="sc-lens-cross-h" />
                  <span className="sc-lens-cross-v" />
                </div>
              </div>

              <div className="sc-slider-row">
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round(lensPos.x)}
                  aria-label={copy.cards.xrayLens.sliderAria}
                  className="sc-slider"
                  onChange={(e) =>
                    setLensPos((prev) => ({
                      ...prev,
                      x: Number(e.target.value),
                    }))
                  }
                />
                <span className="sc-slider-readout">
                  {Math.round(lensPos.x)}% · {Math.round(lensPos.y)}%
                </span>
              </div>
            </div>
            {renderCardFooter("xray-lens")}
          </article>
        </div>
      </main>
    </div>
  );
}
