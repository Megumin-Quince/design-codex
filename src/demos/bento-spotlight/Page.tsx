"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  ArrowRight,
  Check,
  Command,
  Copy,
  Cpu,
  Layers,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  BENTO_SPOTLIGHT_COPY,
  type AuraId,
  type KeyId,
  type LowerTabId,
  type PreviewModeId,
  type ScaleId,
} from "./copy";

const AURAS: Record<AuraId, { hex: string; rgb: string }> = {
  cyan: { hex: "#38BDF8", rgb: "56, 189, 248" },
  volt: { hex: "#B4FF39", rgb: "180, 255, 57" },
  rose: { hex: "#FB7185", rgb: "251, 113, 133" },
};

const ODOMETER_VALUES: Record<ScaleId, string> = {
  "10x": "001240",
  "100x": "012400",
  "1k": "124000",
};

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function BentoSpotlightDemo({ lang = "en" }: { lang?: Locale }) {
  const t = pickLocalized(BENTO_SPOTLIGHT_COPY, lang);

  const [aura, setAura] = useState<AuraId>("cyan");
  const [intensity, setIntensity] = useState(72);
  const [copied, setCopied] = useState(false);

  // Tile 1: Signal beams node selection
  const [activeBeamIdx, setActiveBeamIdx] = useState(1);

  // Tile 2: 3D pass tilt
  const [passTilt, setPassTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  // Tile 3: Keyboard shortcut tester
  const [activeKey, setActiveKey] = useState<KeyId>("k");
  const [keyPulse, setKeyPulse] = useState<KeyId | null>(null);

  // Tile 4: Odometer switcher
  const [scale, setScale] = useState<ScaleId>("100x");

  // Tile 6: Mode parity preview
  const [previewMode, setPreviewMode] = useState<PreviewModeId>("obsidian");
  const [parityToggle, setParityToggle] = useState(true);

  // Lower strip: Architecture / Pricing
  const [lowerTab, setLowerTab] = useState<LowerTabId>("architecture");
  const [annualBilling, setAnnualBilling] = useState(true);

  // Cursor-proximity spotlight refs (updated directly on DOM for 0 re-renders)
  const tileRefs = useRef<(HTMLElement | null)[]>([]);
  const pulseTimerRef = useRef<number | null>(null);

  const currentAura = AURAS[aura];
  const auraFactor = intensity / 100;

  const triggerKey = (id: KeyId) => {
    setActiveKey(id);
    setKeyPulse(id);
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    pulseTimerRef.current = window.setTimeout(() => {
      setKeyPulse(null);
    }, 260);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const lower = e.key.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && lower === "k") {
        e.preventDefault();
        triggerKey("k");
      } else if (lower === "g" || lower === "r" || lower === "s") {
        triggerKey(lower);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const handleGridPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    for (const tile of tileRefs.current) {
      if (!tile) continue;
      const rect = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      tile.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
  };

  const handlePassMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setPassTilt({
      rx: Number(((0.5 - y) * 18).toFixed(1)),
      ry: Number(((x - 0.5) * 18).toFixed(1)),
      gx: Math.round(x * 100),
      gy: Math.round(y * 100),
    });
  };

  const copyTokenSpec = async () => {
    const snippet = `:root {\n  --color-bg: #07080b;\n  --color-surface: #101218;\n  --color-aura: ${currentAura.hex};\n  --aura-intensity: ${auraFactor.toFixed(2)};\n}`;
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      // Fallback ignored inside restricted preview frames
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const parityTheme =
    previewMode === "paper"
      ? {
          bg: "#F8FAFC",
          card: "#FFFFFF",
          border: "#E2E8F0",
          ink: "#0F172A",
          muted: "#64748B",
        }
      : previewMode === "graphite"
        ? {
            bg: "#1E222D",
            card: "#272C3A",
            border: "rgba(248,250,252,0.14)",
            ink: "#F8FAFC",
            muted: "#CBD5E1",
          }
        : {
            bg: "#0B0D12",
            card: "#12151E",
            border: "rgba(248,250,252,0.09)",
            ink: "#F8FAFC",
            muted: "#94A3B8",
          };

  const odometerStr = ODOMETER_VALUES[scale];
  const activeKeyObj =
    t.tiles.keys.find((k) => k.id === activeKey) ?? t.tiles.keys[0];
  const activeBeamNode =
    t.tiles.beamsNodes[activeBeamIdx] ?? t.tiles.beamsNodes[0];

  const rootVars = {
    "--bs-aura": currentAura.hex,
    "--bs-aura-rgb": currentAura.rgb,
    "--bs-intensity": String(auraFactor),
    fontFamily: 'var(--font-inter), "Inter", system-ui, sans-serif',
  } as CSSProperties;

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-[#07080B] text-[#F8FAFC]"
      style={rootVars}
    >
      <style>{`
        .bs-spotlight-tile {
          position: relative;
          background: #101218;
          border-radius: 18px;
          --mx: 50%;
          --my: -120px;
          isolation: isolate;
        }
        .bs-spotlight-tile::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: radial-gradient(
            280px circle at var(--mx) var(--my),
            rgba(var(--bs-aura-rgb), calc(0.28 + var(--bs-intensity) * 0.72)),
            rgba(248, 250, 252, 0.08) 60%
          );
          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          z-index: 2;
        }
        .bs-spotlight-tile::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(
            380px circle at var(--mx) var(--my),
            rgba(var(--bs-aura-rgb), calc(0.03 + var(--bs-intensity) * 0.14)),
            transparent 65%
          );
          pointer-events: none;
          z-index: 0;
        }
        .bs-spotlight-content {
          position: relative;
          z-index: 1;
        }
        @keyframes bs-beam-flow {
          from { stroke-dashoffset: 180; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes bs-beam-return {
          from { stroke-dashoffset: -180; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes bs-hero-pulse {
          0%, 100% { opacity: 0.52; }
          50% { opacity: 0.92; }
        }
        .bs-flow-fwd {
          stroke-dasharray: 28 152;
          animation: bs-beam-flow 2.8s linear infinite;
        }
        .bs-flow-rev {
          stroke-dasharray: 22 158;
          animation: bs-beam-return 3.4s linear infinite;
        }
        .bs-hero-beam {
          animation: bs-hero-pulse 4s ease-in-out infinite;
        }
        .bs-grid-bg {
          background-image:
            linear-gradient(to right, rgba(248, 250, 252, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(248, 250, 252, 0.045) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse 70% 62% at 50% 35%, #000 30%, transparent 100%);
        }
        @media (prefers-reduced-motion: reduce) {
          .bs-flow-fwd,
          .bs-flow-rev,
          .bs-hero-beam {
            animation: none !important;
          }
        }
      `}</style>

      {/* Top Obsidian Nav */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#07080B]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-[#101218]"
              style={{
                boxShadow: `0 0 18px rgba(${currentAura.rgb}, ${0.25 + auraFactor * 0.35})`,
              }}
              aria-hidden="true"
            >
              <Zap className="h-3.5 w-3.5" style={{ color: currentAura.hex }} />
            </span>
            <span
              className="text-sm font-bold tracking-[0.06em]"
              style={{
                fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
              }}
            >
              {t.brand}
            </span>
          </div>

          <nav
            aria-label={t.navAria}
            className="hidden items-center gap-6 text-xs font-medium text-[#94A3B8] md:flex"
          >
            <a href="#bs-grid" className="transition-colors hover:text-[#F8FAFC]">
              {t.navLinks[0]}
            </a>
            <a href="#bs-lower" className="transition-colors hover:text-[#F8FAFC]">
              {t.navLinks[1]}
            </a>
            <a
              href="#bs-lower"
              onClick={() => setLowerTab("pricing")}
              className="transition-colors hover:text-[#F8FAFC]"
            >
              {t.navLinks[2]}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <div
              className="flex items-center gap-1 rounded-full border border-white/10 bg-[#101218] p-1"
              role="group"
              aria-label={t.auraLabel}
            >
              {(["cyan", "volt", "rose"] as AuraId[]).map((id) => {
                const active = aura === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={t.auras[id]}
                    aria-pressed={active}
                    onClick={() => setAura(id)}
                    className={[
                      "h-4 w-4 rounded-full transition-transform",
                      active ? "scale-110 ring-2 ring-white ring-offset-1 ring-offset-[#101218]" : "opacity-60 hover:opacity-100",
                    ].join(" ")}
                    style={{ backgroundColor: AURAS[id].hex }}
                  />
                );
              })}
            </div>
            <a
              href="#bs-grid"
              className="rounded-full px-3.5 py-1.5 text-xs font-bold text-[#07080B] transition-transform hover:scale-[1.03]"
              style={{ backgroundColor: currentAura.hex }}
            >
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      {/* Converging SVG Light-Beam Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.06] px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24">
        <div className="bs-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

        {/* Ambient Aura Halo */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[460px] w-[780px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-[110px]"
          style={{
            backgroundColor: currentAura.hex,
            opacity: 0.14 + auraFactor * 0.16,
          }}
          aria-hidden="true"
        />

        {/* Converging SVG Light Beams */}
        <svg
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[360px] w-full max-w-[1200px]"
          viewBox="0 0 1200 360"
          fill="none"
          preserveAspectRatio="xMidYMin slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bsBeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={currentAura.hex} stopOpacity="0" />
              <stop offset="45%" stopColor={currentAura.hex} stopOpacity={String(0.38 + auraFactor * 0.42)} />
              <stop offset="100%" stopColor={currentAura.hex} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[
            "M 60 0 Q 380 180 600 220",
            "M 240 0 Q 450 140 600 220",
            "M 430 0 Q 520 120 600 220",
            "M 770 0 Q 680 120 600 220",
            "M 960 0 Q 750 140 600 220",
            "M 1140 0 Q 820 180 600 220",
          ].map((d, i) => (
            <g key={i}>
              <path
                d={d}
                stroke="url(#bsBeamGrad)"
                strokeWidth="1.5"
                className="bs-hero-beam"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <path
                d={d}
                stroke={currentAura.hex}
                strokeWidth="2"
                strokeLinecap="round"
                className={i % 2 === 0 ? "bs-flow-fwd" : "bs-flow-rev"}
                style={{
                  animationDelay: `${i * 0.4}s`,
                  opacity: 0.45 + auraFactor * 0.55,
                }}
              />
            </g>
          ))}
          <circle
            cx="600"
            cy="220"
            r="5"
            fill={currentAura.hex}
            style={{ opacity: 0.65 + auraFactor * 0.35 }}
          />
        </svg>

        <div className="relative z-10 mx-auto flex max-w-[820px] flex-col items-center text-center">
          <h1
            className="text-[clamp(2.5rem,6.4vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.045em] text-[#F8FAFC]"
            style={{
              fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
            }}
          >
            {t.heroHeadline}
          </h1>

          {/* Live Aura Switcher Pills */}
          <div
            className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#101218]/90 p-1.5"
            role="group"
            aria-label={t.auraLabel}
          >
            {(["cyan", "volt", "rose"] as AuraId[]).map((id) => {
              const active = aura === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setAura(id)}
                  className={[
                    "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold transition-all",
                    active
                      ? "text-[#07080B]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]",
                  ].join(" ")}
                  style={{
                    backgroundColor: active ? AURAS[id].hex : "transparent",
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: active ? "#07080B" : AURAS[id].hex,
                    }}
                    aria-hidden="true"
                  />
                  {t.auras[id]}
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#bs-grid"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-[#07080B] transition-transform hover:scale-[1.03]"
              style={{
                backgroundColor: currentAura.hex,
                boxShadow: `0 0 32px rgba(${currentAura.rgb}, ${0.22 + auraFactor * 0.3})`,
              }}
            >
              {t.heroCtaPrimary}
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={copyTokenSpec}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101218] px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-white/30"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" style={{ color: currentAura.hex }} />
                  {t.heroCopied}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#94A3B8]" />
                  {t.heroCtaSecondary}
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 6-Tile Cursor-Proximity Spotlight Bento Grid */}
      <main className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-16">
        <section id="bs-grid">
          <h2
            className="mb-6 text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-[-0.035em]"
            style={{
              fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
            }}
          >
            {t.gridHeading}
          </h2>

          <div
            onPointerMove={handleGridPointerMove}
            className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-4"
          >
            {/* Tile 1 (Wide): Bi-Directional SVG Signal Beams */}
            <article
              ref={(el) => {
                tileRefs.current[0] = el;
              }}
              className="bs-spotlight-tile p-5 md:col-span-2 lg:col-span-2"
            >
              <div className="bs-spotlight-content flex h-full flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
                    <Sparkles className="h-4 w-4" style={{ color: currentAura.hex }} />
                    {t.tiles.beamsTitle}
                  </h3>
                  <span
                    className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tabular-nums"
                    style={{
                      borderColor: `rgba(${currentAura.rgb}, 0.45)`,
                      color: currentAura.hex,
                      backgroundColor: `rgba(${currentAura.rgb}, 0.1)`,
                    }}
                  >
                    {activeBeamNode.label} · {activeBeamNode.latency}
                  </span>
                </div>

                {/* SVG Signal Routing Stage */}
                <div className="relative rounded-xl border border-white/[0.07] bg-[#0B0D12] px-3 py-6 sm:px-6">
                  <svg
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2"
                    viewBox="0 0 560 64"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 40 32 C 120 8, 160 56, 220 32 S 330 8, 390 32 S 470 56, 520 32"
                      stroke="rgba(248,250,252,0.12)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 40 32 C 120 8, 160 56, 220 32 S 330 8, 390 32 S 470 56, 520 32"
                      stroke={currentAura.hex}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="bs-flow-fwd"
                    />
                    <path
                      d="M 40 32 C 120 56, 160 8, 220 32 S 330 56, 390 32 S 470 8, 520 32"
                      stroke="#F8FAFC"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeOpacity="0.6"
                      className="bs-flow-rev"
                    />
                  </svg>

                  <div className="relative z-10 grid grid-cols-4 gap-2">
                    {t.tiles.beamsNodes.map((node, idx) => {
                      const active = idx === activeBeamIdx;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setActiveBeamIdx(idx)}
                          className={[
                            "flex flex-col items-center gap-1 rounded-xl border px-2 py-2.5 transition-all",
                            active
                              ? "bg-[#161923]"
                              : "border-white/10 bg-[#101218] hover:border-white/25",
                          ].join(" ")}
                          style={{
                            borderColor: active ? currentAura.hex : undefined,
                            boxShadow: active
                              ? `0 0 22px rgba(${currentAura.rgb}, 0.25)`
                              : undefined,
                          }}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: active
                                ? currentAura.hex
                                : "#475569",
                            }}
                          />
                          <span className="truncate text-[11px] font-bold sm:text-xs">
                            {node.label}
                          </span>
                          <span className="font-mono text-[10px] text-[#94A3B8] tabular-nums">
                            {node.latency}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between font-mono text-[11px] text-[#94A3B8]">
                  <span>{activeBeamNode.spec}</span>
                  <span style={{ color: currentAura.hex }}>⇄ DUPLEX</span>
                </div>
              </div>
            </article>

            {/* Tile 2: 3D Pointer-Tilt Holographic Pass */}
            <article
              ref={(el) => {
                tileRefs.current[1] = el;
              }}
              className="bs-spotlight-tile p-5"
            >
              <div className="bs-spotlight-content flex h-full flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold">{t.tiles.passTitle}</h3>
                  <span className="font-mono text-[10px] text-[#94A3B8] tabular-nums">
                    {t.tiles.passTiltLabel} {Math.abs(passTilt.ry).toFixed(0)}°
                  </span>
                </div>

                <div
                  className="flex items-center justify-center py-1"
                  style={{ perspective: "800px" }}
                >
                  <div
                    onPointerMove={handlePassMove}
                    onPointerLeave={() =>
                      setPassTilt({ rx: 0, ry: 0, gx: 50, gy: 35 })
                    }
                    className="relative flex aspect-[1.58/1] w-full flex-col justify-between overflow-hidden rounded-xl border p-4 transition-transform duration-150 ease-out"
                    style={{
                      transform: `rotateX(${passTilt.rx}deg) rotateY(${passTilt.ry}deg)`,
                      borderColor: `rgba(${currentAura.rgb}, 0.5)`,
                      background: `radial-gradient(circle at ${passTilt.gx}% ${passTilt.gy}%, rgba(${currentAura.rgb}, ${0.28 + auraFactor * 0.25}), #12151E 62%, #090A0F 100%)`,
                      boxShadow: `0 18px 40px -22px rgba(${currentAura.rgb}, 0.55)`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs font-bold tracking-[0.08em]"
                        style={{
                          fontFamily:
                            'var(--font-space-grotesk), "Space Grotesk", sans-serif',
                        }}
                      >
                        {t.tiles.passBrand}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 font-mono text-[9px] font-extrabold text-[#07080B]"
                        style={{ backgroundColor: currentAura.hex }}
                      >
                        {t.tiles.passTier}
                      </span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="font-mono text-xs font-semibold tracking-widest text-[#F8FAFC]/90">
                        {t.tiles.passSerial}
                      </span>
                      <Shield
                        className="h-5 w-5"
                        style={{ color: currentAura.hex }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Tile 3: Interactive Keyboard Shortcut Tester */}
            <article
              ref={(el) => {
                tileRefs.current[2] = el;
              }}
              className="bs-spotlight-tile p-5"
            >
              <div className="bs-spotlight-content flex h-full flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-1.5 text-sm font-bold">
                    <Command className="h-3.5 w-3.5" style={{ color: currentAura.hex }} />
                    {t.tiles.keysTitle}
                  </h3>
                  <span
                    className="font-mono text-[10px] font-bold"
                    style={{ color: currentAura.hex }}
                  >
                    {activeKeyObj.action}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-white/[0.07] bg-[#0B0D12] p-3">
                  {t.tiles.keys.map((item) => {
                    const selected = activeKey === item.id;
                    const pressed = keyPulse === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => triggerKey(item.id)}
                        className="flex h-12 flex-col items-center justify-center rounded-lg border font-mono text-sm font-extrabold transition-all"
                        style={{
                          transform: pressed ? "translateY(3px)" : "translateY(0)",
                          backgroundColor: selected
                            ? `rgba(${currentAura.rgb}, 0.14)`
                            : "#151822",
                          borderColor: selected
                            ? currentAura.hex
                            : "rgba(248,250,252,0.14)",
                          color: selected ? currentAura.hex : "#F8FAFC",
                          boxShadow: pressed
                            ? "none"
                            : selected
                              ? `0 3px 0 rgba(${currentAura.rgb}, 0.45), 0 0 18px rgba(${currentAura.rgb}, 0.2)`
                              : "0 3px 0 rgba(0,0,0,0.65)",
                        }}
                      >
                        {item.cap}
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono text-[10px] text-[#94A3B8]">
                  {t.tiles.keysHint}
                </span>
              </div>
            </article>

            {/* Tile 4: Live Rolling Odometer Counter */}
            <article
              ref={(el) => {
                tileRefs.current[3] = el;
              }}
              className="bs-spotlight-tile p-5"
            >
              <div className="bs-spotlight-content flex h-full flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold">{t.tiles.odometerTitle}</h3>
                  <span
                    className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold text-[#07080B]"
                    style={{ backgroundColor: currentAura.hex }}
                  >
                    {t.tiles.odometerDelta[scale]}
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-[#0B0D12] px-3 py-5">
                  <div
                    className="flex items-center font-mono text-3xl font-extrabold tracking-tight tabular-nums"
                    aria-label={`${Number(odometerStr).toLocaleString()} ${t.tiles.odometerUnit}`}
                  >
                    {odometerStr.split("").map((ch, idx) => (
                      <div key={idx} className="flex items-center">
                        <span className="relative h-[1.15em] w-[0.65em] overflow-hidden">
                          <span
                            className="flex flex-col leading-[1.15em] transition-transform duration-500"
                            style={{
                              transform: `translateY(-${Number(ch) * 1.15}em)`,
                              transitionTimingFunction:
                                "cubic-bezier(0.16, 1, 0.3, 1)",
                            }}
                          >
                            {DIGITS.map((d) => (
                              <span key={d} className="h-[1.15em] text-center">
                                {d}
                              </span>
                            ))}
                          </span>
                        </span>
                        {idx === 2 && (
                          <span className="mx-0.5 text-[#64748B]">,</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    {t.tiles.odometerUnit}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1 rounded-lg border border-white/10 bg-[#0B0D12] p-1">
                  {(["10x", "100x", "1k"] as ScaleId[]).map((id) => {
                    const active = scale === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setScale(id)}
                        className={[
                          "rounded-md py-1 font-mono text-[11px] font-bold transition-colors",
                          active
                            ? "text-[#07080B]"
                            : "text-[#94A3B8] hover:text-[#F8FAFC]",
                        ].join(" ")}
                        style={{
                          backgroundColor: active ? currentAura.hex : "transparent",
                        }}
                      >
                        {id}
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* Tile 5: Mini CSS Refraction / Glow Slider */}
            <article
              ref={(el) => {
                tileRefs.current[4] = el;
              }}
              className="bs-spotlight-tile p-5"
            >
              <div className="bs-spotlight-content flex h-full flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-1.5 text-sm font-bold">
                    <SlidersHorizontal
                      className="h-3.5 w-3.5"
                      style={{ color: currentAura.hex }}
                    />
                    {t.tiles.refractionTitle}
                  </h3>
                  <span className="font-mono text-xs font-bold tabular-nums">
                    {intensity}%
                  </span>
                </div>

                <div className="relative flex h-[102px] items-center justify-center rounded-xl border border-white/[0.07] bg-[#0B0D12]">
                  <span
                    className="h-14 w-14 rounded-full border-2 transition-all duration-150"
                    style={{
                      borderColor: currentAura.hex,
                      background: `radial-gradient(circle, rgba(${currentAura.rgb}, ${0.18 + auraFactor * 0.62}), transparent 72%)`,
                      boxShadow: `0 0 ${12 + auraFactor * 44}px rgba(${currentAura.rgb}, ${0.2 + auraFactor * 0.65}), inset 0 0 ${8 + auraFactor * 18}px rgba(${currentAura.rgb}, ${auraFactor * 0.45})`,
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute h-20 w-20 rounded-full border border-dashed border-white/15"
                    aria-hidden="true"
                  />
                </div>

                <label className="block">
                  <span className="sr-only">{t.tiles.refractionLabel}</span>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={intensity}
                    onChange={(e) => setIntensity(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15"
                    style={{ accentColor: currentAura.hex }}
                  />
                </label>
              </div>
            </article>

            {/* Tile 6 (Wide): Live Theme / Mode Parity Strip */}
            <article
              ref={(el) => {
                tileRefs.current[5] = el;
              }}
              className="bs-spotlight-tile p-5 md:col-span-2 lg:col-span-2"
            >
              <div className="bs-spotlight-content flex h-full flex-col justify-between gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-bold">
                    <Layers className="h-4 w-4" style={{ color: currentAura.hex }} />
                    {t.tiles.parityTitle}
                  </h3>
                  <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0B0D12] p-1">
                    {(["obsidian", "graphite", "paper"] as PreviewModeId[]).map(
                      (mode) => {
                        const active = previewMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setPreviewMode(mode)}
                            className={[
                              "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold transition-colors",
                              active
                                ? "bg-white text-[#07080B]"
                                : "text-[#94A3B8] hover:text-[#F8FAFC]",
                            ].join(" ")}
                          >
                            {t.tiles.parityModes[mode]}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Live Component Cluster Preview */}
                <div
                  className="grid grid-cols-1 gap-3 rounded-xl border p-4 transition-colors duration-200 sm:grid-cols-2"
                  style={{
                    backgroundColor: parityTheme.bg,
                    borderColor: parityTheme.border,
                    color: parityTheme.ink,
                  }}
                >
                  <div
                    className="flex flex-col justify-between rounded-lg border p-3"
                    style={{
                      backgroundColor: parityTheme.card,
                      borderColor: parityTheme.border,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="rounded-full px-2 py-0.5 font-mono text-[9px] font-extrabold text-[#07080B]"
                        style={{ backgroundColor: currentAura.hex }}
                      >
                        {t.tiles.paritySampleStatus}
                      </span>
                      <span
                        className="font-mono text-[10px] font-bold tabular-nums"
                        style={{ color: parityTheme.muted }}
                      >
                        99.98%
                      </span>
                    </div>
                    <div className="mt-3 text-sm font-bold">
                      {t.tiles.paritySampleTitle}
                    </div>
                  </div>

                  <div
                    className="flex flex-col justify-between gap-3 rounded-lg border p-3"
                    style={{
                      backgroundColor: parityTheme.card,
                      borderColor: parityTheme.border,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setParityToggle((v) => !v)}
                      className="flex items-center justify-between text-xs font-semibold"
                    >
                      <span>{t.tiles.paritySampleToggle}</span>
                      <span
                        className="relative inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors"
                        style={{
                          backgroundColor: parityToggle
                            ? currentAura.hex
                            : "rgba(148,163,184,0.35)",
                        }}
                      >
                        <span
                          className="h-4 w-4 rounded-full bg-[#07080B] transition-transform"
                          style={{
                            transform: parityToggle
                              ? "translateX(16px)"
                              : "translateX(0)",
                          }}
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      className="w-full rounded-lg py-1.5 text-xs font-bold text-[#07080B]"
                      style={{ backgroundColor: currentAura.hex }}
                    >
                      {t.tiles.paritySampleBtn}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Architecture / Pricing Switcher Strip */}
        <section id="bs-lower" className="mt-16 border-t border-white/[0.08] pt-12">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <h2
              className="text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-[-0.035em]"
              style={{
                fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
              }}
            >
              {t.lowerHeading}
            </h2>

            <div className="flex items-center gap-3">
              {lowerTab === "pricing" && (
                <button
                  type="button"
                  onClick={() => setAnnualBilling((v) => !v)}
                  className="rounded-full border border-white/15 bg-[#101218] px-3 py-1.5 font-mono text-[11px] font-bold transition-colors hover:border-white/30"
                  style={{ color: annualBilling ? currentAura.hex : "#94A3B8" }}
                >
                  {annualBilling ? t.billingAnnual : t.billingMonthly}
                </button>
              )}

              <div className="flex rounded-full border border-white/10 bg-[#101218] p-1">
                {(["architecture", "pricing"] as LowerTabId[]).map((tab) => {
                  const active = lowerTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLowerTab(tab)}
                      className={[
                        "rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
                        active
                          ? "text-[#07080B]"
                          : "text-[#94A3B8] hover:text-[#F8FAFC]",
                      ].join(" ")}
                      style={{
                        backgroundColor: active ? currentAura.hex : "transparent",
                      }}
                    >
                      {t.lowerTabs[tab]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {lowerTab === "architecture" ? (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {t.archColumns.map((col, idx) => (
                <div
                  key={col.code}
                  className="rounded-[18px] border border-white/[0.08] bg-[#101218] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#64748B]">
                      {col.code}
                    </span>
                    <Cpu
                      className="h-4 w-4"
                      style={{
                        color: idx === 1 ? currentAura.hex : "#94A3B8",
                      }}
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{col.title}</h3>
                  <div
                    className="mt-1 font-mono text-2xl font-extrabold tabular-nums"
                    style={{ color: currentAura.hex }}
                  >
                    {col.metric}
                  </div>
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${col.pct}%`,
                        backgroundColor: currentAura.hex,
                      }}
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {col.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-[#0B0D12] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#94A3B8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {t.tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="flex flex-col justify-between rounded-[18px] border bg-[#101218] p-6"
                  style={{
                    borderColor: tier.featured
                      ? currentAura.hex
                      : "rgba(248,250,252,0.08)",
                    boxShadow: tier.featured
                      ? `0 0 36px -14px rgba(${currentAura.rgb}, 0.55)`
                      : undefined,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold">{tier.name}</h3>
                      {tier.badge && (
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#07080B]"
                          style={{ backgroundColor: currentAura.hex }}
                        >
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1 font-mono">
                      <span className="text-3xl font-extrabold tabular-nums">
                        {annualBilling ? tier.annual : tier.monthly}
                      </span>
                      <span className="text-xs text-[#94A3B8]">{t.perMonth}</span>
                    </div>
                    <ul className="mt-5 space-y-2.5 text-sm text-[#CBD5E1]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: currentAura.hex }}
                          />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    className="mt-6 w-full rounded-full py-2.5 text-xs font-bold transition-transform hover:scale-[1.02]"
                    style={{
                      backgroundColor: tier.featured
                        ? currentAura.hex
                        : "#161923",
                      color: tier.featured ? "#07080B" : "#F8FAFC",
                      border: tier.featured
                        ? "none"
                        : "1px solid rgba(248,250,252,0.14)",
                    }}
                  >
                    {tier.cta}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Closing CTA Band */}
        <section className="relative mt-16 overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#101218] px-6 py-14 text-center sm:py-16">
          <div
            className="pointer-events-none absolute inset-x-12 top-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${currentAura.hex}, transparent)`,
            }}
            aria-hidden="true"
          />
          <h2
            className="text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-none tracking-[-0.04em]"
            style={{
              fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
            }}
          >
            {t.closingHeading}
          </h2>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#bs-grid"
              className="rounded-full px-6 py-3 text-sm font-bold text-[#07080B]"
              style={{ backgroundColor: currentAura.hex }}
            >
              {t.closingCtaPrimary}
            </a>
            <button
              type="button"
              onClick={copyTokenSpec}
              className="rounded-full border border-white/15 bg-[#0B0D12] px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-white/30"
            >
              {copied ? t.heroCopied : t.closingCtaSecondary}
            </button>
          </div>
        </section>

        <footer className="mt-10 text-center font-mono text-[11px] text-[#64748B]">
          {t.footer}
        </footer>
      </main>
    </div>
  );
}
