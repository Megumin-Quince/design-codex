import type { StyleMeta } from "@/lib/types";

export function StyleThumbnail({ meta }: { meta: StyleMeta }) {
  const [canvas, surface, ink, accent] = meta.palette.map((p) => p.hex);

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
