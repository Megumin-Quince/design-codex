"use client";

import { useEffect, useRef, useState } from "react";
import { Check, MapPin, Moon, Sun, Volume2 } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { Reveal, useHeroIntro, useScrollProgress } from "../_shared/motion";
import {
  OBSIDIAN_FLAGSHIP_COPY,
  type ChimeModeId,
  type EditionId,
  type EraYearId,
  type ExplodedLayerId,
  type LightingMode,
  type SalonId,
} from "./copy";

const EDITION_ORDER: EditionId[] = ["rose-gold", "titanium", "platinum"];
const LAYER_ORDER: ExplodedLayerId[] = ["sapphire", "bridges", "barrels", "tourbillon"];
const CHIME_ORDER: ChimeModeId[] = ["full", "quarters", "minutes"];
const ERA_ORDER: EraYearId[] = ["1894", "1958", "1999", "2026"];
const SALON_ORDER: SalonId[] = ["geneva", "tokyo", "shanghai"];

const EDITION_METALS: Record<
  EditionId,
  { bezel: string; bridge: string; jewel: string }
> = {
  "rose-gold": { bezel: "#C9A96E", bridge: "#DEC38F", jewel: "#9A4A2B" },
  titanium: { bezel: "#94A3B8", bridge: "#CBD5E1", jewel: "#C9A96E" },
  platinum: { bezel: "#E2E8F0", bridge: "#F8FAFC", jewel: "#93C5FD" },
};

const LAYER_OFFSET_BASE: Record<ExplodedLayerId, number> = {
  sapphire: 138,
  bridges: 162,
  barrels: 186,
  tourbillon: 210,
};

const LAYER_DELTA: Record<ExplodedLayerId, number> = {
  sapphire: -78,
  bridges: -26,
  barrels: 26,
  tourbillon: 78,
};

const HOUR_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export default function ObsidianFlagshipDemo({ lang = "en" }: { lang?: Locale }) {
  const heroReady = useHeroIntro();
  const explodedTrackRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollProgress(explodedTrackRef);

  const [edition, setEdition] = useState<EditionId>("rose-gold");
  const [lighting, setLighting] = useState<LightingMode>("daylight");
  const [pinnedLayer, setPinnedLayer] = useState<number | null>(null);
  const [chimeMode, setChimeMode] = useState<ChimeModeId>("full");
  const [chimeActive, setChimeActive] = useState<boolean>(false);
  const [eraYear, setEraYear] = useState<EraYearId>("1894");
  const [salon, setSalon] = useState<SalonId>("geneva");
  const [protocolIdx, setProtocolIdx] = useState<number>(0);
  const [bookedState, setBookedState] = useState<{
    salon: SalonId;
    protocolIdx: number;
  } | null>(null);

  const chimeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (chimeTimerRef.current !== null) {
        clearTimeout(chimeTimerRef.current);
      }
    };
  }, []);

  const triggerChime = () => {
    if (chimeTimerRef.current !== null) {
      clearTimeout(chimeTimerRef.current);
    }
    setChimeActive(true);
    chimeTimerRef.current = setTimeout(() => {
      setChimeActive(false);
      chimeTimerRef.current = null;
    }, 3200);
  };

  const t = pickLocalized(OBSIDIAN_FLAGSHIP_COPY, lang);
  const activeEdition = t.editions[edition];
  const metal = EDITION_METALS[edition];
  const isNocturnal = lighting === "nocturnal";

  const scrollLayerIdx = Math.min(3, Math.floor(scrollProgress * 3.99));
  const activeLayerIdx = pinnedLayer !== null ? pinnedLayer : scrollLayerIdx;
  const activeLayerId = LAYER_ORDER[activeLayerIdx] ?? "sapphire";
  const activeLayer = t.layers[activeLayerId];
  const spreadRatio = pinnedLayer !== null ? Math.max(0.92, scrollProgress) : scrollProgress;
  const spreadPercent = Math.round(spreadRatio * 100);

  const activeChimeInfo = t.chimeModes[chimeMode];
  const activeEra = t.eras[eraYear];
  const activeSalon = t.salons[salon];
  const isSalonBooked =
    bookedState !== null &&
    bookedState.salon === salon &&
    bookedState.protocolIdx === protocolIdx;

  const specValueMap = {
    ref: activeEdition.ref,
    case: activeEdition.caseMat,
    calibre: t.staticSpecs.calibre,
    diameter: t.staticSpecs.diameter,
    components: t.staticSpecs.components,
    jewels: t.staticSpecs.jewels,
    freq: activeEdition.freq,
    reserve: activeEdition.reserve,
    spring: t.staticSpecs.spring,
    seal: t.staticSpecs.seal,
  };

  const lumeColor = "#5EEAD4";
  const lumeGlow = "rgba(94, 234, 212, 0.34)";

  return (
    <div
      style={{
        colorScheme: "only dark",
        backgroundColor: "var(--color-bg)",
        backgroundImage: "var(--glow-spotlight)",
        backgroundRepeat: "no-repeat",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        overflowX: "clip",
      }}
    >
      <style>{`
        @keyframes of-sweep-hand {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes of-balance-osc {
          0%, 100% { transform: rotate(-20deg); }
          50% { transform: rotate(20deg); }
        }
        @keyframes of-acoustic-wave {
          0% { transform: scale(0.76); opacity: 0.82; }
          100% { transform: scale(1.82); opacity: 0; }
        }
        @keyframes of-gong-bar {
          0%, 100% { transform: scaleY(0.35); opacity: 0.55; }
          50% { transform: scaleY(1); opacity: 1; }
        }
        @keyframes of-fade-in {
          from { opacity: 0; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .of-fade-panel {
          animation: of-fade-in 360ms var(--ease-luxury) both;
        }
        .of-hero-reveal {
          transition: opacity 760ms var(--ease-luxury), transform 760ms var(--ease-luxury);
        }
        .of-sweep-hand {
          transform-origin: 140px 140px;
        }
        .of-balance-wheel {
          transform-origin: 140px 190px;
        }
        .of-wave-ring {
          transform-origin: 180px 115px;
        }
        .of-gauge-fill {
          transform-origin: left center;
          transition: transform 680ms var(--ease-luxury);
        }
        @media (prefers-reduced-motion: no-preference) {
          .of-sweep-hand {
            animation: of-sweep-hand 12s linear infinite;
          }
          .of-balance-wheel {
            animation: of-balance-osc 1.1s ease-in-out infinite;
          }
          .of-chime-wave-1 {
            animation: of-acoustic-wave 1.5s var(--ease-luxury) infinite;
          }
          .of-chime-wave-2 {
            animation: of-acoustic-wave 1.5s var(--ease-luxury) 380ms infinite;
          }
          .of-chime-wave-3 {
            animation: of-acoustic-wave 1.5s var(--ease-luxury) 760ms infinite;
          }
          .of-gong-pulse {
            transform-origin: bottom center;
            animation: of-gong-bar 640ms ease-in-out infinite;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .of-sweep-hand,
          .of-balance-wheel,
          .of-chime-wave-1,
          .of-chime-wave-2,
          .of-chime-wave-3,
          .of-gong-pulse,
          .of-fade-panel {
            animation: none !important;
          }
          .of-hero-reveal,
          .of-gauge-fill {
            transition: none !important;
          }
        }
      `}</style>

      {/* 1. Spaced Uppercase Maison Header */}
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
            height: "68px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <span
            className="text-xs font-semibold truncate"
            style={{ letterSpacing: "var(--tracking-maison)" }}
          >
            {t.brandName}
          </span>

          <nav
            aria-label={t.navAriaLabel}
            className="hidden md:flex items-center gap-7 text-xs tracking-wider"
            style={{ color: "var(--color-text-muted)" }}
          >
            <a href="#calibre" className="hover:opacity-80">
              {t.navLinks[0]}
            </a>
            <a href="#architecture" className="hover:opacity-80">
              {t.navLinks[1]}
            </a>
            <a href="#acoustics" className="hover:opacity-80">
              {t.navLinks[2]}
            </a>
            <a href="#salon" className="hover:opacity-80">
              {t.navLinks[3]}
            </a>
          </nav>

          <a
            href="#salon"
            className="shrink-0 text-xs font-medium transition-colors"
            style={{
              border: "1px solid var(--color-border-strong)",
              color: "var(--color-accent)",
              borderRadius: "var(--radius-frame)",
              padding: "7px 14px",
            }}
          >
            {t.salonCta}
          </a>
        </div>
      </header>

      {/* Ceremonial Spotlight Hero + Live 5-Hz Mechanical Tourbillon Stage */}
      <section
        id="calibre"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(3rem, 6vw, 5.25rem) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p
            className="of-hero-reveal"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              color: "var(--color-accent)",
              marginBottom: "1rem",
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,12px,0)",
            }}
          >
            {t.eyebrow}
          </p>
          <h1
            className="text-balance of-hero-reveal"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-hero)",
              fontWeight: 500,
              letterSpacing: "var(--tracking-serif)",
              lineHeight: "var(--leading-display)",
              marginBottom: "1.25rem",
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
              transitionDelay: "90ms",
            }}
          >
            {t.headline}
          </h1>
          <p
            className="of-hero-reveal"
            style={{
              fontSize: "var(--text-body-lg)",
              color: "var(--color-text-muted)",
              lineHeight: "var(--leading-body)",
              maxWidth: "52ch",
              margin: "0 auto",
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,16px,0)",
              transitionDelay: "180ms",
            }}
          >
            {t.subtitle}
          </p>
        </div>

        {/* Calibre Showcase Card */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-center of-hero-reveal"
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-card)",
            opacity: heroReady ? 1 : 0,
            transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,22px,0)",
            transitionDelay: "240ms",
          }}
        >
          {/* SVG Mechanical Tourbillon Dial Stage */}
          <div
            className="lg:col-span-6 p-7 sm:p-12 flex flex-col items-center justify-center lg:border-r"
            style={{
              borderColor: "var(--color-border)",
              backgroundColor: isNocturnal ? "#070709" : "transparent",
              transition: "background-color 380ms var(--ease-luxury)",
            }}
          >
            <svg
              viewBox="0 0 280 280"
              className="w-full max-w-[280px] h-auto"
              role="img"
              aria-label={`${activeEdition.name} — ${t.dialAriaSuffix}`}
            >
              {/* Outer Case & Crown */}
              <rect
                x="262"
                y="128"
                width="10"
                height="24"
                rx="1"
                fill={metal.bezel}
                opacity={isNocturnal ? 0.45 : 0.95}
              />
              <circle
                cx="140"
                cy="140"
                r="120"
                fill={isNocturnal ? "#050507" : "#0B0B0D"}
                stroke={metal.bezel}
                strokeOpacity={isNocturnal ? 0.45 : 1}
                strokeWidth="2.5"
                style={{ transition: "all 380ms var(--ease-luxury)" }}
              />
              <circle
                cx="140"
                cy="140"
                r="108"
                fill="none"
                stroke={isNocturnal ? "rgba(94, 234, 212, 0.16)" : "rgba(255,255,255,0.12)"}
                strokeWidth="1"
              />
              {/* Minute Track */}
              <circle
                cx="140"
                cy="140"
                r="96"
                fill="none"
                stroke={isNocturnal ? lumeColor : metal.bridge}
                strokeOpacity={isNocturnal ? 0.42 : 0.65}
                strokeWidth="1"
                strokeDasharray="1.5 8.55"
              />

              {/* 12 Applied Hour Indices (Super-LumiNova illuminated in Nocturnal mode) */}
              {HOUR_ANGLES.map((deg) => (
                <g key={deg} transform={`rotate(${deg} 140 140)`}>
                  {isNocturnal && (
                    <rect
                      x="137.5"
                      y="38"
                      width="5"
                      height="15"
                      rx="1"
                      fill={lumeGlow}
                    />
                  )}
                  <rect
                    x="138.5"
                    y="40"
                    width="3"
                    height="11"
                    rx="0.5"
                    fill={isNocturnal ? lumeColor : metal.bezel}
                    style={{ transition: "fill 380ms var(--ease-luxury)" }}
                  />
                </g>
              ))}

              {/* Architectural Horizontal Tourbillon Bridge */}
              <path
                d="M54 140 L102 140 C114 114, 166 114, 178 140 L226 140"
                fill="none"
                stroke={metal.bridge}
                strokeOpacity={isNocturnal ? 0.3 : 0.92}
                strokeWidth="3"
              />

              {/* Upper Twin Barrel Rings */}
              <circle
                cx="108"
                cy="96"
                r="20"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeOpacity={isNocturnal ? 0.25 : 0.9}
                strokeWidth="1"
              />
              <circle
                cx="172"
                cy="96"
                r="20"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeOpacity={isNocturnal ? 0.25 : 0.9}
                strokeWidth="1"
              />

              {/* Lower Openworked Tourbillon Cage & Oscillating 5-Hz Balance Wheel */}
              <circle
                cx="140"
                cy="190"
                r="30"
                fill="none"
                stroke={isNocturnal ? lumeColor : metal.bezel}
                strokeOpacity={isNocturnal ? 0.72 : 0.85}
                strokeWidth="1.25"
              />
              <g className="of-balance-wheel">
                <circle
                  cx="140"
                  cy="190"
                  r="19"
                  fill="none"
                  stroke={isNocturnal ? lumeColor : metal.bridge}
                  strokeWidth="1.4"
                  strokeDasharray="6 3"
                />
                <line
                  x1="121"
                  y1="190"
                  x2="159"
                  y2="190"
                  stroke={metal.bridge}
                  strokeWidth="1.2"
                  opacity={isNocturnal ? 0.55 : 0.95}
                />
                <line
                  x1="140"
                  y1="171"
                  x2="140"
                  y2="209"
                  stroke={metal.bridge}
                  strokeWidth="1.2"
                  opacity={isNocturnal ? 0.55 : 0.95}
                />
                <circle cx="140" cy="190" r="4" fill={metal.jewel} />
              </g>

              {/* Hour & Minute Hands */}
              <line
                x1="140"
                y1="140"
                x2="104"
                y2="112"
                stroke={isNocturnal ? lumeColor : metal.bezel}
                strokeWidth="3.2"
                strokeLinecap="square"
                style={{ transition: "stroke 380ms var(--ease-luxury)" }}
              />
              <line
                x1="140"
                y1="140"
                x2="194"
                y2="98"
                stroke={isNocturnal ? lumeColor : "#F5F2EB"}
                strokeWidth="2.2"
                strokeLinecap="square"
                style={{ transition: "stroke 380ms var(--ease-luxury)" }}
              />

              {/* Live Sweeping 5-Hz Seconds Hand */}
              <g className="of-sweep-hand">
                <line
                  x1="140"
                  y1="162"
                  x2="140"
                  y2="48"
                  stroke={isNocturnal ? lumeColor : "var(--color-accent)"}
                  strokeWidth="1.15"
                />
                <circle
                  cx="140"
                  cy="140"
                  r="4.5"
                  fill={isNocturnal ? lumeColor : metal.bezel}
                />
              </g>
            </svg>

            {/* Daylight Salon vs Nocturnal Super-LumiNova Toggle */}
            <div className="mt-6 w-full max-w-xs">
              <div
                className="text-[10px] tracking-widest text-center mb-2"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-text-muted)",
                }}
              >
                {t.lightingLabel}
              </div>
              <div
                className="grid grid-cols-2 p-1"
                role="group"
                aria-label={t.lightingLabel}
                style={{
                  backgroundColor: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-frame)",
                }}
              >
                <button
                  type="button"
                  aria-pressed={lighting === "daylight"}
                  onClick={() => setLighting("daylight")}
                  className="cursor-pointer inline-flex items-center justify-center gap-1.5 py-2 px-2 text-[11px] font-medium transition-colors"
                  style={{
                    borderRadius: "var(--radius-frame)",
                    backgroundColor:
                      lighting === "daylight"
                        ? "var(--color-surface-elevated)"
                        : "transparent",
                    color:
                      lighting === "daylight"
                        ? "var(--color-accent)"
                        : "var(--color-text-muted)",
                  }}
                >
                  <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.daylightLabel}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={lighting === "nocturnal"}
                  onClick={() => setLighting("nocturnal")}
                  className="cursor-pointer inline-flex items-center justify-center gap-1.5 py-2 px-2 text-[11px] font-medium transition-colors"
                  style={{
                    borderRadius: "var(--radius-frame)",
                    backgroundColor:
                      lighting === "nocturnal"
                        ? "var(--color-surface-elevated)"
                        : "transparent",
                    color:
                      lighting === "nocturnal"
                        ? "#5EEAD4"
                        : "var(--color-text-muted)",
                  }}
                >
                  <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.nocturnalLabel}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Edition Controls & Telemetry */}
          <div className="lg:col-span-6 p-6 sm:p-10 space-y-6">
            <div>
              <div
                className="text-[11px] tracking-widest mb-3"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-accent)",
                }}
              >
                {t.editionLabel}
              </div>
              <div className="space-y-2" role="group" aria-label={t.editionLabel}>
                {EDITION_ORDER.map((id) => {
                  const ed = t.editions[id];
                  const active = edition === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setEdition(id)}
                      aria-pressed={active}
                      className="w-full text-left cursor-pointer px-4 py-3 flex items-center justify-between gap-3 transition-colors"
                      style={{
                        backgroundColor: active
                          ? "var(--color-surface-elevated)"
                          : "transparent",
                        border: active
                          ? "1px solid var(--color-border-strong)"
                          : "1px solid var(--color-border)",
                        borderRadius: "var(--radius-frame)",
                      }}
                    >
                      <span className="inline-flex items-center gap-3 min-w-0">
                        <span
                          className="shrink-0"
                          style={{
                            width: "12px",
                            height: "12px",
                            borderRadius: "2px",
                            backgroundColor: EDITION_METALS[id].bezel,
                          }}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium truncate">{ed.name}</span>
                      </span>
                      <span
                        className="text-xs shrink-0"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "var(--color-text-muted)",
                        }}
                      >
                        {ed.ref}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p
              className="text-sm"
              style={{
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
              }}
            >
              {activeEdition.note}
            </p>

            <dl
              className="grid grid-cols-3 gap-4 pt-5"
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              <div>
                <dt
                  className="text-[10px] tracking-widest mb-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {t.refLabel}
                </dt>
                <dd
                  className="text-xs font-semibold"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {activeEdition.ref}
                </dd>
              </div>
              <div>
                <dt
                  className="text-[10px] tracking-widest mb-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {t.reserveLabel}
                </dt>
                <dd
                  className="text-xs font-semibold"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {activeEdition.reserve}
                </dd>
              </div>
              <div>
                <dt
                  className="text-[10px] tracking-widest mb-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {t.freqLabel}
                </dt>
                <dd
                  className="text-xs font-semibold"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {activeEdition.freq}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 2. Scroll-Driven + Stepper-Controlled 4-Layer Calibre 09 Exploded Movement Stage */}
      <section
        id="architecture"
        ref={explodedTrackRef}
        className="lg:min-h-[185vh]"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="lg:sticky lg:top-[88px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-xl">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  color: "var(--color-accent)",
                  marginBottom: "0.5rem",
                }}
              >
                {t.explodedEyebrow}
              </p>
              <h2
                className="mb-2"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 500,
                  letterSpacing: "var(--tracking-serif)",
                  lineHeight: 1.12,
                }}
              >
                {t.explodedTitle}
              </h2>
              <p
                className="text-sm"
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                }}
              >
                {t.explodedSubtitle}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <div
                className="px-3 py-2 text-xs"
                style={{
                  fontFamily: "var(--font-mono)",
                  border: "1px solid var(--color-border)",
                  backgroundColor: "var(--color-surface)",
                  borderRadius: "var(--radius-frame)",
                }}
              >
                <span style={{ color: "var(--color-text-muted)" }}>
                  {t.axialLabel}:{" "}
                </span>
                <span style={{ color: "var(--color-accent)" }}>{spreadPercent}%</span>
              </div>
              {pinnedLayer !== null ? (
                <button
                  type="button"
                  onClick={() => setPinnedLayer(null)}
                  className="cursor-pointer px-3 py-2 text-xs transition-colors"
                  style={{
                    fontFamily: "var(--font-mono)",
                    border: "1px solid var(--color-border-strong)",
                    color: "var(--color-accent)",
                    backgroundColor: "var(--color-surface-elevated)",
                    borderRadius: "var(--radius-frame)",
                  }}
                >
                  {t.resetScrollBtn}
                </button>
              ) : (
                <span
                  className="px-3 py-2 text-[11px]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-text-muted)",
                    borderRadius: "var(--radius-frame)",
                  }}
                >
                  {t.scrollLinkedBadge}
                </span>
              )}
            </div>
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-12 items-center"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
            }}
          >
            {/* Exploded 4-Layer Isometric SVG Movement Stack */}
            <div
              className="lg:col-span-6 p-6 sm:p-10 flex items-center justify-center lg:border-r"
              style={{ borderColor: "var(--color-border)" }}
            >
              <svg
                viewBox="0 0 360 360"
                className="w-full max-w-[360px] h-auto"
                role="img"
                aria-label={`${t.explodedTitle} — ${activeLayer.name}`}
              >
                {/* Central Z-Axis Alignment Line */}
                <line
                  x1="180"
                  y1="26"
                  x2="180"
                  y2="334"
                  stroke="rgba(201, 169, 110, 0.28)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* Layer 4 (Bottom): Tourbillon Cage */}
                {(() => {
                  const id: ExplodedLayerId = "tourbillon";
                  const cy = LAYER_OFFSET_BASE[id] + LAYER_DELTA[id] * spreadRatio;
                  const active = activeLayerId === id;
                  return (
                    <g
                      style={{
                        transform: `translate3d(0, ${cy - 180}px, 0)`,
                        transition: "transform 220ms var(--ease-luxury)",
                      }}
                    >
                      <ellipse
                        cx="180"
                        cy="180"
                        rx="96"
                        ry="34"
                        fill={active ? "#1C1C20" : "#0F0F11"}
                        stroke={active ? "#C9A96E" : "rgba(201, 169, 110, 0.32)"}
                        strokeWidth={active ? "2" : "1"}
                      />
                      <ellipse
                        cx="180"
                        cy="180"
                        rx="54"
                        ry="19"
                        fill="none"
                        stroke={active ? "#DEC38F" : "rgba(245, 242, 235, 0.24)"}
                        strokeWidth="1.2"
                        strokeDasharray="5 3"
                      />
                      <circle cx="180" cy="180" r="6" fill={metal.jewel} />
                    </g>
                  );
                })()}

                {/* Layer 3: Twin Mainspring Barrels */}
                {(() => {
                  const id: ExplodedLayerId = "barrels";
                  const cy = LAYER_OFFSET_BASE[id] + LAYER_DELTA[id] * spreadRatio;
                  const active = activeLayerId === id;
                  return (
                    <g
                      style={{
                        transform: `translate3d(0, ${cy - 180}px, 0)`,
                        transition: "transform 220ms var(--ease-luxury)",
                      }}
                    >
                      <ellipse
                        cx="180"
                        cy="180"
                        rx="104"
                        ry="36"
                        fill={active ? "#1C1C20" : "#121215"}
                        fillOpacity="0.92"
                        stroke={active ? "#C9A96E" : "rgba(201, 169, 110, 0.34)"}
                        strokeWidth={active ? "2" : "1"}
                      />
                      <ellipse
                        cx="144"
                        cy="180"
                        rx="30"
                        ry="11"
                        fill="none"
                        stroke={active ? "#DEC38F" : metal.bezel}
                        strokeWidth="1.2"
                      />
                      <ellipse
                        cx="216"
                        cy="180"
                        rx="30"
                        ry="11"
                        fill="none"
                        stroke={active ? "#DEC38F" : metal.bezel}
                        strokeWidth="1.2"
                      />
                    </g>
                  );
                })()}

                {/* Layer 2: Hand-Beveled Bridges */}
                {(() => {
                  const id: ExplodedLayerId = "bridges";
                  const cy = LAYER_OFFSET_BASE[id] + LAYER_DELTA[id] * spreadRatio;
                  const active = activeLayerId === id;
                  return (
                    <g
                      style={{
                        transform: `translate3d(0, ${cy - 180}px, 0)`,
                        transition: "transform 220ms var(--ease-luxury)",
                      }}
                    >
                      <ellipse
                        cx="180"
                        cy="180"
                        rx="110"
                        ry="38"
                        fill={active ? "#1E1E24" : "#141418"}
                        fillOpacity="0.88"
                        stroke={active ? "#C9A96E" : "rgba(201, 169, 110, 0.38)"}
                        strokeWidth={active ? "2" : "1.1"}
                      />
                      <path
                        d="M90 180 Q180 156 270 180"
                        fill="none"
                        stroke={active ? "#DEC38F" : metal.bridge}
                        strokeWidth="2.4"
                      />
                      <circle cx="132" cy="176" r="3" fill="#C9A96E" />
                      <circle cx="228" cy="176" r="3" fill="#C9A96E" />
                    </g>
                  );
                })()}

                {/* Layer 1 (Top): Domed Sapphire */}
                {(() => {
                  const id: ExplodedLayerId = "sapphire";
                  const cy = LAYER_OFFSET_BASE[id] + LAYER_DELTA[id] * spreadRatio;
                  const active = activeLayerId === id;
                  return (
                    <g
                      style={{
                        transform: `translate3d(0, ${cy - 180}px, 0)`,
                        transition: "transform 220ms var(--ease-luxury)",
                      }}
                    >
                      <ellipse
                        cx="180"
                        cy="180"
                        rx="116"
                        ry="40"
                        fill={active ? "rgba(201, 169, 110, 0.14)" : "rgba(245, 242, 235, 0.05)"}
                        stroke={active ? "#C9A96E" : "rgba(245, 242, 235, 0.42)"}
                        strokeWidth={active ? "2" : "1.2"}
                      />
                      <path
                        d="M84 176 Q180 144 276 176"
                        fill="none"
                        stroke="rgba(245, 242, 235, 0.45)"
                        strokeWidth="1.2"
                      />
                    </g>
                  );
                })()}
              </svg>
            </div>

            {/* 4 Clickable Layer Buttons + Active Layer Dossier */}
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-6">
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                role="group"
                aria-label={t.layerOrderLabel}
              >
                {LAYER_ORDER.map((id, idx) => {
                  const layer = t.layers[id];
                  const active = activeLayerIdx === idx;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setPinnedLayer((prev) => (prev === idx ? null : idx))
                      }
                      className="cursor-pointer text-left p-3.5 transition-colors"
                      style={{
                        borderRadius: "var(--radius-frame)",
                        backgroundColor: active
                          ? "var(--color-surface-elevated)"
                          : "transparent",
                        border: active
                          ? "1px solid var(--color-border-strong)"
                          : "1px solid var(--color-border)",
                      }}
                    >
                      <div
                        className="text-[10px] mb-1"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                        }}
                      >
                        {layer.num}
                      </div>
                      <div className="text-xs sm:text-sm font-medium">{layer.name}</div>
                    </button>
                  );
                })}
              </div>

              <div
                key={activeLayerId}
                className="p-5 of-fade-panel"
                style={{
                  backgroundColor: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-frame)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span
                    className="text-xs"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {activeLayer.num} · {activeLayer.material}
                  </span>
                  <span
                    className="text-[11px]"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {activeLayer.spec}
                  </span>
                </div>
                <h3
                  className="text-xl font-medium mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {activeLayer.name}
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {activeLayer.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Savoir-Faire 300-Hour Handcraft Chapters with Animated Tolerance Gauges */}
      <section
        id="savoir-faire"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div className="mb-10 max-w-xl">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                color: "var(--color-accent)",
                marginBottom: "0.5rem",
              }}
            >
              {t.craftEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 500,
                letterSpacing: "var(--tracking-serif)",
              }}
            >
              {t.craftTitle}
            </h2>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
            style={{
              border: "1px solid var(--color-border)",
              backgroundColor: "var(--color-surface)",
            }}
          >
            {t.chapters.map((ch) => (
              <article
                key={ch.num}
                className="p-6 sm:p-8 flex flex-col justify-between gap-6"
                style={{ borderColor: "var(--color-border)" }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-xs font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent)",
                      }}
                    >
                      {ch.num}
                    </span>
                    <span
                      className="text-[11px]"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {t.benchHoursLabel}: {ch.hours}
                    </span>
                  </div>
                  <h3
                    className="text-xl font-medium mb-3"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {ch.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                    }}
                  >
                    {ch.desc}
                  </p>
                </div>

                <div
                  className="pt-4"
                  style={{ borderTop: "1px solid var(--color-border)" }}
                >
                  <div
                    className="flex items-center justify-between text-[11px] mb-2"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <span style={{ color: "var(--color-text-muted)" }}>
                      {t.toleranceLabel}
                    </span>
                    <span style={{ color: "var(--color-accent)" }}>{ch.tolerance}</span>
                  </div>
                  <div
                    style={{
                      height: "3px",
                      backgroundColor: "rgba(201, 169, 110, 0.14)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      className="of-gauge-fill"
                      style={{
                        height: "100%",
                        width: `${ch.gauge}%`,
                        backgroundColor: "var(--color-accent)",
                      }}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. Interactive Acoustic Minute-Repeater Chime Visualizer */}
      <section
        id="acoustics"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div
            className="grid grid-cols-1 lg:grid-cols-12 items-center"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
            }}
          >
            {/* Hollowed Watch Lugs & Expanding Acoustic Waves SVG */}
            <div
              className="lg:col-span-6 p-6 sm:p-10 flex items-center justify-center lg:border-r"
              style={{ borderColor: "var(--color-border)" }}
            >
              <svg
                viewBox="0 0 360 230"
                className="w-full max-w-[360px] h-auto"
                role="img"
                aria-label={t.chimeSvgLabel}
              >
                {/* Concentric Acoustic Resonance Waves around Hollowed Lugs */}
                {chimeActive && (
                  <g>
                    <circle
                      cx="180"
                      cy="115"
                      r="56"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1.4"
                      className="of-wave-ring of-chime-wave-1"
                    />
                    <circle
                      cx="180"
                      cy="115"
                      r="56"
                      fill="none"
                      stroke="#DEC38F"
                      strokeWidth="1.2"
                      className="of-wave-ring of-chime-wave-2"
                    />
                    <circle
                      cx="180"
                      cy="115"
                      r="56"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1"
                      className="of-wave-ring of-chime-wave-3"
                    />
                  </g>
                )}

                {/* Hollowed Acoustic Case Silhouette & Lugs */}
                <path
                  d="M142 36 L154 58 H206 L218 36 M142 194 L154 172 H206 L218 194"
                  fill="none"
                  stroke={metal.bezel}
                  strokeWidth="2"
                />
                {/* Hollowed Lug Acoustic Chambers */}
                <polygon
                  points="146,42 156,58 148,60"
                  fill="rgba(201,169,110,0.22)"
                  stroke="#C9A96E"
                  strokeWidth="1"
                />
                <polygon
                  points="214,42 204,58 212,60"
                  fill="rgba(201,169,110,0.22)"
                  stroke="#C9A96E"
                  strokeWidth="1"
                />

                {/* Middle Case & Coiled Cathedral Gong Wires */}
                <circle
                  cx="180"
                  cy="115"
                  r="64"
                  fill="#0A0A0B"
                  stroke={metal.bezel}
                  strokeWidth="2"
                />
                <circle
                  cx="180"
                  cy="115"
                  r="54"
                  fill="none"
                  stroke={chimeActive ? "#DEC38F" : "rgba(201, 169, 110, 0.45)"}
                  strokeWidth={chimeActive ? "2" : "1.2"}
                />
                <circle
                  cx="180"
                  cy="115"
                  r="47"
                  fill="none"
                  stroke={chimeActive ? "#C9A96E" : "rgba(201, 169, 110, 0.3)"}
                  strokeWidth="1.2"
                  strokeDasharray="240 24"
                />
                {/* Dual Acoustic Hammers */}
                <rect x="132" y="109" width="16" height="6" fill="#C9A96E" />
                <rect x="212" y="115" width="16" height="6" fill="#DEC38F" />
                <circle cx="180" cy="115" r="14" fill="#141416" stroke="#C9A96E" strokeWidth="1" />
                <circle cx="180" cy="115" r="4" fill={chimeActive ? "#DEC38F" : "#C9A96E"} />
              </svg>
            </div>

            {/* Chime Controls & Gong Pitch Telemetry */}
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-6">
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.18em",
                    color: "var(--color-accent)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {t.chimeEyebrow}
                </p>
                <h2
                  className="mb-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.5rem, 2.8vw, 2.15rem)",
                    fontWeight: 500,
                    lineHeight: 1.15,
                  }}
                >
                  {t.chimeTitle}
                </h2>
                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {t.chimeSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {CHIME_ORDER.map((mId) => {
                  const active = chimeMode === mId;
                  return (
                    <button
                      key={mId}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setChimeMode(mId)}
                      className="cursor-pointer px-3 py-2 text-xs transition-colors"
                      style={{
                        borderRadius: "var(--radius-frame)",
                        border: active
                          ? "1px solid var(--color-border-strong)"
                          : "1px solid var(--color-border)",
                        backgroundColor: active
                          ? "var(--color-surface-elevated)"
                          : "transparent",
                        color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                      }}
                    >
                      {t.chimeModes[mId].label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={triggerChime}
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={{
                    borderRadius: "var(--radius-frame)",
                    backgroundColor: "var(--color-accent)",
                    color: "var(--color-on-accent)",
                  }}
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  {chimeActive ? t.chimingBtn : t.soundChimeBtn}
                </button>

                {/* Live Harmonic Bars */}
                <div className="flex items-end gap-1.5 h-7" aria-hidden="true">
                  {[16, 26, 20, 28, 18, 24, 14].map((h, i) => (
                    <span
                      key={`bar-${h}-${i}`}
                      className={chimeActive ? "of-gong-pulse" : ""}
                      style={{
                        width: "3px",
                        height: `${h}px`,
                        backgroundColor: chimeActive
                          ? "var(--color-accent)"
                          : "rgba(201, 169, 110, 0.35)",
                        animationDelay: `${i * 75}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div
                className="text-xs px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
                style={{
                  fontFamily: "var(--font-mono)",
                  backgroundColor: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-frame)",
                }}
              >
                <span>{activeChimeInfo.sequence}</span>
                <span style={{ color: "var(--color-accent)" }}>{activeChimeInfo.cadence}</span>
              </div>

              <dl
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4"
                style={{ borderTop: "1px solid var(--color-border)" }}
              >
                <div>
                  <dt
                    className="text-[10px] tracking-widest mb-1"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}
                  >
                    {t.gongMetrics.lowGongLabel}
                  </dt>
                  <dd className="text-xs font-semibold" style={{ fontFamily: "var(--font-mono)" }}>
                    {t.gongMetrics.lowGongValue}
                  </dd>
                </div>
                <div>
                  <dt
                    className="text-[10px] tracking-widest mb-1"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}
                  >
                    {t.gongMetrics.highGongLabel}
                  </dt>
                  <dd className="text-xs font-semibold" style={{ fontFamily: "var(--font-mono)" }}>
                    {t.gongMetrics.highGongValue}
                  </dd>
                </div>
                <div>
                  <dt
                    className="text-[10px] tracking-widest mb-1"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}
                  >
                    {t.gongMetrics.sustainLabel}
                  </dt>
                  <dd className="text-xs font-semibold" style={{ fontFamily: "var(--font-mono)" }}>
                    {t.gongMetrics.sustainValue}
                  </dd>
                </div>
                <div>
                  <dt
                    className="text-[10px] tracking-widest mb-1"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}
                  >
                    {t.gongMetrics.purityLabel}
                  </dt>
                  <dd className="text-xs font-semibold" style={{ fontFamily: "var(--font-mono)" }}>
                    {t.gongMetrics.purityValue}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. Complete 10-Row Horological Specification Ledger & Geneva Seal Hallmark Provenance */}
      <section
        id="specifications"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div className="mb-10 max-w-xl">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                color: "var(--color-accent)",
                marginBottom: "0.5rem",
              }}
            >
              {t.ledgerEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 500,
                letterSpacing: "var(--tracking-serif)",
              }}
            >
              {t.ledgerTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 10-Row Specification Table */}
            <dl
              className="lg:col-span-7 divide-y"
              style={{
                border: "1px solid var(--color-border)",
                backgroundColor: "var(--color-surface)",
                borderRadius: "var(--radius-frame)",
              }}
            >
              {t.ledgerRows.map((row) => (
                <div
                  key={row.key}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <dt
                    className="text-[11px] tracking-widest"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {row.label}
                  </dt>
                  <dd
                    className="text-xs sm:text-sm font-medium sm:text-right"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {specValueMap[row.key]}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Geneva Seal Hallmark Provenance */}
            <div
              className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border-strong)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div
                    className="text-[10px] tracking-widest mb-2"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {t.hallmarkSubtitle}
                  </div>
                  <h3
                    className="text-2xl font-medium"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {t.hallmarkTitle}
                  </h3>
                </div>

                {/* Bespoke Geneva Seal Crest SVG */}
                <svg
                  viewBox="0 0 64 76"
                  className="w-12 h-14 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M32 4 L58 14 V38 C58 56 32 70 32 70 C32 70 6 56 6 38 V14 Z"
                    fill="#0A0A0B"
                    stroke="#C9A96E"
                    strokeWidth="1.5"
                  />
                  <line x1="32" y1="8" x2="32" y2="64" stroke="rgba(201,169,110,0.45)" strokeWidth="1" />
                  <circle cx="32" cy="34" r="12" fill="none" stroke="#C9A96E" strokeWidth="1.2" />
                  <path d="M26 34 L30 38 L38 28" fill="none" stroke="#DEC38F" strokeWidth="1.5" />
                </svg>
              </div>

              <p
                className="text-sm"
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                }}
              >
                {t.hallmarkBody}
              </p>

              <dl
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5"
                style={{ borderTop: "1px solid var(--color-border)" }}
              >
                <div>
                  <dt
                    className="text-[10px] tracking-widest mb-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {t.hallmarkSerialLabel}
                  </dt>
                  <dd
                    className="text-xs font-semibold"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
                  >
                    {t.hallmarkSerialValue}
                  </dd>
                </div>
                <div>
                  <dt
                    className="text-[10px] tracking-widest mb-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {t.hallmarkPositionsLabel}
                  </dt>
                  <dd
                    className="text-xs font-semibold"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {t.hallmarkPositionsValue}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. Maison Heritage Timeline (1894 -> 1958 -> 1999 -> 2026) */}
      <section
        id="heritage"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div className="mb-10 max-w-xl">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                color: "var(--color-accent)",
                marginBottom: "0.5rem",
              }}
            >
              {t.heritageEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 500,
                letterSpacing: "var(--tracking-serif)",
              }}
            >
              {t.heritageTitle}
            </h2>
          </div>

          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
            role="tablist"
            aria-label={t.heritageTitle}
          >
            {ERA_ORDER.map((yr) => {
              const item = t.eras[yr];
              const active = eraYear === yr;
              return (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setEraYear(yr)}
                  className="cursor-pointer text-left p-4 sm:p-5 transition-colors"
                  style={{
                    borderRadius: "var(--radius-frame)",
                    backgroundColor: active
                      ? "var(--color-surface-elevated)"
                      : "var(--color-surface)",
                    border: active
                      ? "1px solid var(--color-border-strong)"
                      : "1px solid var(--color-border)",
                  }}
                >
                  <div
                    className="text-xl sm:text-2xl font-medium mb-1"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: active ? "var(--color-accent)" : "var(--color-text)",
                    }}
                  >
                    {item.year}
                  </div>
                  <div
                    className="text-xs truncate"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            key={eraYear}
            className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center of-fade-panel"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
            }}
          >
            <div className="md:col-span-8">
              <div
                className="text-xs mb-2"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-accent)",
                }}
              >
                {activeEra.year} · {t.heritagePlaceLabel}: {activeEra.place}
              </div>
              <h3
                className="text-2xl font-medium mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {activeEra.title}
              </h3>
              <p
                className="text-sm"
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                }}
              >
                {activeEra.summary}
              </p>
            </div>
            <div
              className="md:col-span-4 p-4 text-xs"
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor: "var(--color-bg)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-frame)",
                color: "var(--color-text)",
              }}
            >
              {activeEra.artifact}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. Private Salon Concierge */}
      <section
        id="salon"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <Reveal>
          <div
            className="p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
            }}
          >
            <div className="max-w-xl">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  color: "var(--color-accent)",
                  marginBottom: "0.5rem",
                }}
              >
                {t.salonEyebrow}
              </p>
              <h2
                className="mb-5"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.65rem, 3vw, 2.25rem)",
                  fontWeight: 500,
                }}
              >
                {t.salonTitle}
              </h2>

              <div className="flex flex-wrap gap-2 mb-5">
                {SALON_ORDER.map((id) => {
                  const active = salon === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSalon(id)}
                      aria-pressed={active}
                      className="cursor-pointer px-4 py-2 text-xs font-medium transition-colors"
                      style={{
                        borderRadius: "var(--radius-frame)",
                        border: active
                          ? "1px solid var(--color-border-strong)"
                          : "1px solid var(--color-border)",
                        backgroundColor: active
                          ? "var(--color-surface-elevated)"
                          : "transparent",
                        color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                      }}
                    >
                      {t.salons[id].city}
                    </button>
                  );
                })}
              </div>

              <div className="mb-5">
                <div
                  className="text-[10px] tracking-widest mb-2"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {t.protocolLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {t.protocols.map((prot, idx) => {
                    const active = protocolIdx === idx;
                    return (
                      <button
                        key={prot}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setProtocolIdx(idx)}
                        className="cursor-pointer px-3 py-1.5 text-xs transition-colors"
                        style={{
                          borderRadius: "var(--radius-frame)",
                          border: active
                            ? "1px solid var(--color-accent)"
                            : "1px solid var(--color-border)",
                          backgroundColor: active
                            ? "var(--color-accent-soft)"
                            : "transparent",
                          color: active ? "var(--color-text)" : "var(--color-text-muted)",
                        }}
                      >
                        {prot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1 text-xs" style={{ color: "var(--color-text-muted)" }}>
                <p className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {activeSalon.address}
                </p>
                <p style={{ fontFamily: "var(--font-mono)" }}>{activeSalon.hours}</p>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-end gap-3">
              <button
                type="button"
                onClick={() => setBookedState({ salon, protocolIdx })}
                className="cursor-pointer inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold transition-opacity hover:opacity-90"
                style={{
                  borderRadius: "var(--radius-frame)",
                  backgroundColor: isSalonBooked
                    ? "var(--color-surface-elevated)"
                    : "var(--color-accent)",
                  color: isSalonBooked ? "var(--color-accent)" : "var(--color-on-accent)",
                  border: "1px solid var(--color-border-strong)",
                }}
              >
                {isSalonBooked && <Check className="w-4 h-4" aria-hidden="true" />}
                {isSalonBooked ? t.confirmedBtn : t.requestBtn}
              </button>

              {isSalonBooked && (
                <span
                  className="text-xs of-fade-panel"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-accent)",
                  }}
                >
                  {t.invitationRefLabel}: AV-{salon.slice(0, 3).toUpperCase()}-09{protocolIdx + 1}
                </span>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. Multi-Column Luxury Maison Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "3.5rem 1.25rem 2.5rem",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10">
            <div className="md:col-span-5">
              <div
                className="text-xs font-semibold mb-3"
                style={{ letterSpacing: "var(--tracking-maison)" }}
              >
                {t.brandName}
              </div>
              <p
                className="text-xs max-w-sm"
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                }}
              >
                {t.footerCreed}
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.footerColumns.map((col, colIdx) => {
                const anchors =
                  colIdx === 0
                    ? ["#calibre", "#architecture", "#acoustics", "#specifications"]
                    : colIdx === 1
                      ? ["#savoir-faire", "#specifications", "#heritage", "#salon"]
                      : ["#salon", "#salon", "#salon", "#salon"];
                return (
                  <div key={col.heading}>
                    <h4
                      className="text-[11px] tracking-widest uppercase mb-3"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent)",
                      }}
                    >
                      {col.heading}
                    </h4>
                    <ul className="space-y-2 text-xs">
                      {col.links.map((label, linkIdx) => (
                        <li key={label}>
                          <a
                            href={anchors[linkIdx] ?? "#calibre"}
                            className="hover:underline underline-offset-4"
                            style={{ color: "var(--color-text-muted)" }}
                          >
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs"
            style={{
              borderTop: "1px solid var(--color-border)",
              color: "var(--color-text-muted)",
            }}
          >
            <span>{t.footer}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6875rem" }}>
              {t.copyrightLine}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
