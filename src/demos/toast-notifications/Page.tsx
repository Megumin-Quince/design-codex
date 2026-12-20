"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Layers,
  Loader2,
  RotateCcw,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  TOAST_COPY,
  type ToastGrammar,
  type ToastKind,
  type ToastPosition,
} from "./copy";

type CopyTarget = "playground" | "banners" | "badges" | "emptyState";
type BannerKey = "info" | "success" | "warning" | "error";

interface ToastItem {
  id: number;
  kind: ToastKind;
  title: string;
  desc: string;
  durationMs: number;
  persistent?: boolean;
  actionLabel?: string;
  actionType?: "retry" | "undo";
  tag?: string;
}

const GRAMMAR_SNIPPETS: Record<ToastGrammar, string> = {
  glass: `<!-- Toast Stack: Liquid Glass Grammar -->
<div class="tn-toast tn-glass" role="status" aria-live="polite">
  <span class="tn-dot" aria-hidden="true"></span>
  <div><strong>Changes published</strong><p>Edge cache refreshed across 14 regions.</p></div>
  <span class="tn-bar"></span>
</div>
<style>
  .tn-glass { position: relative; overflow: hidden; display: flex; gap: .75rem; align-items: flex-start; padding: .9rem 1rem 1rem; width: min(360px, 100%); background: rgba(255,255,255,.68); backdrop-filter: blur(20px) saturate(180%); border: 1px solid rgba(255,255,255,.9); border-radius: 16px; box-shadow: 0 18px 40px -18px rgba(15,23,42,.24), inset 0 1.5px 0 rgba(255,255,255,.95); color: var(--color-text, #0f172a); }
  .tn-dot { width: 10px; height: 10px; border-radius: 9999px; background: var(--color-success, #10b981); margin-top: 5px; flex-shrink: 0; }
  .tn-glass p { margin: .2rem 0 0; font-size: .78rem; color: var(--color-text-muted, #475569); }
  .tn-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--color-success, #10b981); transform-origin: left; animation: tn-decay var(--toast-duration, 4200ms) linear forwards; }
  .tn-glass:hover .tn-bar { animation-play-state: paused; }
  @keyframes tn-decay { to { transform: scaleX(0); } }
</style>`,
  minimal: `<!-- Toast Stack: Crisp Minimal Grammar -->
<div class="tn-toast tn-minimal" role="status" aria-live="polite">
  <span class="tn-dot" aria-hidden="true"></span>
  <div><strong>Changes published</strong><p>Edge cache refreshed across 14 regions.</p></div>
  <span class="tn-bar"></span>
</div>
<style>
  .tn-minimal { position: relative; overflow: hidden; display: flex; gap: .75rem; align-items: flex-start; padding: .9rem 1rem 1rem; width: min(360px, 100%); background: var(--color-surface, #fff); border: 1px solid var(--color-border, #e2e8f0); border-radius: var(--radius-toast, 14px); box-shadow: var(--shadow-toast); color: var(--color-text, #0f172a); }
  .tn-dot { width: 10px; height: 10px; border-radius: 9999px; background: var(--color-success, #10b981); margin-top: 5px; flex-shrink: 0; }
  .tn-minimal p { margin: .2rem 0 0; font-size: .78rem; color: var(--color-text-muted, #475569); }
  .tn-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--color-success, #10b981); transform-origin: left; animation: tn-decay var(--toast-duration, 4200ms) linear forwards; }
  .tn-minimal:hover .tn-bar { animation-play-state: paused; }
  @keyframes tn-decay { to { transform: scaleX(0); } }
</style>`,
  obsidian: `<!-- Toast Stack: Obsidian Dev Grammar -->
<div class="tn-toast tn-obsidian" role="status" aria-live="polite">
  <span class="tn-dot" aria-hidden="true"></span>
  <div><strong>Changes published</strong><p>Edge cache refreshed across 14 regions.</p></div>
  <span class="tn-bar"></span>
</div>
<style>
  .tn-obsidian { position: relative; overflow: hidden; display: flex; gap: .75rem; align-items: flex-start; padding: .9rem 1rem 1rem; width: min(360px, 100%); background: var(--color-obsidian, #0f172a); border: 1px solid rgba(255,255,255,.12); border-radius: 12px; box-shadow: 0 20px 44px -16px rgba(15,23,42,.55); color: #f8fafc; font-family: var(--font-mono, monospace); }
  .tn-dot { width: 9px; height: 9px; border-radius: 9999px; background: var(--color-success, #10b981); margin-top: 5px; flex-shrink: 0; }
  .tn-obsidian p { margin: .2rem 0 0; font-size: .75rem; color: #94a3b8; }
  .tn-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--color-success, #10b981); transform-origin: left; animation: tn-decay var(--toast-duration, 4200ms) linear forwards; }
  .tn-obsidian:hover .tn-bar { animation-play-state: paused; }
  @keyframes tn-decay { to { transform: scaleX(0); } }
</style>`,
  brutal: `<!-- Toast Stack: Neo-Brutalist Grammar -->
<div class="tn-toast tn-brutal" role="status" aria-live="polite">
  <span class="tn-dot" aria-hidden="true"></span>
  <div><strong>Changes published</strong><p>Edge cache refreshed across 14 regions.</p></div>
  <span class="tn-bar"></span>
</div>
<style>
  .tn-brutal { position: relative; overflow: hidden; display: flex; gap: .75rem; align-items: flex-start; padding: .9rem 1rem 1rem; width: min(360px, 100%); background: #fff; border: 2px solid #0f172a; border-radius: 4px; box-shadow: var(--shadow-brutal, 4px 4px 0 #0f172a); color: #0f172a; }
  .tn-dot { width: 10px; height: 10px; border: 2px solid #0f172a; background: var(--color-success, #10b981); margin-top: 5px; flex-shrink: 0; }
  .tn-brutal p { margin: .2rem 0 0; font-size: .78rem; color: #334155; }
  .tn-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: #0f172a; transform-origin: left; animation: tn-decay var(--toast-duration, 4200ms) linear forwards; }
  .tn-brutal:hover .tn-bar { animation-play-state: paused; }
  @keyframes tn-decay { to { transform: scaleX(0); } }
</style>`,
};

const COMPANION_SNIPPETS: Record<Exclude<CopyTarget, "playground">, string> = {
  banners: `<!-- Inline Semantic Alert Banner -->
<div class="tn-alert tn-alert-warn" role="status">
  <span class="tn-alert-icon" aria-hidden="true">!</span>
  <div><strong>Seat limit approaching</strong><p>18 of 20 collaborator seats are active.</p></div>
</div>
<style>
  .tn-alert { display: flex; gap: .75rem; padding: .9rem 1rem; border-radius: 12px; border: 1px solid #fde68a; border-left: 4px solid var(--color-warn, #f59e0b); background: var(--color-warn-soft, #fffbeb); color: var(--color-warn-ink, #b45309); }
  .tn-alert p { margin: .2rem 0 0; font-size: .8rem; color: var(--color-text-muted, #475569); }
  .tn-alert-icon { font-weight: 800; line-height: 1.2; }
</style>`,
  badges: `<!-- Live Pulse Status Badge -->
<span class="tn-badge" role="status">
  <span class="tn-pulse-dot" aria-hidden="true"></span>
  <span>Online</span>
  <span class="tn-latency">14ms</span>
</span>
<style>
  .tn-badge { display: inline-flex; align-items: center; gap: .5rem; padding: .4rem .8rem; border-radius: 9999px; background: var(--color-success-soft, #ecfdf5); color: var(--color-success-ink, #047857); font-size: .8rem; font-weight: 600; }
  .tn-pulse-dot { position: relative; width: 8px; height: 8px; border-radius: 9999px; background: var(--color-success, #10b981); }
  .tn-pulse-dot::after { content: ""; position: absolute; inset: 0; border-radius: 9999px; background: var(--color-success, #10b981); animation: tn-ping 2s ease-out infinite; }
  .tn-latency { font-family: var(--font-mono, monospace); font-variant-numeric: tabular-nums; opacity: .8; }
  @keyframes tn-ping { to { transform: scale(2.4); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .tn-pulse-dot::after { animation: none; } }
</style>`,
  emptyState: `<!-- Clean Empty-State Recovery Card -->
<section class="tn-empty">
  <div class="tn-empty-mark" aria-hidden="true">◇</div>
  <h3>No saved presets match this filter</h3>
  <p>Clear active tags or restore the starter pack to continue.</p>
  <div class="tn-empty-actions">
    <button type="button" class="tn-btn-primary">Restore starter presets</button>
    <button type="button" class="tn-btn-ghost">Clear filters</button>
  </div>
</section>
<style>
  .tn-empty { text-align: center; padding: 2.5rem 1.5rem; border: 1px dashed var(--color-border-strong, #cbd5e1); border-radius: var(--radius-card, 18px); background: var(--color-surface, #fff); }
  .tn-empty-mark { width: 48px; height: 48px; margin: 0 auto 1rem; border-radius: 14px; display: grid; place-items: center; background: var(--color-surface-muted, #f1f5f9); font-size: 1.25rem; }
  .tn-empty h3 { margin: 0 0 .4rem; font-size: 1rem; }
  .tn-empty p { margin: 0 auto 1.2rem; max-width: 42ch; font-size: .85rem; color: var(--color-text-muted, #475569); }
  .tn-empty-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .6rem; }
  .tn-btn-primary { border: 0; background: var(--color-text, #0f172a); color: #fff; padding: .55rem 1rem; border-radius: 9999px; font-weight: 600; cursor: pointer; }
  .tn-btn-ghost { border: 1px solid var(--color-border-strong, #cbd5e1); background: #fff; color: var(--color-text, #0f172a); padding: .55rem 1rem; border-radius: 9999px; font-weight: 600; cursor: pointer; }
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

export default function ToastNotificationsDemo({ lang = "en" }: { lang?: Locale }) {
  const copy = pickLocalized(TOAST_COPY, lang);
  const [grammar, setGrammar] = useState<ToastGrammar>("minimal");
  const [position, setPosition] = useState<ToastPosition>("top-right");
  const [copiedId, setCopiedId] = useState<CopyTarget | null>(null);
  const [dismissedBanners, setDismissedBanners] = useState<BannerKey[]>([]);
  const [emptyStatePhase, setEmptyStatePhase] = useState<"idle" | "loading" | "restored">("idle");

  const nextIdRef = useRef(10);
  const timersRef = useRef<number[]>([]);
  const copyTimerRef = useRef<number | null>(null);

  const [toasts, setToasts] = useState<ToastItem[]>(() => [
    {
      id: 1,
      kind: "success",
      title: copy.messages.successTitle,
      desc: copy.messages.successDesc,
      durationMs: 0,
      persistent: true,
      tag: copy.messages.seededSuccessTag,
    },
    {
      id: 2,
      kind: "undo",
      title: copy.messages.undoTitle,
      desc: copy.messages.undoDesc,
      durationMs: 0,
      persistent: true,
      actionLabel: copy.messages.undoAction,
      actionType: "undo",
      tag: copy.messages.seededUndoTag,
    },
  ]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers) window.clearTimeout(timer);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const dismissToast = (id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const pushToast = (item: Omit<ToastItem, "id">) => {
    const id = nextIdRef.current++;
    setToasts((prev) => [...prev.slice(-3), { ...item, id }]);
    return id;
  };

  const handleTrigger = (kind: ToastKind) => {
    if (kind === "success") {
      pushToast({
        kind: "success",
        title: copy.messages.successTitle,
        desc: copy.messages.successDesc,
        durationMs: 4200,
        tag: "OK",
      });
    } else if (kind === "loading") {
      const id = pushToast({
        kind: "loading",
        title: copy.messages.loadingTitle,
        desc: copy.messages.loadingDesc,
        durationMs: 0,
        tag: "ASYNC",
      });
      schedule(() => {
        setToasts((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  kind: "success",
                  title: copy.messages.doneTitle,
                  desc: copy.messages.doneDesc,
                  durationMs: 3600,
                  tag: "DONE",
                }
              : item
          )
        );
      }, 1700);
    } else if (kind === "warning") {
      pushToast({
        kind: "warning",
        title: copy.messages.warningTitle,
        desc: copy.messages.warningDesc,
        durationMs: 5200,
        tag: "WARN",
      });
    } else if (kind === "error") {
      pushToast({
        kind: "error",
        title: copy.messages.errorTitle,
        desc: copy.messages.errorDesc,
        durationMs: 7000,
        actionLabel: copy.messages.retryAction,
        actionType: "retry",
        tag: "ERR",
      });
    } else if (kind === "undo") {
      pushToast({
        kind: "undo",
        title: copy.messages.undoTitle,
        desc: copy.messages.undoDesc,
        durationMs: 6500,
        actionLabel: copy.messages.undoAction,
        actionType: "undo",
        tag: "UNDO",
      });
    }
  };

  const handleToastAction = (toast: ToastItem) => {
    if (toast.actionType === "retry") {
      setToasts((prev) =>
        prev.map((item) =>
          item.id === toast.id
            ? {
                ...item,
                kind: "loading",
                title: copy.messages.retryingTitle,
                desc: copy.messages.retryingDesc,
                actionLabel: undefined,
                actionType: undefined,
                durationMs: 0,
                persistent: false,
                tag: "RETRY",
              }
            : item
        )
      );
      schedule(() => {
        setToasts((prev) =>
          prev.map((item) =>
            item.id === toast.id
              ? {
                  ...item,
                  kind: "success",
                  title: copy.messages.doneTitle,
                  desc: copy.messages.doneDesc,
                  durationMs: 3600,
                  persistent: false,
                  tag: "OK",
                }
              : item
          )
        );
      }, 1400);
    } else if (toast.actionType === "undo") {
      setToasts((prev) =>
        prev.map((item) =>
          item.id === toast.id
            ? {
                ...item,
                kind: "success",
                title: copy.messages.undoneTitle,
                desc: copy.messages.undoneDesc,
                actionLabel: undefined,
                actionType: undefined,
                durationMs: 3600,
                persistent: false,
                tag: "OK",
              }
            : item
        )
      );
    }
  };

  const handleCopy = (target: CopyTarget) => {
    const snippet =
      target === "playground" ? GRAMMAR_SNIPPETS[grammar] : COMPANION_SNIPPETS[target];
    void writeClipboard(snippet);
    setCopiedId(target);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId((prev) => (prev === target ? null : prev));
    }, 2000);
  };

  const renderCopyBtn = (target: CopyTarget, label: string) => {
    const isCopied = copiedId === target;
    return (
      <button
        type="button"
        onClick={() => handleCopy(target)}
        className={`tnk-copy-btn${isCopied ? " is-copied" : ""}`}
        aria-label={`${copy.copyAriaPrefix} ${label}`}
      >
        {isCopied ? <Check size={14} strokeWidth={2.4} /> : <Copy size={14} strokeWidth={2} />}
        <span>{isCopied ? copy.copied : copy.copyCode}</span>
      </button>
    );
  };

  const renderToastIcon = (kind: ToastKind) => {
    if (kind === "loading") return <Loader2 size={16} className="tnk-spin" />;
    if (kind === "warning") return <AlertTriangle size={16} />;
    if (kind === "error") return <AlertCircle size={16} />;
    if (kind === "undo") return <Undo2 size={16} />;
    return <CheckCircle2 size={16} />;
  };

  const accentForKind = (kind: ToastKind): string => {
    if (kind === "warning") return "var(--color-warn, #f59e0b)";
    if (kind === "error") return "var(--color-error, #ef4444)";
    if (kind === "loading" || kind === "undo") return "var(--color-info, #2563eb)";
    return "var(--color-success, #10b981)";
  };

  const handleRestoreEmpty = () => {
    if (emptyStatePhase === "loading") return;
    setEmptyStatePhase("loading");
    schedule(() => {
      setEmptyStatePhase("restored");
    }, 1100);
  };

  const bannerList: Array<{ key: BannerKey; icon: typeof Info }> = [
    { key: "info", icon: Info },
    { key: "success", icon: CheckCircle2 },
    { key: "warning", icon: AlertTriangle },
    { key: "error", icon: AlertCircle },
  ];

  const visibleBanners = bannerList.filter((b) => !dismissedBanners.includes(b.key));

  return (
    <div className="tnk-root" style={{ overflowX: "clip" }}>
      <style>{`
        .tnk-root {
          min-height: 100vh;
          background: var(--color-bg, #f7f8fa);
          color: var(--color-text, #0f172a);
          font-family: var(--font-body, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
          padding-bottom: 5rem;
        }
        .tnk-container {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        .tnk-hero {
          padding: 2.75rem 0 2rem;
          display: grid;
          gap: 0.7rem;
          border-bottom: 1px solid var(--color-border, #e2e8f0);
          margin-bottom: 1.75rem;
        }
        .tnk-eyebrow {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: var(--color-info, #2563eb);
        }
        .tnk-hero h1 {
          margin: 0;
          font-family: var(--font-display, "Inter", sans-serif);
          font-size: clamp(1.75rem, 3.6vw, 2.75rem);
          letter-spacing: -0.03em;
          line-height: 1.08;
          font-weight: 700;
        }
        .tnk-hero p {
          margin: 0;
          max-width: 66ch;
          color: var(--color-text-muted, #475569);
          line-height: 1.6;
          font-size: 0.96875rem;
        }
        .tnk-card {
          background: var(--color-surface, #ffffff);
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: var(--radius-card, 18px);
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 12px 30px -22px rgba(15, 23, 42, 0.16);
          overflow: hidden;
        }
        .tnk-card-head {
          padding: 1rem 1.25rem;
          border-bottom: 1px solid var(--color-border, #e2e8f0);
          background: #fcfcfd;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .tnk-title-group {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          min-width: 0;
        }
        .tnk-index {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--color-info, #2563eb);
          background: var(--color-info-soft, #eff6ff);
          border: 1px solid #bfdbfe;
          border-radius: 8px;
          padding: 0.2rem 0.45rem;
          flex-shrink: 0;
        }
        .tnk-card-title {
          margin: 0;
          font-size: 1rem;
          font-weight: 650;
          letter-spacing: -0.015em;
        }
        .tnk-card-sub {
          margin: 0.15rem 0 0;
          font-size: 0.8125rem;
          color: var(--color-text-muted, #475569);
        }
        .tnk-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: 9999px;
          border: 1px solid var(--color-border-strong, #cbd5e1);
          background: #ffffff;
          color: var(--color-text, #0f172a);
          cursor: pointer;
          white-space: nowrap;
          transition: all 180ms var(--ease-spring, cubic-bezier(0.22, 1, 0.36, 1));
        }
        .tnk-copy-btn:hover {
          border-color: var(--color-info, #2563eb);
          color: var(--color-info, #2563eb);
        }
        .tnk-copy-btn.is-copied {
          background: var(--color-success-soft, #ecfdf5);
          border-color: var(--color-success, #10b981);
          color: var(--color-success-ink, #047857);
        }

        /* Playground Controls */
        .tnk-controls {
          padding: 1rem 1.25rem;
          display: grid;
          gap: 0.85rem;
          border-bottom: 1px solid var(--color-border, #e2e8f0);
          background: #ffffff;
        }
        .tnk-ctrl-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
        }
        .tnk-ctrl-label {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--color-text-subtle, #64748b);
          font-weight: 600;
          min-width: 72px;
        }
        .tnk-trig-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          border: 1px solid var(--color-border-strong, #cbd5e1);
          background: #ffffff;
          color: var(--color-text, #0f172a);
          font-size: 0.78rem;
          font-weight: 600;
          padding: 0.42rem 0.78rem;
          border-radius: 9999px;
          cursor: pointer;
          transition: transform 120ms ease, background 160ms ease, border-color 160ms ease;
        }
        .tnk-trig-btn:hover { background: #f8fafc; transform: translateY(-1px); }
        .tnk-trig-btn:active { transform: translateY(0) scale(0.98); }
        .tnk-trig-dot { width: 8px; height: 8px; border-radius: 9999px; flex-shrink: 0; }
        .tnk-trig-clear {
          border-style: dashed;
          color: var(--color-text-muted, #475569);
        }
        .tnk-split-ctrls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .tnk-seg {
          display: inline-flex;
          flex-wrap: wrap;
          gap: 2px;
          padding: 3px;
          border-radius: 12px;
          background: var(--color-surface-muted, #f1f5f9);
          border: 1px solid var(--color-border, #e2e8f0);
        }
        .tnk-seg-btn {
          border: 0;
          background: transparent;
          color: var(--color-text-muted, #475569);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.35rem 0.7rem;
          border-radius: 9px;
          cursor: pointer;
          transition: all 160ms ease;
          white-space: nowrap;
        }
        .tnk-seg-btn.is-active {
          background: #ffffff;
          color: var(--color-text, #0f172a);
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
        }

        /* Contained Toast Viewport */
        .tnk-viewport {
          position: relative;
          min-height: 390px;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          background-color: #f3f5f9;
          background-image: radial-gradient(rgba(15, 23, 42, 0.09) 1px, transparent 1px);
          background-size: 18px 18px;
          overflow: hidden;
          transition: background 280ms ease;
        }
        .tnk-viewport.is-glass {
          background:
            radial-gradient(42% 55% at 15% 20%, rgba(56, 189, 248, 0.44), transparent 70%),
            radial-gradient(46% 58% at 86% 24%, rgba(129, 140, 248, 0.38), transparent 70%),
            radial-gradient(40% 54% at 62% 86%, rgba(52, 211, 153, 0.36), transparent 70%),
            #eaf2ff;
        }
        .tnk-viewport-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          font-family: var(--font-mono, monospace);
          font-size: 0.7rem;
          color: var(--color-text-muted, #475569);
          pointer-events: none;
          margin-bottom: auto;
        }
        .tnk-viewport-meta.at-top {
          margin-bottom: 0;
          margin-top: auto;
        }
        .tnk-stage-empty {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          text-align: center;
          padding: 1.5rem;
          pointer-events: none;
        }
        .tnk-stack {
          display: flex;
          flex-direction: column;
          gap: var(--space-toast-gap, 0.625rem);
          width: min(368px, 100%);
          z-index: 2;
        }
        .tnk-viewport.pos-top-right { align-items: flex-end; justify-content: flex-start; }
        .tnk-viewport.pos-bottom-right { align-items: flex-end; justify-content: flex-end; }
        .tnk-viewport.pos-top-center { align-items: center; justify-content: flex-start; }

        /* Toast base & 4 visual grammars */
        .tnk-toast {
          position: relative;
          overflow: hidden;
          width: 100%;
          padding: 0.85rem 0.9rem 0.95rem;
          display: grid;
          grid-template-columns: 28px 1fr auto;
          align-items: start;
          gap: 0.7rem;
          animation: tnk-enter var(--toast-enter-duration, 280ms) var(--ease-spring, cubic-bezier(0.22, 1, 0.36, 1));
          transition: transform 180ms ease;
        }
        .tnk-toast.g-minimal {
          background: var(--color-surface, #ffffff);
          color: var(--color-text, #0f172a);
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: var(--radius-toast, 14px);
          box-shadow: var(--shadow-toast, 0 12px 32px -12px rgba(15, 23, 42, 0.16));
        }
        .tnk-toast.g-glass {
          background: rgba(255, 255, 255, 0.68);
          color: #0f172a;
          backdrop-filter: blur(20px) saturate(185%);
          -webkit-backdrop-filter: blur(20px) saturate(185%);
          border: 1px solid rgba(255, 255, 255, 0.88);
          border-radius: 16px;
          box-shadow: 0 18px 42px -18px rgba(15, 23, 42, 0.24), inset 0 1.5px 0 rgba(255, 255, 255, 0.95);
        }
        .tnk-toast.g-obsidian {
          background: var(--color-obsidian, #0f172a);
          color: #f8fafc;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 12px;
          box-shadow: 0 20px 44px -16px rgba(15, 23, 42, 0.56);
        }
        .tnk-toast.g-brutal {
          background: #ffffff;
          color: #0f172a;
          border: 2px solid #0f172a;
          border-radius: 4px;
          box-shadow: var(--shadow-brutal, 4px 4px 0 #0f172a);
        }
        .tnk-toast-icon {
          width: 26px;
          height: 26px;
          border-radius: 9999px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }
        .tnk-toast-icon.k-success { background: #ecfdf5; color: #047857; }
        .tnk-toast-icon.k-warning { background: #fffbeb; color: #b45309; }
        .tnk-toast-icon.k-error { background: #fef2f2; color: #b91c1c; }
        .tnk-toast-icon.k-loading,
        .tnk-toast-icon.k-undo { background: #eff6ff; color: #1d4ed8; }
        .tnk-toast.g-obsidian .tnk-toast-icon {
          background: rgba(255, 255, 255, 0.1);
        }
        .tnk-toast.g-obsidian .tnk-toast-icon.k-success { color: #34d399; }
        .tnk-toast.g-obsidian .tnk-toast-icon.k-warning { color: #fbbf24; }
        .tnk-toast.g-obsidian .tnk-toast-icon.k-error { color: #f87171; }
        .tnk-toast.g-obsidian .tnk-toast-icon.k-loading,
        .tnk-toast.g-obsidian .tnk-toast-icon.k-undo { color: #60a5fa; }
        .tnk-toast.g-brutal .tnk-toast-icon {
          border-radius: 4px;
          border: 1.5px solid #0f172a;
        }
        .tnk-toast-title-row {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          flex-wrap: wrap;
        }
        .tnk-toast-title {
          font-size: 0.86rem;
          font-weight: 650;
          letter-spacing: -0.01em;
        }
        .tnk-toast.g-obsidian .tnk-toast-title {
          font-family: var(--font-mono, monospace);
          font-size: 0.8rem;
        }
        .tnk-toast-tag {
          font-family: var(--font-mono, monospace);
          font-size: 0.6rem;
          font-weight: 700;
          padding: 0.08rem 0.38rem;
          border-radius: 4px;
          background: rgba(15, 23, 42, 0.08);
          color: #334155;
        }
        .tnk-toast.g-obsidian .tnk-toast-tag {
          background: rgba(255, 255, 255, 0.14);
          color: #e2e8f0;
        }
        .tnk-toast-desc {
          margin: 0.2rem 0 0;
          font-size: 0.78rem;
          line-height: 1.45;
          color: var(--color-text-muted, #475569);
        }
        .tnk-toast.g-obsidian .tnk-toast-desc { color: #94a3b8; }
        .tnk-toast-action {
          margin-top: 0.5rem;
          border: 1px solid rgba(15, 23, 42, 0.14);
          background: rgba(15, 23, 42, 0.04);
          color: inherit;
          font-size: 0.74rem;
          font-weight: 650;
          padding: 0.28rem 0.65rem;
          border-radius: 9999px;
          cursor: pointer;
        }
        .tnk-toast.g-obsidian .tnk-toast-action {
          border-color: rgba(255, 255, 255, 0.22);
          background: rgba(255, 255, 255, 0.08);
        }
        .tnk-toast.g-brutal .tnk-toast-action {
          border: 1.5px solid #0f172a;
          border-radius: 3px;
          background: #fde047;
        }
        .tnk-close-btn {
          border: 0;
          background: transparent;
          color: #64748b;
          padding: 0.15rem;
          border-radius: 6px;
          cursor: pointer;
          display: grid;
          place-items: center;
        }
        .tnk-close-btn:hover { background: rgba(15, 23, 42, 0.08); color: #0f172a; }
        .tnk-toast.g-obsidian .tnk-close-btn:hover { background: rgba(255, 255, 255, 0.12); color: #ffffff; }
        .tnk-decay {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          transform-origin: left center;
          animation: tnk-decay linear forwards;
        }
        .tnk-toast.g-brutal .tnk-decay { height: 4px; }
        .tnk-toast:hover .tnk-decay { animation-play-state: paused; }
        @keyframes tnk-enter {
          from { opacity: 0; transform: translateY(10px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes tnk-decay {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
        @keyframes tnk-spin {
          to { transform: rotate(360deg); }
        }
        .tnk-spin { animation: tnk-spin 900ms linear infinite; }

        /* Companion Gallery */
        .tnk-gallery {
          margin-top: 1.5rem;
          display: grid;
          gap: 1.5rem;
        }
        .tnk-stage { padding: 1.25rem; background: #fafafa; }
        .tnk-banners { display: grid; gap: 0.75rem; }
        .tnk-banner {
          display: grid;
          grid-template-columns: 22px 1fr auto;
          align-items: start;
          gap: 0.75rem;
          padding: 0.9rem 1rem;
          border-radius: 12px;
          border: 1px solid;
          border-left-width: 4px;
        }
        .tnk-banner.b-info { background: #eff6ff; border-color: #bfdbfe; border-left-color: #2563eb; color: #1d4ed8; }
        .tnk-banner.b-success { background: #ecfdf5; border-color: #a7f3d0; border-left-color: #10b981; color: #047857; }
        .tnk-banner.b-warning { background: #fffbeb; border-color: #fde68a; border-left-color: #f59e0b; color: #b45309; }
        .tnk-banner.b-error { background: #fef2f2; border-color: #fecaca; border-left-color: #ef4444; color: #b91c1c; }
        .tnk-banner-title { font-size: 0.875rem; font-weight: 650; }
        .tnk-banner-body { margin: 0.18rem 0 0; font-size: 0.8rem; color: var(--color-text-muted, #475569); line-height: 1.5; }

        .tnk-badges-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.85rem;
        }
        .tnk-status-tile {
          background: #ffffff;
          border: 1px solid var(--color-border, #e2e8f0);
          border-radius: 14px;
          padding: 1rem;
          display: grid;
          gap: 0.6rem;
        }
        .tnk-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.3rem 0.68rem;
          border-radius: 9999px;
          font-size: 0.78rem;
          font-weight: 650;
          width: fit-content;
        }
        .tnk-badge-pill.s-online { background: #ecfdf5; color: #047857; }
        .tnk-badge-pill.s-syncing { background: #eff6ff; color: #1d4ed8; }
        .tnk-badge-pill.s-degraded { background: #fffbeb; color: #b45309; }
        .tnk-badge-pill.s-offline { background: #f1f5f9; color: #475569; }
        .tnk-pulse-dot {
          position: relative;
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: currentColor;
        }
        .tnk-pulse-dot.is-ring::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: currentColor;
          animation: tnk-ping 2s ease-out infinite;
        }
        @keyframes tnk-ping {
          0% { transform: scale(1); opacity: 0.65; }
          100% { transform: scale(2.5); opacity: 0; }
        }
        .tnk-metric-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 0.5rem;
          font-size: 0.76rem;
          color: var(--color-text-subtle, #64748b);
        }
        .tnk-metric-val {
          font-family: var(--font-mono, monospace);
          font-variant-numeric: tabular-nums;
          font-weight: 700;
          color: var(--color-text, #0f172a);
        }

        .tnk-empty-card {
          background: #ffffff;
          border: 1.5px dashed var(--color-border-strong, #cbd5e1);
          border-radius: 16px;
          padding: 2.5rem 1.25rem;
          text-align: center;
          display: grid;
          justify-items: center;
          gap: 0.7rem;
        }
        .tnk-empty-icon {
          width: 54px;
          height: 54px;
          border-radius: 16px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          color: #475569;
          display: grid;
          place-items: center;
          margin-bottom: 0.2rem;
        }
        .tnk-empty-icon.is-ok {
          background: #ecfdf5;
          border-color: #a7f3d0;
          color: #047857;
        }
        .tnk-empty-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.6rem;
          margin-top: 0.4rem;
        }
        .tnk-btn-dark {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          border: 0;
          background: var(--color-text, #0f172a);
          color: #ffffff;
          padding: 0.55rem 1.05rem;
          border-radius: 9999px;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
        }
        .tnk-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          border: 1px solid var(--color-border-strong, #cbd5e1);
          background: #ffffff;
          color: var(--color-text, #0f172a);
          padding: 0.55rem 1.05rem;
          border-radius: 9999px;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
        }
        .tnk-footer {
          margin-top: 2rem;
          text-align: center;
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          color: var(--color-text-subtle, #64748b);
        }

        @media (max-width: 820px) {
          .tnk-badges-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 520px) {
          .tnk-badges-grid { grid-template-columns: 1fr; }
          .tnk-viewport { min-height: 360px; padding: 0.9rem; }
          .tnk-ctrl-label { min-width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tnk-toast, .tnk-decay, .tnk-spin, .tnk-pulse-dot.is-ring::after {
            animation: none !important;
          }
        }
      `}</style>

      <main className="tnk-container">
        <header className="tnk-hero">
          <span className="tnk-eyebrow">{copy.eyebrow}</span>
          <h1>{copy.title}</h1>
          <p>{copy.subtitle}</p>
        </header>

        {/* Interactive Live Toast Playground */}
        <section className="tnk-card" aria-label={copy.playgroundTitle}>
          <div className="tnk-card-head">
            <div className="tnk-title-group">
              <span className="tnk-index">LIVE</span>
              <div>
                <h2 className="tnk-card-title">{copy.playgroundTitle}</h2>
                <p className="tnk-card-sub">{copy.playgroundSubtitle}</p>
              </div>
            </div>
            {renderCopyBtn("playground", `${copy.playgroundTitle} (${copy.grammars[grammar]})`)}
          </div>

          <div className="tnk-controls">
            <div className="tnk-ctrl-row">
              <span className="tnk-ctrl-label">{copy.triggersLabel}</span>
              <button type="button" className="tnk-trig-btn" onClick={() => handleTrigger("success")}>
                <span className="tnk-trig-dot" style={{ background: "#10b981" }} />
                {copy.triggers.success}
              </button>
              <button type="button" className="tnk-trig-btn" onClick={() => handleTrigger("loading")}>
                <span className="tnk-trig-dot" style={{ background: "#2563eb" }} />
                {copy.triggers.async}
              </button>
              <button type="button" className="tnk-trig-btn" onClick={() => handleTrigger("warning")}>
                <span className="tnk-trig-dot" style={{ background: "#f59e0b" }} />
                {copy.triggers.warning}
              </button>
              <button type="button" className="tnk-trig-btn" onClick={() => handleTrigger("error")}>
                <span className="tnk-trig-dot" style={{ background: "#ef4444" }} />
                {copy.triggers.error}
              </button>
              <button type="button" className="tnk-trig-btn" onClick={() => handleTrigger("undo")}>
                <span className="tnk-trig-dot" style={{ background: "#6366f1" }} />
                {copy.triggers.undo}
              </button>
              <button
                type="button"
                className="tnk-trig-btn tnk-trig-clear"
                onClick={() => setToasts([])}
              >
                <Trash2 size={13} />
                {copy.triggers.clear}
              </button>
            </div>

            <div className="tnk-split-ctrls">
              <div className="tnk-ctrl-row">
                <span className="tnk-ctrl-label">{copy.grammarLabel}</span>
                <div className="tnk-seg" role="group" aria-label={copy.grammarLabel}>
                  {(["glass", "minimal", "obsidian", "brutal"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`tnk-seg-btn${grammar === g ? " is-active" : ""}`}
                      aria-pressed={grammar === g}
                      onClick={() => setGrammar(g)}
                    >
                      {copy.grammars[g]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tnk-ctrl-row">
                <span className="tnk-ctrl-label">{copy.positionLabel}</span>
                <div className="tnk-seg" role="group" aria-label={copy.positionLabel}>
                  {(["top-right", "bottom-right", "top-center"] as const).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      className={`tnk-seg-btn${position === pos ? " is-active" : ""}`}
                      aria-pressed={position === pos}
                      onClick={() => setPosition(pos)}
                    >
                      {copy.positions[pos]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            className={`tnk-viewport pos-${position}${grammar === "glass" ? " is-glass" : ""}`}
            role="status"
            aria-live="polite"
            aria-atomic="false"
          >
            {toasts.length === 0 ? (
              <div className="tnk-stage-empty">
                <div>
                  <div style={{ fontWeight: 650, fontSize: "0.95rem", color: "#334155" }}>
                    {copy.stageEmptyTitle}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#64748b", marginTop: 4 }}>
                    {copy.stageEmptyHint}
                  </div>
                </div>
              </div>
            ) : (
              <div className="tnk-stack">
                {toasts.map((toast) => (
                  <div
                    key={toast.id}
                    className={`tnk-toast g-${grammar}`}
                    role={toast.kind === "error" ? "alert" : undefined}
                    aria-busy={toast.kind === "loading" ? true : undefined}
                  >
                    <span className={`tnk-toast-icon k-${toast.kind}`} aria-hidden="true">
                      {renderToastIcon(toast.kind)}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="tnk-toast-title-row">
                        <strong className="tnk-toast-title">{toast.title}</strong>
                        {toast.tag ? <span className="tnk-toast-tag">{toast.tag}</span> : null}
                      </div>
                      <p className="tnk-toast-desc">{toast.desc}</p>
                      {toast.actionLabel ? (
                        <button
                          type="button"
                          className="tnk-toast-action"
                          onClick={() => handleToastAction(toast)}
                        >
                          {toast.actionLabel}
                        </button>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      className="tnk-close-btn"
                      aria-label={copy.dismissAria}
                      onClick={() => dismissToast(toast.id)}
                    >
                      <X size={15} />
                    </button>

                    {toast.durationMs > 0 ? (
                      <span
                        key={`${toast.id}-${toast.kind}-${toast.durationMs}`}
                        className="tnk-decay"
                        style={
                          {
                            background: grammar === "brutal" ? "#0f172a" : accentForKind(toast.kind),
                            animationDuration: `${toast.durationMs}ms`,
                          } as CSSProperties
                        }
                        onAnimationEnd={() => dismissToast(toast.id)}
                        aria-hidden="true"
                      />
                    ) : toast.persistent ? (
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: 0,
                          height: grammar === "brutal" ? 4 : 3,
                          background: grammar === "brutal" ? "#0f172a" : accentForKind(toast.kind),
                          opacity: 0.45,
                        }}
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            )}

            <div className={`tnk-viewport-meta${position === "bottom-right" ? "" : " at-top"}`}>
              <span>
                {copy.grammars[grammar]} · {copy.positions[position]} · {toasts.length}{" "}
                {copy.activeCountLabel}
              </span>
              <span>{copy.hoverPauseHint}</span>
            </div>
          </div>
        </section>

        {/* Companion Feedback Gallery */}
        <div className="tnk-gallery">
          {/* 01: Inline Semantic Alert Banners */}
          <section className="tnk-card">
            <div className="tnk-card-head">
              <div className="tnk-title-group">
                <span className="tnk-index">{copy.gallery.banners.index}</span>
                <div>
                  <h2 className="tnk-card-title">{copy.gallery.banners.title}</h2>
                  <p className="tnk-card-sub">{copy.gallery.banners.subtitle}</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {dismissedBanners.length > 0 ? (
                  <button
                    type="button"
                    className="tnk-copy-btn"
                    onClick={() => setDismissedBanners([])}
                  >
                    <RotateCcw size={13} />
                    <span>{copy.gallery.banners.restoreBtn}</span>
                  </button>
                ) : null}
                {renderCopyBtn("banners", copy.gallery.banners.title)}
              </div>
            </div>
            <div className="tnk-stage">
              {visibleBanners.length === 0 ? (
                <div style={{ textAlign: "center", padding: "1.5rem", color: "#64748b", fontSize: "0.85rem" }}>
                  {copy.gallery.banners.allDismissed}
                </div>
              ) : (
                <div className="tnk-banners">
                  {visibleBanners.map(({ key, icon: Icon }) => {
                    const item = copy.gallery.banners.items[key];
                    return (
                      <div
                        key={key}
                        className={`tnk-banner b-${key}`}
                        role={key === "error" ? "alert" : "status"}
                      >
                        <Icon size={18} style={{ marginTop: 1 }} aria-hidden="true" />
                        <div>
                          <div className="tnk-banner-title">{item.title}</div>
                          <p className="tnk-banner-body">{item.body}</p>
                        </div>
                        <button
                          type="button"
                          className="tnk-close-btn"
                          aria-label={copy.dismissAria}
                          onClick={() => setDismissedBanners((prev) => [...prev, key])}
                        >
                          <X size={15} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* 02: Live Pulse Status Badges */}
          <section className="tnk-card">
            <div className="tnk-card-head">
              <div className="tnk-title-group">
                <span className="tnk-index">{copy.gallery.badges.index}</span>
                <div>
                  <h2 className="tnk-card-title">{copy.gallery.badges.title}</h2>
                  <p className="tnk-card-sub">{copy.gallery.badges.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("badges", copy.gallery.badges.title)}
            </div>
            <div className="tnk-stage">
              <div className="tnk-badges-grid">
                {(["online", "syncing", "degraded", "offline"] as const).map((status) => {
                  const data = copy.gallery.badges.labels[status];
                  return (
                    <div key={status} className="tnk-status-tile">
                      <span className={`tnk-badge-pill s-${status}`} role="status">
                        {status === "syncing" ? (
                          <Loader2 size={13} className="tnk-spin" aria-hidden="true" />
                        ) : (
                          <span
                            className={`tnk-pulse-dot${status === "online" || status === "degraded" ? " is-ring" : ""}`}
                            aria-hidden="true"
                          />
                        )}
                        {data.label}
                      </span>
                      <div className="tnk-metric-row">
                        <span>{data.detail}</span>
                        <span className="tnk-metric-val">{data.metric}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 03: Clean Empty-State Card */}
          <section className="tnk-card">
            <div className="tnk-card-head">
              <div className="tnk-title-group">
                <span className="tnk-index">{copy.gallery.emptyState.index}</span>
                <div>
                  <h2 className="tnk-card-title">{copy.gallery.emptyState.title}</h2>
                  <p className="tnk-card-sub">{copy.gallery.emptyState.subtitle}</p>
                </div>
              </div>
              {renderCopyBtn("emptyState", copy.gallery.emptyState.title)}
            </div>
            <div className="tnk-stage">
              <div className="tnk-empty-card" aria-busy={emptyStatePhase === "loading"}>
                <div className={`tnk-empty-icon${emptyStatePhase === "restored" ? " is-ok" : ""}`}>
                  {emptyStatePhase === "restored" ? <CheckCircle2 size={24} /> : <Layers size={24} />}
                </div>
                <h3 style={{ margin: 0, fontSize: "1.02rem", fontWeight: 700, letterSpacing: "-0.015em" }}>
                  {emptyStatePhase === "restored"
                    ? copy.gallery.emptyState.restoredTitle
                    : copy.gallery.emptyState.cardTitle}
                </h3>
                <p style={{ margin: 0, maxWidth: "46ch", fontSize: "0.85rem", lineHeight: 1.55, color: "var(--color-text-muted, #475569)" }}>
                  {emptyStatePhase === "restored"
                    ? copy.gallery.emptyState.restoredDesc
                    : copy.gallery.emptyState.cardDesc}
                </p>
                <div className="tnk-empty-actions">
                  {emptyStatePhase === "restored" ? (
                    <button
                      type="button"
                      className="tnk-btn-ghost"
                      onClick={() => setEmptyStatePhase("idle")}
                    >
                      <RotateCcw size={14} />
                      <span>{copy.gallery.emptyState.resetCta}</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="tnk-btn-dark"
                        onClick={handleRestoreEmpty}
                        disabled={emptyStatePhase === "loading"}
                      >
                        {emptyStatePhase === "loading" ? (
                          <Loader2 size={14} className="tnk-spin" />
                        ) : null}
                        <span>
                          {emptyStatePhase === "loading"
                            ? copy.gallery.emptyState.restoringCta
                            : copy.gallery.emptyState.primaryCta}
                        </span>
                      </button>
                      <button
                        type="button"
                        className="tnk-btn-ghost"
                        onClick={() => setEmptyStatePhase("idle")}
                      >
                        {copy.gallery.emptyState.secondaryCta}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        <p className="tnk-footer">{copy.footerNote}</p>
      </main>
    </div>
  );
}
