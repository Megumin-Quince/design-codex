"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  KINETIC_TYPOGRAPHY_COPY,
  type AccentHex,
  type KineticCardId,
  type SpeedKey,
} from "./copy";

const SPEED_MULT: Record<SpeedKey, number> = {
  slow: 0.6,
  normal: 1,
  fast: 1.6,
};

const SPEED_KEYS: readonly SpeedKey[] = ["slow", "normal", "fast"];
const ACCENTS: readonly AccentHex[] = ["#38BDF8", "#FBBF24", "#CCFF00"];
const FLAP_WORDS = ["READY", "BUILD", "SHIP!", "LIVE!"] as const;
const CIPHER_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+";
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

const ACCENT_GRADIENTS: Record<AccentHex, string> = {
  "#38BDF8": "linear-gradient(108deg, #38bdf8 0%, #818cf8 48%, #ccff00 100%)",
  "#FBBF24": "linear-gradient(108deg, #fbbf24 0%, #fb7185 52%, #fef08a 100%)",
  "#CCFF00": "linear-gradient(108deg, #ccff00 0%, #34d399 48%, #38bdf8 100%)",
};

const ACCENT_GLOW: Record<AccentHex, string> = {
  "#38BDF8": "rgba(56, 189, 248, 0.28)",
  "#FBBF24": "rgba(251, 191, 36, 0.28)",
  "#CCFF00": "rgba(204, 255, 0, 0.24)",
};

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function nextLcg(seed: number): number {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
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
  id: KineticCardId,
  accent: AccentHex,
  speedMult: number
): string {
  const d = (ms: number) => `${Math.round(ms / speedMult)}ms`;
  if (id === "cipher") {
    return `<button class="kt-cipher" type="button" aria-label="DESIGN CODEX">DESIGN CODEX</button>
<style>
  .kt-cipher { font: 700 1.8rem/1 "JetBrains Mono", monospace; letter-spacing: 0.08em; color: #f8fafc; background: transparent; border: 0; cursor: pointer; }
  .kt-cipher .is-scrambled { color: ${accent}; }
</style>
<script>
  const pool = "${CIPHER_POOL}";
  const target = "DESIGN CODEX";
  document.querySelector(".kt-cipher").onclick = (e) => {
    let tick = 0;
    const id = setInterval(() => {
      const locked = Math.floor(tick / 3);
      e.target.innerHTML = [...target].map((ch, i) => {
        if (ch === " " || i < locked) return ch;
        return '<span class="is-scrambled">' + pool[(tick * 7 + i * 13) % pool.length] + '</span>';
      }).join("");
      tick += 1;
      if (locked >= target.length) clearInterval(id);
    }, ${Math.round(44 / speedMult)});
  };
</script>`;
  }
  if (id === "splitFlap") {
    return `<div class="kt-flap-row" aria-label="READY">
  <span class="kt-flap">R</span><span class="kt-flap">E</span><span class="kt-flap">A</span><span class="kt-flap">D</span><span class="kt-flap">Y</span>
</div>
<style>
  .kt-flap-row { display: inline-flex; gap: 8px; }
  .kt-flap { position: relative; display: grid; place-items: center; width: 48px; height: 64px; border-radius: 8px; background: linear-gradient(180deg, #1c202c, #101219); color: ${accent}; font: 700 2rem/1 "JetBrains Mono", monospace; overflow: hidden; }
  .kt-flap::after { content: ""; position: absolute; inset: 50% 0 auto; height: 2px; background: rgba(0,0,0,.78); transform: translateY(-50%); }
</style>`;
  }
  if (id === "wordSlot") {
    return `<h2 class="kt-headline">
  Craft <span class="kt-slot"><span class="kt-word">kinetic</span></span> interfaces
</h2>
<style>
  .kt-headline { font: 800 2rem/1.2 "Inter", sans-serif; color: #f8fafc; display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; }
  .kt-slot { display: inline-flex; overflow: hidden; padding: .15rem .7rem; border-radius: 9999px; background: ${accent}; color: #071018; }
  .kt-word { animation: kt-slide ${d(460)} cubic-bezier(.22, 1.32, .36, 1) both; }
  @keyframes kt-slide { from { transform: translateY(105%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
</style>`;
  }
  return `<div class="kt-torch" style="--tx:50%;--ty:50%">
  <span class="kt-ghost">KINETIC</span>
  <span class="kt-lit" aria-hidden="true">KINETIC</span>
</div>
<style>
  .kt-torch { position: relative; display: inline-grid; place-items: center; font: 900 4rem/1 "Inter", sans-serif; letter-spacing: -.04em; }
  .kt-ghost { color: rgba(248,250,252,.13); }
  .kt-lit { position: absolute; background: ${ACCENT_GRADIENTS[accent]}; -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-mask-image: radial-gradient(circle 110px at var(--tx) var(--ty), #000 0%, transparent 72%); mask-image: radial-gradient(circle 110px at var(--tx) var(--ty), #000 0%, transparent 72%); }
</style>`;
}

export default function KineticTypographyDemo({
  lang = "en",
}: {
  lang?: Locale;
}) {
  const copy = pickLocalized(KINETIC_TYPOGRAPHY_COPY, lang);

  const [speedKey, setSpeedKey] = useState<SpeedKey>("normal");
  const [accent, setAccent] = useState<AccentHex>("#38BDF8");
  const [copiedId, setCopiedId] = useState<KineticCardId | null>(null);
  const [expanded, setExpanded] = useState<
    Partial<Record<KineticCardId, boolean>>
  >({});

  // 01 Cipher Scramble state
  const [cipherPresetIdx, setCipherPresetIdx] = useState(0);
  const targetCipher = copy.cipherPresets[cipherPresetIdx];
  const [cipherDisplay, setCipherDisplay] = useState<{
    text: string;
    locked: number;
    active: boolean;
  }>({
    text: copy.cipherPresets[0],
    locked: copy.cipherPresets[0].length,
    active: false,
  });
  const cipherTimerRef = useRef<number | null>(null);
  const cipherSeedRef = useRef(0x9e3779b9);

  // 02 Solari Split-Flap & Odometer state
  const [flapState, setFlapState] = useState({
    currIdx: 0,
    prevIdx: 0,
    gen: 0,
  });
  const [odoValue, setOdoValue] = useState(2048);

  // 03 Word-Slot Cycler state
  const [slotState, setSlotState] = useState({
    curr: 0,
    prev: 0,
    gen: 0,
  });
  const [slotPlaying, setSlotPlaying] = useState(true);

  // 04 Cursor Torch state
  const torchStageRef = useRef<HTMLDivElement>(null);
  const pointerActiveRef = useRef(false);
  const sweepPhaseRef = useRef(0.4);
  const [torchAuto, setTorchAuto] = useState(true);

  const copyTimerRef = useRef<number | null>(null);
  const speedMult = SPEED_MULT[speedKey];
  const dur = useCallback(
    (ms: number) => `${Math.round(ms / speedMult)}ms`,
    [speedMult]
  );

  const runCipherDecode = useCallback(
    (target: string) => {
      if (cipherTimerRef.current !== null) {
        window.clearInterval(cipherTimerRef.current);
        cipherTimerRef.current = null;
      }
      if (prefersReducedMotion()) {
        setCipherDisplay({
          text: target,
          locked: target.length,
          active: false,
        });
        return;
      }
      let tick = 0;
      const intervalMs = Math.max(22, Math.round(44 / speedMult));
      cipherTimerRef.current = window.setInterval(() => {
        tick += 1;
        const locked = Math.min(target.length, Math.floor(tick / 3));
        let seed = nextLcg(cipherSeedRef.current + tick * 97);
        cipherSeedRef.current = seed;
        let out = "";
        for (let i = 0; i < target.length; i += 1) {
          const ch = target[i];
          if (ch === " " || i < locked) {
            out += ch;
          } else {
            seed = nextLcg(seed + i * 31);
            out += CIPHER_POOL[seed % CIPHER_POOL.length];
          }
        }
        const done = locked >= target.length;
        setCipherDisplay({ text: out, locked, active: !done });
        if (done && cipherTimerRef.current !== null) {
          window.clearInterval(cipherTimerRef.current);
          cipherTimerRef.current = null;
        }
      }, intervalMs);
    },
    [speedMult]
  );

  useEffect(() => {
    return () => {
      if (cipherTimerRef.current !== null) {
        window.clearInterval(cipherTimerRef.current);
      }
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Auto-cycle Word-Slot when playing
  useEffect(() => {
    if (!slotPlaying || prefersReducedMotion()) return;
    const ms = Math.round(2400 / speedMult);
    const id = window.setInterval(() => {
      setSlotState((s) => ({
        prev: s.curr,
        curr: (s.curr + 1) % 4,
        gen: s.gen + 1,
      }));
    }, ms);
    return () => window.clearInterval(id);
  }, [slotPlaying, speedMult]);

  // Smooth auto-sweep torch fallback for touch / idle
  useEffect(() => {
    if (!torchAuto || prefersReducedMotion()) return;
    const stepMs = 34;
    const id = window.setInterval(() => {
      if (pointerActiveRef.current) return;
      const el = torchStageRef.current;
      if (!el) return;
      sweepPhaseRef.current += 0.042 * speedMult;
      const t = sweepPhaseRef.current;
      const x = 50 + Math.sin(t) * 34;
      const y = 50 + Math.sin(t * 2) * 14;
      el.style.setProperty("--tx", `${x.toFixed(1)}%`);
      el.style.setProperty("--ty", `${y.toFixed(1)}%`);
    }, stepMs);
    return () => window.clearInterval(id);
  }, [torchAuto, speedMult]);

  const selectCipherPreset = (idx: number) => {
    setCipherPresetIdx(idx);
    runCipherDecode(copy.cipherPresets[idx]);
  };

  const selectFlapWord = (idx: number) => {
    setFlapState((prev) => ({
      prevIdx: prev.currIdx,
      currIdx: idx,
      gen: prev.gen + 1,
    }));
  };

  const stepSlot = (idx?: number) => {
    setSlotState((s) => ({
      prev: s.curr,
      curr: idx !== undefined ? idx : (s.curr + 1) % 4,
      gen: s.gen + 1,
    }));
  };

  const bumpOdometer = (delta: number) => {
    setOdoValue((prev) => (prev + delta) % 10000);
  };

  const handleReplayAll = () => {
    runCipherDecode(targetCipher);
    setFlapState((prev) => ({
      prevIdx: prev.currIdx,
      currIdx: (prev.currIdx + 1) % FLAP_WORDS.length,
      gen: prev.gen + 1,
    }));
    bumpOdometer(1);
    stepSlot();
    sweepPhaseRef.current = 0;
    setTorchAuto(true);
    pointerActiveRef.current = false;
  };

  const handleTorchPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = torchStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    pointerActiveRef.current = true;
    el.style.setProperty("--tx", `${x.toFixed(1)}%`);
    el.style.setProperty("--ty", `${y.toFixed(1)}%`);
  };

  const handleTorchPointerLeave = () => {
    pointerActiveRef.current = false;
  };

  const handleCopy = (id: KineticCardId) => {
    const code = getCardSnippet(id, accent, speedMult);
    void copyTextFallback(code).then(() => {
      setCopiedId(id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1700);
    });
  };

  const currWord = FLAP_WORDS[flapState.currIdx];
  const prevWord = FLAP_WORDS[flapState.prevIdx];
  const odoDigits = String(odoValue).padStart(4, "0").split("").map(Number);

  const rootStyle = {
    "--kt-accent": accent,
    "--kt-glow": ACCENT_GLOW[accent],
    "--kt-grad": ACCENT_GRADIENTS[accent],
    "--kt-flap-dur": dur(420),
    "--kt-odo-dur": dur(520),
    "--kt-slot-dur": dur(460),
    "--kt-step-delay": `${Math.round(52 / speedMult)}ms`,
  } as CSSProperties;

  return (
    <div className="kt-root" style={rootStyle}>
      <style>{`
        .kt-root {
          min-height: 100vh;
          overflow-x: clip;
          background:
            radial-gradient(50% 38% at 15% 0%, var(--kt-glow), transparent 68%),
            radial-gradient(40% 32% at 88% 8%, rgba(255, 255, 255, 0.04), transparent 70%),
            var(--color-bg, #08090c);
          color: var(--color-text, #f8fafc);
          font-family: var(--font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
        }
        .kt-container {
          max-width: var(--container-max, 1200px);
          margin: 0 auto;
          padding: 0 clamp(1rem, 3vw, 2rem);
        }
        .kt-hero {
          padding: clamp(1.5rem, 3vw, 2.25rem) 0 1rem;
        }
        .kt-title {
          margin: 0;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: clamp(1.75rem, 3.6vw, 2.65rem);
          font-weight: 750;
          letter-spacing: -0.035em;
          line-height: 1.08;
        }
        .kt-bar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(8, 9, 12, 0.84);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.72rem 0;
          margin-bottom: clamp(1.25rem, 2.6vw, 2rem);
        }
        .kt-bar-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem 1.25rem;
        }
        .kt-controls-left,
        .kt-controls-right {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.65rem 1rem;
        }
        .kt-replay-all {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          height: 34px;
          padding: 0 0.9rem;
          border-radius: 9999px;
          border: 1px solid transparent;
          background: var(--kt-accent);
          color: #071018;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          cursor: pointer;
          transition: transform 140ms ease, filter 140ms ease;
        }
        .kt-replay-all:hover {
          filter: brightness(1.08);
        }
        .kt-replay-all:active {
          transform: scale(0.96);
        }
        .kt-group {
          display: inline-flex;
          align-items: center;
          gap: 0.48rem;
        }
        .kt-lbl {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #9ca3af;
        }
        .kt-seg {
          display: inline-flex;
          padding: 2px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.09);
        }
        .kt-seg-btn {
          height: 26px;
          padding: 0 0.7rem;
          border: 0;
          border-radius: 9999px;
          background: transparent;
          color: #9ca3af;
          font-size: 0.74rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 160ms ease, color 160ms ease;
        }
        .kt-seg-btn[data-active="true"] {
          background: rgba(255, 255, 255, 0.14);
          color: #f8fafc;
        }
        .kt-swatch {
          width: 22px;
          height: 22px;
          border-radius: 9999px;
          border: 2px solid transparent;
          padding: 0;
          cursor: pointer;
          transition: transform 150ms ease, box-shadow 150ms ease;
        }
        .kt-swatch[aria-pressed="true"] {
          transform: scale(1.12);
          box-shadow: 0 0 0 2px #08090c, 0 0 0 4px #f8fafc;
        }
        .kt-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(1rem, 2vw, 1.35rem);
          padding-bottom: clamp(2.5rem, 5vw, 4rem);
        }
        @media (max-width: 767px) {
          .kt-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        .kt-card {
          display: flex;
          flex-direction: column;
          min-width: 0;
          border-radius: 18px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.025), rgba(255, 255, 255, 0.01)), #111319;
          border: 1px solid rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }
        .kt-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.85rem 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        }
        .kt-card-head-left {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          min-width: 0;
        }
        .kt-idx {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--kt-accent);
          flex-shrink: 0;
        }
        .kt-card-title {
          margin: 0;
          font-size: 0.88rem;
          font-weight: 650;
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .kt-card-actions {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          flex-shrink: 0;
        }
        .kt-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          height: 28px;
          padding: 0 0.62rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          color: #d1d5db;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
        }
        .kt-action-btn:hover {
          background: rgba(255, 255, 255, 0.09);
          color: #f8fafc;
        }
        .kt-action-btn[data-copied="true"] {
          border-color: var(--kt-accent);
          color: var(--kt-accent);
        }
        .kt-stage {
          position: relative;
          min-height: 268px;
          padding: clamp(1.25rem, 2.4vw, 1.75rem);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          background:
            radial-gradient(60% 55% at 50% 50%, rgba(255, 255, 255, 0.025), transparent 72%),
            #0c0e14;
        }
        .kt-stage-controls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
        }
        .kt-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.32rem;
          height: 28px;
          padding: 0 0.68rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.11);
          background: rgba(255, 255, 255, 0.04);
          color: #cbd5e1;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.7rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
        }
        .kt-chip:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #f8fafc;
        }
        .kt-chip[data-active="true"] {
          background: var(--kt-accent);
          border-color: var(--kt-accent);
          color: #071018;
        }

        /* 01 Cipher Scramble */
        .kt-cipher-btn {
          border: 0;
          background: transparent;
          padding: 0.65rem 0.85rem;
          border-radius: 12px;
          cursor: pointer;
          display: inline-flex;
          flex-wrap: wrap;
          justify-content: center;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: clamp(1.35rem, 3vw, 2.2rem);
          font-weight: 700;
          letter-spacing: 0.08em;
          line-height: 1.2;
          font-variant-numeric: tabular-nums;
          transition: background-color 160ms ease;
          max-width: 100%;
        }
        .kt-cipher-btn:hover {
          background: rgba(255, 255, 255, 0.04);
        }
        .kt-cipher-ch {
          display: inline-block;
          min-width: 0.62em;
          text-align: center;
          color: #f8fafc;
          transition: color 90ms ease;
        }
        .kt-cipher-ch[data-locked="false"] {
          color: var(--kt-accent);
          text-shadow: 0 0 16px var(--kt-glow);
        }
        .kt-cipher-track {
          width: min(260px, 80%);
          height: 3px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }
        .kt-cipher-fill {
          height: 100%;
          border-radius: 9999px;
          background: var(--kt-accent);
          transform-origin: left center;
          transition: transform 90ms linear;
        }

        /* 02 Solari Split-Flap & Odometer */
        .kt-flap-board {
          display: inline-flex;
          align-items: center;
          gap: clamp(5px, 1vw, 9px);
          perspective: 900px;
          max-width: 100%;
        }
        .kt-flap-unit {
          position: relative;
          width: clamp(42px, 8vw, 56px);
          height: clamp(56px, 10vw, 72px);
          border-radius: 8px;
          background: #101219;
          box-shadow: 0 12px 26px -14px rgba(0, 0, 0, 0.92), inset 0 1px 0 rgba(255, 255, 255, 0.08);
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: clamp(1.45rem, 3.2vw, 2.25rem);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          color: var(--kt-accent);
          transform-style: preserve-3d;
        }
        .kt-flap-half {
          position: absolute;
          left: 0;
          right: 0;
          height: 50%;
          overflow: hidden;
          display: flex;
          justify-content: center;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .kt-flap-top {
          top: 0;
          align-items: flex-end;
          border-radius: 8px 8px 0 0;
          background: linear-gradient(180deg, #212533 0%, #171a24 100%);
        }
        .kt-flap-bottom {
          bottom: 0;
          align-items: flex-start;
          border-radius: 0 0 8px 8px;
          background: linear-gradient(180deg, #10131b 0%, #181c27 100%);
        }
        .kt-flap-top > span {
          transform: translateY(50%);
          line-height: 1;
        }
        .kt-flap-bottom > span {
          transform: translateY(-50%);
          line-height: 1;
        }
        .kt-flap-fold-top {
          transform-origin: bottom center;
          animation: kt-fold-top var(--kt-flap-dur) cubic-bezier(0.32, 0.02, 0.64, 0.98) both;
          z-index: 3;
        }
        .kt-flap-fold-bottom {
          transform-origin: top center;
          animation: kt-fold-bottom var(--kt-flap-dur) cubic-bezier(0.22, 0.96, 0.36, 1) both;
          z-index: 4;
        }
        @keyframes kt-fold-top {
          0% { transform: rotateX(0deg); filter: brightness(1); }
          50%, 100% { transform: rotateX(-90deg); filter: brightness(0.45); }
        }
        @keyframes kt-fold-bottom {
          0%, 48% { transform: rotateX(90deg); filter: brightness(0.5); }
          100% { transform: rotateX(0deg); filter: brightness(1); }
        }
        .kt-flap-seam {
          position: absolute;
          left: 0;
          right: 0;
          top: 50%;
          height: 2px;
          margin-top: -1px;
          background: rgba(0, 0, 0, 0.85);
          box-shadow: 0 1px 0 rgba(255, 255, 255, 0.08);
          z-index: 5;
          pointer-events: none;
        }
        .kt-flap-seam::before,
        .kt-flap-seam::after {
          content: "";
          position: absolute;
          top: -2px;
          width: 4px;
          height: 6px;
          border-radius: 1px;
          background: rgba(255, 255, 255, 0.14);
        }
        .kt-flap-seam::before { left: 2px; }
        .kt-flap-seam::after { right: 2px; }

        .kt-odo-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }
        .kt-odo-frame {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          padding: 5px 8px;
          border-radius: 10px;
          background: #141720;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.65);
        }
        .kt-odo-window {
          position: relative;
          width: 24px;
          height: 32px;
          overflow: hidden;
          border-radius: 5px;
          background: linear-gradient(180deg, #0b0d12 0%, #191d28 50%, #0b0d12 100%);
        }
        .kt-odo-strip {
          display: flex;
          flex-direction: column;
          transition: transform var(--kt-odo-dur) cubic-bezier(0.22, 1.32, 0.36, 1);
          will-change: transform;
        }
        .kt-odo-digit {
          height: 32px;
          display: grid;
          place-items: center;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 1.05rem;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          color: #f8fafc;
        }

        /* 03 Spring Word-Slot Cycler */
        .kt-headline {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: clamp(1.45rem, 3.1vw, 2.2rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.15;
          text-align: center;
        }
        .kt-slot-pill {
          position: relative;
          display: inline-grid;
          place-items: center;
          overflow: hidden;
          height: 1.48em;
          padding: 0 0.65em;
          border-radius: 9999px;
          background: var(--kt-accent);
          color: #071018;
          box-shadow: 0 0 28px -8px var(--kt-glow);
          cursor: pointer;
          border: 0;
          font: inherit;
          transition: box-shadow 220ms ease;
        }
        .kt-slot-word-in {
          grid-area: 1 / 1;
          white-space: nowrap;
          animation: kt-slot-in var(--kt-slot-dur) cubic-bezier(0.22, 1.32, 0.36, 1) both;
        }
        .kt-slot-word-out {
          grid-area: 1 / 1;
          white-space: nowrap;
          animation: kt-slot-out var(--kt-slot-dur) cubic-bezier(0.4, 0, 0.2, 1) both;
        }
        @keyframes kt-slot-in {
          0% { transform: translateY(115%); opacity: 0; }
          100% { transform: translateY(0%); opacity: 1; }
        }
        @keyframes kt-slot-out {
          0% { transform: translateY(0%); opacity: 1; }
          100% { transform: translateY(-115%); opacity: 0; }
        }
        .kt-dot {
          width: 7px;
          height: 7px;
          padding: 0;
          border: 0;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.2);
          cursor: pointer;
          transition: transform 180ms ease, background-color 180ms ease, width 180ms ease;
        }
        .kt-dot[data-active="true"] {
          width: 20px;
          background: var(--kt-accent);
        }

        /* 04 Cursor Torch Chromatic Text */
        .kt-torch-stage {
          --tx: 50%;
          --ty: 50%;
          position: relative;
          width: 100%;
          min-height: 200px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          background-image:
            radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
          background-size: 20px 20px;
          background-color: #080a0f;
          display: grid;
          place-items: center;
          overflow: hidden;
          cursor: crosshair;
          touch-action: none;
        }
        .kt-torch-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle 150px at var(--tx) var(--ty), var(--kt-glow), transparent 70%);
          pointer-events: none;
        }
        .kt-torch-word {
          position: relative;
          display: inline-grid;
          place-items: center;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: clamp(2.6rem, 6.2vw, 4.4rem);
          font-weight: 900;
          letter-spacing: -0.045em;
          line-height: 1;
          user-select: none;
          padding: 1rem;
        }
        .kt-torch-ghost {
          grid-area: 1 / 1;
          color: rgba(248, 250, 252, 0.1);
          -webkit-text-stroke: 1px rgba(248, 250, 252, 0.16);
        }
        .kt-torch-lit {
          grid-area: 1 / 1;
          background: var(--kt-grad);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-mask-image: radial-gradient(circle 120px at var(--tx) var(--ty), #000 0%, rgba(0, 0, 0, 0.9) 38%, transparent 74%);
          mask-image: radial-gradient(circle 120px at var(--tx) var(--ty), #000 0%, rgba(0, 0, 0, 0.9) 38%, transparent 74%);
          filter: drop-shadow(0 0 18px var(--kt-glow));
        }

        /* Code Drawer */
        .kt-drawer {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: #07080b;
          padding: 0.9rem 1rem;
          overflow-x: auto;
        }
        .kt-code {
          margin: 0;
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          font-size: 0.72rem;
          line-height: 1.55;
          color: #cbd5e1;
          white-space: pre;
        }

        @media (max-width: 480px) {
          .kt-card-head {
            padding: 0.75rem 0.85rem;
          }
          .kt-card-title {
            font-size: 0.82rem;
          }
          .kt-action-text {
            display: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .kt-flap-fold-top,
          .kt-flap-fold-bottom,
          .kt-slot-word-in,
          .kt-slot-word-out {
            animation: none !important;
          }
          .kt-odo-strip {
            transition: none !important;
          }
        }
      `}</style>

      <header className="kt-container kt-hero">
        <h1 className="kt-title">{copy.title}</h1>
      </header>

      <section className="kt-bar" aria-label={copy.controlsAria}>
        <div className="kt-container kt-bar-inner">
          <div className="kt-controls-left">
            <button
              type="button"
              className="kt-replay-all"
              onClick={handleReplayAll}
            >
              <RotateCcw size={13} />
              {copy.replayAll}
            </button>

            <div className="kt-group">
              <span className="kt-lbl">{copy.speedLabel}</span>
              <div className="kt-seg" role="group" aria-label={copy.speedLabel}>
                {SPEED_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className="kt-seg-btn"
                    data-active={speedKey === key}
                    aria-pressed={speedKey === key}
                    onClick={() => setSpeedKey(key)}
                  >
                    {copy.speeds[key]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className="kt-controls-right kt-group"
            role="group"
            aria-label={copy.accentLabel}
          >
            <span className="kt-lbl">{copy.accentLabel}</span>
            {ACCENTS.map((hex) => (
              <button
                key={hex}
                type="button"
                className="kt-swatch"
                style={{ background: hex }}
                aria-label={`${copy.accentNames[hex]} ${hex}`}
                aria-pressed={accent === hex}
                onClick={() => setAccent(hex)}
              />
            ))}
          </div>
        </div>
      </section>

      <main className="kt-container">
        <div className="kt-grid">
          {copy.cards.map((card) => {
            const isCopied = copiedId === card.id;
            const isOpen = Boolean(expanded[card.id]);
            const snippet = getCardSnippet(card.id, accent, speedMult);

            return (
              <article key={card.id} className="kt-card">
                <div className="kt-card-head">
                  <div className="kt-card-head-left">
                    <span className="kt-idx">{card.index}</span>
                    <h2 className="kt-card-title">{card.title}</h2>
                  </div>
                  <div className="kt-card-actions">
                    <button
                      type="button"
                      className="kt-action-btn"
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
                      <span className="kt-action-text">
                        {isOpen ? copy.hideCode : copy.showCode}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="kt-action-btn"
                      data-copied={isCopied}
                      aria-label={isCopied ? copy.copied : copy.copyCode}
                      onClick={() => handleCopy(card.id)}
                    >
                      {isCopied ? <Check size={13} /> : <Copy size={13} />}
                      <span className="kt-action-text">
                        {isCopied ? copy.copied : copy.copyCode}
                      </span>
                    </button>
                  </div>
                </div>

                {card.id === "cipher" && (
                  <div className="kt-stage">
                    <button
                      type="button"
                      className="kt-cipher-btn"
                      aria-label={targetCipher}
                      onMouseEnter={() => runCipherDecode(targetCipher)}
                      onClick={() => runCipherDecode(targetCipher)}
                    >
                      {Array.from(
                        cipherDisplay.text.padEnd(targetCipher.length, " ")
                      ).map((ch, idx) => (
                        <span
                          key={idx}
                          className="kt-cipher-ch"
                          data-locked={
                            !cipherDisplay.active ||
                            idx < cipherDisplay.locked ||
                            ch === " "
                          }
                          aria-hidden="true"
                        >
                          {ch === " " ? "\u00A0" : ch}
                        </span>
                      ))}
                    </button>

                    <div className="kt-cipher-track" aria-hidden="true">
                      <div
                        className="kt-cipher-fill"
                        style={{
                          transform: `scaleX(${
                            cipherDisplay.active
                              ? Math.min(
                                  1,
                                  cipherDisplay.locked /
                                    Math.max(1, targetCipher.length)
                                )
                              : 1
                          })`,
                        }}
                      />
                    </div>

                    <div className="kt-stage-controls">
                      {copy.cipherPresets.map((preset, idx) => (
                        <button
                          key={preset}
                          type="button"
                          className="kt-chip"
                          data-active={cipherPresetIdx === idx}
                          onClick={() => selectCipherPreset(idx)}
                        >
                          {preset.split(" ")[0]}
                        </button>
                      ))}
                      <button
                        type="button"
                        className="kt-chip"
                        onClick={() => runCipherDecode(targetCipher)}
                      >
                        <RotateCcw size={11} />
                        {copy.replay}
                      </button>
                    </div>
                  </div>
                )}

                {card.id === "splitFlap" && (
                  <div className="kt-stage">
                    <div
                      className="kt-flap-board"
                      role="status"
                      aria-live="polite"
                      aria-label={currWord}
                    >
                      {Array.from(currWord).map((char, idx) => {
                        const prevChar = prevWord[idx] ?? char;
                        const changed =
                          flapState.gen > 0 && prevChar !== char;
                        const delayStyle = {
                          animationDelay: `calc(${idx} * var(--kt-step-delay))`,
                        } as CSSProperties;
                        return (
                          <div key={idx} className="kt-flap-unit">
                            <div className="kt-flap-half kt-flap-top">
                              <span>{char}</span>
                            </div>
                            <div className="kt-flap-half kt-flap-bottom">
                              <span>{changed ? prevChar : char}</span>
                            </div>
                            {changed && (
                              <div
                                key={`top-${flapState.gen}-${idx}`}
                                className="kt-flap-half kt-flap-top kt-flap-fold-top"
                                style={delayStyle}
                                aria-hidden="true"
                              >
                                <span>{prevChar}</span>
                              </div>
                            )}
                            {changed && (
                              <div
                                key={`bot-${flapState.gen}-${idx}`}
                                className="kt-flap-half kt-flap-bottom kt-flap-fold-bottom"
                                style={delayStyle}
                                aria-hidden="true"
                              >
                                <span>{char}</span>
                              </div>
                            )}
                            <span className="kt-flap-seam" aria-hidden="true" />
                          </div>
                        );
                      })}
                    </div>

                    <div className="kt-stage-controls">
                      {FLAP_WORDS.map((word, idx) => (
                        <button
                          key={word}
                          type="button"
                          className="kt-chip"
                          data-active={flapState.currIdx === idx}
                          onClick={() => selectFlapWord(idx)}
                        >
                          {word}
                        </button>
                      ))}
                    </div>

                    <div className="kt-odo-row">
                      <div
                        className="kt-odo-frame"
                        aria-label={String(odoValue).padStart(4, "0")}
                      >
                        {odoDigits.map((digit, pos) => (
                          <div key={pos} className="kt-odo-window" aria-hidden="true">
                            <div
                              className="kt-odo-strip"
                              style={{
                                transform: `translateY(-${digit * 10}%)`,
                              }}
                            >
                              {DIGITS.map((d) => (
                                <span key={d} className="kt-odo-digit">
                                  {d}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="kt-stage-controls">
                        <button
                          type="button"
                          className="kt-chip"
                          onClick={() => bumpOdometer(1)}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          className="kt-chip"
                          onClick={() => bumpOdometer(128)}
                        >
                          +128
                        </button>
                        <button
                          type="button"
                          className="kt-chip"
                          onClick={() => setOdoValue(0)}
                        >
                          {copy.reset}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {card.id === "wordSlot" && (
                  <div className="kt-stage">
                    <div className="kt-headline">
                      <span>{copy.slotPrefix}</span>
                      <button
                        type="button"
                        className="kt-slot-pill"
                        aria-label={`${copy.slotWords[slotState.curr]} — ${copy.next}`}
                        onClick={() => stepSlot()}
                      >
                        {slotState.gen > 0 && (
                          <span
                            key={`out-${slotState.gen}`}
                            className="kt-slot-word-out"
                            aria-hidden="true"
                          >
                            {copy.slotWords[slotState.prev]}
                          </span>
                        )}
                        <span
                          key={`in-${slotState.gen}`}
                          className="kt-slot-word-in"
                        >
                          {copy.slotWords[slotState.curr]}
                        </span>
                      </button>
                      <span>{copy.slotSuffix}</span>
                    </div>

                    <div className="kt-stage-controls">
                      <button
                        type="button"
                        className="kt-chip"
                        data-active={slotPlaying}
                        aria-pressed={slotPlaying}
                        onClick={() => setSlotPlaying((p) => !p)}
                      >
                        {slotPlaying ? <Pause size={11} /> : <Play size={11} />}
                        {slotPlaying ? copy.pause : copy.play}
                      </button>
                      <button
                        type="button"
                        className="kt-chip"
                        onClick={() => stepSlot()}
                      >
                        <SkipForward size={11} />
                        {copy.next}
                      </button>
                      <div
                        className="kt-group"
                        style={{ marginLeft: "0.35rem" }}
                      >
                        {copy.slotWords.map((word, idx) => (
                          <button
                            key={word}
                            type="button"
                            className="kt-dot"
                            data-active={slotState.curr === idx}
                            aria-label={word}
                            aria-pressed={slotState.curr === idx}
                            onClick={() => stepSlot(idx)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {card.id === "torch" && (
                  <div className="kt-stage">
                    <div
                      ref={torchStageRef}
                      className="kt-torch-stage"
                      onPointerMove={handleTorchPointerMove}
                      onPointerLeave={handleTorchPointerLeave}
                      role="img"
                      aria-label={copy.torchWord}
                    >
                      <div className="kt-torch-glow" aria-hidden="true" />
                      <div className="kt-torch-word">
                        <span className="kt-torch-ghost" aria-hidden="true">
                          {copy.torchWord}
                        </span>
                        <span className="kt-torch-lit">{copy.torchWord}</span>
                      </div>
                    </div>

                    <div className="kt-stage-controls">
                      <button
                        type="button"
                        className="kt-chip"
                        data-active={torchAuto}
                        aria-pressed={torchAuto}
                        onClick={() => setTorchAuto((v) => !v)}
                      >
                        <Sparkles size={11} />
                        {copy.autoSweep}
                      </button>
                    </div>
                  </div>
                )}

                {isOpen && (
                  <div className="kt-drawer">
                    <pre className="kt-code">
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
