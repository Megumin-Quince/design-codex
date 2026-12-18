"use client";

import { useState, type PointerEvent } from "react";
import { ArrowUpRight, Cpu, Layers, Sparkles, Zap } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  PRISM_KINETIC_COPY,
  type HarmonicSpeed,
  type ShaderMode,
} from "./copy";

const SHADER_PALETTE: Record<
  ShaderMode,
  { primary: string; secondary: string; glow: string; angle: number }
> = {
  prism: {
    primary: "#00F0FF",
    secondary: "#FF3366",
    glow: "rgba(0, 240, 255, 0.28)",
    angle: 0,
  },
  wireframe: {
    primary: "#CCFF00",
    secondary: "#00F0FF",
    glow: "rgba(204, 255, 0, 0.26)",
    angle: 45,
  },
  solar: {
    primary: "#FF3366",
    secondary: "#FFAA00",
    glow: "rgba(255, 51, 102, 0.28)",
    angle: 90,
  },
};

export default function PrismKineticDemo({ lang = "en" }: { lang?: Locale }) {
  const [shaderMode, setShaderMode] = useState<ShaderMode>("prism");
  const [speed, setSpeed] = useState<HarmonicSpeed>("2x");
  const [selectedInstall, setSelectedInstall] = useState<number>(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const t = pickLocalized(PRISM_KINETIC_COPY, lang);
  const activeShader = SHADER_PALETTE[shaderMode];
  const activeInstall = t.installations[selectedInstall] ?? t.installations[0];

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
        @keyframes pk-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes pk-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.85); }
        }
        .pk-ring-anim {
          transform-origin: center;
        }
        @media (prefers-reduced-motion: no-preference) {
          .pk-ring-anim {
            animation: pk-spin var(--pk-spin-duration, 8s) linear infinite;
          }
          .pk-ring-reverse {
            animation: pk-spin calc(var(--pk-spin-duration, 8s) * 1.4) linear infinite reverse;
          }
          .pk-marquee-track {
            animation: pk-marquee 22s linear infinite;
          }
          .pk-live-dot {
            animation: pk-pulse 1.6s ease-in-out infinite;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .pk-marquee-track {
            animation: none;
          }
        }
      `}</style>

      {/* Telemetry Sticky Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          backgroundColor: "var(--color-surface-glass)",
          backdropFilter: "blur(14px)",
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
            <span
              className="font-bold text-sm tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              HYPERION
            </span>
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
            aria-label="Showcase navigation"
            className="hidden md:flex items-center gap-6 text-xs font-medium"
            style={{ color: "var(--color-text-muted)" }}
          >
            <a href="#stage" className="hover:text-white transition-colors">
              {t.navLinks[0]}
            </a>
            <a href="#showreel" className="hover:text-white transition-colors">
              {t.navLinks[1]}
            </a>
            <a href="#launch" className="hover:text-white transition-colors">
              {t.navLinks[2]}
            </a>
          </nav>

          <a
            href="#launch"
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

      {/* Split Kinetic Hero + Interactive 3D Tilt Stage */}
      <section
        id="stage"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(2.75rem, 6vw, 4.75rem) 1.25rem 3.5rem",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Typography & Interactive Controls */}
          <div className="lg:col-span-6">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: activeShader.primary,
                marginBottom: "0.85rem",
              }}
            >
              {t.eyebrow}
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-hero)",
                fontWeight: 700,
                letterSpacing: "var(--tracking-kinetic)",
                lineHeight: "var(--leading-display)",
                marginBottom: "1.25rem",
              }}
            >
              {t.headline}
            </h1>
            <p
              style={{
                fontSize: "var(--text-body-lg)",
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
                maxWidth: "48ch",
                marginBottom: "1.75rem",
              }}
            >
              {t.subtitle}
            </p>

            {/* Shader Mode Switcher */}
            <div className="mb-5">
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
            <div className="flex flex-wrap items-center gap-3">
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

          {/* Right Pointer-Reactive 3D Holographic Prism Stage */}
          <div className="lg:col-span-6">
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{
                perspective: "1100px",
              }}
            >
              {/* Prismatic Foil Frame */}
              <div
                style={{
                  padding: "1.5px",
                  borderRadius: "var(--radius-stage)",
                  background: "var(--glow-prism)",
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: "transform 160ms var(--ease-kinetic)",
                  boxShadow: `0 28px 60px -24px ${activeShader.glow}`,
                }}
              >
                <div
                  className="relative overflow-hidden p-6 sm:p-8"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    borderRadius: "calc(var(--radius-stage) - 1.5px)",
                  }}
                >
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

                  <div className="relative z-10 flex items-center justify-between text-[11px] mb-5">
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
                      {`TILT [${tilt.rx.toFixed(1)}, ${tilt.ry.toFixed(1)}]`}
                    </span>
                  </div>

                  {/* Animated Kinetic Prism SVG Sculpture */}
                  <div
                    className="relative z-10 flex items-center justify-center py-4"
                    style={{ ["--pk-spin-duration" as string]: spinDuration }}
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
                        r="84"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                        strokeDasharray="6 6"
                      />
                      <g className="pk-ring-anim">
                        <circle
                          cx="140"
                          cy="110"
                          r="68"
                          fill="none"
                          stroke={activeShader.primary}
                          strokeWidth="2"
                          strokeDasharray="28 14 8 14"
                        />
                      </g>
                      <g className="pk-ring-reverse">
                        <polygon
                          points="140,48 194,142 86,142"
                          fill="none"
                          stroke={activeShader.secondary}
                          strokeWidth="2"
                        />
                      </g>
                      <polygon
                        points="140,68 176,132 104,132"
                        fill="url(#pkBeam)"
                        opacity="0.22"
                      />
                      <circle cx="140" cy="110" r="14" fill="url(#pkBeam)" />
                      <circle cx="140" cy="110" r="4" fill="#06070A" />
                    </svg>
                  </div>

                  <div
                    className="relative z-10 mt-4 pt-3 flex items-center justify-between text-[11px]"
                    style={{
                      borderTop: "1px solid var(--color-border)",
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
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

      {/* Seamless Kinetic Marquee Ribbon */}
      <div
        aria-hidden="true"
        style={{
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
          overflow: "clip",
          padding: "1.1rem 0",
        }}
      >
        <div
          className="pk-marquee-track flex items-center gap-10 whitespace-nowrap"
          style={{
            width: "max-content",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.5rem, 3.6vw, 2.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
          }}
        >
          {[...t.marqueeItems, ...t.marqueeItems].map((word, idx) => {
            const outlined = idx % 2 === 1;
            return (
              <span
                key={`${word}-${idx}`}
                className="inline-flex items-center gap-10"
                style={
                  outlined
                    ? {
                        color: "transparent",
                        WebkitTextStroke: "1px rgba(248, 250, 252, 0.45)",
                      }
                    : { color: "var(--color-text)" }
                }
              >
                <span>{word}</span>
                <span style={{ color: "var(--color-volt)", fontSize: "1.2rem" }}>
                  {"//"}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Interactive Showreel Matrix */}
      <section
        id="showreel"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
        }}
      >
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Installation Rows */}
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
                        color: active ? "var(--color-volt)" : "var(--color-text-subtle)",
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

          {/* Live Installation Telemetry Preview */}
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

              {/* Generative Installation Artwork */}
              <div
                className="mb-5 p-4 flex items-center justify-center"
                style={{
                  backgroundColor: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "12px",
                }}
              >
                <svg
                  viewBox="0 0 240 120"
                  className="w-full max-w-[230px] h-auto"
                  role="img"
                  aria-label={activeInstall.title}
                >
                  <line x1="20" y1="60" x2="220" y2="60" stroke="rgba(255,255,255,0.12)" />
                  <circle
                    cx={60 + selectedInstall * 32}
                    cy="60"
                    r="28"
                    fill="none"
                    stroke="#00F0FF"
                    strokeWidth="2"
                  />
                  <circle
                    cx={120 + selectedInstall * 14}
                    cy="60"
                    r="36"
                    fill="none"
                    stroke="#CCFF00"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                  <rect
                    x={90 + selectedInstall * 16}
                    y="38"
                    width="44"
                    height="44"
                    rx="6"
                    fill="rgba(255, 51, 102, 0.22)"
                    stroke="#FF3366"
                    strokeWidth="1.5"
                  />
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
      </section>

      {/* High-Voltage Closing Band */}
      <section
        id="launch"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "0 1.25rem 4rem",
        }}
      >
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
      </section>

      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          padding: "1.75rem 1.25rem",
          textAlign: "center",
          fontSize: "0.8125rem",
          color: "var(--color-text-subtle)",
        }}
      >
        {t.footer}
      </footer>
    </div>
  );
}
