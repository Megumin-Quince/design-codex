import type { StyleMeta } from "@/lib/types";

export function StyleThumbnail({ meta }: { meta: StyleMeta }) {
  const [canvas, surface, ink, accent] = meta.palette.map((p) => p.hex);

  if (meta.slug === "liquid-glass") {
    return (
      <div
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden p-4 select-none"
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

        <div className="flex items-center justify-between text-[8px] font-mono opacity-75">
          <span>blur(28px)</span>
          <span>R_outer = R_inner + pad</span>
        </div>
      </div>
    );
  }

  if (meta.slug === "prism-kinetic") {
    return (
      <div
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden p-4 select-none"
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

        <div className="flex items-center gap-2 font-mono text-[8px] text-slate-300">
          <span className="text-cyan-300">3D TILT</span>
          <span>{"//"}</span>
          <span className="text-lime-300">WEBGPU</span>
          <span>{"//"}</span>
          <span className="text-rose-400">HOLO FOIL</span>
        </div>
      </div>
    );
  }

  if (meta.slug === "editorial-atelier") {
    return (
      <div
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden p-4 select-none"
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

        <div
          className="flex justify-between border-t pt-1.5 font-mono text-[8px] opacity-70"
          style={{ borderColor: "rgba(25, 23, 21, 0.16)" }}
        >
          <span>KYOTO · COPENHAGEN</span>
          <span>1px HAIRLINE</span>
        </div>
      </div>
    );
  }

  if (meta.slug === "ai-canvas-product") {
    return (
      <div
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden p-4 select-none"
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

        <div className="flex items-center justify-between font-mono text-[8px] text-neutral-500">
          <span>Workspace Sandbox</span>
          <span>Monthly / Annual -20%</span>
        </div>
      </div>
    );
  }

  if (meta.slug === "obsidian-flagship") {
    return (
      <div
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden p-4 select-none"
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

        <div
          className="flex justify-between font-mono text-[8px]"
          style={{ color: accent || "#C9A96E" }}
        >
          <span>84H RESERVE</span>
          <span>28,800 VPH</span>
        </div>
      </div>
    );
  }

  if (meta.slug === "neo-brutalist") {
    return (
      <div
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden p-4 select-none"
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

        <div className="flex items-center justify-between font-mono text-[8px] font-bold">
          <span>2px BORDER</span>
          <span>4px 4px 0 #111</span>
        </div>
      </div>
    );
  }

  if (meta.slug === "hardware-minimal") {
    return (
      <div
        className="relative flex h-44 w-full flex-col items-center justify-between overflow-hidden p-4 select-none"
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
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden p-4 select-none"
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
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden p-4 select-none"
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

  // Generic palette-driven fallback for future custom style folders
  const isDark = meta.colorScheme === "dark";
  return (
    <div
      className="relative flex h-44 w-full flex-col justify-between overflow-hidden p-4 select-none"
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

      <div className="flex gap-1.5 font-mono text-[8px] opacity-70 truncate">
        {meta.tags.slice(0, 3).map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </div>
    </div>
  );
}
