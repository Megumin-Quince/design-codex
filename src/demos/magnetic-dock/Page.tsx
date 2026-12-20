"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Cloud,
  Code2,
  Compass,
  Copy,
  Layers,
  MessageSquare,
  Music2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Share2,
  Terminal,
  Zap,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  MAGNETIC_DOCK_COPY,
  type DockAccentHex,
  type IslandState,
  type MagneticCardId,
  type PhysicsPreset,
} from "./copy";

const PRESETS: readonly PhysicsPreset[] = ["crisp", "bouncy", "viscous"];
const ACCENTS: readonly DockAccentHex[] = [
  "#38BDF8",
  "#A78BFA",
  "#CCFF00",
  "#FBBF24",
];
const ISLAND_STATES: readonly IslandState[] = ["idle", "audio", "timer", "sync"];

const PHYSICS_CONFIG: Record<
  PhysicsPreset,
  { curve: string; durationMs: number; staggerMs: number; label: string }
> = {
  crisp: {
    curve: "cubic-bezier(0.2, 0.9, 0.25, 1)",
    durationMs: 180,
    staggerMs: 35,
    label: "180ms · crisp",
  },
  bouncy: {
    curve: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    durationMs: 420,
    staggerMs: 55,
    label: "420ms · bouncy",
  },
  viscous: {
    curve: "cubic-bezier(0.22, 1, 0.36, 1)",
    durationMs: 620,
    staggerMs: 75,
    label: "620ms · viscous",
  },
};

const DOCK_ICONS = [
  Compass,
  Code2,
  Terminal,
  Layers,
  Music2,
  MessageSquare,
  Settings,
] as const;

const RADIAL_ICONS = [Search, Share2, Bookmark, Layers, Zap] as const;
const EQ_PROFILE = [
  { delay: "0ms", dur: "740ms" },
  { delay: "160ms", dur: "620ms" },
  { delay: "90ms", dur: "860ms" },
  { delay: "240ms", dur: "680ms" },
  { delay: "120ms", dur: "790ms" },
] as const;

function hexToRgb(hex: string): string {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function formatTimer(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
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

function getDockSnippet(
  id: MagneticCardId,
  preset: PhysicsPreset,
  accent: DockAccentHex
): string {
  const p = PHYSICS_CONFIG[preset];

  if (id === "gaussian-dock") {
    return `<nav class="md-dock" aria-label="App dock">
  <button class="md-item" aria-label="Explore">◎</button>
  <button class="md-item" aria-label="Code">&lt;/&gt;</button>
  <button class="md-item" aria-label="Layers">◫</button>
  <button class="md-item" aria-label="Settings">⚙</button>
</nav>
<style>
  .md-dock { display:inline-flex; align-items:flex-end; gap:10px; padding:10px 14px; border-radius:22px; background:rgba(20,23,32,.72); backdrop-filter:blur(20px); border:1px solid rgba(255,255,255,.16); }
  .md-item { width:46px; height:46px; border-radius:14px; border:1px solid rgba(255,255,255,.12); background:rgba(255,255,255,.06); color:#f5f7fa; transform-origin:bottom center; transition:transform ${p.durationMs}ms ${p.curve}; }
  .md-item:hover { transform:translateY(-12px) scale(1.42); border-color:${accent}; }
</style>`;
  }

  if (id === "dynamic-island") {
    return `<div class="md-island" data-state="audio">
  <span class="md-dot"></span>
  <span class="md-track">Midnight Pulse</span>
  <span class="md-eq"><i></i><i></i><i></i><i></i></span>
</div>
<style>
  .md-island { width:300px; height:62px; padding:0 16px; border-radius:28px; background:#050507; border:1px solid rgba(255,255,255,.14); display:flex; align-items:center; justify-content:space-between; color:#f5f7fa; transition:width ${p.durationMs}ms ${p.curve},height ${p.durationMs}ms ${p.curve},border-radius ${p.durationMs}ms ${p.curve}; }
  .md-island[data-state="idle"] { width:136px; height:36px; border-radius:9999px; }
  .md-eq { display:inline-flex; gap:3px; height:20px; align-items:center; }
  .md-eq i { width:3px; height:100%; border-radius:99px; background:${accent}; transform-origin:bottom; animation:md-eq 760ms ease-in-out infinite alternate; }
  @keyframes md-eq { from { transform:scaleY(.28); } to { transform:scaleY(1); } }
</style>`;
  }

  if (id === "magnetic-buttons") {
    return `<button class="md-mag" type="button"><span>Launch</span></button>
<style>
  .md-mag { padding:12px 26px; border-radius:9999px; border:none; background:${accent}; color:#08090c; font-weight:700; cursor:pointer; transition:transform ${p.durationMs}ms ${p.curve}; }
  .md-mag span { display:inline-block; transition:transform ${p.durationMs}ms ${p.curve}; }
</style>
<script>
  const btn = document.querySelector(".md-mag");
  btn.addEventListener("pointermove", (e) => {
    const r = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    btn.style.transform = "translate(" + dx * 0.28 + "px," + dy * 0.28 + "px)";
    btn.firstElementChild.style.transform = "translate(" + dx * 0.14 + "px," + dy * 0.14 + "px)";
  });
  btn.addEventListener("pointerleave", () => {
    btn.style.transform = "translate(0,0)";
    btn.firstElementChild.style.transform = "translate(0,0)";
  });
</script>`;
  }

  return `<div class="md-radial" data-open="true">
  <button class="md-center" type="button" aria-expanded="true">+</button>
  <button class="md-node" style="--i:0" aria-label="Search">⌕</button>
  <button class="md-node" style="--i:1" aria-label="Share">↗</button>
  <button class="md-node" style="--i:2" aria-label="Bookmark">★</button>
</div>
<style>
  .md-radial { position:relative; width:220px; height:220px; display:grid; place-items:center; }
  .md-center { width:56px; height:56px; border-radius:9999px; background:${accent}; color:#08090c; border:none; transition:transform ${p.durationMs}ms ${p.curve}; }
  .md-radial[data-open="true"] .md-center { transform:rotate(45deg); }
  .md-node { position:absolute; width:42px; height:42px; border-radius:9999px; background:#141720; color:#f5f7fa; border:1px solid rgba(255,255,255,.16); transition:transform ${p.durationMs}ms ${p.curve},opacity 200ms ease; transition-delay:calc(var(--i) * ${p.staggerMs}ms); }
</style>`;
}

interface MagneticBtnProps {
  variant: "primary" | "outline" | "icon";
  ariaLabel?: string;
  curve: string;
  durationMs: number;
  onPress: () => void;
  children: ReactNode;
}

function MagneticButton({
  variant,
  ariaLabel,
  curve,
  durationMs,
  onPress,
  children,
}: MagneticBtnProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    setOffset({ x: dx, y: dy, active: true });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0, active: false });
  };

  const transition = offset.active
    ? "transform 90ms linear, border-color 160ms ease, background 160ms ease"
    : `transform ${durationMs}ms ${curve}, border-color 160ms ease, background 160ms ease`;

  return (
    <button
      type="button"
      className={`md-mag-btn md-mag-${variant}`}
      aria-label={ariaLabel}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onPress}
      style={{
        transform: `translate3d(${(offset.x * 0.28).toFixed(1)}px, ${(offset.y * 0.28).toFixed(1)}px, 0)`,
        transition,
      }}
    >
      <span
        className="md-mag-inner"
        style={{
          transform: `translate3d(${(offset.x * 0.16).toFixed(1)}px, ${(offset.y * 0.16).toFixed(1)}px, 0)`,
          transition,
        }}
      >
        {children}
      </span>
    </button>
  );
}

export default function MagneticDockDemo({ lang = "en" }: { lang?: Locale }) {
  const copy = pickLocalized(MAGNETIC_DOCK_COPY, lang);

  const [preset, setPreset] = useState<PhysicsPreset>("bouncy");
  const [accent, setAccent] = useState<DockAccentHex>("#38BDF8");

  // 01 Gaussian dock state
  const dockItemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [dockScales, setDockScales] = useState<number[]>(() =>
    DOCK_ICONS.map(() => 1)
  );
  const [hoveredDockIdx, setHoveredDockIdx] = useState<number | null>(null);
  const [dockOpenApps, setDockOpenApps] = useState<number[]>([0, 1, 3]);
  const [activeDockIdx, setActiveDockIdx] = useState<number>(1);
  const [bouncingIdx, setBouncingIdx] = useState<number | null>(null);

  // 02 Dynamic island state
  const [islandState, setIslandState] = useState<IslandState>("audio");
  const [timerSec, setTimerSec] = useState<number>(1499);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [syncProgress, setSyncProgress] = useState<number>(68);

  // 03 Magnetic button counter
  const [magCount, setMagCount] = useState<number>(0);

  // 04 Radial quick menu
  const [radialOpen, setRadialOpen] = useState<boolean>(true);
  const [lastRadialIdx, setLastRadialIdx] = useState<number | null>(2);
  const [hoveredRadialIdx, setHoveredRadialIdx] = useState<number | null>(null);

  // Code copy + drawer state
  const [copiedId, setCopiedId] = useState<MagneticCardId | null>(null);
  const [expanded, setExpanded] = useState<
    Partial<Record<MagneticCardId, boolean>>
  >({});

  const copyTimerRef = useRef<number | null>(null);
  const bounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (bounceTimerRef.current !== null)
        window.clearTimeout(bounceTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSec((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    if (islandState !== "sync" || syncProgress >= 100) return;
    const id = window.setInterval(() => {
      setSyncProgress((prev) => Math.min(100, prev + 4));
    }, 240);
    return () => window.clearInterval(id);
  }, [islandState, syncProgress]);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setRadialOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const phys = PHYSICS_CONFIG[preset];
  const rgb = hexToRgb(accent);

  const handleDockMove = (e: PointerEvent<HTMLDivElement>) => {
    const sigma = 68;
    const maxLift = window.innerWidth < 640 ? 0.32 : 0.58;
    const next = DOCK_ICONS.map((_, i) => {
      const node = dockItemRefs.current[i];
      if (!node) return 1;
      const r = node.getBoundingClientRect();
      const center = r.left + r.width / 2;
      const dist = e.clientX - center;
      const gauss = Math.exp(-(dist * dist) / (2 * sigma * sigma));
      return Number((1 + maxLift * gauss).toFixed(3));
    });
    setDockScales(next);
  };

  const handleDockLeave = () => {
    setDockScales(DOCK_ICONS.map(() => 1));
    setHoveredDockIdx(null);
  };

  const handleDockClick = (idx: number) => {
    setActiveDockIdx(idx);
    setDockOpenApps((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
    setBouncingIdx(idx);
    if (bounceTimerRef.current !== null) window.clearTimeout(bounceTimerRef.current);
    bounceTimerRef.current = window.setTimeout(() => setBouncingIdx(null), 420);
  };

  const handleIslandSelect = (mode: IslandState) => {
    setIslandState(mode);
    if (mode === "sync" && syncProgress >= 100) {
      setSyncProgress(12);
    }
  };

  const handleCopy = (id: MagneticCardId) => {
    const snippet = getDockSnippet(id, preset, accent);
    void copyTextFallback(snippet).then(() => {
      setCopiedId(id);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1700);
    });
  };

  const toggleDrawer = (id: MagneticCardId) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderHeader = (id: MagneticCardId, index: string, title: string) => {
    const isCopied = copiedId === id;
    return (
      <div className="md-card-head">
        <div className="md-card-title-row">
          <span className="md-idx">{index}</span>
          <h2 className="md-card-title">{title}</h2>
        </div>
        <button
          type="button"
          className="md-copy-btn"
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

  const renderFooter = (id: MagneticCardId) => {
    const isOpen = Boolean(expanded[id]);
    const snippet = getDockSnippet(id, preset, accent);
    return (
      <div className="md-drawer-wrap">
        <button
          type="button"
          className="md-drawer-toggle"
          aria-expanded={isOpen}
          onClick={() => toggleDrawer(id)}
        >
          <span className="md-drawer-label">
            <Code2 size={13} />
            {copy.codeToggle}
          </span>
          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        {isOpen && (
          <pre className="md-code-box">
            <code>{snippet}</code>
          </pre>
        )}
      </div>
    );
  };

  const ringRadius = 12;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - syncProgress / 100);

  return (
    <div
      className="md-root"
      style={
        {
          "--md-active-accent": accent,
          "--md-active-rgb": rgb,
          "--md-active-curve": phys.curve,
          "--md-active-dur": `${phys.durationMs}ms`,
        } as CSSProperties
      }
    >
      <style>{`
        .md-root {
          min-height: 100vh;
          overflow-x: clip;
          background:
            radial-gradient(50% 38% at 20% 0%, rgba(var(--md-active-rgb), 0.14), transparent 65%),
            radial-gradient(40% 32% at 85% 6%, rgba(167, 139, 250, 0.08), transparent 65%),
            var(--md-bg, #08090c);
          color: var(--md-text, #f5f7fa);
          font-family: var(--md-font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
        }
        .md-container {
          max-width: var(--md-container-max, 1200px);
          margin: 0 auto;
          padding: 0 clamp(1rem, 3vw, 2rem);
        }
        .md-hero {
          padding: clamp(1.4rem, 3vw, 2.2rem) 0 1.05rem;
        }
        .md-title {
          margin: 0;
          font-family: var(--md-font-display, "Inter", sans-serif);
          font-size: var(--md-text-title, clamp(1.85rem, 3.8vw, 2.8rem));
          font-weight: 700;
          letter-spacing: -0.032em;
          line-height: 1.08;
        }
        .md-bar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(8, 9, 12, 0.84);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .md-bar-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.7rem 1rem;
          padding: 0.75rem 0;
        }
        .md-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
        }
        .md-lbl {
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: var(--md-text-subtle, #646e80);
        }
        .md-seg {
          display: inline-flex;
          padding: 2px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .md-seg-btn {
          border: none;
          background: transparent;
          color: var(--md-text-muted, #9aa3b2);
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.3rem 0.74rem;
          border-radius: 9999px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 150ms ease, color 150ms ease;
        }
        .md-seg-btn[data-active="true"] {
          background: var(--md-active-accent);
          color: #08090c;
        }
        .md-curve-chip {
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.66rem;
          color: var(--md-text-muted, #9aa3b2);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.26rem 0.62rem;
          border-radius: 9999px;
          white-space: nowrap;
        }
        .md-swatch-row {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
        }
        .md-swatch {
          width: 24px;
          height: 24px;
          border-radius: 9999px;
          border: 2px solid transparent;
          padding: 0;
          cursor: pointer;
          transition: transform 150ms ease, border-color 150ms ease;
        }
        .md-swatch:hover {
          transform: scale(1.1);
        }
        .md-swatch[aria-pressed="true"] {
          border-color: #ffffff;
          box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.22);
        }
        .md-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.2rem;
          padding: 1.8rem 0 3.2rem;
        }
        .md-card {
          display: flex;
          flex-direction: column;
          border-radius: var(--md-radius-card, 18px);
          background: var(--md-surface, #101218);
          border: 1px solid var(--md-border, rgba(255, 255, 255, 0.1));
          box-shadow: var(--md-shadow-float, 0 22px 54px -22px rgba(0, 0, 0, 0.85));
          padding: 1.2rem;
          gap: 1rem;
          min-width: 0;
        }
        .md-card-wide {
          grid-column: 1 / -1;
        }
        .md-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          min-width: 0;
        }
        .md-card-title-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          min-width: 0;
        }
        .md-idx {
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: var(--md-text-index, 0.72rem);
          font-weight: 700;
          color: var(--md-active-accent);
          background: rgba(var(--md-active-rgb), 0.12);
          border: 1px solid rgba(var(--md-active-rgb), 0.28);
          border-radius: 7px;
          padding: 0.16rem 0.45rem;
          flex-shrink: 0;
        }
        .md-card-title {
          margin: 0;
          font-size: 0.98rem;
          font-weight: 600;
          letter-spacing: -0.015em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .md-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          flex-shrink: 0;
          border-radius: 9px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: var(--md-text-muted, #9aa3b2);
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.32rem 0.62rem;
          cursor: pointer;
          white-space: nowrap;
          transition: border-color 150ms ease, color 150ms ease, background 150ms ease;
        }
        .md-copy-btn:hover {
          border-color: rgba(255, 255, 255, 0.28);
          color: var(--md-text, #f5f7fa);
        }
        .md-copy-btn[data-copied="true"] {
          border-color: var(--md-active-accent);
          background: rgba(var(--md-active-rgb), 0.14);
          color: var(--md-active-accent);
        }
        .md-stage {
          position: relative;
          border-radius: 14px;
          background:
            radial-gradient(65% 65% at 50% 100%, rgba(var(--md-active-rgb), 0.08), transparent 68%),
            #0a0c11;
          border: 1px solid rgba(255, 255, 255, 0.07);
          padding: clamp(1rem, 2.5vw, 1.65rem);
          min-height: 220px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        /* 01 Gaussian Magnification Dock */
        .md-dock-stage {
          min-height: 205px;
          justify-content: flex-end;
          padding-top: 3.4rem;
          padding-bottom: 1.85rem;
          gap: 1.35rem;
        }
        .md-dock-status {
          position: absolute;
          top: 0.9rem;
          left: 1rem;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          color: var(--md-text-muted, #9aa3b2);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 9999px;
          padding: 0.22rem 0.65rem;
        }
        .md-dock-status strong {
          color: var(--md-text, #f5f7fa);
          font-weight: 600;
        }
        .md-dock-dot-live {
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: var(--md-active-accent);
          box-shadow: 0 0 8px var(--md-active-accent);
        }
        .md-dock-rail {
          display: inline-flex;
          align-items: flex-end;
          justify-content: center;
          gap: var(--md-dock-gap, 10px);
          padding: 0.65rem 0.85rem 0.85rem;
          border-radius: var(--md-radius-dock, 22px);
          background: rgba(20, 23, 32, 0.72);
          backdrop-filter: blur(22px) saturate(165%);
          -webkit-backdrop-filter: blur(22px) saturate(165%);
          border: 1px solid var(--md-specular-rim, rgba(255, 255, 255, 0.16));
          box-shadow:
            0 1px 0 0 rgba(255, 255, 255, 0.16) inset,
            0 24px 52px -22px rgba(0, 0, 0, 0.9);
          max-width: 100%;
        }
        .md-dock-item {
          position: relative;
          width: var(--md-dock-icon, 48px);
          height: var(--md-dock-icon, 48px);
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.13);
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.11) 0%,
            rgba(255, 255, 255, 0.03) 100%
          );
          color: var(--md-text, #f5f7fa);
          cursor: pointer;
          display: grid;
          place-items: center;
          transform-origin: bottom center;
          will-change: transform;
          flex-shrink: 0;
        }
        .md-dock-item[data-active="true"] {
          border-color: rgba(var(--md-active-rgb), 0.55);
          background: linear-gradient(
            180deg,
            rgba(var(--md-active-rgb), 0.24) 0%,
            rgba(var(--md-active-rgb), 0.06) 100%
          );
          color: #ffffff;
        }
        .md-dock-item[data-bounce="true"] {
          animation: md-hop 420ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .md-dock-indicator {
          position: absolute;
          bottom: -8px;
          width: 4px;
          height: 4px;
          border-radius: 9999px;
          background: var(--md-active-accent);
          box-shadow: 0 0 8px var(--md-active-accent);
        }
        .md-dock-tip {
          position: absolute;
          bottom: calc(100% + 9px);
          left: 50%;
          transform: translateX(-50%) scale(0.84);
          padding: 0.22rem 0.55rem;
          border-radius: 8px;
          background: #141720;
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: var(--md-text, #f5f7fa);
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.64rem;
          font-weight: 600;
          white-space: nowrap;
          pointer-events: none;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
          z-index: 4;
        }
        @keyframes md-hop {
          0%, 100% { filter: brightness(1); }
          35% { filter: brightness(1.3); margin-bottom: 10px; }
          65% { margin-bottom: 2px; }
        }

        /* 02 Morphing Dynamic Island */
        .md-island-stage {
          min-height: 240px;
          justify-content: space-between;
          gap: 1.5rem;
          padding-top: 2rem;
          padding-bottom: 1.4rem;
        }
        .md-island-bezel {
          width: 100%;
          min-height: 82px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .md-island {
          background: var(--md-surface-island, #050507);
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow:
            0 0 0 1px rgba(255, 255, 255, 0.04) inset,
            0 18px 40px -12px rgba(0, 0, 0, 0.92),
            0 0 28px -12px rgba(var(--md-active-rgb), 0.35);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          overflow: hidden;
          max-width: calc(100% - 0.5rem);
          transition:
            width var(--md-active-dur) var(--md-active-curve),
            height var(--md-active-dur) var(--md-active-curve),
            border-radius var(--md-active-dur) var(--md-active-curve),
            padding var(--md-active-dur) var(--md-active-curve);
        }
        .md-island[data-state="idle"] {
          width: 142px;
          height: 36px;
          border-radius: 9999px;
          padding: 0 14px;
        }
        .md-island[data-state="audio"] {
          width: 306px;
          height: 66px;
          border-radius: 24px;
          padding: 0 16px;
        }
        .md-island[data-state="timer"] {
          width: 296px;
          height: 66px;
          border-radius: 24px;
          padding: 0 14px;
        }
        .md-island[data-state="sync"] {
          width: 300px;
          height: 66px;
          border-radius: 24px;
          padding: 0 16px;
        }
        .md-island-idle {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          color: var(--md-text-muted, #9aa3b2);
        }
        .md-island-sensor {
          width: 10px;
          height: 10px;
          border-radius: 9999px;
          background: radial-gradient(circle at 35% 35%, #2b3446, #0d1016 70%);
          border: 1px solid rgba(255, 255, 255, 0.14);
        }
        .md-island-audio {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .md-album {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: linear-gradient(135deg, rgba(var(--md-active-rgb), 0.35), rgba(167, 139, 250, 0.35));
          border: 1px solid rgba(255, 255, 255, 0.16);
          display: grid;
          place-items: center;
          color: #ffffff;
          flex-shrink: 0;
        }
        .md-track-meta {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
        }
        .md-track-name {
          font-size: 0.82rem;
          font-weight: 600;
          color: #f5f7fa;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .md-track-artist {
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.64rem;
          color: var(--md-text-muted, #9aa3b2);
        }
        .md-eq {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          height: 22px;
          flex-shrink: 0;
        }
        .md-eq span {
          width: 3px;
          height: 100%;
          border-radius: 9999px;
          background: var(--md-active-accent);
          transform-origin: center;
          animation: md-eq-bar 740ms ease-in-out infinite alternate;
        }
        @keyframes md-eq-bar {
          from { transform: scaleY(0.26); opacity: 0.6; }
          to { transform: scaleY(1); opacity: 1; }
        }
        .md-island-timer {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.7rem;
        }
        .md-timer-left {
          display: flex;
          flex-direction: column;
          gap: 0.08rem;
        }
        .md-timer-lbl {
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.6rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--md-active-accent);
        }
        .md-timer-digits {
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.03em;
          font-variant-numeric: tabular-nums;
          line-height: 1.05;
        }
        .md-timer-actions {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
        .md-mini-icon-btn {
          width: 32px;
          height: 32px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: background 150ms ease, border-color 150ms ease;
        }
        .md-mini-icon-btn[data-primary="true"] {
          background: var(--md-active-accent);
          border-color: var(--md-active-accent);
          color: #08090c;
        }
        .md-island-sync {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.7rem;
        }
        .md-sync-left {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .md-sync-txt {
          display: flex;
          flex-direction: column;
          gap: 0.08rem;
        }
        .md-sync-title {
          font-size: 0.82rem;
          font-weight: 600;
          color: #f5f7fa;
        }
        .md-sync-pct {
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.66rem;
          font-variant-numeric: tabular-nums;
          color: var(--md-active-accent);
        }

        /* 03 Magnetic Pull Buttons */
        .md-mag-stage {
          min-height: 240px;
          justify-content: space-between;
          gap: 1.5rem;
          padding-top: 2.2rem;
          padding-bottom: 1.4rem;
        }
        .md-mag-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 1.1rem;
          width: 100%;
          flex: 1;
        }
        .md-mag-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-family: var(--md-font-body, "Inter", sans-serif);
          font-size: 0.86rem;
          font-weight: 600;
          will-change: transform;
        }
        .md-mag-btn:active {
          filter: brightness(0.92);
        }
        .md-mag-inner {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          pointer-events: none;
          will-change: transform;
        }
        .md-mag-primary {
          height: 46px;
          padding: 0 1.65rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: var(--md-active-accent);
          color: #08090c;
          box-shadow: 0 12px 30px -10px rgba(var(--md-active-rgb), 0.65);
        }
        .md-mag-outline {
          height: 46px;
          padding: 0 1.5rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(255, 255, 255, 0.05);
          color: var(--md-text, #f5f7fa);
          backdrop-filter: blur(12px);
        }
        .md-mag-outline:hover {
          border-color: var(--md-active-accent);
          background: rgba(var(--md-active-rgb), 0.12);
        }
        .md-mag-icon {
          width: 48px;
          height: 48px;
          border-radius: 9999px;
          border: 1px solid rgba(var(--md-active-rgb), 0.45);
          background: rgba(var(--md-active-rgb), 0.14);
          color: var(--md-active-accent);
        }
        .md-mag-counter {
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          color: var(--md-text-muted, #9aa3b2);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.24rem 0.72rem;
          border-radius: 9999px;
          font-variant-numeric: tabular-nums;
        }
        .md-mag-counter strong {
          color: var(--md-active-accent);
        }

        /* 04 Orbital Radial Quick Menu */
        .md-radial-stage {
          --md-orbit-r: 92px;
          min-height: 296px;
          gap: 1rem;
          padding: 1.5rem 1rem;
        }
        .md-radial-arena {
          position: relative;
          width: 248px;
          height: 248px;
          display: grid;
          place-items: center;
        }
        .md-orbit-ring {
          position: absolute;
          width: calc(var(--md-orbit-r) * 2);
          height: calc(var(--md-orbit-r) * 2);
          border-radius: 9999px;
          border: 1px dashed rgba(255, 255, 255, 0.12);
          pointer-events: none;
          transition:
            transform var(--md-active-dur) var(--md-active-curve),
            opacity 240ms ease,
            border-color 240ms ease;
        }
        .md-radial-arena[data-open="true"] .md-orbit-ring {
          transform: scale(1);
          opacity: 1;
          border-color: rgba(var(--md-active-rgb), 0.3);
        }
        .md-radial-arena[data-open="false"] .md-orbit-ring {
          transform: scale(0.5);
          opacity: 0.35;
        }
        .md-radial-trigger {
          position: relative;
          z-index: 3;
          width: 58px;
          height: 58px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          background: var(--md-active-accent);
          color: #08090c;
          display: grid;
          place-items: center;
          cursor: pointer;
          box-shadow: 0 14px 36px -10px rgba(var(--md-active-rgb), 0.72);
          transition: transform var(--md-active-dur) var(--md-active-curve);
        }
        .md-radial-trigger[aria-expanded="true"] {
          transform: rotate(45deg);
        }
        .md-radial-node {
          position: absolute;
          z-index: 2;
          width: 44px;
          height: 44px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: #141720;
          color: var(--md-text, #f5f7fa);
          display: grid;
          place-items: center;
          cursor: pointer;
          box-shadow: 0 10px 26px -10px rgba(0, 0, 0, 0.85);
        }
        .md-radial-node:hover,
        .md-radial-node[data-selected="true"] {
          border-color: var(--md-active-accent);
          background: rgba(var(--md-active-rgb), 0.2);
          color: #ffffff;
        }
        .md-radial-readout {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          color: var(--md-text-muted, #9aa3b2);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 9999px;
          padding: 0.26rem 0.78rem;
        }
        .md-radial-readout strong {
          color: var(--md-active-accent);
          font-weight: 600;
        }

        /* Expandable Code Drawer */
        .md-drawer-wrap {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 0.7rem;
        }
        .md-drawer-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          border: none;
          background: transparent;
          color: var(--md-text-muted, #9aa3b2);
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.15rem 0;
          cursor: pointer;
          transition: color 150ms ease;
        }
        .md-drawer-toggle:hover {
          color: var(--md-text, #f5f7fa);
        }
        .md-drawer-label {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
        .md-code-box {
          margin: 0.65rem 0 0;
          padding: 0.85rem 1rem;
          border-radius: 10px;
          background: #06070a;
          border: 1px solid rgba(255, 255, 255, 0.09);
          font-family: var(--md-font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          line-height: 1.55;
          color: #d6deeb;
          overflow-x: auto;
          max-height: 220px;
        }

        @media (max-width: 959px) {
          .md-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .md-card-wide {
            grid-column: auto;
          }
        }
        @media (max-width: 639px) {
          .md-dock-rail {
            --md-dock-icon: 36px;
            --md-dock-gap: 5px;
            padding: 0.5rem 0.55rem 0.7rem;
          }
          .md-dock-item {
            border-radius: 11px;
          }
          .md-curve-chip {
            display: none;
          }
          .md-radial-stage {
            --md-orbit-r: 76px;
          }
          .md-radial-arena {
            width: 212px;
            height: 212px;
          }
          .md-island[data-state="audio"],
          .md-island[data-state="timer"],
          .md-island[data-state="sync"] {
            width: 100%;
          }
          .md-card-title {
            font-size: 0.9rem;
          }
          .md-copy-btn {
            padding: 0.28rem 0.5rem;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .md-eq span {
            animation: none;
            transform: scaleY(0.65);
          }
          .md-dock-item,
          .md-island,
          .md-radial-trigger,
          .md-radial-node,
          .md-mag-btn,
          .md-mag-inner {
            transition: border-color 140ms ease, background 140ms ease !important;
          }
        }
      `}</style>

      <header className="md-hero">
        <div className="md-container">
          <h1 className="md-title">{copy.title}</h1>
        </div>
      </header>

      <section className="md-bar" aria-label={copy.controlsAria}>
        <div className="md-container md-bar-inner">
          <div className="md-group">
            <span className="md-lbl">{copy.physicsLabel}</span>
            <div className="md-seg" role="group" aria-label={copy.physicsLabel}>
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className="md-seg-btn"
                  data-active={preset === p}
                  onClick={() => setPreset(p)}
                >
                  {copy.presets[p]}
                </button>
              ))}
            </div>
            <span className="md-curve-chip">{phys.label}</span>
          </div>

          <div className="md-group" role="group" aria-label={copy.accentLabel}>
            <span className="md-lbl">{copy.accentLabel}</span>
            <div className="md-swatch-row">
              {ACCENTS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  className="md-swatch"
                  style={{ background: hex }}
                  aria-label={`${copy.accentNames[hex]} ${hex}`}
                  aria-pressed={accent === hex}
                  onClick={() => setAccent(hex)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="md-container">
        <div className="md-grid">
          {/* 01 Gaussian Magnification Dock */}
          <article className="md-card md-card-wide">
            {renderHeader(
              "gaussian-dock",
              copy.cards.gaussianDock.index,
              copy.cards.gaussianDock.title
            )}
            <div className="md-stage md-dock-stage">
              <div className="md-dock-status" aria-live="polite">
                <span className="md-dock-dot-live" aria-hidden="true" />
                <span>{copy.cards.gaussianDock.activeLabel}:</span>
                <strong>{copy.cards.gaussianDock.apps[activeDockIdx]}</strong>
              </div>

              <nav
                className="md-dock-rail"
                aria-label={copy.cards.gaussianDock.navAria}
                onPointerMove={handleDockMove}
                onPointerLeave={handleDockLeave}
              >
                {DOCK_ICONS.map((Icon, idx) => {
                  const scale = dockScales[idx] ?? 1;
                  const lift = (scale - 1) * 26;
                  const isOpen = dockOpenApps.includes(idx);
                  const isActive = activeDockIdx === idx;
                  const label = copy.cards.gaussianDock.apps[idx];

                  return (
                    <button
                      key={label}
                      type="button"
                      ref={(el) => {
                        dockItemRefs.current[idx] = el;
                      }}
                      className="md-dock-item"
                      aria-label={label}
                      aria-pressed={isActive}
                      data-active={isActive}
                      data-bounce={bouncingIdx === idx}
                      onMouseEnter={() => setHoveredDockIdx(idx)}
                      onFocus={() => setHoveredDockIdx(idx)}
                      onBlur={() =>
                        setHoveredDockIdx((cur) => (cur === idx ? null : cur))
                      }
                      onClick={() => handleDockClick(idx)}
                      style={{
                        transform: `translateY(${(-lift).toFixed(1)}px) scale(${scale})`,
                        transition: `transform ${
                          hoveredDockIdx !== null ? 95 : phys.durationMs
                        }ms ${hoveredDockIdx !== null ? "ease-out" : phys.curve}, border-color 160ms ease`,
                      }}
                    >
                      {hoveredDockIdx === idx && (
                        <span className="md-dock-tip">{label}</span>
                      )}
                      <Icon size={20} strokeWidth={1.9} />
                      {isOpen && (
                        <span className="md-dock-indicator" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
            {renderFooter("gaussian-dock")}
          </article>

          {/* 02 Morphing Dynamic Island */}
          <article className="md-card">
            {renderHeader(
              "dynamic-island",
              copy.cards.dynamicIsland.index,
              copy.cards.dynamicIsland.title
            )}
            <div className="md-stage md-island-stage">
              <div className="md-island-bezel">
                <div className="md-island" data-state={islandState}>
                  {islandState === "idle" && (
                    <div className="md-island-idle">
                      <span className="md-dock-dot-live" aria-hidden="true" />
                      <span>{copy.cards.dynamicIsland.idleStatus}</span>
                      <span className="md-island-sensor" aria-hidden="true" />
                    </div>
                  )}

                  {islandState === "audio" && (
                    <div className="md-island-audio">
                      <span className="md-album" aria-hidden="true">
                        <Music2 size={17} />
                      </span>
                      <div className="md-track-meta">
                        <span className="md-track-name">
                          {copy.cards.dynamicIsland.audioTrack}
                        </span>
                        <span className="md-track-artist">
                          {copy.cards.dynamicIsland.audioArtist}
                        </span>
                      </div>
                      <div className="md-eq" aria-hidden="true">
                        {EQ_PROFILE.map((bar, idx) => (
                          <span
                            key={idx}
                            style={{
                              animationDelay: bar.delay,
                              animationDuration: bar.dur,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {islandState === "timer" && (
                    <div className="md-island-timer">
                      <div className="md-timer-left">
                        <span className="md-timer-lbl">
                          {copy.cards.dynamicIsland.timerLabel}
                        </span>
                        <strong className="md-timer-digits">
                          {formatTimer(timerSec)}
                        </strong>
                      </div>
                      <div className="md-timer-actions">
                        <button
                          type="button"
                          className="md-mini-icon-btn"
                          data-primary="true"
                          aria-label={
                            timerRunning
                              ? copy.cards.dynamicIsland.timerPause
                              : copy.cards.dynamicIsland.timerStart
                          }
                          onClick={() => setTimerRunning((prev) => !prev)}
                        >
                          {timerRunning ? <Pause size={13} /> : <Play size={13} />}
                        </button>
                        <button
                          type="button"
                          className="md-mini-icon-btn"
                          aria-label={copy.cards.dynamicIsland.timerReset}
                          onClick={() => {
                            setTimerRunning(false);
                            setTimerSec(1500);
                          }}
                        >
                          <RotateCcw size={13} />
                        </button>
                      </div>
                    </div>
                  )}

                  {islandState === "sync" && (
                    <div className="md-island-sync">
                      <div className="md-sync-left">
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 32 32"
                          aria-hidden="true"
                        >
                          <circle
                            cx="16"
                            cy="16"
                            r={ringRadius}
                            fill="none"
                            stroke="rgba(255,255,255,0.14)"
                            strokeWidth="2.5"
                          />
                          <circle
                            cx="16"
                            cy="16"
                            r={ringRadius}
                            fill="none"
                            stroke={accent}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray={ringCircumference}
                            strokeDashoffset={ringOffset}
                            transform="rotate(-90 16 16)"
                            style={{ transition: "stroke-dashoffset 220ms linear" }}
                          />
                        </svg>
                        <div className="md-sync-txt">
                          <span className="md-sync-title">
                            {syncProgress >= 100
                              ? copy.cards.dynamicIsland.syncDone
                              : copy.cards.dynamicIsland.syncLabel}
                          </span>
                          <span className="md-sync-pct">{syncProgress}%</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="md-mini-icon-btn"
                        aria-label={copy.cards.dynamicIsland.syncRestart}
                        onClick={() => setSyncProgress(8)}
                      >
                        {syncProgress >= 100 ? (
                          <Check size={14} color={accent} />
                        ) : (
                          <Cloud size={14} color={accent} />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div
                className="md-seg"
                role="group"
                aria-label={copy.cards.dynamicIsland.modesAria}
              >
                {ISLAND_STATES.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className="md-seg-btn"
                    data-active={islandState === mode}
                    onClick={() => handleIslandSelect(mode)}
                  >
                    {copy.cards.dynamicIsland.modes[mode]}
                  </button>
                ))}
              </div>
            </div>
            {renderFooter("dynamic-island")}
          </article>

          {/* 03 Magnetic Pull Buttons */}
          <article className="md-card">
            {renderHeader(
              "magnetic-buttons",
              copy.cards.magneticButtons.index,
              copy.cards.magneticButtons.title
            )}
            <div className="md-stage md-mag-stage">
              <div className="md-mag-row">
                <MagneticButton
                  variant="primary"
                  curve={phys.curve}
                  durationMs={phys.durationMs}
                  onPress={() => setMagCount((c) => c + 1)}
                >
                  <span>{copy.cards.magneticButtons.primary}</span>
                  <ArrowUpRight size={15} />
                </MagneticButton>

                <MagneticButton
                  variant="outline"
                  curve={phys.curve}
                  durationMs={phys.durationMs}
                  onPress={() => setMagCount((c) => c + 1)}
                >
                  <span>{copy.cards.magneticButtons.outline}</span>
                </MagneticButton>

                <MagneticButton
                  variant="icon"
                  ariaLabel={copy.cards.magneticButtons.iconAria}
                  curve={phys.curve}
                  durationMs={phys.durationMs}
                  onPress={() => setMagCount((c) => c + 1)}
                >
                  <Zap size={18} />
                </MagneticButton>
              </div>

              <div className="md-mag-counter" aria-live="polite">
                <strong>{magCount}</strong>{" "}
                {copy.cards.magneticButtons.clicksLabel}
              </div>
            </div>
            {renderFooter("magnetic-buttons")}
          </article>

          {/* 04 Orbital Radial Quick Menu */}
          <article className="md-card md-card-wide">
            {renderHeader(
              "radial-menu",
              copy.cards.radialMenu.index,
              copy.cards.radialMenu.title
            )}
            <div className="md-stage md-radial-stage">
              <div className="md-radial-arena" data-open={radialOpen}>
                <div className="md-orbit-ring" aria-hidden="true" />

                {RADIAL_ICONS.map((Icon, idx) => {
                  const angleDeg = -90 + idx * (360 / RADIAL_ICONS.length);
                  const rad = (angleDeg * Math.PI) / 180;
                  const cos = Math.cos(rad);
                  const sin = Math.sin(rad);
                  const label = copy.cards.radialMenu.actions[idx];
                  const delayMs = radialOpen
                    ? idx * phys.staggerMs
                    : (RADIAL_ICONS.length - 1 - idx) * Math.round(phys.staggerMs * 0.55);

                  return (
                    <button
                      key={label}
                      type="button"
                      className="md-radial-node"
                      aria-label={label}
                      tabIndex={radialOpen ? 0 : -1}
                      data-selected={lastRadialIdx === idx}
                      onMouseEnter={() => setHoveredRadialIdx(idx)}
                      onMouseLeave={() =>
                        setHoveredRadialIdx((cur) => (cur === idx ? null : cur))
                      }
                      onClick={() => {
                        setLastRadialIdx(idx);
                      }}
                      style={{
                        opacity: radialOpen ? 1 : 0,
                        pointerEvents: radialOpen ? "auto" : "none",
                        transform: radialOpen
                          ? `translate3d(calc(var(--md-orbit-r) * ${cos.toFixed(4)}), calc(var(--md-orbit-r) * ${sin.toFixed(4)}), 0) scale(1)`
                          : "translate3d(0px, 0px, 0) scale(0.4)",
                        transition: `transform ${phys.durationMs}ms ${phys.curve} ${delayMs}ms, opacity 200ms ease ${delayMs}ms, border-color 150ms ease, background 150ms ease`,
                      }}
                    >
                      <Icon size={17} />
                    </button>
                  );
                })}

                <button
                  type="button"
                  className="md-radial-trigger"
                  aria-expanded={radialOpen}
                  aria-label={
                    radialOpen
                      ? copy.cards.radialMenu.triggerCloseAria
                      : copy.cards.radialMenu.triggerOpenAria
                  }
                  onClick={() => setRadialOpen((prev) => !prev)}
                >
                  <Plus size={22} strokeWidth={2.3} />
                </button>
              </div>

              <div className="md-radial-readout" aria-live="polite">
                <span>{copy.cards.radialMenu.lastActionLabel}:</span>
                <strong>
                  {hoveredRadialIdx !== null
                    ? copy.cards.radialMenu.actions[hoveredRadialIdx]
                    : lastRadialIdx !== null
                      ? copy.cards.radialMenu.actions[lastRadialIdx]
                      : copy.cards.radialMenu.idleAction}
                </strong>
              </div>
            </div>
            {renderFooter("radial-menu")}
          </article>
        </div>
      </main>
    </div>
  );
}
