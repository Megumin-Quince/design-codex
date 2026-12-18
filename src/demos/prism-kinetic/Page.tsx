"use client";

import { useRef, useState, type PointerEvent } from "react";
import {
  Activity,
  ArrowUpRight,
  Award,
  Check,
  Cpu,
  Layers,
  Sliders,
  Sparkles,
  Waves,
  Zap,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { Reveal, useHeroIntro, useScrollProgress } from "../_shared/motion";
import {
  PRISM_KINETIC_COPY,
  type ChannelColor,
  type HarmonicSpeed,
  type ScopeId,
  type ShaderMode,
} from "./copy";

const SHADER_PALETTE: Record<
  ShaderMode,
  { primary: string; secondary: string; glow: string }
> = {
  prism: {
    primary: "#00F0FF",
    secondary: "#FF3366",
    glow: "rgba(0, 240, 255, 0.28)",
  },
  wireframe: {
    primary: "#CCFF00",
    secondary: "#00F0FF",
    glow: "rgba(204, 255, 0, 0.26)",
  },
  solar: {
    primary: "#FF3366",
    secondary: "#FFAA00",
    glow: "rgba(255, 51, 102, 0.28)",
  },
};

const CHANNEL_HEX: Record<ChannelColor, string> = {
  cyan: "#00F0FF",
  volt: "#CCFF00",
  coral: "#FF3366",
  amber: "#FFAA00",
};

export default function PrismKineticDemo({ lang = "en" }: { lang?: Locale }) {
  const introReady = useHeroIntro();
  const synthTrackRef = useRef<HTMLDivElement>(null);
  const synthProgress = useScrollProgress(synthTrackRef);

  const [shaderMode, setShaderMode] = useState<ShaderMode>("prism");
  const [speed, setSpeed] = useState<HarmonicSpeed>("2x");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const [activeChannels, setActiveChannels] = useState<Record<string, boolean>>({
    ch1: true,
    ch2: true,
    ch3: true,
    ch4: false,
  });
  const [shockwaveTick, setShockwaveTick] = useState(0);

  const [selectedInstall, setSelectedInstall] = useState(0);
  const [activePassIdx, setActivePassIdx] = useState(1);

  const [selectedScope, setSelectedScope] = useState<Record<ScopeId, boolean>>({
    hero: true,
    glsl: true,
    audio: false,
    tokens: true,
  });
  const [scopeLocked, setScopeLocked] = useState(false);

  const t = pickLocalized(PRISM_KINETIC_COPY, lang);
  const activeShader = SHADER_PALETTE[shaderMode];
  const activeInstall = t.installations[selectedInstall] ?? t.installations[0];
  const activePass = t.pipelinePasses[activePassIdx] ?? t.pipelinePasses[0];

  const spinDuration = speed === "4x" ? "4s" : speed === "2x" ? "8s" : "14s";

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 16;
    const rx = (0.5 - y) * 14;
    setTilt({
      rx: Number(rx.toFixed(2)),
      ry: Number(ry.toFixed(2)),
      gx: Math.round(x * 100),
      gy: Math.round(y * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const toggleChannel = (id: string) => {
    setActiveChannels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleScope = (id: ScopeId) => {
    setSelectedScope((prev) => ({ ...prev, [id]: !prev[id] }));
    setScopeLocked(false);
  };

  const totalScopeMs = t.scopeItems.reduce(
    (sum, item) => (selectedScope[item.id] ? sum + item.msCost : sum),
    0
  );
  const totalScopeWeeks = Math.max(
    1,
    t.scopeItems.reduce(
      (sum, item) => (selectedScope[item.id] ? sum + item.weeks : sum),
      0
    )
  );
  const synthScale = 0.92 + 0.08 * synthProgress;

  return (
    <div
      style={{
        colorScheme: "only dark",
        backgroundColor: "var(--color-bg)",
        backgroundImage: "var(--glow-ambient)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        overflowX: "clip",
      }}
    >
      <style>{`
        @keyframes pk-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pk-marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes pk-marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @keyframes pk-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.85); }
        }
        @keyframes pk-shockwave {
          0% { transform: scale(0.3); opacity: 0.95; stroke-width: 3.5; }
          100% { transform: scale(1.65); opacity: 0; stroke-width: 0.5; }
        }
        .pk-ring-anim {
          transform-origin: center;
        }
        .pk-shock-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: pk-shockwave 900ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media (prefers-reduced-motion: no-preference) {
          .pk-ring-anim {
            animation: pk-spin var(--pk-spin-duration, 8s) linear infinite;
          }
          .pk-ring-reverse {
            animation: pk-spin calc(var(--pk-spin-duration, 8s) * 1.4) linear infinite reverse;
          }
          .pk-foil-spin {
            animation: pk-spin 10s linear infinite;
          }
          .pk-marquee-left {
            animation: pk-marquee-left 22s linear infinite;
          }
          .pk-marquee-right {
            animation: pk-marquee-right 26s linear infinite;
          }
          .pk-awards-track {
            animation: pk-marquee-left 24s linear infinite;
          }
          .pk-live-dot {
            animation: pk-pulse 1.6s ease-in-out infinite;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .pk-marquee-left,
          .pk-marquee-right,
          .pk-awards-track,
          .pk-foil-spin,
          .pk-shock-ring {
            animation: none !important;
          }
          .pk-hero-item {
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Telemetry Sticky Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          backgroundColor: "var(--color-surface-glass)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.25rem",
            height: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div className="flex items-center gap-3">
            <a
              href="#stage"
              className="font-bold text-sm tracking-tight"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-text)" }}
            >
              HYPERION
            </a>
            <span
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 text-[10px] font-semibold"
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor: "rgba(204, 255, 0, 0.1)",
                color: "var(--color-volt)",
                border: "1px solid rgba(204, 255, 0, 0.35)",
                borderRadius: "var(--radius-pill)",
              }}
            >
              <span
                className="pk-live-dot w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "var(--color-volt)" }}
                aria-hidden="true"
              />
              {t.statusBadge}
            </span>
          </div>

          <nav
            aria-label={t.navAria}
            className="hidden md:flex items-center gap-6 text-xs font-medium"
            style={{ color: "var(--color-text-muted)" }}
          >
            <a href="#stage" className="hover:text-white transition-colors">
              {t.navLinks[0]}
            </a>
            <a href="#synthesizer" className="hover:text-white transition-colors">
              {t.navLinks[1]}
            </a>
            <a href="#showreel" className="hover:text-white transition-colors">
              {t.navLinks[2]}
            </a>
            <a href="#pipeline" className="hover:text-white transition-colors">
              {t.navLinks[3]}
            </a>
          </nav>

          <a
            href="#scope"
            className="inline-flex items-center gap-1.5 text-xs font-bold transition-transform active:translate-y-px"
            style={{
              fontFamily: "var(--font-display)",
              backgroundColor: "var(--color-volt)",
              color: "var(--color-on-volt)",
              borderRadius: "var(--radius-button)",
              padding: "8px 14px",
            }}
          >
            {t.ctaNav}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* SECTION 1 — Staggered Kinetic Hero + Multi-Plane Parallax 3D Holographic Prism Stage */}
      <section
        id="stage"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(2.75rem, 6vw, 4.75rem) 1.25rem 3.75rem",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Kinetic Typography & Controls */}
          <div className="lg:col-span-6">
            <p
              className="pk-hero-item"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: activeShader.primary,
                marginBottom: "0.85rem",
                opacity: introReady ? 1 : 0,
                transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
                transition: "opacity 560ms var(--ease-kinetic), transform 560ms var(--ease-kinetic)",
              }}
            >
              {t.eyebrow}
            </p>
            <h1
              className="pk-hero-item"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-hero)",
                fontWeight: 700,
                letterSpacing: "var(--tracking-kinetic)",
                lineHeight: "var(--leading-display)",
                marginBottom: "1.25rem",
                opacity: introReady ? 1 : 0,
                transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 20px, 0)",
                transition:
                  "opacity 620ms var(--ease-kinetic) 80ms, transform 620ms var(--ease-kinetic) 80ms",
              }}
            >
              {t.headline}
            </h1>
            <p
              className="pk-hero-item"
              style={{
                fontSize: "var(--text-body-lg)",
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
                maxWidth: "48ch",
                marginBottom: "1.75rem",
                opacity: introReady ? 1 : 0,
                transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 20px, 0)",
                transition:
                  "opacity 620ms var(--ease-kinetic) 150ms, transform 620ms var(--ease-kinetic) 150ms",
              }}
            >
              {t.subtitle}
            </p>

            {/* Shader Mode Switcher */}
            <div
              className="pk-hero-item mb-5"
              style={{
                opacity: introReady ? 1 : 0,
                transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
                transition:
                  "opacity 620ms var(--ease-kinetic) 220ms, transform 620ms var(--ease-kinetic) 220ms",
              }}
            >
              <div
                className="text-[11px] font-semibold mb-2"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-text-subtle)",
                }}
              >
                {t.shaderLabel}
              </div>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t.shaderLabel}
              >
                {(["prism", "wireframe", "solar"] as ShaderMode[]).map((mode) => {
                  const active = shaderMode === mode;
                  const modeColor = SHADER_PALETTE[mode].primary;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setShaderMode(mode)}
                      aria-pressed={active}
                      className="cursor-pointer px-3 py-2 text-xs font-semibold transition-all"
                      style={{
                        fontFamily: "var(--font-mono)",
                        borderRadius: "var(--radius-button)",
                        backgroundColor: active
                          ? "var(--color-surface-elevated)"
                          : "var(--color-surface)",
                        color: active ? modeColor : "var(--color-text-muted)",
                        border: active
                          ? `1px solid ${modeColor}`
                          : "1px solid var(--color-border)",
                      }}
                    >
                      {t.shaderModes[mode]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Harmonic Speed Multiplier */}
            <div
              className="pk-hero-item flex flex-wrap items-center gap-3"
              style={{
                opacity: introReady ? 1 : 0,
                transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
                transition:
                  "opacity 620ms var(--ease-kinetic) 280ms, transform 620ms var(--ease-kinetic) 280ms",
              }}
            >
              <span
                className="text-[11px] font-semibold"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-text-subtle)",
                }}
              >
                {t.speedLabel}:
              </span>
              {(["1x", "2x", "4x"] as HarmonicSpeed[]).map((val) => {
                const active = speed === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSpeed(val)}
                    aria-pressed={active}
                    className="cursor-pointer px-2.5 py-1 text-xs font-bold"
                    style={{
                      fontFamily: "var(--font-mono)",
                      borderRadius: "6px",
                      backgroundColor: active
                        ? "var(--color-volt)"
                        : "var(--color-surface)",
                      color: active
                        ? "var(--color-on-volt)"
                        : "var(--color-text-muted)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Multi-Plane Parallax 3D Holographic Prism Stage */}
          <div
            className="pk-hero-item lg:col-span-6"
            style={{
              opacity: introReady ? 1 : 0,
              transform: introReady ? "translate3d(0, 0, 0) scale(1)" : "translate3d(0, 24px, 0) scale(0.97)",
              transition:
                "opacity 720ms var(--ease-kinetic) 240ms, transform 720ms var(--ease-kinetic) 240ms",
            }}
          >
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ perspective: "1100px" }}
            >
              {/* Rotating Conic Foil Border Mask */}
              <div
                className="relative overflow-hidden"
                style={{
                  padding: "1.5px",
                  borderRadius: "var(--radius-stage)",
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: "transform 160ms var(--ease-kinetic)",
                  boxShadow: `0 28px 60px -24px ${activeShader.glow}`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pk-foil-spin"
                  style={{
                    position: "absolute",
                    inset: "-55%",
                    background: "var(--glow-prism)",
                    zIndex: 0,
                  }}
                />

                <div
                  className="relative overflow-hidden p-6 sm:p-8 z-10"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    borderRadius: "calc(var(--radius-stage) - 1.5px)",
                  }}
                >
                  {/* Back Parallax Grid Plane */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: "-16px",
                      pointerEvents: "none",
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                      opacity: 0.35,
                      transform: `translate3d(${(-tilt.ry * 0.45).toFixed(1)}px, ${(tilt.rx * 0.45).toFixed(1)}px, 0)`,
                      transition: "transform 160ms var(--ease-kinetic)",
                    }}
                  />

                  {/* Cursor Glare Spotlight */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      pointerEvents: "none",
                      background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, ${activeShader.glow}, transparent 70%)`,
                    }}
                  />

                  {/* Foreground Parallax HUD Header */}
                  <div
                    className="relative z-20 flex items-center justify-between text-[11px] mb-5"
                    style={{
                      transform: `translate3d(${(tilt.ry * 0.65).toFixed(1)}px, ${(-tilt.rx * 0.65).toFixed(1)}px, 0)`,
                      transition: "transform 160ms var(--ease-kinetic)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: activeShader.primary,
                      }}
                    >
                      {t.shaderModes[shaderMode]}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-text-subtle)",
                      }}
                    >
                      {`${t.tiltLabel} [${tilt.rx.toFixed(1)}, ${tilt.ry.toFixed(1)}]`}
                    </span>
                  </div>

                  {/* Mid Plane Holographic Prism SVG Sculpture */}
                  <div
                    className="relative z-10 flex items-center justify-center py-4"
                    style={{
                      ["--pk-spin-duration" as string]: spinDuration,
                      transform: `translate3d(${(tilt.ry * 0.25).toFixed(1)}px, ${(-tilt.rx * 0.25).toFixed(1)}px, 0)`,
                      transition: "transform 160ms var(--ease-kinetic)",
                    }}
                  >
                    <svg
                      viewBox="0 0 280 220"
                      className="w-full max-w-[280px] h-auto"
                      role="img"
                      aria-label={t.shaderModes[shaderMode]}
                    >
                      <defs>
                        <linearGradient id="pkBeam" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor={activeShader.primary} />
                          <stop offset="100%" stopColor={activeShader.secondary} />
                        </linearGradient>
                      </defs>

                      <circle
                        cx="140"
                        cy="110"
                        r="88"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                        strokeDasharray="6 6"
                      />
                      <g className="pk-ring-anim">
                        <circle
                          cx="140"
                          cy="110"
                          r="70"
                          fill="none"
                          stroke={activeShader.primary}
                          strokeWidth="2"
                          strokeDasharray="28 14 8 14"
                        />
                      </g>
                      <g className="pk-ring-reverse">
                        <polygon
                          points="140,46 196,144 84,144"
                          fill="none"
                          stroke={activeShader.secondary}
                          strokeWidth="2"
                        />
                      </g>
                      <polygon
                        points="140,68 176,132 104,132"
                        fill="url(#pkBeam)"
                        opacity="0.24"
                      />
                      <circle cx="140" cy="110" r="14" fill="url(#pkBeam)" />
                      <circle cx="140" cy="110" r="4" fill="#06070A" />
                    </svg>
                  </div>

                  {/* Foreground Parallax HUD Footer */}
                  <div
                    className="relative z-20 mt-4 pt-3 flex items-center justify-between text-[11px]"
                    style={{
                      borderTop: "1px solid var(--color-border)",
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                      transform: `translate3d(${(tilt.ry * 0.5).toFixed(1)}px, ${(-tilt.rx * 0.5).toFixed(1)}px, 0)`,
                      transition: "transform 160ms var(--ease-kinetic)",
                    }}
                  >
                    <span>{t.stageHint}</span>
                    <span style={{ color: "var(--color-volt)" }}>{speed}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Dual Opposing Kinetic Typography Marquees */}
      <div
        aria-hidden="true"
        style={{
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
          overflow: "clip",
          padding: "1.15rem 0",
        }}
      >
        {/* Upper Track Scrolling Left */}
        <div
          className="pk-marquee-left flex items-center gap-10 whitespace-nowrap mb-2"
          style={{
            width: "max-content",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.4rem, 3.2vw, 2.25rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
          }}
        >
          {[...t.marqueeItems, ...t.marqueeItems].map((word, idx) => (
            <span
              key={`up-${word}-${idx}`}
              className="inline-flex items-center gap-10"
              style={{ color: "var(--color-text)" }}
            >
              <span>{word}</span>
              <span style={{ color: "var(--color-volt)", fontSize: "1.15rem" }}>
                {"//"}
              </span>
            </span>
          ))}
        </div>

        {/* Lower Track Scrolling Right (Outlined Stroke Typography) */}
        <div
          className="pk-marquee-right flex items-center gap-10 whitespace-nowrap"
          style={{
            width: "max-content",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.4rem, 3.2vw, 2.25rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
          }}
        >
          {[...t.marqueeLowerItems, ...t.marqueeLowerItems].map((word, idx) => (
            <span
              key={`dn-${word}-${idx}`}
              className="inline-flex items-center gap-10"
              style={{
                color: "transparent",
                WebkitTextStroke: "1px rgba(248, 250, 252, 0.52)",
              }}
            >
              <span>{word}</span>
              <span style={{ color: "var(--color-accent)", fontSize: "1.15rem" }}>
                {"//"}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 3 — Scroll-Driven Expanding Optical Viewport + Interactive 4-Channel Harmonic Synthesizer */}
      <section
        id="synthesizer"
        ref={synthTrackRef}
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem 0",
        }}
      >
        <Reveal>
          <div className="max-w-2xl mb-8">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: "var(--color-volt)",
                marginBottom: "0.45rem",
              }}
            >
              {t.synthEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 700,
                letterSpacing: "var(--tracking-kinetic)",
                marginBottom: "0.6rem",
              }}
            >
              {t.synthTitle}
            </h2>
            <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
              {t.synthSubtitle}
            </p>
          </div>
        </Reveal>

        <div
          style={{
            transform: `scale(${synthScale.toFixed(3)})`,
            transformOrigin: "center top",
            transition: "transform 140ms linear",
          }}
        >
          <div
            className="p-6 sm:p-8"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border-bright)",
              borderRadius: "var(--radius-stage)",
              boxShadow: "0 24px 60px -30px rgba(0, 240, 255, 0.25)",
            }}
          >
            {/* Top Status Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
              >
                <Activity className="w-4 h-4" aria-hidden="true" />
                {t.synthScaleLabel}: {Math.round(synthScale * 100)}%
              </div>

              <button
                type="button"
                onClick={() => setShockwaveTick((n) => n + 1)}
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 text-xs font-bold transition-transform active:scale-95"
                style={{
                  fontFamily: "var(--font-display)",
                  backgroundColor: "var(--color-volt)",
                  color: "var(--color-on-volt)",
                  borderRadius: "var(--radius-button)",
                }}
              >
                <Waves className="w-4 h-4" aria-hidden="true" />
                {t.synthPulseBtn}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* SVG Harmonic Lattice & Shockwave Canvas */}
              <div
                className="lg:col-span-7 relative overflow-hidden flex items-center justify-center p-4"
                style={{
                  backgroundColor: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                  minHeight: "260px",
                }}
              >
                <svg
                  viewBox="0 0 380 220"
                  className="w-full max-w-[380px] h-auto"
                  role="img"
                  aria-label={t.synthTitle}
                >
                  {/* Darkroom Grid */}
                  <line x1="20" y1="110" x2="360" y2="110" stroke="rgba(255,255,255,0.08)" />
                  <line x1="190" y1="15" x2="190" y2="205" stroke="rgba(255,255,255,0.08)" />

                  {/* 4 Toggleable Channel Harmonic Rings */}
                  {t.synthChannels.map((ch, idx) => {
                    const isOn = activeChannels[ch.id];
                    const radius = 32 + idx * 19;
                    const color = CHANNEL_HEX[ch.color];
                    return (
                      <g key={ch.id}>
                        <circle
                          cx="190"
                          cy="110"
                          r={radius}
                          fill="none"
                          stroke={color}
                          strokeWidth={isOn ? 2.2 : 1}
                          strokeDasharray={idx % 2 === 1 ? "12 6" : undefined}
                          opacity={isOn ? 0.92 : 0.14}
                          style={{ transition: "opacity 240ms ease, stroke-width 240ms ease" }}
                        />
                        {isOn && (
                          <circle
                            cx={190 + radius * Math.cos(idx * 1.1)}
                            cy={110 + radius * Math.sin(idx * 1.1)}
                            r="4"
                            fill={color}
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Chromatic Shockwave Ripple triggered by button */}
                  {shockwaveTick > 0 && (
                    <g key={shockwaveTick}>
                      <circle
                        cx="190"
                        cy="110"
                        r="56"
                        fill="none"
                        stroke="#00F0FF"
                        className="pk-shock-ring"
                      />
                      <circle
                        cx="190"
                        cy="110"
                        r="56"
                        fill="none"
                        stroke="#CCFF00"
                        className="pk-shock-ring"
                        style={{ animationDelay: "90ms" }}
                      />
                      <circle
                        cx="190"
                        cy="110"
                        r="56"
                        fill="none"
                        stroke="#FF3366"
                        className="pk-shock-ring"
                        style={{ animationDelay: "180ms" }}
                      />
                    </g>
                  )}

                  <circle cx="190" cy="110" r="10" fill="#F8FAFC" />
                </svg>

                {shockwaveTick > 0 && (
                  <span
                    className="absolute bottom-3 right-3 px-2.5 py-1 text-[10px] font-bold"
                    style={{
                      fontFamily: "var(--font-mono)",
                      backgroundColor: "rgba(255, 51, 102, 0.16)",
                      color: "var(--color-coral)",
                      border: "1px solid rgba(255, 51, 102, 0.4)",
                      borderRadius: "var(--radius-pill)",
                    }}
                  >
                    {t.synthPulseFiredLabel} #{shockwaveTick}
                  </span>
                )}
              </div>

              {/* 4 Toggleable Channel Pads */}
              <div className="lg:col-span-5 space-y-2.5">
                {t.synthChannels.map((ch) => {
                  const isOn = activeChannels[ch.id];
                  const hex = CHANNEL_HEX[ch.color];
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => toggleChannel(ch.id)}
                      aria-pressed={isOn}
                      className="w-full cursor-pointer p-3.5 flex items-center justify-between gap-3 text-left transition-all"
                      style={{
                        backgroundColor: isOn
                          ? "var(--color-surface-elevated)"
                          : "var(--color-bg)",
                        border: isOn
                          ? `1px solid ${hex}`
                          : "1px solid var(--color-border)",
                        borderRadius: "var(--radius-card)",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: isOn ? hex : "var(--color-text-subtle)",
                          }}
                          aria-hidden="true"
                        />
                        <div>
                          <div
                            className="text-[11px] font-semibold"
                            style={{ fontFamily: "var(--font-mono)", color: hex }}
                          >
                            {ch.code}
                          </div>
                          <div className="text-sm font-semibold">{ch.name}</div>
                        </div>
                      </div>
                      <span
                        className="text-xs font-semibold shrink-0"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: isOn ? "var(--color-text)" : "var(--color-text-subtle)",
                        }}
                      >
                        {ch.freq}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Interactive 4-Installation Showreel Matrix */}
      <section
        id="showreel"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem 0",
        }}
      >
        <Reveal>
          <div className="mb-8">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: "var(--color-accent)",
                marginBottom: "0.45rem",
              }}
            >
              {t.reelEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 700,
                letterSpacing: "var(--tracking-kinetic)",
              }}
            >
              {t.reelTitle}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-2.5">
              {t.installations.map((item, idx) => {
                const active = idx === selectedInstall;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedInstall(idx)}
                    aria-pressed={active}
                    className="w-full text-left cursor-pointer p-4 sm:p-5 flex items-center justify-between gap-4 transition-all"
                    style={{
                      backgroundColor: active
                        ? "var(--color-surface-elevated)"
                        : "var(--color-surface)",
                      border: active
                        ? "1px solid var(--color-accent)"
                        : "1px solid var(--color-border)",
                      borderRadius: "var(--radius-card)",
                    }}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className="text-xs font-bold shrink-0"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: active
                            ? "var(--color-volt)"
                            : "var(--color-text-subtle)",
                        }}
                      >
                        {item.id}
                      </span>
                      <div className="min-w-0">
                        <div
                          className="font-semibold text-base truncate"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {item.title}
                        </div>
                        <div
                          className="text-xs mt-0.5"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: "var(--color-text-muted)",
                          }}
                        >
                          {item.engine}
                        </div>
                      </div>
                    </div>
                    <span
                      className="shrink-0 px-2.5 py-1 text-[11px] font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "rgba(0, 240, 255, 0.1)",
                        color: "var(--color-accent)",
                        borderRadius: "var(--radius-pill)",
                      }}
                    >
                      {item.fps}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Generative SVG Preview Card tailored to selected installation */}
            <div
              className="lg:col-span-5 flex flex-col justify-between p-6"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-volt)",
                    }}
                  >
                    <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                    {activeInstall.metric}
                  </span>
                  <Sparkles
                    className="w-4 h-4"
                    style={{ color: "var(--color-coral)" }}
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="mb-5 p-4 flex items-center justify-center"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "12px",
                  }}
                >
                  <svg
                    viewBox="0 0 240 130"
                    className="w-full max-w-[230px] h-auto"
                    role="img"
                    aria-label={activeInstall.title}
                  >
                    {selectedInstall === 0 && (
                      <>
                        <polygon
                          points="120,16 175,110 65,110"
                          fill="rgba(0,240,255,0.12)"
                          stroke="#00F0FF"
                          strokeWidth="2"
                        />
                        <line x1="20" y1="68" x2="94" y2="68" stroke="#F8FAFC" strokeWidth="2" />
                        <line x1="146" y1="58" x2="220" y2="42" stroke="#00F0FF" strokeWidth="2" />
                        <line x1="150" y1="68" x2="220" y2="68" stroke="#CCFF00" strokeWidth="2" />
                        <line x1="146" y1="78" x2="220" y2="94" stroke="#FF3366" strokeWidth="2" />
                      </>
                    )}
                    {selectedInstall === 1 && (
                      <>
                        {[0, 1, 2, 3].map((row) => (
                          <polyline
                            key={row}
                            points={`20,${40 + row * 18} 68,${28 + row * 18} 120,${48 + row * 14} 172,${24 + row * 18} 220,${42 + row * 16}`}
                            fill="none"
                            stroke={row % 2 === 0 ? "#CCFF00" : "#00F0FF"}
                            strokeWidth="1.8"
                          />
                        ))}
                      </>
                    )}
                    {selectedInstall === 2 && (
                      <>
                        <path
                          d="M20 96 C70 20, 140 120, 220 34"
                          fill="none"
                          stroke="#FF3366"
                          strokeWidth="3"
                        />
                        <path
                          d="M20 74 C90 112, 150 22, 220 82"
                          fill="none"
                          stroke="#FFAA00"
                          strokeWidth="2"
                          strokeDasharray="6 4"
                        />
                        <circle cx="120" cy="65" r="9" fill="#FF3366" />
                      </>
                    )}
                    {selectedInstall === 3 && (
                      <>
                        <rect
                          x="28"
                          y="32"
                          width="184"
                          height="24"
                          rx="4"
                          fill="none"
                          stroke="#00F0FF"
                          strokeWidth="1.5"
                        />
                        <rect
                          x="44"
                          y="72"
                          width="152"
                          height="24"
                          rx="4"
                          fill="rgba(204,255,0,0.16)"
                          stroke="#CCFF00"
                          strokeWidth="1.5"
                        />
                        <line x1="120" y1="16" x2="120" y2="114" stroke="#FF3366" strokeDasharray="3 3" />
                      </>
                    )}
                  </svg>
                </div>

                <h3
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {activeInstall.title}
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {activeInstall.desc}
                </p>
              </div>

              <div
                className="mt-6 pt-4 flex items-center justify-between text-xs"
                style={{
                  borderTop: "1px solid var(--color-border)",
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-text-muted)",
                }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  {activeInstall.engine}
                </span>
                <span style={{ color: "var(--color-accent)" }}>{activeInstall.fps}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 5 — GPU Frame-Budget Telemetry Breakdown */}
      <section
        id="pipeline"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem 0",
        }}
      >
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-xl">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  color: "var(--color-coral)",
                  marginBottom: "0.45rem",
                }}
              >
                {t.pipelineEyebrow}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 700,
                  letterSpacing: "var(--tracking-kinetic)",
                  marginBottom: "0.5rem",
                }}
              >
                {t.pipelineTitle}
              </h2>
              <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
                {t.pipelineSubtitle}
              </p>
            </div>

            <div
              className="px-4 py-2.5 shrink-0"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border-bright)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div
                className="text-[10px]"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-subtle)" }}
              >
                {t.pipelineTotalLabel}
              </div>
              <div
                className="text-base font-bold"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-volt)" }}
              >
                {t.pipelineTotalValue}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div
            className="p-6 sm:p-8 space-y-3.5"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-stage)",
            }}
          >
            {t.pipelinePasses.map((pass, idx) => {
              const selected = idx === activePassIdx;
              const barColor =
                idx === 0
                  ? "#00F0FF"
                  : idx === 1
                    ? "#CCFF00"
                    : idx === 2
                      ? "#FF3366"
                      : idx === 3
                        ? "#FFAA00"
                        : "#00F0FF";
              return (
                <button
                  key={pass.id}
                  type="button"
                  onClick={() => setActivePassIdx(idx)}
                  aria-pressed={selected}
                  className="w-full cursor-pointer text-left p-3.5 transition-colors"
                  style={{
                    backgroundColor: selected
                      ? "var(--color-surface-elevated)"
                      : "rgba(6, 7, 10, 0.5)",
                    border: selected
                      ? `1px solid ${barColor}`
                      : "1px solid var(--color-border)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
                    <span
                      className="font-semibold"
                      style={{ fontFamily: "var(--font-mono)", color: "var(--color-text)" }}
                    >
                      {pass.name}
                    </span>
                    <div className="flex items-center gap-3">
                      <span style={{ color: "var(--color-text-muted)" }}>{pass.detail}</span>
                      <span
                        className="font-bold"
                        style={{ fontFamily: "var(--font-mono)", color: barColor }}
                      >
                        {pass.ms}
                      </span>
                    </div>
                  </div>
                  <div
                    className="w-full h-2 overflow-hidden"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.08)",
                      borderRadius: "var(--radius-pill)",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        backgroundColor: barColor,
                        borderRadius: "var(--radius-pill)",
                        transformOrigin: "left center",
                        transform: `scaleX(${(pass.pct / 100).toFixed(2)})`,
                        transition: "transform 460ms var(--ease-kinetic)",
                      }}
                    />
                  </div>
                </button>
              );
            })}

            <div
              className="pt-2 text-xs flex items-center justify-between"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-text-subtle)",
              }}
            >
              <span>{activePass.name}</span>
              <span style={{ color: "var(--color-accent)" }}>{activePass.ms}</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 6 — Interactive Creative Sprint Scope Configurator */}
      <section
        id="scope"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem 0",
        }}
      >
        <Reveal>
          <div className="max-w-2xl mb-8">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: "var(--color-amber)",
                marginBottom: "0.45rem",
              }}
            >
              {t.scopeEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 700,
                letterSpacing: "var(--tracking-kinetic)",
                marginBottom: "0.5rem",
              }}
            >
              {t.scopeTitle}
            </h2>
            <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
              {t.scopeSubtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Deliverable Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.scopeItems.map((item) => {
                const enabled = selectedScope[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleScope(item.id)}
                    aria-pressed={enabled}
                    className="cursor-pointer text-left p-5 flex flex-col justify-between gap-4 transition-all"
                    style={{
                      backgroundColor: enabled
                        ? "var(--color-surface-elevated)"
                        : "var(--color-surface)",
                      border: enabled
                        ? "1px solid var(--color-volt)"
                        : "1px solid var(--color-border)",
                      borderRadius: "var(--radius-card)",
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="text-[10px] font-bold"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: enabled
                              ? "var(--color-volt)"
                              : "var(--color-text-subtle)",
                          }}
                        >
                          {item.tag}
                        </span>
                        <span
                          className="w-5 h-5 rounded-md flex items-center justify-center"
                          style={{
                            backgroundColor: enabled
                              ? "var(--color-volt)"
                              : "rgba(255,255,255,0.08)",
                            color: enabled ? "#06070A" : "transparent",
                          }}
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                      <h3
                        className="text-lg font-bold mb-1.5"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                        {item.desc}
                      </p>
                    </div>

                    <div
                      className="pt-3 flex items-center justify-between text-[11px]"
                      style={{
                        borderTop: "1px solid var(--color-border)",
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent)",
                      }}
                    >
                      <span>+{item.msCost.toFixed(2)} ms</span>
                      <span>
                        +{item.weeks} {t.scopeWeekUnit}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Budget & Timeline Summary */}
            <div
              className="lg:col-span-4 p-6 space-y-5"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border-bright)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div className="flex items-center gap-2 text-xs font-semibold" style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}>
                <Sliders className="w-4 h-4" aria-hidden="true" />
                {t.scopeBudgetLabel}
              </div>

              <div>
                <div
                  className="text-3xl font-bold"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-volt)" }}
                >
                  {totalScopeMs.toFixed(2)} ms
                </div>
                <div
                  className="mt-2 h-2 overflow-hidden"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.08)",
                    borderRadius: "var(--radius-pill)",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      backgroundColor: "var(--color-accent)",
                      transformOrigin: "left center",
                      transform: `scaleX(${Math.min(1, totalScopeMs / 2).toFixed(2)})`,
                      transition: "transform 340ms var(--ease-kinetic)",
                    }}
                  />
                </div>
              </div>

              <div
                className="grid grid-cols-2 gap-3 pt-4"
                style={{ borderTop: "1px solid var(--color-border)" }}
              >
                <div>
                  <div className="text-[11px]" style={{ color: "var(--color-text-muted)" }}>
                    {t.scopeTimelineLabel}
                  </div>
                  <div
                    className="text-lg font-bold"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {totalScopeWeeks} {t.scopeWeekUnit}
                  </div>
                </div>
                <div>
                  <div className="text-[11px]" style={{ color: "var(--color-text-muted)" }}>
                    {t.scopeFpsLabel}
                  </div>
                  <div
                    className="text-lg font-bold"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
                  >
                    120 FPS
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setScopeLocked(true)}
                className="w-full cursor-pointer py-3 px-4 inline-flex items-center justify-center gap-2 text-xs font-bold transition-transform active:scale-95"
                style={{
                  fontFamily: "var(--font-display)",
                  backgroundColor: scopeLocked
                    ? "var(--color-surface-elevated)"
                    : "var(--color-volt)",
                  color: scopeLocked ? "var(--color-volt)" : "var(--color-on-volt)",
                  border: scopeLocked ? "1px solid var(--color-volt)" : "none",
                  borderRadius: "var(--radius-button)",
                }}
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                {scopeLocked ? t.scopeLockedBtn : t.scopeLockBtn}
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 7 — Awards / Recognition Marquee Strip */}
      <section style={{ paddingTop: "var(--space-section)" }}>
        <div
          style={{
            borderTop: "1px solid var(--color-border)",
            borderBottom: "1px solid var(--color-border)",
            backgroundColor: "var(--color-surface)",
            overflow: "clip",
            padding: "1.35rem 0",
          }}
        >
          <div
            className="pk-awards-track flex items-center gap-8 whitespace-nowrap"
            style={{ width: "max-content" }}
          >
            {[...t.awards, ...t.awards].map((award, idx) => (
              <div
                key={`${award.org}-${idx}`}
                className="inline-flex items-center gap-4 px-5 py-2.5"
                style={{
                  backgroundColor: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                <Award
                  className="w-4 h-4 shrink-0"
                  style={{
                    color:
                      idx % 3 === 0
                        ? "var(--color-volt)"
                        : idx % 3 === 1
                          ? "var(--color-accent)"
                          : "var(--color-coral)",
                  }}
                  aria-hidden="true"
                />
                <span
                  className="text-sm font-bold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {award.org}
                </span>
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {"//"} {award.category} · {award.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — High-Voltage Volt Lime Closing Strip + Multi-Column Darkroom Footer */}
      <section
        id="launch"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem 3.5rem",
        }}
      >
        <Reveal>
          <div
            className="p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            style={{
              backgroundColor: "var(--color-volt)",
              color: "var(--color-on-volt)",
              borderRadius: "var(--radius-stage)",
            }}
          >
            <div className="max-w-xl">
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.75rem, 3.6vw, 2.75rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  marginBottom: "0.6rem",
                }}
              >
                {t.closingTitle}
              </h2>
              <p className="text-sm sm:text-base font-medium opacity-85">
                {t.closingDesc}
              </p>
            </div>
            <a
              href="#stage"
              className="shrink-0 inline-flex items-center gap-2 font-bold text-sm"
              style={{
                fontFamily: "var(--font-display)",
                backgroundColor: "#06070A",
                color: "#CCFF00",
                borderRadius: "var(--radius-button)",
                padding: "13px 22px",
              }}
            >
              <Zap className="w-4 h-4" aria-hidden="true" />
              {t.closingCta}
            </a>
          </div>
        </Reveal>
      </section>

      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
          padding: "3.25rem 1.25rem 2.25rem",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10">
            {t.footerColumns.map((col) => (
              <div key={col.heading}>
                <h4
                  className="text-xs font-bold mb-3"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text)",
                  }}
                >
                  {col.heading}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#stage"
                        className="text-xs hover:text-white transition-colors"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs"
            style={{
              borderTop: "1px solid var(--color-border)",
              color: "var(--color-text-subtle)",
            }}
          >
            <span
              className="font-bold"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-volt)" }}
            >
              HYPERION LAB {"//"} 026
            </span>
            <span>{t.footer}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
