"use client";

import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import {
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  Globe,
  Layers,
  Loader2,
  Palette,
  Pause,
  Play,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  COMMAND_BEAM_COPY,
  type BeamAccentHex,
  type BeamCardId,
  type BeamSpeedKey,
  type CommandActionId,
  type CommandGroupKey,
  type CommandItemCopy,
  type PromptPresetId,
  type SatelliteId,
} from "./copy";

const SPEED_MULT: Record<BeamSpeedKey, number> = {
  slow: 0.55,
  normal: 1,
  fast: 1.75,
};

const SPEED_KEYS: readonly BeamSpeedKey[] = ["slow", "normal", "fast"];
const ACCENTS: readonly BeamAccentHex[] = ["#38BDF8", "#34D399", "#A78BFA"];
const PRESET_IDS: readonly PromptPresetId[] = ["refactor", "audit", "tokens"];
const GROUP_ORDER: readonly CommandGroupKey[] = [
  "navigation",
  "actions",
  "tokens",
];

type NodeKey = "spec" | "tokens" | "code" | "cursor" | "claude" | "web";

const SOURCE_NODES: readonly { key: NodeKey; x: number; y: number; d: string; delay: number }[] = [
  { key: "spec", x: 76, y: 46, d: "M 122 46 C 194 46, 206 120, 250 120", delay: 0 },
  { key: "tokens", x: 76, y: 120, d: "M 122 120 C 180 120, 200 120, 250 120", delay: -720 },
  { key: "code", x: 76, y: 194, d: "M 122 194 C 194 194, 206 120, 250 120", delay: -1440 },
];

const DEST_NODES: readonly { key: NodeKey; x: number; y: number; d: string; delay: number }[] = [
  { key: "cursor", x: 484, y: 46, d: "M 310 120 C 354 120, 366 46, 438 46", delay: -380 },
  { key: "claude", x: 484, y: 120, d: "M 310 120 C 360 120, 380 120, 438 120", delay: -1080 },
  { key: "web", x: 484, y: 194, d: "M 310 120 C 354 120, 366 194, 438 194", delay: -1760 },
];

const ACCENT_SOFT: Record<BeamAccentHex, string> = {
  "#38BDF8": "rgba(56, 189, 248, 0.14)",
  "#34D399": "rgba(52, 211, 153, 0.14)",
  "#A78BFA": "rgba(167, 139, 250, 0.15)",
};

const ACCENT_GLOW: Record<BeamAccentHex, string> = {
  "#38BDF8": "rgba(56, 189, 248, 0.28)",
  "#34D399": "rgba(52, 211, 153, 0.26)",
  "#A78BFA": "rgba(167, 139, 250, 0.28)",
};

const INNER_SATS: readonly { id: SatelliteId; angle: number }[] = [
  { id: "cpu", angle: 0 },
  { id: "layers", angle: 120 },
  { id: "sparkles", angle: 240 },
];

const OUTER_SATS: readonly { id: SatelliteId; angle: number }[] = [
  { id: "terminal", angle: 18 },
  { id: "palette", angle: 108 },
  { id: "globe", angle: 198 },
  { id: "zap", angle: 288 },
];

function renderSatelliteIcon(id: SatelliteId, size: number) {
  switch (id) {
    case "cpu":
      return <Cpu size={size} />;
    case "layers":
      return <Layers size={size} />;
    case "sparkles":
      return <Sparkles size={size} />;
    case "terminal":
      return <Terminal size={size} />;
    case "palette":
      return <Palette size={size} />;
    case "globe":
      return <Globe size={size} />;
    case "zap":
      return <Zap size={size} />;
  }
}

function fuzzyMatch(query: string, target: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const t = target.toLowerCase();
  if (t.includes(q)) return true;
  let qi = 0;
  for (let i = 0; i < t.length && qi < q.length; i += 1) {
    if (t[i] === q[qi]) qi += 1;
  }
  return qi === q.length;
}

function copyTextFallback(text: string): Promise<void> {
  const execFallback = () => {
    if (typeof document === "undefined") return;
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  };
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(execFallback);
  }
  execFallback();
  return Promise.resolve();
}

function getCardSnippet(
  id: BeamCardId,
  accent: BeamAccentHex,
  speedMult: number
): string {
  const d = (ms: number) => `${Math.round(ms / speedMult)}ms`;
  if (id === "beams") {
    return `<svg viewBox="0 0 560 240" class="cb-hub" fill="none">
  <path class="cb-rail" d="M 122 46 C 194 46, 206 120, 250 120" />
  <path class="cb-pulse" d="M 122 46 C 194 46, 206 120, 250 120" />
  <circle cx="280" cy="120" r="30" fill="#171a25" stroke="${accent}" stroke-width="1.5" />
</svg>
<style>
  .cb-rail { stroke: rgba(255,255,255,.12); stroke-width: 1.5; }
  .cb-pulse { stroke: ${accent}; stroke-width: 2; stroke-linecap: round; stroke-dasharray: 46 240; animation: cb-flow ${d(2200)} linear infinite; }
  @keyframes cb-flow { from { stroke-dashoffset: 286; } to { stroke-dashoffset: 0; } }
</style>`;
  }
  if (id === "palette") {
    return `<div class="cb-cmdk" role="dialog" aria-label="Command palette">
  <input role="combobox" aria-expanded="true" placeholder="Type a command..." />
  <ul role="listbox">
    <li role="option" aria-selected="true">Copy Snippet <kbd>⌘ C</kbd></li>
  </ul>
</div>
<style>
  .cb-cmdk { width: 100%; max-width: 420px; border-radius: 14px; background: rgba(16,18,26,.9); border: 1px solid rgba(255,255,255,.1); color: #f8fafc; overflow: hidden; }
  .cb-cmdk input { width: 100%; padding: .75rem .9rem; background: transparent; border: 0; border-bottom: 1px solid rgba(255,255,255,.08); color: inherit; outline: none; }
  .cb-cmdk li[aria-selected="true"] { background: ${ACCENT_SOFT[accent]}; border-left: 2px solid ${accent}; }
</style>`;
  }
  if (id === "orbit") {
    return `<div class="cb-orbit-stage">
  <div class="cb-ring cb-inner"><button class="cb-sat">AI</button></div>
  <div class="cb-ring cb-outer"><button class="cb-sat">CLI</button></div>
</div>
<style>
  .cb-orbit-stage { position: relative; width: 220px; height: 220px; display: grid; place-items: center; }
  .cb-ring { position: absolute; border-radius: 9999px; border: 1px dashed rgba(255,255,255,.16); animation: cb-spin ${d(18000)} linear infinite; }
  .cb-inner { width: 120px; height: 120px; }
  .cb-outer { width: 204px; height: 204px; animation-duration: ${d(26000)}; animation-direction: reverse; }
  @keyframes cb-spin { to { transform: rotate(360deg); } }
</style>`;
  }
  return `<div class="cb-prompt-ring">
  <div class="cb-prompt-bar">
    <input placeholder="Ask AI to refine tokens..." />
    <button type="submit" aria-label="Run">↑</button>
  </div>
</div>
<style>
  .cb-prompt-ring { position: relative; padding: 1.5px; border-radius: 9999px; background: conic-gradient(from 0deg, transparent 20%, ${accent}, transparent 75%); animation: cb-border ${d(3200)} linear infinite; }
  .cb-prompt-bar { display: flex; align-items: center; gap: .5rem; padding: .35rem .4rem .35rem 1rem; border-radius: 9999px; background: #10121a; }
  .cb-prompt-bar button { width: 32px; height: 32px; border-radius: 9999px; border: 0; background: ${accent}; color: #061018; }
</style>`;
}

export default function CommandBeamDemo({ lang = "en" }: { lang?: Locale }) {
  const copy = pickLocalized(COMMAND_BEAM_COPY, lang);

  const [speedKey, setSpeedKey] = useState<BeamSpeedKey>("normal");
  const [accent, setAccent] = useState<BeamAccentHex>("#38BDF8");
  const [copiedId, setCopiedId] = useState<BeamCardId | null>(null);
  const [expanded, setExpanded] = useState<
    Partial<Record<BeamCardId, boolean>>
  >({});

  // 01 Signal Beams active routes
  const [activeNodes, setActiveNodes] = useState<Record<NodeKey, boolean>>({
    spec: true,
    tokens: true,
    code: true,
    cursor: true,
    claude: true,
    web: true,
  });

  // 02 Command Palette state
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [toast, setToast] = useState<{
    label: string;
    shortcut: string;
    seq: number;
  } | null>(null);

  // 03 Orbiting Constellation state
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [selectedSat, setSelectedSat] = useState<{
    id: SatelliteId;
    ring: "inner" | "outer";
  }>({ id: "sparkles", ring: "inner" });

  // 04 Morphing AI Prompt Bar state
  const [promptText, setPromptText] = useState(copy.presets.refactor.prompt);
  const [activePreset, setActivePreset] = useState<PromptPresetId>("refactor");
  const [promptState, setPromptState] = useState<
    "idle" | "thinking" | "ready"
  >("idle");
  const [outputOpen, setOutputOpen] = useState(true);
  const [lastPreset, setLastPreset] = useState<PromptPresetId>("refactor");

  const speedMult = SPEED_MULT[speedKey];
  const dur = (ms: number) => `${Math.round(ms / speedMult)}ms`;

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => {
      setToast(null);
    }, 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (promptState !== "thinking") return;
    const t = window.setTimeout(
      () => {
        setPromptState("ready");
        setOutputOpen(true);
      },
      Math.round(1250 / speedMult)
    );
    return () => window.clearTimeout(t);
  }, [promptState, speedMult]);

  useEffect(() => {
    if (copiedId === null) return;
    const t = window.setTimeout(() => {
      setCopiedId(null);
    }, 1700);
    return () => window.clearTimeout(t);
  }, [copiedId]);

  const filteredCommands = useMemo(() => {
    return copy.commands.filter(
      (item) =>
        fuzzyMatch(query, item.label) ||
        fuzzyMatch(query, copy.groups[item.group]) ||
        fuzzyMatch(query, item.shortcut)
    );
  }, [copy.commands, copy.groups, query]);

  const clampedActiveIdx =
    filteredCommands.length === 0
      ? -1
      : Math.min(activeIdx, filteredCommands.length - 1);

  const groupedCommands = useMemo(() => {
    const out: { group: CommandGroupKey; items: { item: CommandItemCopy; flatIdx: number }[] }[] = [];
    let flat = 0;
    for (const group of GROUP_ORDER) {
      const items = filteredCommands
        .filter((c) => c.group === group)
        .map((item) => ({ item, flatIdx: flat++ }));
      if (items.length > 0) out.push({ group, items });
    }
    return out;
  }, [filteredCommands]);

  const executeCommand = (item: CommandItemCopy) => {
    setToast((prev) => ({
      label: item.label,
      shortcut: item.shortcut,
      seq: (prev?.seq ?? 0) + 1,
    }));
  };

  const handlePaletteKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        setActiveIdx((prev) => (prev + 1) % filteredCommands.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        setActiveIdx(
          (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
        );
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (clampedActiveIdx >= 0 && filteredCommands[clampedActiveIdx]) {
        executeCommand(filteredCommands[clampedActiveIdx]);
      }
    } else if (e.key === "Escape") {
      setQuery("");
      setActiveIdx(0);
    }
  };

  const toggleNode = (key: NodeKey) => {
    setActiveNodes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const selectPreset = (id: PromptPresetId) => {
    setActivePreset(id);
    setPromptText(copy.presets[id].prompt);
    if (promptState === "ready") setPromptState("idle");
  };

  const handleRunPrompt = () => {
    if (promptState === "thinking") return;
    setLastPreset(activePreset);
    setPromptState("thinking");
  };

  const handleCopy = (id: BeamCardId) => {
    const code = getCardSnippet(id, accent, speedMult);
    void copyTextFallback(code).then(() => {
      setCopiedId(id);
    });
  };

  const rootStyle = {
    "--cb-accent": accent,
    "--cb-soft": ACCENT_SOFT[accent],
    "--cb-glow": ACCENT_GLOW[accent],
    "--cb-beam-dur": dur(2200),
    "--cb-orbit-in": dur(18000),
    "--cb-orbit-out": dur(26000),
    "--cb-border-dur": dur(3200),
  } as CSSProperties;

  const commandIcon = (id: CommandActionId) => {
    switch (id) {
      case "navHome":
        return <Globe size={13} />;
      case "navGallery":
        return <Layers size={13} />;
      case "actCopy":
        return <Copy size={13} />;
      case "actReplay":
        return <Zap size={13} />;
      case "actDrawer":
        return <Terminal size={13} />;
      case "tokColors":
        return <Palette size={13} />;
      case "tokExport":
        return <Sparkles size={13} />;
    }
  };

  return (
    <div className="cb-root" style={rootStyle}>
      <style>{`
        .cb-root {
          min-height: 100vh;
          overflow-x: clip;
          background:
            radial-gradient(48% 36% at 18% 0%, var(--cb-glow), transparent 70%),
            radial-gradient(42% 30% at 84% 6%, rgba(255, 255, 255, 0.03), transparent 70%),
            var(--color-bg, #07080d);
          color: var(--color-text, #f8fafc);
          font-family: var(--font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
        }
        .cb-container {
          max-width: var(--container-max, 1200px);
          margin: 0 auto;
          padding: 0 clamp(1rem, 3vw, 2rem);
        }
        .cb-hero {
          padding-top: clamp(1.5rem, 3vw, 2.25rem);
          padding-bottom: 1rem;
        }
        .cb-title {
          margin: 0;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: clamp(1.75rem, 3.6vw, 2.65rem);
          font-weight: 750;
          letter-spacing: -0.035em;
          line-height: 1.08;
        }
        .cb-bar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(7, 8, 13, 0.85);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.72rem 0;
          margin-bottom: clamp(1.25rem, 2.6vw, 2rem);
        }
        .cb-bar-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem 1.25rem;
        }
        .cb-group {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .cb-lbl {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #94a3b8;
        }
        .cb-seg {
          display: inline-flex;
          padding: 2px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.09);
        }
        .cb-seg-btn {
          height: 26px;
          padding: 0 0.72rem;
          border: 0;
          border-radius: 9999px;
          background: transparent;
          color: #94a3b8;
          font-size: 0.74rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 160ms ease, color 160ms ease;
        }
        .cb-seg-btn[data-active="true"] {
          background: rgba(255, 255, 255, 0.14);
          color: #f8fafc;
        }
        .cb-swatch {
          width: 22px;
          height: 22px;
          border-radius: 9999px;
          border: 2px solid transparent;
          padding: 0;
          cursor: pointer;
          transition: transform 150ms ease, box-shadow 150ms ease;
        }
        .cb-swatch[aria-pressed="true"] {
          transform: scale(1.12);
          box-shadow: 0 0 0 2px #07080d, 0 0 0 4px #f8fafc;
        }
        .cb-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(1rem, 2vw, 1.35rem);
          padding-bottom: clamp(2.5rem, 5vw, 4rem);
        }
        @media (max-width: 767px) {
          .cb-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        .cb-card {
          display: flex;
          flex-direction: column;
          min-width: 0;
          border-radius: 18px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.024), rgba(255, 255, 255, 0.008)), #10121a;
          border: 1px solid rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }
        .cb-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.85rem 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        }
        .cb-card-head-left {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          min-width: 0;
        }
        .cb-idx {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--cb-accent);
          flex-shrink: 0;
        }
        .cb-card-title {
          margin: 0;
          font-size: 0.88rem;
          font-weight: 650;
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cb-card-actions {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          flex-shrink: 0;
        }
        .cb-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          height: 28px;
          padding: 0 0.62rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          color: #cbd5e1;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
        }
        .cb-action-btn:hover {
          background: rgba(255, 255, 255, 0.09);
          color: #f8fafc;
        }
        .cb-action-btn[data-copied="true"] {
          border-color: var(--cb-accent);
          color: var(--cb-accent);
        }
        .cb-stage {
          position: relative;
          min-height: 300px;
          padding: clamp(1rem, 2.2vw, 1.45rem);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.95rem;
          background:
            radial-gradient(65% 58% at 50% 50%, rgba(255, 255, 255, 0.02), transparent 72%),
            #0b0d14;
        }
        .cb-pill-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
        }
        .cb-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.32rem;
          height: 26px;
          padding: 0 0.64rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.11);
          background: rgba(255, 255, 255, 0.03);
          color: #94a3b8;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
        }
        .cb-chip[data-active="true"] {
          background: var(--cb-soft);
          border-color: var(--cb-accent);
          color: #f8fafc;
        }
        .cb-chip-dot {
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.25);
        }
        .cb-chip[data-active="true"] .cb-chip-dot {
          background: var(--cb-accent);
          box-shadow: 0 0 8px var(--cb-accent);
        }

        /* 01 Animated Signal Beams Hub */
        .cb-beam-svg {
          width: 100%;
          max-width: 560px;
          height: auto;
          display: block;
          overflow: visible;
        }
        .cb-rail {
          stroke: rgba(255, 255, 255, 0.12);
          stroke-width: 1.5;
          transition: opacity 220ms ease;
        }
        .cb-rail[data-active="false"] {
          opacity: 0.32;
        }
        .cb-pulse {
          stroke: var(--cb-accent);
          stroke-width: 2.2;
          stroke-linecap: round;
          stroke-dasharray: 46 240;
          animation: cb-dash var(--cb-beam-dur) linear infinite;
          filter: drop-shadow(0 0 6px var(--cb-accent));
        }
        @keyframes cb-dash {
          from { stroke-dashoffset: 286; }
          to { stroke-dashoffset: 0; }
        }
        .cb-core-halo {
          animation: cb-halo var(--cb-beam-dur) ease-in-out infinite;
          transform-origin: 280px 120px;
        }
        @keyframes cb-halo {
          0%, 100% { opacity: 0.32; transform: scale(0.95); }
          50% { opacity: 0.72; transform: scale(1.1); }
        }
        .cb-svg-node {
          cursor: pointer;
        }

        /* 02 Live Command Palette */
        .cb-cmdk {
          width: 100%;
          max-width: 440px;
          border-radius: 14px;
          background: rgba(16, 18, 26, 0.94);
          border: 1px solid rgba(255, 255, 255, 0.11);
          box-shadow: 0 22px 54px -26px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }
        .cb-cmdk-head {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.65rem 0.8rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          color: #94a3b8;
        }
        .cb-cmdk-input {
          flex: 1;
          min-width: 0;
          border: 0;
          background: transparent;
          color: #f8fafc;
          font-size: 0.82rem;
          outline: none;
        }
        .cb-cmdk-input::placeholder {
          color: #64748b;
        }
        .cb-kbd {
          display: inline-flex;
          align-items: center;
          padding: 0.12rem 0.38rem;
          border-radius: 5px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #94a3b8;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.64rem;
          font-weight: 600;
          flex-shrink: 0;
        }
        .cb-cmdk-list {
          max-height: 210px;
          overflow-y: auto;
          padding: 0.35rem;
        }
        .cb-cmdk-group-lbl {
          padding: 0.35rem 0.5rem 0.18rem;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.62rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #64748b;
        }
        .cb-cmdk-row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.44rem 0.55rem;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: #cbd5e1;
          font-size: 0.78rem;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: background-color 120ms ease, color 120ms ease;
        }
        .cb-cmdk-row[data-active="true"] {
          background: var(--cb-soft);
          color: #f8fafc;
          box-shadow: inset 2px 0 0 var(--cb-accent);
        }
        .cb-cmdk-row-left {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          min-width: 0;
        }
        .cb-cmdk-row[data-active="true"] .cb-cmdk-icon {
          color: var(--cb-accent);
        }
        .cb-cmdk-icon {
          color: #64748b;
          display: inline-flex;
          flex-shrink: 0;
        }
        .cb-cmdk-empty {
          padding: 1.25rem;
          text-align: center;
          font-size: 0.76rem;
          color: #64748b;
        }
        .cb-toast {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.34rem 0.72rem;
          border-radius: 9999px;
          background: #171a25;
          border: 1px solid var(--cb-accent);
          color: #f8fafc;
          font-size: 0.72rem;
          font-weight: 600;
          box-shadow: 0 8px 24px -10px var(--cb-glow);
          animation: cb-toast-in 180ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes cb-toast-in {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* 03 Orbiting Constellation */
        .cb-orbit-arena {
          position: relative;
          width: 236px;
          height: 236px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }
        .cb-orbit-ring {
          position: absolute;
          border-radius: 9999px;
          border: 1px dashed rgba(255, 255, 255, 0.16);
          pointer-events: none;
        }
        .cb-orbit-inner {
          width: 128px;
          height: 128px;
          animation: cb-spin var(--cb-orbit-in) linear infinite;
        }
        .cb-orbit-outer {
          width: 214px;
          height: 214px;
          animation: cb-spin var(--cb-orbit-out) linear infinite reverse;
        }
        .cb-orbit-arena[data-paused="true"] .cb-orbit-inner,
        .cb-orbit-arena[data-paused="true"] .cb-orbit-outer,
        .cb-orbit-arena[data-paused="true"] .cb-sat-unspin-in,
        .cb-orbit-arena[data-paused="true"] .cb-sat-unspin-out {
          animation-play-state: paused;
        }
        @keyframes cb-spin {
          to { transform: rotate(360deg); }
        }
        .cb-sat-anchor {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 0;
          height: 0;
          pointer-events: auto;
        }
        .cb-sat-unspin-in {
          animation: cb-spin var(--cb-orbit-in) linear infinite reverse;
        }
        .cb-sat-unspin-out {
          animation: cb-spin var(--cb-orbit-out) linear infinite;
        }
        .cb-sat-btn {
          width: 32px;
          height: 32px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: #141722;
          color: #cbd5e1;
          display: grid;
          place-items: center;
          transform: translate(-50%, -50%);
          cursor: pointer;
          transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
        }
        .cb-sat-btn:hover {
          color: #f8fafc;
          border-color: rgba(255, 255, 255, 0.35);
        }
        .cb-sat-btn[data-active="true"] {
          border-color: var(--cb-accent);
          background: #171d2c;
          color: var(--cb-accent);
          box-shadow: 0 0 16px -2px var(--cb-glow);
        }
        .cb-orbit-core {
          position: relative;
          z-index: 2;
          width: 78px;
          height: 78px;
          border-radius: 9999px;
          background: radial-gradient(circle at 35% 30%, #1e2433, #0e1018);
          border: 1px solid var(--cb-accent);
          box-shadow: 0 0 28px -8px var(--cb-glow), inset 0 1px 0 rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          text-align: center;
          padding: 4px;
        }
        .cb-core-ring-tag {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.54rem;
          letter-spacing: 0.08em;
          color: var(--cb-accent);
        }
        .cb-core-name {
          font-size: 0.68rem;
          font-weight: 700;
          color: #f8fafc;
          line-height: 1.1;
          max-width: 64px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        /* 04 Morphing AI Prompt Bar */
        .cb-prompt-wrap {
          width: 100%;
          max-width: 440px;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          align-items: stretch;
        }
        .cb-prompt-ring {
          position: relative;
          border-radius: 9999px;
          padding: 1.5px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.09);
        }
        .cb-prompt-ring::before {
          content: "";
          position: absolute;
          inset: -140%;
          background: conic-gradient(from 0deg, transparent 10%, var(--cb-accent) 32%, transparent 52%, rgba(255, 255, 255, 0.35) 72%, transparent 90%);
          animation: cb-spin var(--cb-border-dur) linear infinite;
        }
        .cb-prompt-inner {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.36rem 0.38rem 0.36rem 0.95rem;
          border-radius: 9999px;
          background: #10121a;
        }
        .cb-prompt-input {
          flex: 1;
          min-width: 0;
          border: 0;
          background: transparent;
          color: #f8fafc;
          font-size: 0.82rem;
          outline: none;
        }
        .cb-prompt-input::placeholder {
          color: #64748b;
        }
        .cb-send-btn {
          height: 34px;
          min-width: 34px;
          padding: 0 0.65rem;
          border: 0;
          border-radius: 9999px;
          background: var(--cb-accent);
          color: #061018;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          font-size: 0.72rem;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 220ms ease, color 220ms ease, transform 140ms ease, min-width 220ms ease;
          flex-shrink: 0;
        }
        .cb-send-btn[data-state="idle"] {
          width: 34px;
          padding: 0;
        }
        .cb-send-btn[data-state="thinking"] {
          background: linear-gradient(90deg, #1a1f2e, #273046, #1a1f2e);
          background-size: 200% 100%;
          color: var(--cb-accent);
          border: 1px solid var(--cb-accent);
          animation: cb-shimmer 950ms linear infinite;
        }
        .cb-send-btn[data-state="ready"] {
          background: #34d399;
          color: #041b12;
        }
        @keyframes cb-shimmer {
          from { background-position: 200% 0; }
          to { background-position: -200% 0; }
        }
        .cb-spin-icon {
          animation: cb-spin 900ms linear infinite;
        }
        .cb-output-shell {
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.09);
          background: rgba(16, 18, 26, 0.78);
          overflow: hidden;
        }
        .cb-output-toggle {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.5rem 0.78rem;
          border: 0;
          background: transparent;
          color: #cbd5e1;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          font-weight: 600;
          cursor: pointer;
        }
        .cb-output-body {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          padding: 0 0.78rem 0.68rem;
        }
        .cb-out-tag {
          padding: 0.22rem 0.56rem;
          border-radius: 9999px;
          background: var(--cb-soft);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #f8fafc;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.66rem;
          font-weight: 600;
        }

        /* Code Drawer */
        .cb-drawer {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: #06070a;
          padding: 0.9rem 1rem;
          overflow-x: auto;
        }
        .cb-code {
          margin: 0;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          line-height: 1.55;
          color: #cbd5e1;
          white-space: pre;
        }

        @media (max-width: 480px) {
          .cb-card-head {
            padding: 0.75rem 0.85rem;
          }
          .cb-card-title {
            font-size: 0.82rem;
          }
          .cb-action-text {
            display: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .cb-pulse,
          .cb-core-halo,
          .cb-orbit-inner,
          .cb-orbit-outer,
          .cb-sat-unspin-in,
          .cb-sat-unspin-out,
          .cb-prompt-ring::before,
          .cb-spin-icon {
            animation: none !important;
          }
          .cb-pulse {
            stroke-dasharray: none;
            opacity: 0.6;
          }
        }
      `}</style>

      <header className="cb-container cb-hero">
        <h1 className="cb-title">{copy.title}</h1>
      </header>

      <section className="cb-bar" aria-label={copy.controlsAria}>
        <div className="cb-container cb-bar-inner">
          <div className="cb-group">
            <span className="cb-lbl">{copy.speedLabel}</span>
            <div className="cb-seg" role="group" aria-label={copy.speedLabel}>
              {SPEED_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  className="cb-seg-btn"
                  data-active={speedKey === key}
                  aria-pressed={speedKey === key}
                  onClick={() => setSpeedKey(key)}
                >
                  {copy.speeds[key]}
                </button>
              ))}
            </div>
          </div>

          <div
            className="cb-group"
            role="group"
            aria-label={copy.accentLabel}
          >
            <span className="cb-lbl">{copy.accentLabel}</span>
            {ACCENTS.map((hex) => (
              <button
                key={hex}
                type="button"
                className="cb-swatch"
                style={{ background: hex }}
                aria-label={`${copy.accentNames[hex]} ${hex}`}
                aria-pressed={accent === hex}
                onClick={() => setAccent(hex)}
              />
            ))}
          </div>
        </div>
      </section>

      <main className="cb-container">
        <div className="cb-grid">
          {copy.cards.map((card) => {
            const isCopied = copiedId === card.id;
            const isOpen = Boolean(expanded[card.id]);
            const snippet = getCardSnippet(card.id, accent, speedMult);

            return (
              <article key={card.id} className="cb-card">
                <div className="cb-card-head">
                  <div className="cb-card-head-left">
                    <span className="cb-idx">{card.index}</span>
                    <h2 className="cb-card-title">{card.title}</h2>
                  </div>
                  <div className="cb-card-actions">
                    <button
                      type="button"
                      className="cb-action-btn"
                      aria-expanded={isOpen}
                      aria-label={isOpen ? copy.hideCode : copy.showCode}
                      onClick={() =>
                        setExpanded((prev) => ({
                          ...prev,
                          [card.id]: !prev[card.id],
                        }))
                      }
                    >
                      {isOpen ? (
                        <ChevronUp size={13} />
                      ) : (
                        <ChevronDown size={13} />
                      )}
                      <span className="cb-action-text">
                        {isOpen ? copy.hideCode : copy.showCode}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="cb-action-btn"
                      data-copied={isCopied}
                      aria-label={isCopied ? copy.copied : copy.copyCode}
                      onClick={() => handleCopy(card.id)}
                    >
                      {isCopied ? <Check size={13} /> : <Copy size={13} />}
                      <span className="cb-action-text">
                        {isCopied ? copy.copied : copy.copyCode}
                      </span>
                    </button>
                  </div>
                </div>

                {card.id === "beams" && (
                  <div className="cb-stage">
                    <svg
                      viewBox="0 0 560 240"
                      className="cb-beam-svg"
                      fill="none"
                      role="img"
                      aria-label={card.title}
                    >
                      <defs>
                        <radialGradient id="cb-core-grad" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
                          <stop offset="100%" stopColor={accent} stopOpacity="0" />
                        </radialGradient>
                      </defs>

                      {SOURCE_NODES.map((n) => (
                        <g key={n.key}>
                          <path
                            className="cb-rail"
                            data-active={activeNodes[n.key]}
                            d={n.d}
                          />
                          {activeNodes[n.key] && (
                            <path
                              className="cb-pulse"
                              d={n.d}
                              style={{
                                animationDelay: `${Math.round(n.delay / speedMult)}ms`,
                              }}
                            />
                          )}
                        </g>
                      ))}

                      {DEST_NODES.map((n) => (
                        <g key={n.key}>
                          <path
                            className="cb-rail"
                            data-active={activeNodes[n.key]}
                            d={n.d}
                          />
                          {activeNodes[n.key] && (
                            <path
                              className="cb-pulse"
                              d={n.d}
                              style={{
                                animationDelay: `${Math.round(n.delay / speedMult)}ms`,
                              }}
                            />
                          )}
                        </g>
                      ))}

                      <circle
                        className="cb-core-halo"
                        cx="280"
                        cy="120"
                        r="56"
                        fill="url(#cb-core-grad)"
                      />
                      <circle
                        cx="280"
                        cy="120"
                        r="30"
                        fill="#151926"
                        stroke={accent}
                        strokeWidth="1.6"
                      />
                      <path
                        d="M280 107 L283.2 116.8 L293 120 L283.2 123.2 L280 133 L276.8 123.2 L267 120 L276.8 116.8 Z"
                        fill={accent}
                      />

                      {[...SOURCE_NODES, ...DEST_NODES].map((n) => {
                        const on = activeNodes[n.key];
                        return (
                          <g
                            key={`node-${n.key}`}
                            className="cb-svg-node"
                            onClick={() => toggleNode(n.key)}
                            opacity={on ? 1 : 0.42}
                          >
                            <rect
                              x={n.x - 46}
                              y={n.y - 18}
                              width="92"
                              height="36"
                              rx="10"
                              fill="#141824"
                              stroke={on ? accent : "rgba(255,255,255,0.16)"}
                              strokeWidth="1.2"
                            />
                            <circle
                              cx={n.x - 30}
                              cy={n.y}
                              r="3"
                              fill={on ? accent : "#475569"}
                            />
                            <text
                              x={n.x + 6}
                              y={n.y + 4}
                              textAnchor="middle"
                              fill="#f8fafc"
                              fontSize="12"
                              fontWeight="600"
                              fontFamily="JetBrains Mono, ui-monospace, monospace"
                            >
                              {copy.nodes[n.key]}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="cb-pill-row">
                      {([...SOURCE_NODES, ...DEST_NODES] as const).map((n) => (
                        <button
                          key={n.key}
                          type="button"
                          className="cb-chip"
                          data-active={activeNodes[n.key]}
                          aria-pressed={activeNodes[n.key]}
                          onClick={() => toggleNode(n.key)}
                        >
                          <span className="cb-chip-dot" aria-hidden="true" />
                          {copy.nodes[n.key]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {card.id === "palette" && (
                  <div className="cb-stage">
                    <div className="cb-cmdk">
                      <div className="cb-cmdk-head">
                        <Search size={14} />
                        <input
                          type="text"
                          className="cb-cmdk-input"
                          role="combobox"
                          aria-expanded="true"
                          aria-controls="cb-cmdk-listbox"
                          aria-activedescendant={
                            clampedActiveIdx >= 0 &&
                            filteredCommands[clampedActiveIdx]
                              ? `cb-opt-${filteredCommands[clampedActiveIdx].id}`
                              : undefined
                          }
                          value={query}
                          placeholder={copy.searchPlaceholder}
                          onChange={(e) => {
                            setQuery(e.target.value);
                            setActiveIdx(0);
                          }}
                          onKeyDown={handlePaletteKeyDown}
                        />
                        <span className="cb-kbd">⌘K</span>
                      </div>

                      <div
                        id="cb-cmdk-listbox"
                        className="cb-cmdk-list"
                        role="listbox"
                      >
                        {groupedCommands.length === 0 ? (
                          <div className="cb-cmdk-empty">{copy.noResults}</div>
                        ) : (
                          groupedCommands.map(({ group, items }) => (
                            <div key={group}>
                              <div className="cb-cmdk-group-lbl">
                                {copy.groups[group]}
                              </div>
                              {items.map(({ item, flatIdx }) => (
                                <button
                                  key={item.id}
                                  id={`cb-opt-${item.id}`}
                                  type="button"
                                  role="option"
                                  aria-selected={flatIdx === clampedActiveIdx}
                                  className="cb-cmdk-row"
                                  data-active={flatIdx === clampedActiveIdx}
                                  onMouseEnter={() => setActiveIdx(flatIdx)}
                                  onClick={() => executeCommand(item)}
                                >
                                  <span className="cb-cmdk-row-left">
                                    <span className="cb-cmdk-icon">
                                      {commandIcon(item.id)}
                                    </span>
                                    <span>{item.label}</span>
                                  </span>
                                  <span className="cb-kbd">{item.shortcut}</span>
                                </button>
                              ))}
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {toast && (
                      <div className="cb-toast" role="status" aria-live="polite">
                        <Check size={12} style={{ color: accent }} />
                        <span>
                          {copy.executedPrefix}: {toast.label}
                        </span>
                        <span className="cb-kbd">{toast.shortcut}</span>
                      </div>
                    )}
                  </div>
                )}

                {card.id === "orbit" && (
                  <div className="cb-stage">
                    <div
                      className="cb-orbit-arena"
                      data-paused={orbitPaused}
                    >
                      <div className="cb-orbit-ring cb-orbit-inner">
                        {INNER_SATS.map((sat) => {
                          const active = selectedSat.id === sat.id;
                          return (
                            <div
                              key={sat.id}
                              className="cb-sat-anchor"
                              style={{
                                transform: `rotate(${sat.angle}deg) translateX(64px) rotate(-${sat.angle}deg)`,
                              }}
                            >
                              <div className="cb-sat-unspin-in">
                                <button
                                  type="button"
                                  className="cb-sat-btn"
                                  data-active={active}
                                  aria-label={copy.satellites[sat.id]}
                                  aria-pressed={active}
                                  onClick={() =>
                                    setSelectedSat({ id: sat.id, ring: "inner" })
                                  }
                                >
                                  {renderSatelliteIcon(sat.id, 14)}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="cb-orbit-ring cb-orbit-outer">
                        {OUTER_SATS.map((sat) => {
                          const active = selectedSat.id === sat.id;
                          return (
                            <div
                              key={sat.id}
                              className="cb-sat-anchor"
                              style={{
                                transform: `rotate(${sat.angle}deg) translateX(107px) rotate(-${sat.angle}deg)`,
                              }}
                            >
                              <div className="cb-sat-unspin-out">
                                <button
                                  type="button"
                                  className="cb-sat-btn"
                                  data-active={active}
                                  aria-label={copy.satellites[sat.id]}
                                  aria-pressed={active}
                                  onClick={() =>
                                    setSelectedSat({ id: sat.id, ring: "outer" })
                                  }
                                >
                                  {renderSatelliteIcon(sat.id, 14)}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="cb-orbit-core" role="status" aria-live="polite">
                        <span className="cb-core-ring-tag">
                          {selectedSat.ring === "inner"
                            ? copy.innerRing
                            : copy.outerRing}
                        </span>
                        <span className="cb-core-name">
                          {copy.satellites[selectedSat.id]}
                        </span>
                      </div>
                    </div>

                    <div className="cb-pill-row">
                      <button
                        type="button"
                        className="cb-chip"
                        data-active={!orbitPaused}
                        aria-pressed={orbitPaused}
                        onClick={() => setOrbitPaused((p) => !p)}
                      >
                        {orbitPaused ? <Play size={11} /> : <Pause size={11} />}
                        {orbitPaused ? copy.resume : copy.pause}
                      </button>
                    </div>
                  </div>
                )}

                {card.id === "prompt" && (
                  <div className="cb-stage">
                    <div className="cb-prompt-wrap">
                      <div className="cb-pill-row">
                        {PRESET_IDS.map((pid) => (
                          <button
                            key={pid}
                            type="button"
                            className="cb-chip"
                            data-active={activePreset === pid}
                            aria-pressed={activePreset === pid}
                            onClick={() => selectPreset(pid)}
                          >
                            {copy.presets[pid].label}
                          </button>
                        ))}
                      </div>

                      <div className="cb-prompt-ring">
                        <div className="cb-prompt-inner">
                          <Sparkles
                            size={14}
                            style={{ color: accent, flexShrink: 0 }}
                          />
                          <input
                            type="text"
                            className="cb-prompt-input"
                            value={promptText}
                            placeholder={copy.promptPlaceholder}
                            onChange={(e) => {
                              setPromptText(e.target.value);
                              if (promptState === "ready") {
                                setPromptState("idle");
                              }
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                handleRunPrompt();
                              }
                            }}
                          />
                          <button
                            type="button"
                            className="cb-send-btn"
                            data-state={promptState}
                            aria-label={
                              promptState === "thinking"
                                ? copy.thinkingLabel
                                : promptState === "ready"
                                  ? copy.readyLabel
                                  : copy.sendLabel
                            }
                            onClick={handleRunPrompt}
                          >
                            {promptState === "idle" && <ArrowUp size={15} />}
                            {promptState === "thinking" && (
                              <>
                                <Loader2 size={13} className="cb-spin-icon" />
                                <span>{copy.thinkingLabel}</span>
                              </>
                            )}
                            {promptState === "ready" && (
                              <>
                                <Check size={13} />
                                <span>{copy.readyLabel}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="cb-output-shell">
                        <button
                          type="button"
                          className="cb-output-toggle"
                          aria-expanded={outputOpen}
                          onClick={() => setOutputOpen((v) => !v)}
                        >
                          <span>
                            {copy.outputToggle} · {copy.presets[lastPreset].label}
                          </span>
                          {outputOpen ? (
                            <ChevronUp size={13} />
                          ) : (
                            <ChevronDown size={13} />
                          )}
                        </button>
                        {outputOpen && (
                          <div className="cb-output-body">
                            {copy.presets[lastPreset].chips.map((tag) => (
                              <span key={tag} className="cb-out-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {isOpen && (
                  <div className="cb-drawer">
                    <pre className="cb-code">
                      <code>{snippet}</code>
                    </pre>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
