import type { StyleMeta } from "@/lib/types";

export function StyleThumbnail({ meta }: { meta: StyleMeta }) {
  const [canvas, surface, ink, accent] = meta.palette.map((p) => p.hex);

  if (meta.slug === "liquid-glass") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden p-4 select-none"
        style={{
          background:
            "radial-gradient(60% 70% at 15% 20%, rgba(56, 189, 248, 0.52), transparent 70%), radial-gradient(55% 65% at 88% 82%, rgba(99, 102, 241, 0.42), transparent 70%), #EAF2FF",
          color: ink || "#0B1324",
        }}
      >
        {/* Floating Glass Capsule */}
        <div
          className="flex items-center justify-between rounded-full px-3 py-1 text-[9px]"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.72)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.85)",
            boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.95)",
          }}
        >
          <span className="font-semibold">LUMEN OS</span>
          <span
            className="rounded-full px-2 py-0.5 text-[8px] font-semibold text-white"
            style={{ backgroundColor: accent || "#0066FF" }}
          >
            2.6
          </span>
        </div>

        {/* Concentric Glass Shell */}
        <div
          className="my-auto rounded-2xl p-2.5"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.56)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255, 255, 255, 0.82)",
            boxShadow:
              "0 12px 24px -12px rgba(15, 23, 42, 0.22), inset 0 1.5px 0 rgba(255, 255, 255, 0.95)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold">Spatial Glass</span>
            <span
              className="inline-flex h-3.5 w-6 items-center justify-end rounded-full p-0.5"
              style={{ backgroundColor: accent || "#0066FF" }}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5 text-center font-mono text-[8px]">
            <span className="rounded-lg bg-white/75 py-1">35%</span>
            <span
              className="rounded-lg bg-white py-1 font-semibold"
              style={{ color: accent || "#0066FF" }}
            >
              65%
            </span>
            <span className="rounded-lg bg-white/75 py-1">100%</span>
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "prism-kinetic") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden p-4 select-none"
        style={{
          backgroundColor: canvas || "#06070A",
          backgroundImage:
            "radial-gradient(60% 60% at 80% 15%, rgba(0, 240, 255, 0.2), transparent 68%), radial-gradient(50% 50% at 20% 85%, rgba(255, 51, 102, 0.18), transparent 70%)",
          color: "#F8FAFC",
        }}
      >
        <div className="flex items-center justify-between text-[9px] font-mono">
          <span className="font-bold tracking-tight text-white">HYPERION</span>
          <span
            className="rounded-full px-2 py-0.5 text-[8px] font-bold"
            style={{ backgroundColor: "#CCFF00", color: "#06070A" }}
          >
            120 FPS
          </span>
        </div>

        {/* Holographic Foil Frame */}
        <div
          className="my-auto rounded-xl p-[1.5px]"
          style={{
            background:
              "linear-gradient(125deg, #00F0FF, #CCFF00, #FF3366, #FFAA00)",
          }}
        >
          <div className="flex items-center justify-between rounded-[10.5px] bg-[#0D1017] px-3 py-2.5">
            <div>
              <div className="font-mono text-[8px] text-cyan-300">
                PRISM REFRACT
              </div>
              <div className="mt-0.5 text-[11px] font-bold tracking-tight">
                KINETIC OPTICS
              </div>
            </div>
            <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
              <circle cx="20" cy="20" r="15" fill="none" stroke="#00F0FF" strokeWidth="1.5" strokeDasharray="6 3" />
              <polygon points="20,8 31,28 9,28" fill="none" stroke="#FF3366" strokeWidth="1.5" />
              <circle cx="20" cy="20" r="3.5" fill="#CCFF00" />
            </svg>
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "editorial-atelier") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden p-4 select-none"
        style={{ backgroundColor: canvas || "#F7F3EC", color: ink || "#191715" }}
      >
        <div
          className="flex items-center justify-between border-b pb-1.5 text-[9px]"
          style={{ borderColor: "rgba(25, 23, 21, 0.16)" }}
        >
          <span className="font-serif tracking-[0.2em] font-medium">
            MAISON VERLAIR
          </span>
          <span className="font-mono text-[8px] opacity-70">N° 14</span>
        </div>

        <div className="grid grid-cols-12 items-center gap-3 my-auto">
          <div className="col-span-7 space-y-1.5">
            <div
              className="font-mono text-[7.5px] tracking-widest"
              style={{ color: accent || "#9A4A2B" }}
            >
              CHAPTER I
            </div>
            <div className="font-serif text-[12px] font-medium leading-tight">
              Objects shaped by mineral quiet.
            </div>
            <div className="inline-block bg-[#191715] px-2 py-0.5 text-[8px] text-[#F7F3EC]">
              Archive
            </div>
          </div>
          <div
            className="col-span-5 flex items-center justify-center border p-2"
            style={{
              backgroundColor: surface || "#ECE6DA",
              borderColor: "rgba(25, 23, 21, 0.16)",
            }}
          >
            <svg viewBox="0 0 60 52" className="w-12 h-10" aria-hidden="true">
              <circle cx="44" cy="14" r="8" fill="#9A4A2B" />
              <path
                d="M12 44 L12 24 C12 13, 30 13, 30 24 L30 44 Z"
                fill="#F7F3EC"
                stroke="#191715"
                strokeWidth="1.2"
              />
              <rect x="30" y="30" width="18" height="14" fill="#D9CEBC" stroke="#191715" strokeWidth="1.2" />
            </svg>
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "ai-canvas-product") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden p-4 select-none"
        style={{ backgroundColor: canvas || "#FCFCFA", color: ink || "#151513" }}
      >
        <div className="flex items-center justify-between text-[9px]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span
              className="h-2.5 w-2.5 rounded-xs"
              style={{ backgroundColor: accent || "#DF4B2F" }}
            />
            Noteweave
          </span>
          <span className="rounded bg-[#151513] px-2 py-0.5 text-[8px] font-medium text-white">
            Try Free
          </span>
        </div>

        <div
          className="my-auto rounded-lg border bg-white p-2.5"
          style={{
            borderColor: "#E5E2DA",
            boxShadow: "0 8px 18px -10px rgba(21, 21, 19, 0.16)",
          }}
        >
          <div className="flex items-center justify-between border-b border-[#E5E2DA] pb-1.5 text-[8px] font-medium">
            <span>Offline Sync Spec v3</span>
            <span
              className="rounded px-1.5 py-0.5 text-[7.5px] font-semibold"
              style={{ backgroundColor: "#FDF0ED", color: "#B8371E" }}
            >
              AI Cited
            </span>
          </div>
          <div className="mt-2 space-y-1 text-[8px]">
            <div className="flex items-center gap-1.5 text-neutral-500 line-through">
              <span className="inline-block h-2 w-2 rounded-xs bg-emerald-600" />
              <span>Persist CRDT snapshots</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-xs border border-neutral-400" />
              <span>Verify sub-50ms search</span>
            </div>
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "obsidian-flagship") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden p-4 select-none"
        style={{
          backgroundColor: canvas || "#0A0A0B",
          backgroundImage:
            "radial-gradient(65% 55% at 50% 0%, rgba(201, 169, 110, 0.2), transparent 72%)",
          color: ink || "#F5F2EB",
        }}
      >
        <div
          className="flex items-center justify-between border-b pb-1.5 text-[8px]"
          style={{ borderColor: "rgba(201, 169, 110, 0.24)" }}
        >
          <span className="tracking-[0.2em] font-semibold">ATELIER VANCE</span>
          <span style={{ color: accent || "#C9A96E" }}>GENÈVE</span>
        </div>

        <div
          className="my-auto flex items-center justify-between gap-3 border p-2.5"
          style={{
            backgroundColor: surface || "#141416",
            borderColor: "rgba(201, 169, 110, 0.26)",
          }}
        >
          <div>
            <div
              className="font-mono text-[7.5px] tracking-widest"
              style={{ color: accent || "#C9A96E" }}
            >
              CALIBRE 09
            </div>
            <div className="mt-0.5 font-serif text-[11px] font-medium leading-tight">
              Architecture in fifths of a second.
            </div>
          </div>
          <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" aria-hidden="true">
            <circle cx="24" cy="24" r="20" fill="#0B0B0D" stroke="#C9A96E" strokeWidth="1.5" />
            <circle cx="24" cy="24" r="10" fill="none" stroke="#DEC38F" strokeWidth="1" />
            <line x1="10" y1="24" x2="38" y2="24" stroke="#C9A96E" strokeWidth="1.5" />
            <circle cx="24" cy="24" r="2.5" fill="#9A4A2B" />
          </svg>
        </div>

      </div>
    );
  }

  if (meta.slug === "neo-brutalist") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden p-4 select-none"
        style={{ backgroundColor: canvas || "#FFFDF7", color: accent || "#111111" }}
      >
        <div className="flex items-center justify-between text-[9px] font-bold">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 border border-[#111111] bg-[#FFD43B]" />
            KRAFTWERK
          </span>
          <span
            className="rounded-full border border-[#111111] px-2 py-0.5 font-mono text-[8px]"
            style={{ backgroundColor: "#2EE59D" }}
          >
            95% PAYOUT
          </span>
        </div>

        <div
          className="my-auto rounded-lg border-2 border-[#111111] p-2.5"
          style={{
            backgroundColor: surface || "#FFD43B",
            boxShadow: "4px 4px 0 #111111",
          }}
        >
          <div className="text-[11px] font-extrabold leading-tight tracking-tight">
            ZERO BLUR. HARD SHADOWS.
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="rounded border border-[#111111] bg-white px-2 py-0.5 font-mono text-[8px] font-bold">
              $28 INDIE
            </span>
            <span
              className="rounded border border-[#111111] bg-[#111111] px-2 py-0.5 font-mono text-[8px] font-bold text-[#FFD43B]"
              style={{ boxShadow: "2px 2px 0 #FFFFFF" }}
            >
              DROP NOW
            </span>
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "hardware-minimal") {
    return (
      <div
        className="relative flex h-48 w-full flex-col items-center justify-between overflow-hidden p-4 select-none"
        style={{ backgroundColor: canvas || "#FFFFFF", color: ink || "#1D1D1F" }}
      >
        <div className="flex w-full items-center justify-between text-[10px] font-medium opacity-70">
          <span>AURA S1</span>
          <span
            className="rounded-full px-2 py-0.5 text-[9px] text-white"
            style={{ backgroundColor: accent || "#0071E3" }}
          >
            Order
          </span>
        </div>

        <div className="text-center">
          <div className="text-[11px] font-semibold tracking-tight">
            Pure acoustic precision.
          </div>
          <div className="mt-1 flex items-center justify-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-300 ring-1 ring-blue-600 ring-offset-1" />
            <span className="h-2 w-2 rounded-full bg-zinc-800" />
            <span className="h-2 w-2 rounded-full bg-stone-300" />
          </div>
        </div>

        <div
          className="flex w-full items-center justify-center rounded-xl py-3"
          style={{ backgroundColor: surface || "#F5F5F7" }}
        >
          <div className="flex items-center gap-3">
            <div className="h-7 w-3 rounded-full bg-zinc-300 border border-zinc-400/50" />
            <div className="h-8 w-8 rounded-t-full border-t-[3px] border-x-[3px] border-zinc-400" />
            <div className="h-7 w-3 rounded-full bg-zinc-300 border border-zinc-400/50" />
          </div>
        </div>
      </div>
    );
  }

  if (meta.slug === "corporate-trust") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden p-4 select-none"
        style={{ backgroundColor: canvas || "#FFFFFF", color: ink || "#0F172A" }}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-2 text-[10px]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span
              className="h-2.5 w-2.5 rounded-xs"
              style={{ backgroundColor: accent || "#2563EB" }}
            />
            Meridian
          </span>
          <span
            className="rounded px-1.5 py-0.5 text-[9px] font-medium text-white"
            style={{ backgroundColor: accent || "#2563EB" }}
          >
            Start pilot
          </span>
        </div>

        <div className="grid grid-cols-12 items-center gap-3 my-auto">
          <div className="col-span-6 space-y-1.5">
            <div
              className="text-[8px] font-semibold uppercase tracking-wider"
              style={{ color: accent || "#2563EB" }}
            >
              Treasury API
            </div>
            <div className="text-[11px] font-semibold leading-tight">
              Deterministic global settlement.
            </div>
            <div className="h-1.5 w-16 rounded bg-slate-200" />
          </div>
          <div
            className="col-span-6 rounded-lg border border-slate-200 p-2 text-[9px]"
            style={{ backgroundColor: surface || "#F8FAFC" }}
          >
            <div className="flex justify-between border-b border-slate-200 pb-1 font-mono text-[8px] text-slate-500">
              <span>LEDGER</span>
              <span className="text-emerald-600">99.998%</span>
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[8px]">
              <span>USD/EUR</span>
              <span className="font-semibold">$2.45M</span>
            </div>
            <div className="mt-1 flex justify-between font-mono text-[8px]">
              <span>GBP/SGD</span>
              <span className="font-semibold">$890K</span>
            </div>
          </div>
        </div>

        <div
          className="grid grid-cols-3 divide-x divide-slate-200 rounded border border-slate-200 py-1.5 text-center font-mono text-[8px]"
          style={{ backgroundColor: surface || "#F8FAFC" }}
        >
          <span>$142B+</span>
          <span>135 Rails</span>
          <span>SOC 2 II</span>
        </div>
      </div>
    );
  }

  if (meta.slug === "dark-precision-saas") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden p-4 select-none"
        style={{
          backgroundColor: canvas || "#09090B",
          backgroundImage:
            "radial-gradient(70% 50% at 50% 0%, rgba(56, 189, 248, 0.16), transparent 70%)",
          color: ink || "#FAFAFA",
        }}
      >
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-semibold tracking-tight text-zinc-100">KINETIX</span>
          <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[8px] text-zinc-400">
            ⌘K
          </span>
        </div>

        <div className="text-center">
          <span
            className="inline-block rounded-full border border-white/10 px-2 py-0.5 font-mono text-[8px]"
            style={{ color: accent || "#38BDF8", backgroundColor: surface || "#121216" }}
          >
            SUB-MS TRACING
          </span>
          <div className="mt-1.5 text-[11px] font-semibold tracking-tight text-zinc-50">
            Built for systems that cannot stall.
          </div>
        </div>

        <div
          className="rounded-lg border border-white/10 p-2 font-mono text-[8px]"
          style={{ backgroundColor: surface || "#121216" }}
        >
          <div className="flex items-center justify-between text-zinc-400">
            <span>edge.auth.verify</span>
            <span className="text-emerald-400">0.42 ms</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between text-zinc-400">
            <span>billing.ledger</span>
            <span className="text-amber-300">18.60 ms</span>
          </div>
        </div>
      </div>
    );
  }

  if (meta.slug === "progress-bars") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-center overflow-hidden p-5 select-none"
        style={{
          background:
            "radial-gradient(60% 70% at 18% 15%, rgba(0, 102, 255, 0.12), transparent 70%), #F8FAFC",
          color: ink || "#0F172A",
        }}
      >
        <div className="space-y-3">
          {/* Fluid Bar */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="codex-thumb-progress h-full w-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #0066FF, #38BDF8)",
                }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <div className="grid flex-1 grid-cols-10 gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2 rounded-[2px] border border-[#111111]"
                    style={{
                      backgroundColor: i < 7 ? "#FFD43B" : "#FFFFFF",
                    }}
                  />
                ))}
              </div>
              <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
                <circle cx="18" cy="18" r="14" fill="none" stroke="#E2E8F0" strokeWidth="3.5" />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="60 88"
                  transform="rotate(-90 18 18)"
                />
              </svg>
            </div>
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "loading-orbitals") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-center overflow-hidden p-5 select-none"
        style={{
          backgroundColor: canvas || "#09090B",
          backgroundImage:
            "radial-gradient(55% 60% at 50% 45%, rgba(56, 189, 248, 0.14), transparent 70%)",
          color: "#F8FAFC",
        }}
      >
        <div className="grid grid-cols-3 items-center justify-items-center gap-3">
          {/* Dual Arc Orbital */}
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#13131A]">
            <svg viewBox="0 0 36 36" className="codex-thumb-spin h-7 w-7" aria-hidden="true">
              <circle cx="18" cy="18" r="13" fill="none" stroke="rgba(56,189,248,0.2)" strokeWidth="2.5" />
              <path d="M18 5 A13 13 0 0 1 31 18" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Equalizer Bars */}
          <div className="flex h-12 w-12 items-end justify-center gap-1 rounded-xl border border-white/10 bg-[#13131A] pb-3.5">
            <span className="codex-thumb-pulse h-3 w-1 rounded-full bg-[#38BDF8]" />
            <span className="codex-thumb-pulse h-5 w-1 rounded-full bg-[#CCFF00]" style={{ animationDelay: "180ms" }} />
            <span className="codex-thumb-pulse h-4 w-1 rounded-full bg-[#38BDF8]" style={{ animationDelay: "360ms" }} />
          </div>

          {/* Sonar Ping */}
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#13131A]">
            <span className="codex-thumb-pulse absolute h-7 w-7 rounded-full border border-[#CCFF00]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CCFF00]" />
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "step-indicators") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-center overflow-hidden p-5 select-none"
        style={{
          backgroundColor: canvas || "#0B0D12",
          color: "#F8FAFC",
        }}
      >
        <div className="space-y-3">
          {/* Horizontal Stepper */}
          <div className="rounded-xl border border-white/10 bg-[#141821] p-3.5">
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34D399] text-[9px] font-bold text-[#0B0D12]">
                ✓
              </span>
              <span className="h-0.5 flex-1 bg-[#34D399]" />
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34D399] text-[9px] font-bold text-[#0B0D12]">
                ✓
              </span>
              <span className="h-0.5 flex-1 bg-[#38BDF8]" />
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#38BDF8] bg-[#38BDF8]/20 text-[9px] font-mono text-[#38BDF8]">
                3
              </span>
              <span className="h-0.5 flex-1 bg-white/15" />
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/20 text-[9px] font-mono text-slate-500">
                4
              </span>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-1.5">
              <span className="h-1.5 rounded-full bg-[#34D399]" />
              <span className="h-1.5 rounded-full bg-[#34D399]" />
              <span className="h-1.5 rounded-full bg-[#38BDF8]" />
              <span className="h-1.5 rounded-full bg-white/15" />
            </div>
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "skeleton-shimmer") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-center overflow-hidden p-5 select-none"
        style={{ backgroundColor: canvas || "#FAFAFA", color: "#0F172A" }}
      >
        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="codex-thumb-shimmer relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#E9EDF3]" />
            <div className="flex-1 space-y-2">
              <div className="codex-thumb-shimmer relative h-2.5 w-3/4 overflow-hidden rounded bg-[#E9EDF3]" />
              <div className="codex-thumb-shimmer relative h-2 w-1/2 overflow-hidden rounded bg-[#E9EDF3]" />
            </div>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="codex-thumb-shimmer relative h-2 w-full overflow-hidden rounded bg-[#E9EDF3]" />
            <div className="codex-thumb-shimmer relative h-2 w-5/6 overflow-hidden rounded bg-[#E9EDF3]" />
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "toast-notifications") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-center overflow-hidden p-5 select-none"
        style={{ backgroundColor: canvas || "#F7F8FA", color: "#0F172A" }}
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-white px-3 py-2 shadow-xs">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span className="text-[10px] font-semibold">Deployment ready</span>
            </div>
            <span className="font-mono text-[8px] text-slate-400">now</span>
          </div>
          <div className="mx-2 flex items-center justify-between rounded-lg border border-amber-200 bg-white/90 px-3 py-1.5 opacity-85">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
              <span className="text-[9.5px] font-medium">Retrying webhook…</span>
            </div>
            <span className="font-mono text-[8px] font-semibold text-slate-600">Undo</span>
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "tactile-controls") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-center overflow-hidden p-5 select-none"
        style={{ backgroundColor: canvas || "#FCFCFA", color: "#111111" }}
      >
        <div className="flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-2.5">
            <span
              className="rounded-lg px-3 py-1.5 text-[10px] font-semibold text-white"
              style={{ backgroundColor: "#0066FF" }}
            >
              Saved ✓
            </span>
            <span
              className="rounded-lg border-2 border-[#111111] bg-[#FFD43B] px-3 py-1 text-[10px] font-bold"
              style={{ boxShadow: "3px 3px 0 #111111" }}
            >
              Press me
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-9 items-center justify-end rounded-full bg-[#10B981] p-0.5">
              <span className="h-4 w-4 rounded-full bg-white shadow-xs" />
            </span>
            <span className="rounded-md border border-neutral-200 bg-white px-2.5 py-1 font-mono text-[9px] text-neutral-700">
              Hold to delete
            </span>
          </div>
        </div>

      </div>
    );
  }

  if (meta.slug === "retro-desktop-os") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-center overflow-hidden p-4 select-none"
        style={{
          backgroundColor: canvas || "#EFE9DC",
          backgroundImage:
            "radial-gradient(rgba(26, 23, 21, 0.14) 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      >
        {/* Top OS Menu Strip */}
        <div className="mb-2.5 flex items-center justify-between border-b-2 border-[#1A1715] bg-[#FAF7F0] px-2.5 py-1 text-[8px] font-bold text-[#1A1715]">
          <span>SUNSET OS</span>
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
            <span className="h-2 w-2 rounded-full bg-[#00A896]" />
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          </span>
        </div>

        {/* Overlapping Classic Windows */}
        <div className="relative mx-auto h-24 w-full max-w-[230px]">
          <div
            className="absolute right-0 top-1 w-28 rounded-sm border-2 border-[#1A1715] bg-[#FAF7F0]"
            style={{ boxShadow: "3px 3px 0 #1A1715" }}
          >
            <div className="flex items-center gap-1 border-b-2 border-[#1A1715] bg-[#00A896] px-1.5 py-0.5">
              <span className="h-1.5 w-1.5 border border-[#1A1715] bg-[#FAF7F0]" />
              <span className="h-0.5 flex-1 bg-[#1A1715]/40" />
            </div>
            <div className="flex items-center justify-center gap-1.5 p-2.5">
              <span className="h-5 w-5 rounded-full border-2 border-[#1A1715] bg-[#EFE9DC]" />
              <span className="h-5 w-5 rounded-full border-2 border-[#1A1715] bg-[#FF5A36]" />
            </div>
          </div>

          <div
            className="absolute left-0 top-4 w-32 rounded-sm border-2 border-[#1A1715] bg-[#FAF7F0]"
            style={{ boxShadow: "4px 4px 0 #1A1715" }}
          >
            <div className="flex items-center gap-1 border-b-2 border-[#1A1715] bg-[#FF5A36] px-1.5 py-0.5">
              <span className="h-1.5 w-1.5 border border-[#1A1715] bg-[#FAF7F0]" />
              <span className="h-0.5 flex-1 bg-[#1A1715]/40" />
            </div>
            <div className="grid grid-cols-6 gap-1 p-2">
              {[
                0, 1, 0, 0, 1, 0,
                1, 1, 1, 1, 1, 1,
                0, 1, 1, 1, 1, 0,
                0, 0, 1, 1, 0, 0,
              ].map((on, i) => (
                <span
                  key={i}
                  className="h-2.5 w-full rounded-[1px]"
                  style={{
                    backgroundColor: on ? "#FF5A36" : "#E5DEC9",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mini Dock */}
        <div className="mx-auto mt-2 flex items-center gap-1.5 rounded-full border-2 border-[#1A1715] bg-[#FAF7F0] px-2.5 py-1">
          <span className="h-2.5 w-2.5 rounded-xs bg-[#FF5A36]" />
          <span className="h-2.5 w-2.5 rounded-xs bg-[#00A896]" />
          <span className="h-2.5 w-2.5 rounded-xs bg-[#2563EB]" />
          <span className="h-2.5 w-2.5 rounded-xs bg-[#1A1715]" />
        </div>
      </div>
    );
  }

  if (meta.slug === "bento-spotlight") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-center overflow-hidden p-5 select-none"
        style={{
          backgroundColor: canvas || "#07080B",
          backgroundImage:
            "radial-gradient(60% 55% at 50% 0%, rgba(56, 189, 248, 0.28), transparent 72%)",
        }}
      >
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2 relative overflow-hidden rounded-xl border border-sky-400/50 bg-[#101218] p-3">
            <div className="h-1.5 w-12 rounded-full bg-sky-400/80" />
            <svg viewBox="0 0 120 34" className="mt-2 h-8 w-full" aria-hidden="true">
              <path
                d="M6 17 C36 2, 84 32, 114 17"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <circle cx="8" cy="17" r="3.5" fill="#38BDF8" />
              <circle cx="60" cy="17" r="4.5" fill="#B4FF39" />
              <circle cx="112" cy="17" r="3.5" fill="#FB7185" />
            </svg>
          </div>
          <div className="rounded-xl border border-white/15 bg-[#101218] p-3 flex flex-col items-center justify-center gap-1.5">
            <span className="h-6 w-6 rounded-lg bg-gradient-to-br from-sky-400 to-lime-300 opacity-90" />
            <span className="h-1.5 w-8 rounded-full bg-white/25" />
          </div>
          <div className="rounded-xl border border-white/15 bg-[#101218] p-2.5 flex items-center justify-center gap-1">
            <span className="h-5 w-5 rounded border border-white/20 bg-white/10" />
            <span className="h-5 w-5 rounded border border-sky-400/60 bg-sky-400/20" />
          </div>
          <div className="col-span-2 rounded-xl border border-white/15 bg-[#101218] p-3 flex items-center justify-between gap-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-8 rounded-full bg-white/20" />
              <span className="h-2.5 w-14 rounded-full bg-lime-300/80" />
            </div>
            <span className="h-4 w-4 rounded-full bg-sky-400/30 ring-2 ring-sky-400/70" />
          </div>
        </div>
      </div>
    );
  }

  if (meta.slug === "spatial-canvas") {
    return (
      <div
        className="relative flex h-48 w-full flex-col justify-center overflow-hidden p-4 select-none"
        style={{
          backgroundColor: canvas || "#F6F7F9",
          backgroundImage:
            "radial-gradient(rgba(17, 24, 39, 0.16) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div className="relative mx-auto h-32 w-full max-w-[240px]">
          {/* Curved Bezier Connector */}
          <svg
            viewBox="0 0 240 128"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M78 44 C112 44, 118 76, 150 76"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <circle cx="78" cy="44" r="3" fill="#2563EB" />
            <circle cx="150" cy="76" r="3" fill="#2563EB" />
          </svg>

          {/* Left Artboard Node */}
          <div className="absolute left-2 top-4 w-20 rounded-lg border-2 border-[#2563EB] bg-white p-2 shadow-sm">
            <div className="h-2 w-10 rounded bg-blue-600/80" />
            <div className="mt-1.5 h-1.5 w-full rounded bg-slate-200" />
            <div className="mt-1 h-1.5 w-2/3 rounded bg-slate-200" />
          </div>

          {/* Right Artboard Node */}
          <div className="absolute right-2 top-11 w-20 rounded-lg border border-slate-300 bg-white p-2 shadow-sm">
            <div className="h-8 w-full rounded bg-slate-100" />
            <div className="mt-1.5 h-1.5 w-10 rounded bg-slate-300" />
          </div>

          {/* Sticky Note */}
          <div
            className="absolute bottom-2 left-10 h-11 w-14 rounded-sm border border-amber-300 bg-[#FEF08A] p-1.5 shadow-sm"
            style={{ transform: "rotate(-4deg)" }}
          >
            <div className="h-1 w-8 rounded bg-amber-600/40" />
            <div className="mt-1 h-1 w-6 rounded bg-amber-600/30" />
          </div>

          {/* Collaborator Cursor */}
          <svg
            viewBox="0 0 18 18"
            className="codex-thumb-pulse absolute right-11 top-4 h-4 w-4"
            aria-hidden="true"
          >
            <polygon points="2,2 15,8 9,10 7,16" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>
        </div>
      </div>
    );
  }

  if (meta.slug === "spotlight-cards") {
    return (
      <div
        className="relative flex h-48 w-full items-center justify-center overflow-hidden p-5 select-none"
        style={{
          backgroundColor: canvas || "#07080C",
          backgroundImage:
            "radial-gradient(50% 60% at 30% 30%, rgba(56, 189, 248, 0.2), transparent 70%), radial-gradient(50% 60% at 75% 75%, rgba(167, 139, 250, 0.22), transparent 70%)",
        }}
      >
        <div
          className="relative h-28 w-44 rounded-2xl p-[1.5px]"
          style={{
            background:
              "linear-gradient(125deg, #38BDF8, #A78BFA, rgba(255,255,255,0.12), #CCFF00)",
            transform: "perspective(520px) rotateY(-12deg) rotateX(6deg)",
            boxShadow: "0 18px 40px -16px rgba(56, 189, 248, 0.38)",
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[14.5px] bg-[#11131A] p-3.5">
            <div
              className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.28), transparent 70%)",
              }}
            />
            <div className="h-2 w-12 rounded-full bg-gradient-to-r from-sky-400 to-violet-400" />
            <div className="space-y-1.5">
              <div className="h-2 w-24 rounded-full bg-white/80" />
              <div className="h-1.5 w-16 rounded-full bg-white/25" />
            </div>
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-sky-400" />
              <span className="h-3 w-3 rounded-full bg-violet-400" />
              <span className="h-3 w-3 rounded-full bg-lime-300" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (meta.slug === "magnetic-dock") {
    return (
      <div
        className="relative flex h-48 w-full flex-col items-center justify-center gap-5 overflow-hidden p-5 select-none"
        style={{
          backgroundColor: canvas || "#09090D",
          backgroundImage:
            "radial-gradient(60% 55% at 50% 80%, rgba(56, 189, 248, 0.16), transparent 70%)",
        }}
      >
        {/* Dynamic Island Capsule */}
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black px-3.5 py-1.5 shadow-lg">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <div className="flex items-end gap-0.5 h-3">
            <span className="codex-thumb-pulse h-2 w-0.5 rounded-full bg-sky-400" />
            <span className="codex-thumb-pulse h-3 w-0.5 rounded-full bg-lime-300" />
            <span className="codex-thumb-pulse h-1.5 w-0.5 rounded-full bg-sky-400" />
          </div>
          <span className="h-1.5 w-10 rounded-full bg-white/25" />
        </div>

        {/* Floating Dock with Magnified Center Tile */}
        <div className="flex items-end gap-2 rounded-2xl border border-white/15 bg-white/8 px-3.5 py-2 backdrop-blur-md">
          <span className="h-7 w-7 rounded-xl bg-white/15 border border-white/15" />
          <span className="h-8 w-8 rounded-xl bg-sky-400/25 border border-sky-400/40" />
          <span className="h-11 w-11 -translate-y-1.5 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 shadow-lg shadow-sky-500/35 ring-1 ring-white/40" />
          <span className="h-8 w-8 rounded-xl bg-lime-300/20 border border-lime-300/40" />
          <span className="h-7 w-7 rounded-xl bg-white/15 border border-white/15" />
        </div>
      </div>
    );
  }

  if (meta.slug === "kinetic-typography") {
    return (
      <div
        className="relative flex h-48 w-full flex-col items-center justify-center gap-3 overflow-hidden p-5 select-none"
        style={{
          backgroundColor: canvas || "#08090C",
          backgroundImage:
            "radial-gradient(50% 60% at 50% 50%, rgba(251, 191, 36, 0.14), transparent 72%)",
        }}
      >
        {/* Split-Flap Character Plates */}
        <div className="flex items-center gap-1.5 font-mono text-lg font-bold text-amber-300">
          {["S", "H", "I", "P"].map((ch) => (
            <span
              key={ch}
              className="relative flex h-12 w-10 items-center justify-center rounded-md border border-white/15 bg-[#161922] shadow-md"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-px bg-black/80"
              />
              <span>{ch}</span>
            </span>
          ))}
        </div>

        <div className="h-1 w-28 rounded-full bg-gradient-to-r from-sky-400 via-amber-300 to-lime-300 opacity-85" />
      </div>
    );
  }

  if (meta.slug === "command-beam") {
    return (
      <div
        className="relative flex h-48 w-full items-center justify-center overflow-hidden p-5 select-none"
        style={{
          backgroundColor: canvas || "#08090D",
          backgroundImage:
            "radial-gradient(55% 60% at 50% 50%, rgba(52, 211, 153, 0.14), transparent 72%)",
        }}
      >
        <svg viewBox="0 0 240 112" className="h-28 w-full max-w-[230px]" aria-hidden="true">
          <path d="M28 22 C74 22, 82 56, 120 56" fill="none" stroke="rgba(56,189,248,0.45)" strokeWidth="2" />
          <path d="M28 56 L120 56" fill="none" stroke="rgba(52,211,153,0.75)" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M28 90 C74 90, 82 56, 120 56" fill="none" stroke="rgba(167,139,250,0.45)" strokeWidth="2" />
          <path d="M120 56 C158 56, 168 32, 212 32" fill="none" stroke="rgba(56,189,248,0.7)" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M120 56 C158 56, 168 80, 212 80" fill="none" stroke="rgba(52,211,153,0.55)" strokeWidth="2" />

          <circle cx="28" cy="22" r="9" fill="#131722" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="28" cy="56" r="9" fill="#131722" stroke="#34D399" strokeWidth="1.5" />
          <circle cx="28" cy="90" r="9" fill="#131722" stroke="#A78BFA" strokeWidth="1.5" />

          <circle cx="120" cy="56" r="18" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="120" cy="56" r="6" fill="#34D399" className="codex-thumb-pulse" />

          <circle cx="212" cy="32" r="9" fill="#131722" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="212" cy="80" r="9" fill="#131722" stroke="#34D399" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  // Generic palette-driven fallback for future custom style folders
  const isDark = meta.colorScheme === "dark";
  return (
    <div
      className="relative flex h-48 w-full flex-col justify-between overflow-hidden p-4 select-none"
      style={{
        backgroundColor: canvas || (isDark ? "#0A0A0B" : "#FFFFFF"),
        color: ink || (isDark ? "#FAFAFA" : "#111111"),
      }}
    >
      <div className="flex items-center justify-between text-[9px] font-mono opacity-75">
        <span>{meta.slug}</span>
        <span>{meta.colorScheme}</span>
      </div>

      <div
        className="my-auto rounded-lg p-3"
        style={{
          backgroundColor: surface || (isDark ? "#18181B" : "#F4F4F5"),
          border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)"}`,
        }}
      >
        <div className="text-xs font-semibold truncate">{meta.name.en}</div>
        <div className="mt-2 flex items-center gap-1.5">
          {meta.palette.slice(0, 4).map((swatch) => (
            <span
              key={swatch.name}
              className="h-3 w-6 rounded-sm border border-black/15"
              style={{ backgroundColor: swatch.hex }}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
