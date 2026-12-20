"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Loader2,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { TACTILE_COPY } from "./copy";

type ControlId =
  | "asyncSubmit"
  | "liquidGlass"
  | "copyMorph"
  | "pressHold"
  | "keycap"
  | "holoCta";

const SAMPLE_TOKEN = "--ease-spring: cubic-bezier(0.34, 1.38, 0.64, 1);";
const HOLD_MS = 1100;

const CONTROL_SNIPPETS: Record<ControlId, string> = {
  asyncSubmit: `<!-- Async Submit Button (Idle -> Pending -> Success) -->
<button class="tc-async" type="button" aria-busy="false">
  <span class="tc-async-label">Publish release</span>
</button>
<style>
  .tc-async { min-width: 176px; height: 44px; padding: 0 1.25rem; display: inline-flex; align-items: center; justify-content: center; gap: .5rem; border: 0; border-radius: 9999px; background: var(--color-text, #111); color: #fff; font-weight: 650; font-size: .88rem; cursor: pointer; transition: background 220ms ease, transform 140ms ease; }
  .tc-async:active { transform: scale(.97); }
  .tc-async[data-state="success"] { background: var(--color-success, #10b981); }
  .tc-async[aria-busy="true"] { opacity: .88; cursor: progress; }
</style>`,
  liquidGlass: `<!-- Liquid Glass Segmented Control -->
<div class="tc-seg" role="tablist" data-active="0">
  <span class="tc-thumb" aria-hidden="true"></span>
  <button role="tab" aria-selected="true">Design</button>
  <button role="tab" aria-selected="false">Motion</button>
  <button role="tab" aria-selected="false">Code</button>
</div>
<style>
  .tc-seg { position: relative; display: inline-grid; grid-template-columns: repeat(3, 88px); padding: 4px; border-radius: 9999px; background: var(--color-glass-track, rgba(17,17,17,.06)); backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,.8); }
  .tc-thumb { position: absolute; top: 4px; left: 4px; width: 88px; height: calc(100% - 8px); border-radius: 9999px; background: var(--color-glass-thumb, rgba(255,255,255,.92)); box-shadow: var(--shadow-glass-thumb); transition: transform 320ms var(--ease-spring, cubic-bezier(.34,1.38,.64,1)); }
  .tc-seg[data-active="1"] .tc-thumb { transform: translateX(88px); }
  .tc-seg[data-active="2"] .tc-thumb { transform: translateX(176px); }
  .tc-seg button { position: relative; z-index: 1; border: 0; background: transparent; padding: .48rem 0; font-size: .8rem; font-weight: 650; cursor: pointer; }
</style>`,
  copyMorph: `<!-- One-Click Copy Morph Button -->
<button class="tc-copy" type="button">Copy token</button>
<style>
  .tc-copy { display: inline-flex; align-items: center; gap: .4rem; height: 38px; padding: 0 .9rem; border-radius: 9999px; border: 1px solid var(--color-border-strong, #d4d4cc); background: #fff; color: var(--color-text, #111); font-weight: 600; cursor: pointer; transition: all 180ms var(--ease-out, cubic-bezier(.22,1,.36,1)); }
  .tc-copy[data-copied="true"] { background: var(--color-success-soft, #ecfdf5); border-color: var(--color-success, #10b981); color: var(--color-success-ink, #047857); transform: scale(1.03); }
</style>`,
  pressHold: `<!-- Press-and-Hold Destructive Confirm -->
<button class="tc-hold" type="button" style="--hold:0">
  <span class="tc-hold-fill" aria-hidden="true"></span>
  <span class="tc-hold-text">Hold to purge cache</span>
</button>
<style>
  .tc-hold { position: relative; overflow: hidden; height: 46px; padding: 0 1.25rem; border-radius: 12px; border: 1.5px solid #fca5a5; background: var(--color-danger-soft, #fef2f2); color: var(--color-danger, #dc2626); font-weight: 650; cursor: pointer; user-select: none; }
  .tc-hold-fill { position: absolute; inset: 0; background: var(--color-danger, #dc2626); transform-origin: left center; transform: scaleX(var(--hold, 0)); transition: transform 180ms ease; }
  .tc-hold-text { position: relative; z-index: 1; }
  .tc-hold[data-confirmed="true"] { border-color: var(--color-success, #10b981); background: var(--color-success, #10b981); color: #fff; }
</style>`,
  keycap: `<!-- Swiss Neo-Brutalist Hard-Press Keycap -->
<button class="tc-keycap" type="button">
  <span>Run Deploy</span>
  <kbd>↵</kbd>
</button>
<style>
  .tc-keycap { display: inline-flex; align-items: center; gap: .6rem; padding: .7rem 1.2rem; font-weight: 700; color: var(--color-text, #111); background: var(--color-yellow, #ffd43b); border: 2px solid var(--color-text, #111); border-radius: var(--radius-keycap, 8px); box-shadow: var(--shadow-keycap, 4px 4px 0 #111); cursor: pointer; transition: transform 80ms ease-out, box-shadow 80ms ease-out; }
  .tc-keycap:active { transform: translate(2px, 2px); box-shadow: var(--shadow-keycap-active, 2px 2px 0 #111); }
  .tc-keycap kbd { font-family: var(--font-mono, monospace); padding: .08rem .35rem; background: #fff; border: 1.5px solid #111; border-radius: 5px; font-size: .74rem; }
</style>`,
  holoCta: `<!-- Holographic Sheen Primary CTA -->
<button class="tc-holo" type="button">
  <span>Explore specification</span>
  <span class="tc-arrow" aria-hidden="true">→</span>
</button>
<style>
  .tc-holo { position: relative; overflow: hidden; display: inline-flex; align-items: center; gap: .55rem; padding: .8rem 1.35rem; border: 0; border-radius: 9999px; background: var(--color-accent, #0066ff); color: #fff; font-weight: 650; cursor: pointer; }
  .tc-holo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 22%, rgba(255,255,255,.42) 45%, rgba(167,243,208,.28) 54%, transparent 72%); transform: translateX(-120%); transition: transform 680ms var(--ease-out, cubic-bezier(.22,1,.36,1)); }
  .tc-holo:hover::after { transform: translateX(120%); }
  .tc-arrow { transition: transform 200ms var(--ease-out, cubic-bezier(.22,1,.36,1)); }
  .tc-holo:hover .tc-arrow { transform: translateX(4px); }
</style>`,
};

function writeClipboard(text: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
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

export default function TactileControlsDemo({ lang = "en" }: { lang?: Locale }) {
  const copy = pickLocalized(TACTILE_COPY, lang);

  const [interactionCount, setInteractionCount] = useState(0);
  const [srNotice, setSrNotice] = useState("");
  const [copiedCard, setCopiedCard] = useState<ControlId | null>(null);

  // 1. Async Submit
  const [submitState, setSubmitState] = useState<"idle" | "pending" | "success">("idle");
  // 2. Liquid Glass Segment & Toggles
  const [activeSegment, setActiveSegment] = useState(0);
  const [toggleA, setToggleA] = useState(true);
  const [toggleB, setToggleB] = useState(false);
  // 3. Copy Morph
  const [tokenCopied, setTokenCopied] = useState(false);
  // 4. Press-and-Hold Confirm
  const [holdProgress, setHoldProgress] = useState(0);
  const [holdStatus, setHoldStatus] = useState<"idle" | "holding" | "confirmed" | "early">("idle");
  // 5. Keycap press counter
  const [keycapPresses, setKeycapPresses] = useState(0);
  // 6. Holographic CTA feedback & cursor angle
  const [holoFlash, setHoloFlash] = useState<"a" | "b" | null>(null);
  const [holoPos, setHoloPos] = useState({ x: 50, y: 50 });

  const timersRef = useRef<number[]>([]);
  const copyCardTimerRef = useRef<number | null>(null);
  const holdRafRef = useRef<number | null>(null);
  const holdStartRef = useRef<number>(0);

  const clearHoldRaf = () => {
    if (holdRafRef.current !== null) {
      cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) window.clearTimeout(id);
      if (copyCardTimerRef.current !== null) window.clearTimeout(copyCardTimerRef.current);
      clearHoldRaf();
    };
  }, []);

  const bump = () => setInteractionCount((c) => c + 1);

  const handleResetAll = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
    clearHoldRaf();
    setSubmitState("idle");
    setActiveSegment(0);
    setToggleA(true);
    setToggleB(false);
    setTokenCopied(false);
    setHoldProgress(0);
    setHoldStatus("idle");
    setKeycapPresses(0);
    setHoloFlash(null);
    setInteractionCount(0);
    setSrNotice(copy.resetDoneSr);
  };

  const handleCopySnippet = (id: ControlId) => {
    void writeClipboard(CONTROL_SNIPPETS[id]);
    setCopiedCard(id);
    if (copyCardTimerRef.current !== null) window.clearTimeout(copyCardTimerRef.current);
    copyCardTimerRef.current = window.setTimeout(() => {
      setCopiedCard((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  // 1. Async Submit
  const handleAsyncSubmit = () => {
    if (submitState !== "idle") return;
    bump();
    setSubmitState("pending");
    const t1 = window.setTimeout(() => {
      setSubmitState("success");
      setSrNotice(copy.controls.asyncSubmit.success);
      const t2 = window.setTimeout(() => {
        setSubmitState("idle");
      }, 2600);
      timersRef.current.push(t2);
    }, 1300);
    timersRef.current.push(t1);
  };

  // 3. Copy Morph
  const handleCopyToken = () => {
    bump();
    void writeClipboard(SAMPLE_TOKEN);
    setTokenCopied(true);
    setSrNotice(copy.controls.copyMorph.buttonCopied);
    const t = window.setTimeout(() => {
      setTokenCopied(false);
    }, 2200);
    timersRef.current.push(t);
  };

  // 4. Press-and-Hold
  const startHold = () => {
    if (holdStatus === "confirmed" || holdStatus === "holding") return;
    bump();
    clearHoldRaf();
    setHoldStatus("holding");
    holdStartRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - holdStartRef.current;
      const ratio = Math.min(1, elapsed / HOLD_MS);
      setHoldProgress(ratio);
      if (ratio >= 1) {
        holdRafRef.current = null;
        setHoldStatus("confirmed");
        setSrNotice(copy.controls.pressHold.confirmed);
        return;
      }
      holdRafRef.current = requestAnimationFrame(tick);
    };
    holdRafRef.current = requestAnimationFrame(tick);
  };

  const endHold = () => {
    if (holdStatus !== "holding") return;
    clearHoldRaf();
    setHoldProgress(0);
    setHoldStatus("early");
    setSrNotice(copy.controls.pressHold.releasedEarly);
    const t = window.setTimeout(() => {
      setHoldStatus((prev) => (prev === "early" ? "idle" : prev));
    }, 1600);
    timersRef.current.push(t);
  };

  const handleHoldKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.repeat) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      startHold();
    }
  };

  const handleHoldKeyUp = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      endHold();
    }
  };

  // 6. Holographic Pointer
  const handleHoloMove = (e: PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    setHoloPos({ x, y });
  };

  const triggerHolo = (which: "a" | "b") => {
    bump();
    setHoloFlash(which);
    setSrNotice(copy.controls.holoCta.clickedToast);
    const t = window.setTimeout(() => {
      setHoloFlash((prev) => (prev === which ? null : prev));
    }, 1600);
    timersRef.current.push(t);
  };

  const renderCopyBtn = (id: ControlId, label: string) => {
    const isCopied = copiedCard === id;
    return (
      <button
        type="button"
        onClick={() => handleCopySnippet(id)}
        className={`tck-copy-btn${isCopied ? " is-copied" : ""}`}
        aria-label={`${copy.copyAriaPrefix} ${label}`}
      >
        {isCopied ? <Check size={13} strokeWidth={2.4} /> : <Copy size={13} strokeWidth={2} />}
        <span>{isCopied ? copy.copied : copy.copyCode}</span>
      </button>
    );
  };

  return (
    <div className="tck-root" style={{ overflowX: "clip" }}>
      <style>{`
        .tck-root {
          min-height: 100vh;
          background: var(--color-bg, #fcfcfa);
          color: var(--color-text, #111111);
          font-family: var(--font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
          padding-bottom: 5rem;
        }
        .tck-sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
        }
        .tck-sticky-bar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(252, 252, 250, 0.88);
          backdrop-filter: blur(14px) saturate(160%);
          -webkit-backdrop-filter: blur(14px) saturate(160%);
          border-bottom: 1px solid var(--color-border, #e4e4df);
        }
        .tck-sticky-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0.72rem 1rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .tck-lab-meta {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }
        .tck-lab-badge {
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--color-text, #111111);
        }
        .tck-count-pill {
          font-family: var(--font-mono, monospace);
          font-variant-numeric: tabular-nums;
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--color-accent, #0066ff);
          background: var(--color-accent-soft, #eff6ff);
          border: 1px solid #bfdbfe;
          padding: 0.16rem 0.55rem;
          border-radius: 9999px;
        }
        .tck-reset-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.42rem;
          border: 1.5px solid var(--color-text, #111111);
          background: #ffffff;
          color: var(--color-text, #111111);
          font-size: 0.78rem;
          font-weight: 650;
          padding: 0.4rem 0.85rem;
          border-radius: 9999px;
          cursor: pointer;
          transition: background 140ms ease, transform 120ms ease;
        }
        .tck-reset-btn:hover { background: var(--color-yellow, #ffd43b); }
        .tck-reset-btn:active { transform: scale(0.97); }
        .tck-reset-btn:focus-visible,
        .tck-root button:focus-visible {
          outline: 2px solid var(--color-accent, #0066ff);
          outline-offset: 3px;
        }

        .tck-container {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        .tck-hero {
          padding: 2.75rem 0 2.1rem;
          display: grid;
          gap: 0.7rem;
          border-bottom: 1px solid var(--color-border, #e4e4df);
          margin-bottom: 1.75rem;
        }
        .tck-eyebrow {
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: var(--color-accent, #0066ff);
        }
        .tck-hero h1 {
          margin: 0;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: clamp(1.75rem, 3.6vw, 2.75rem);
          letter-spacing: -0.03em;
          line-height: 1.08;
          font-weight: 700;
        }
        .tck-hero p {
          margin: 0;
          max-width: 66ch;
          color: var(--color-text-muted, #52525b);
          line-height: 1.6;
          font-size: 0.96875rem;
        }

        .tck-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25rem;
        }
        .tck-card {
          background: var(--color-surface, #ffffff);
          border: 1px solid var(--color-border, #e4e4df);
          border-radius: var(--radius-card, 18px);
          box-shadow: var(--shadow-card);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .tck-card-head {
          padding: 1rem 1.15rem;
          border-bottom: 1px solid var(--color-border, #e4e4df);
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.65rem;
          background: #fafaf7;
        }
        .tck-head-left {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          min-width: 0;
          flex: 1;
        }
        .tck-index {
          font-family: var(--font-mono, monospace);
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--color-text, #111111);
          background: var(--color-yellow, #ffd43b);
          border: 1.5px solid var(--color-text, #111111);
          border-radius: 7px;
          padding: 0.14rem 0.42rem;
          flex-shrink: 0;
        }
        .tck-card-title {
          margin: 0;
          font-size: 0.96rem;
          font-weight: 700;
          letter-spacing: -0.015em;
        }
        .tck-card-sub {
          margin: 0.2rem 0 0;
          font-size: 0.79rem;
          line-height: 1.45;
          color: var(--color-text-muted, #52525b);
        }
        .tck-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.36rem 0.7rem;
          font-size: 0.73rem;
          font-weight: 600;
          border-radius: 9999px;
          border: 1px solid var(--color-border-strong, #d4d4cc);
          background: #ffffff;
          color: var(--color-text, #111111);
          cursor: pointer;
          white-space: nowrap;
          transition: all 160ms ease;
        }
        .tck-copy-btn:hover {
          border-color: var(--color-accent, #0066ff);
          color: var(--color-accent, #0066ff);
        }
        .tck-copy-btn.is-copied {
          background: var(--color-success-soft, #ecfdf5);
          border-color: var(--color-success, #10b981);
          color: var(--color-success-ink, #047857);
        }
        .tck-stage {
          flex: 1;
          min-height: 184px;
          padding: 1.75rem 1.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          background: #ffffff;
        }
        .tck-stage.is-sky {
          background:
            radial-gradient(50% 70% at 15% 20%, rgba(56, 189, 248, 0.34), transparent 70%),
            radial-gradient(45% 70% at 88% 82%, rgba(99, 102, 241, 0.28), transparent 70%),
            #eef5ff;
        }
        .tck-stage-foot {
          padding: 0.6rem 1.15rem;
          border-top: 1px solid var(--color-border, #e4e4df);
          background: #fcfcfa;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.4rem;
          font-size: 0.72rem;
          color: var(--color-text-subtle, #71717a);
        }
        .tck-spec {
          font-family: var(--font-mono, monospace);
          font-size: 0.68rem;
          color: var(--color-text-muted, #52525b);
        }

        /* 01: Async Submit */
        .tck-async-btn {
          min-width: 196px;
          height: 48px;
          padding: 0 1.4rem;
          border: 0;
          border-radius: 9999px;
          background: var(--color-text, #111111);
          color: #ffffff;
          font-size: 0.9rem;
          font-weight: 650;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          cursor: pointer;
          box-shadow: 0 10px 24px -12px rgba(17, 17, 17, 0.42);
          transition: background 240ms var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
            transform 140ms var(--ease-spring, cubic-bezier(0.34, 1.38, 0.64, 1)),
            box-shadow 240ms ease;
        }
        .tck-async-btn:hover { transform: translateY(-1px); }
        .tck-async-btn:active { transform: scale(0.97); }
        .tck-async-btn.is-pending {
          background: #27272a;
          cursor: progress;
        }
        .tck-async-btn.is-success {
          background: var(--color-success, #10b981);
          box-shadow: 0 10px 24px -12px rgba(16, 185, 129, 0.55);
        }
        @keyframes tck-spin { to { transform: rotate(360deg); } }
        .tck-spin { animation: tck-spin 800ms linear infinite; }

        /* 02: Liquid Glass Segment + Toggle */
        .tck-seg {
          position: relative;
          display: inline-grid;
          grid-template-columns: repeat(3, 86px);
          padding: 4px;
          border-radius: 9999px;
          background: rgba(17, 17, 17, 0.065);
          backdrop-filter: blur(18px) saturate(180%);
          -webkit-backdrop-filter: blur(18px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.85);
          box-shadow: inset 0 1px 2px rgba(17, 17, 17, 0.08);
        }
        .tck-seg-thumb {
          position: absolute;
          top: 4px;
          left: 4px;
          width: 86px;
          height: calc(100% - 8px);
          border-radius: 9999px;
          background: var(--color-glass-thumb, rgba(255, 255, 255, 0.94));
          box-shadow: var(--shadow-glass-thumb);
          transition: transform 320ms var(--ease-spring, cubic-bezier(0.34, 1.38, 0.64, 1));
          pointer-events: none;
        }
        .tck-seg-btn {
          position: relative;
          z-index: 1;
          border: 0;
          background: transparent;
          color: #475569;
          font-size: 0.8rem;
          font-weight: 650;
          padding: 0.5rem 0;
          border-radius: 9999px;
          cursor: pointer;
          transition: color 180ms ease;
        }
        .tck-seg-btn.is-active { color: #0f172a; }
        .tck-toggles-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.25rem;
          width: 100%;
        }
        .tck-toggle-wrap {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.82rem;
          font-weight: 600;
          color: #1e293b;
        }
        .tck-switch {
          position: relative;
          width: 50px;
          height: 28px;
          padding: 3px;
          border-radius: 9999px;
          border: 1px solid rgba(17, 17, 17, 0.08);
          background: rgba(17, 17, 17, 0.14);
          cursor: pointer;
          transition: background 240ms var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
        }
        .tck-switch.is-on {
          background: var(--color-accent, #0066ff);
          border-color: transparent;
        }
        .tck-switch-thumb {
          display: block;
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          background: #ffffff;
          box-shadow: 0 2px 6px rgba(17, 17, 17, 0.22);
          transition: transform 300ms var(--ease-spring, cubic-bezier(0.34, 1.38, 0.64, 1)),
            width 120ms ease;
        }
        .tck-switch:active .tck-switch-thumb { width: 25px; }
        .tck-switch.is-on .tck-switch-thumb { transform: translateX(22px); }
        .tck-switch.is-on:active .tck-switch-thumb { transform: translateX(17px); }

        /* 03: Copy Morph */
        .tck-token-box {
          width: 100%;
          max-width: 440px;
          padding: 0.5rem 0.5rem 0.5rem 0.85rem;
          border-radius: 14px;
          background: var(--color-surface-muted, #f4f4f1);
          border: 1px solid var(--color-border-strong, #d4d4cc);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .tck-token-code {
          font-family: var(--font-mono, monospace);
          font-size: 0.73rem;
          color: #18181b;
          word-break: break-all;
          flex: 1;
          min-width: 140px;
        }
        .tck-morph-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          height: 36px;
          padding: 0 0.85rem;
          border-radius: 9999px;
          border: 1px solid var(--color-border-strong, #d4d4cc);
          background: #ffffff;
          color: var(--color-text, #111111);
          font-size: 0.78rem;
          font-weight: 650;
          cursor: pointer;
          white-space: nowrap;
          transition: all 200ms var(--ease-spring, cubic-bezier(0.34, 1.38, 0.64, 1));
        }
        .tck-morph-btn.is-copied {
          background: var(--color-success-soft, #ecfdf5);
          border-color: var(--color-success, #10b981);
          color: var(--color-success-ink, #047857);
          transform: scale(1.04);
        }
        .tck-icon-morph {
          width: 36px;
          height: 36px;
          padding: 0;
          display: grid;
          place-items: center;
          border-radius: 10px;
        }

        /* 04: Press-and-Hold Destructive Confirm */
        .tck-hold-btn {
          position: relative;
          overflow: hidden;
          min-width: 224px;
          height: 48px;
          padding: 0 1.4rem;
          border-radius: 12px;
          border: 1.5px solid #fca5a5;
          background: var(--color-danger-soft, #fef2f2);
          color: var(--color-danger, #dc2626);
          font-size: 0.88rem;
          font-weight: 650;
          cursor: pointer;
          user-select: none;
          -webkit-user-select: none;
          touch-action: none;
          transition: border-color 180ms ease, background 220ms ease, color 180ms ease;
        }
        .tck-hold-btn.is-holding {
          border-color: var(--color-danger, #dc2626);
          color: #7f1d1d;
        }
        .tck-hold-btn.is-confirmed {
          border-color: var(--color-success, #10b981);
          background: var(--color-success, #10b981);
          color: #ffffff;
          cursor: default;
        }
        .tck-hold-fill {
          position: absolute;
          inset: 0;
          background: rgba(220, 38, 38, 0.24);
          transform-origin: left center;
          pointer-events: none;
        }
        .tck-hold-content {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .tck-hold-pct {
          font-family: var(--font-mono, monospace);
          font-variant-numeric: tabular-nums;
          font-size: 0.74rem;
          opacity: 0.9;
        }

        /* 05: Swiss Neo-Brutalist Keycap */
        .tck-keycap-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.9rem;
        }
        .tck-keycap {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.72rem 1.25rem;
          border: 2px solid var(--color-text, #111111);
          border-radius: var(--radius-keycap, 8px);
          background: var(--color-yellow, #ffd43b);
          color: var(--color-text, #111111);
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: 0.9rem;
          font-weight: 700;
          box-shadow: var(--shadow-keycap, 4px 4px 0 #111111);
          cursor: pointer;
          transition: transform 80ms ease-out, box-shadow 80ms ease-out, background 120ms ease;
        }
        .tck-keycap:hover { background: var(--color-yellow-hover, #fcc419); }
        .tck-keycap:active {
          transform: translate(2px, 2px);
          box-shadow: var(--shadow-keycap-active, 2px 2px 0 #111111);
        }
        .tck-keycap.is-secondary {
          background: var(--color-bg, #fcfcfa);
        }
        .tck-keycap.is-secondary:hover { background: #f4f4f1; }
        .tck-kbd {
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          font-weight: 700;
          padding: 0.08rem 0.36rem;
          border: 1.5px solid #111111;
          border-radius: 5px;
          background: #ffffff;
        }
        .tck-shortcut-strip {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }
        .tck-mini-key {
          min-width: 28px;
          height: 28px;
          display: grid;
          place-items: center;
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          font-weight: 700;
          border: 1.5px solid #111111;
          border-radius: 6px;
          background: #ffffff;
          box-shadow: 2px 2px 0 #111111;
        }

        /* 06: Holographic Sheen Primary CTA */
        .tck-holo-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
        }
        .tck-holo-btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.82rem 1.4rem;
          border: 0;
          border-radius: 9999px;
          background: var(--color-accent, #0066ff);
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 650;
          cursor: pointer;
          box-shadow: 0 12px 28px -12px rgba(0, 102, 255, 0.52);
          transition: transform 180ms var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
            box-shadow 180ms ease;
        }
        .tck-holo-btn.is-ink {
          background: #111111;
          box-shadow: 0 12px 28px -12px rgba(17, 17, 17, 0.44);
        }
        .tck-holo-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(
            120px circle at var(--mx, 50%) var(--my, 50%),
            rgba(255, 255, 255, 0.28),
            transparent 70%
          );
          opacity: 0;
          transition: opacity 220ms ease;
          pointer-events: none;
        }
        .tck-holo-btn::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            115deg,
            transparent 20%,
            rgba(255, 255, 255, 0.42) 42%,
            rgba(167, 243, 208, 0.3) 52%,
            rgba(253, 224, 71, 0.26) 60%,
            transparent 76%
          );
          transform: translateX(-125%);
          transition: transform 680ms var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
          pointer-events: none;
        }
        .tck-holo-btn:hover { transform: translateY(-1px); }
        .tck-holo-btn:hover::before { opacity: 1; }
        .tck-holo-btn:hover::after { transform: translateX(125%); }
        .tck-holo-btn:active { transform: translateY(0) scale(0.98); }
        .tck-holo-arrow {
          display: inline-flex;
          transition: transform 200ms var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
        }
        .tck-holo-btn:hover .tck-holo-arrow { transform: translateX(4px); }

        .tck-footer {
          margin-top: 2rem;
          text-align: center;
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          color: var(--color-text-subtle, #71717a);
        }

        @media (max-width: 820px) {
          .tck-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 420px) {
          .tck-seg { grid-template-columns: repeat(3, 74px); }
          .tck-seg-thumb { width: 74px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tck-spin { animation: none !important; }
          .tck-holo-btn::after { display: none; }
          .tck-seg-thumb,
          .tck-switch-thumb,
          .tck-morph-btn,
          .tck-keycap,
          .tck-holo-arrow,
          .tck-async-btn {
            transition-duration: 0ms !important;
          }
        }
      `}</style>

      {/* Screen-reader live region */}
      <div className="tck-sr-only" role="status" aria-live="polite">
        {srNotice}
      </div>

      {/* Sticky Lab Bar */}
      <header className="tck-sticky-bar" aria-label={copy.controlsAria}>
        <div className="tck-sticky-inner">
          <div className="tck-lab-meta">
            <span className="tck-lab-badge">{copy.labLabel}</span>
            <span className="tck-count-pill">
              {interactionCount} {copy.interactionsLabel}
            </span>
          </div>
          <button type="button" className="tck-reset-btn" onClick={handleResetAll}>
            <RotateCcw size={14} strokeWidth={2.2} />
            <span>{copy.resetAll}</span>
          </button>
        </div>
      </header>

      <main className="tck-container">
        <div className="tck-hero">
          <span className="tck-eyebrow">{copy.eyebrow}</span>
          <h1>{copy.title}</h1>
          <p>{copy.subtitle}</p>
        </div>

        <div className="tck-grid">
          {/* 01: Async Submit Button */}
          <article className="tck-card">
            <div className="tck-card-head">
              <div className="tck-head-left">
                <span className="tck-index">{copy.controls.asyncSubmit.index}</span>
                <div>
                  <h2 className="tck-card-title">{copy.controls.asyncSubmit.title}</h2>
                  <p className="tck-card-sub">{copy.controls.asyncSubmit.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("asyncSubmit", copy.controls.asyncSubmit.title)}
            </div>
            <div className="tck-stage">
              <button
                type="button"
                className={`tck-async-btn${submitState === "pending" ? " is-pending" : submitState === "success" ? " is-success" : ""}`}
                aria-busy={submitState === "pending"}
                onClick={handleAsyncSubmit}
              >
                {submitState === "pending" ? (
                  <>
                    <Loader2 size={16} className="tck-spin" aria-hidden="true" />
                    <span>{copy.controls.asyncSubmit.pending}</span>
                  </>
                ) : submitState === "success" ? (
                  <>
                    <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                    <span>{copy.controls.asyncSubmit.success}</span>
                  </>
                ) : (
                  <span>{copy.controls.asyncSubmit.idle}</span>
                )}
              </button>
            </div>
            <div className="tck-stage-foot">
              <span>{copy.controls.asyncSubmit.hint}</span>
              <span className="tck-spec">{copy.controls.asyncSubmit.spec}</span>
            </div>
          </article>

          {/* 02: Liquid Glass Viscous Sliding Segmented Control + Spring Toggle */}
          <article className="tck-card">
            <div className="tck-card-head">
              <div className="tck-head-left">
                <span className="tck-index">{copy.controls.liquidGlass.index}</span>
                <div>
                  <h2 className="tck-card-title">{copy.controls.liquidGlass.title}</h2>
                  <p className="tck-card-sub">{copy.controls.liquidGlass.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("liquidGlass", copy.controls.liquidGlass.title)}
            </div>
            <div className="tck-stage is-sky">
              <div className="tck-seg" role="tablist" aria-label={copy.controls.liquidGlass.title}>
                <span
                  className="tck-seg-thumb"
                  style={{ transform: `translateX(${activeSegment * 100}%)` }}
                  aria-hidden="true"
                />
                {copy.controls.liquidGlass.segments.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={activeSegment === idx}
                    className={`tck-seg-btn${activeSegment === idx ? " is-active" : ""}`}
                    onClick={() => {
                      bump();
                      setActiveSegment(idx);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="tck-toggles-row">
                <div className="tck-toggle-wrap">
                  <span>{copy.controls.liquidGlass.toggleA}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={toggleA}
                    aria-label={copy.controls.liquidGlass.toggleA}
                    className={`tck-switch${toggleA ? " is-on" : ""}`}
                    onClick={() => {
                      bump();
                      setToggleA((prev) => !prev);
                    }}
                  >
                    <span className="tck-switch-thumb" />
                  </button>
                </div>
                <div className="tck-toggle-wrap">
                  <span>{copy.controls.liquidGlass.toggleB}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={toggleB}
                    aria-label={copy.controls.liquidGlass.toggleB}
                    className={`tck-switch${toggleB ? " is-on" : ""}`}
                    onClick={() => {
                      bump();
                      setToggleB((prev) => !prev);
                    }}
                  >
                    <span className="tck-switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
            <div className="tck-stage-foot">
              <span>
                {copy.controls.liquidGlass.segments[activeSegment]} ·{" "}
                {toggleA ? copy.controls.liquidGlass.onLabel : copy.controls.liquidGlass.offLabel} /{" "}
                {toggleB ? copy.controls.liquidGlass.onLabel : copy.controls.liquidGlass.offLabel}
              </span>
              <span className="tck-spec">{copy.controls.liquidGlass.spec}</span>
            </div>
          </article>

          {/* 03: One-Click Copy -> Copied Morph Button */}
          <article className="tck-card">
            <div className="tck-card-head">
              <div className="tck-head-left">
                <span className="tck-index">{copy.controls.copyMorph.index}</span>
                <div>
                  <h2 className="tck-card-title">{copy.controls.copyMorph.title}</h2>
                  <p className="tck-card-sub">{copy.controls.copyMorph.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("copyMorph", copy.controls.copyMorph.title)}
            </div>
            <div className="tck-stage">
              <div className="tck-token-box">
                <code className="tck-token-code">{SAMPLE_TOKEN}</code>
                <div style={{ display: "inline-flex", gap: "0.4rem", alignItems: "center" }}>
                  <button
                    type="button"
                    onClick={handleCopyToken}
                    className={`tck-morph-btn${tokenCopied ? " is-copied" : ""}`}
                  >
                    {tokenCopied ? (
                      <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <Copy size={14} strokeWidth={2} aria-hidden="true" />
                    )}
                    <span>
                      {tokenCopied
                        ? copy.controls.copyMorph.buttonCopied
                        : copy.controls.copyMorph.buttonIdle}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyToken}
                    aria-label={copy.controls.copyMorph.iconAria}
                    className={`tck-morph-btn tck-icon-morph${tokenCopied ? " is-copied" : ""}`}
                  >
                    {tokenCopied ? (
                      <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <Copy size={15} strokeWidth={2} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
            <div className="tck-stage-foot">
              <span>{copy.controls.copyMorph.hint}</span>
              <span className="tck-spec">{copy.controls.copyMorph.spec}</span>
            </div>
          </article>

          {/* 04: Press-and-Hold Destructive Confirm Button */}
          <article className="tck-card">
            <div className="tck-card-head">
              <div className="tck-head-left">
                <span className="tck-index">{copy.controls.pressHold.index}</span>
                <div>
                  <h2 className="tck-card-title">{copy.controls.pressHold.title}</h2>
                  <p className="tck-card-sub">{copy.controls.pressHold.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("pressHold", copy.controls.pressHold.title)}
            </div>
            <div className="tck-stage">
              <button
                type="button"
                className={`tck-hold-btn${holdStatus === "holding" ? " is-holding" : holdStatus === "confirmed" ? " is-confirmed" : ""}`}
                aria-pressed={holdStatus === "confirmed"}
                onPointerDown={startHold}
                onPointerUp={endHold}
                onPointerLeave={endHold}
                onPointerCancel={endHold}
                onKeyDown={handleHoldKeyDown}
                onKeyUp={handleHoldKeyUp}
                onBlur={endHold}
              >
                {holdStatus !== "confirmed" ? (
                  <span
                    className="tck-hold-fill"
                    style={{
                      transform: `scaleX(${holdProgress})`,
                    }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="tck-hold-content">
                  {holdStatus === "confirmed" ? (
                    <>
                      <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                      <span>{copy.controls.pressHold.confirmed}</span>
                    </>
                  ) : holdStatus === "holding" ? (
                    <>
                      <ShieldAlert size={16} aria-hidden="true" />
                      <span>{copy.controls.pressHold.holding}</span>
                      <span className="tck-hold-pct">{Math.round(holdProgress * 100)}%</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert size={16} aria-hidden="true" />
                      <span>{copy.controls.pressHold.idle}</span>
                    </>
                  )}
                </span>
              </button>

              {holdStatus === "confirmed" ? (
                <button
                  type="button"
                  className="tck-copy-btn"
                  onClick={() => {
                    bump();
                    setHoldProgress(0);
                    setHoldStatus("idle");
                  }}
                >
                  <RotateCcw size={12} />
                  <span>{copy.controls.pressHold.rearm}</span>
                </button>
              ) : holdStatus === "early" ? (
                <span style={{ fontSize: "0.75rem", color: "#b91c1c", fontWeight: 600 }}>
                  {copy.controls.pressHold.releasedEarly}
                </span>
              ) : null}
            </div>
            <div className="tck-stage-foot">
              <span>{copy.controls.pressHold.hint}</span>
              <span className="tck-spec">{copy.controls.pressHold.spec}</span>
            </div>
          </article>

          {/* 05: Swiss Neo-Brutalist Hard-Press Keycap Button */}
          <article className="tck-card">
            <div className="tck-card-head">
              <div className="tck-head-left">
                <span className="tck-index">{copy.controls.keycap.index}</span>
                <div>
                  <h2 className="tck-card-title">{copy.controls.keycap.title}</h2>
                  <p className="tck-card-sub">{copy.controls.keycap.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("keycap", copy.controls.keycap.title)}
            </div>
            <div className="tck-stage">
              <div className="tck-keycap-row">
                <button
                  type="button"
                  className="tck-keycap"
                  onClick={() => {
                    bump();
                    setKeycapPresses((p) => p + 1);
                  }}
                >
                  <span>{copy.controls.keycap.primary}</span>
                  <kbd className="tck-kbd">↵</kbd>
                </button>
                <button
                  type="button"
                  className="tck-keycap is-secondary"
                  onClick={() => {
                    bump();
                    setKeycapPresses((p) => p + 1);
                  }}
                >
                  <span>{copy.controls.keycap.secondary}</span>
                  <kbd className="tck-kbd">L</kbd>
                </button>
              </div>
              <div className="tck-shortcut-strip" aria-hidden="true">
                <span className="tck-mini-key">⌘</span>
                <span className="tck-mini-key">K</span>
                <span className="tck-mini-key">↵</span>
              </div>
            </div>
            <div className="tck-stage-foot">
              <span>
                {copy.controls.keycap.hint} ·{" "}
                <strong style={{ fontFamily: "var(--font-mono, monospace)", fontVariantNumeric: "tabular-nums" }}>
                  {keycapPresses} {copy.controls.keycap.pressesLabel}
                </strong>
              </span>
              <span className="tck-spec">{copy.controls.keycap.spec}</span>
            </div>
          </article>

          {/* 06: Holographic Sheen Primary CTA */}
          <article className="tck-card">
            <div className="tck-card-head">
              <div className="tck-head-left">
                <span className="tck-index">{copy.controls.holoCta.index}</span>
                <div>
                  <h2 className="tck-card-title">{copy.controls.holoCta.title}</h2>
                  <p className="tck-card-sub">{copy.controls.holoCta.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("holoCta", copy.controls.holoCta.title)}
            </div>
            <div className="tck-stage">
              <div className="tck-holo-row">
                <button
                  type="button"
                  className="tck-holo-btn"
                  style={
                    {
                      "--mx": `${holoPos.x}%`,
                      "--my": `${holoPos.y}%`,
                    } as CSSProperties
                  }
                  onPointerMove={handleHoloMove}
                  onClick={() => triggerHolo("a")}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  <span>
                    {holoFlash === "a"
                      ? copy.controls.holoCta.clickedToast
                      : copy.controls.holoCta.primary}
                  </span>
                  <span className="tck-holo-arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </button>
                <button
                  type="button"
                  className="tck-holo-btn is-ink"
                  style={
                    {
                      "--mx": `${holoPos.x}%`,
                      "--my": `${holoPos.y}%`,
                    } as CSSProperties
                  }
                  onPointerMove={handleHoloMove}
                  onClick={() => triggerHolo("b")}
                >
                  <span>
                    {holoFlash === "b"
                      ? copy.controls.holoCta.clickedToast
                      : copy.controls.holoCta.secondary}
                  </span>
                  <span className="tck-holo-arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </button>
              </div>
            </div>
            <div className="tck-stage-foot">
              <span>{copy.controls.holoCta.hint}</span>
              <span className="tck-spec">{copy.controls.holoCta.spec}</span>
            </div>
          </article>
        </div>

        <p className="tck-footer">{copy.footerNote}</p>
      </main>
    </div>
  );
}
