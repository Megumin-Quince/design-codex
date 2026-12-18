"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BatteryCharging,
  Check,
  ChevronDown,
  Cpu,
  Disc3,
  Headphones,
  Mic,
  Package,
  Radio,
  ShieldCheck,
  Sliders,
  Sparkles,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { Reveal, useHeroIntro, useScrollProgress } from "../_shared/motion";
import {
  FINISH_LABELS,
  HARDWARE_COPY,
  type AncModeId,
  type CableId,
  type CurvePinId,
  type FinishId,
} from "./copy";

interface FinishPalette {
  id: FinishId;
  swatch: string;
  metalLight: string;
  metalMid: string;
  metalDark: string;
  bevel: string;
  cushion: string;
  cushionInner: string;
  engravingInk: string;
}

const FINISHES: FinishPalette[] = [
  {
    id: "titanium",
    swatch: "#D4D4D8",
    metalLight: "#F4F4F5",
    metalMid: "#D4D4D8",
    metalDark: "#8E8E93",
    bevel: "#A1A1AA",
    cushion: "#27272A",
    cushionInner: "#141417",
    engravingInk: "rgba(29, 29, 31, 0.58)",
  },
  {
    id: "obsidian",
    swatch: "#27272A",
    metalLight: "#52525B",
    metalMid: "#27272A",
    metalDark: "#121215",
    bevel: "#3F3F46",
    cushion: "#111114",
    cushionInner: "#070709",
    engravingInk: "rgba(244, 244, 245, 0.64)",
  },
  {
    id: "sand",
    swatch: "#D6C7B2",
    metalLight: "#F2EBE1",
    metalMid: "#D6C7B2",
    metalDark: "#9E8D76",
    bevel: "#B8A68E",
    cushion: "#3E362D",
    cushionInner: "#26201A",
    engravingInk: "rgba(45, 38, 30, 0.62)",
  },
];

const CHAPTER_PROGRESS = [0.08, 0.36, 0.65, 0.94] as const;

const CURVE_PIN_COORDS: Record<CurvePinId, { x: number; y: number }> = {
  subbass: { x: 112, y: 122 },
  mid: { x: 302, y: 140 },
  treble: { x: 470, y: 144 },
};

function buildOscilloscopePath(
  mode: AncModeId,
  channel: "ambient" | "output"
): string {
  const points: string[] = [];
  const count = 64;
  const xStart = 20;
  const xEnd = 540;
  const yMid = 96;

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = xStart + (xEnd - xStart) * t;
    const rad = t * Math.PI * 2;
    let yOffset = 0;

    if (channel === "ambient") {
      const env = 0.68 + 0.32 * Math.sin(rad * 1.5);
      yOffset =
        (Math.sin(rad * 4.0) * 34 +
          Math.sin(rad * 9.5 + 0.8) * 16 +
          Math.cos(rad * 15.0) * 9) *
        env;
    } else if (mode === "anc") {
      // Near-flat phase-cancelled floor with gentle harmonic whisper
      yOffset = Math.sin(rad * 3.0 + 0.4) * 3.2 + Math.cos(rad * 7.0) * 1.4;
    } else if (mode === "bypass") {
      // Clean uncolored studio sine reference
      yOffset = Math.sin(rad * 3.0) * 38 + Math.sin(rad * 6.0) * 8;
    } else {
      // Vocal transparency passband preserving mid harmonics
      yOffset =
        Math.sin(rad * 4.0 + 0.2) * 32 +
        Math.sin(rad * 8.0 + 1.1) * 18 +
        Math.sin(rad * 2.0) * 10;
    }

    const cmd = i === 0 ? "M" : "L";
    points.push(`${cmd} ${x.toFixed(1)} ${(yMid + yOffset).toFixed(1)}`);
  }

  return points.join(" ");
}

const WAVE_PATHS: Record<AncModeId, { ambient: string; output: string }> = {
  anc: {
    ambient: buildOscilloscopePath("anc", "ambient"),
    output: buildOscilloscopePath("anc", "output"),
  },
  bypass: {
    ambient: buildOscilloscopePath("bypass", "ambient"),
    output: buildOscilloscopePath("bypass", "output"),
  },
  transparency: {
    ambient: buildOscilloscopePath("transparency", "ambient"),
    output: buildOscilloscopePath("transparency", "output"),
  },
};

export default function HardwareMinimalDemo({ lang = "en" }: { lang?: Locale }) {
  const introReady = useHeroIntro();
  const explodeTrackRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollProgress(explodeTrackRef);

  const [selectedFinish, setSelectedFinish] = useState<FinishId>("titanium");
  const [sheenTick, setSheenTick] = useState(0);
  const [pinnedChapter, setPinnedChapter] = useState<number | null>(null);
  const [ancMode, setAncMode] = useState<AncModeId>("anc");
  const [activePin, setActivePin] = useState<CurvePinId>("mid");
  const [selectedCable, setSelectedCable] = useState<CableId>("usbc");
  const [engravingEnabled, setEngravingEnabled] = useState(true);
  const [engravingText, setEngravingText] = useState("");
  const [reserved, setReserved] = useState(false);

  useEffect(() => {
    const releasePin = () => {
      setPinnedChapter((prev) => (prev === null ? prev : null));
    };
    window.addEventListener("wheel", releasePin, { passive: true });
    window.addEventListener("touchstart", releasePin, { passive: true });
    return () => {
      window.removeEventListener("wheel", releasePin);
      window.removeEventListener("touchstart", releasePin);
    };
  }, []);

  const t = pickLocalized(HARDWARE_COPY, lang);
  const activeFinish =
    FINISHES.find((item) => item.id === selectedFinish) ?? FINISHES[0];
  const activeFinishLabel = pickLocalized(FINISH_LABELS[activeFinish.id], lang);

  const effectiveProgress =
    pinnedChapter !== null ? CHAPTER_PROGRESS[pinnedChapter] : scrollProgress;

  const activeChapterIndex =
    pinnedChapter !== null
      ? pinnedChapter
      : effectiveProgress < 0.25
        ? 0
        : effectiveProgress < 0.52
          ? 1
          : effectiveProgress < 0.78
            ? 2
            : 3;

  const activeChapter = t.explodeChapters[activeChapterIndex];
  const activeAnc = t.ancModes[ancMode];
  const activePinCopy = t.curvePins[activePin];
  const activeWave = WAVE_PATHS[ancMode];
  const displayEngraving = (
    engravingText.trim() || t.engravingDefaultText
  ).toUpperCase();

  const handleFinishSelect = (id: FinishId) => {
    setSelectedFinish(id);
    setSheenTick((prev) => prev + 1);
    setReserved(false);
  };

  const handleChapterClick = (idx: number) => {
    setPinnedChapter(idx);
    const el = explodeTrackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const targetTop = trackTop + scrollable * CHAPTER_PROGRESS[idx];
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: targetTop, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        overflowX: "clip",
      }}
    >
      <style>{`
        @keyframes hm-sheen-sweep {
          0% { transform: translateX(-130%) skewX(-18deg); opacity: 0; }
          20% { opacity: 0.9; }
          100% { transform: translateX(180%) skewX(-18deg); opacity: 0; }
        }
        @keyframes hm-finish-pop {
          0% { transform: scale(0.975); }
          100% { transform: scale(1); }
        }
        @keyframes hm-ring-expand {
          0% { transform: scale(0.92); opacity: 0.48; }
          70% { transform: scale(1.09); opacity: 0.12; }
          100% { transform: scale(1.14); opacity: 0; }
        }
        @keyframes hm-scroll-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
        @keyframes hm-pin-pulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.6); opacity: 0.15; }
        }
        @keyframes hm-scan-line {
          0% { transform: translateX(0); opacity: 0; }
          15% { opacity: 0.5; }
          85% { opacity: 0.5; }
          100% { transform: translateX(520px); opacity: 0; }
        }
        .hm-sheen-sweep {
          animation: hm-sheen-sweep 760ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .hm-finish-pop {
          animation: hm-finish-pop 420ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .hm-acoustic-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: hm-ring-expand 4.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
        .hm-acoustic-ring-delay {
          transform-box: fill-box;
          transform-origin: center;
          animation: hm-ring-expand 4.2s cubic-bezier(0.16, 1, 0.3, 1) 2.1s infinite;
        }
        .hm-scroll-arrow {
          animation: hm-scroll-bob 2.2s ease-in-out infinite;
        }
        .hm-pin-ping {
          transform-box: fill-box;
          transform-origin: center;
          animation: hm-pin-pulse 2s ease-in-out infinite;
        }
        .hm-scan-sweep {
          animation: hm-scan-line 3.8s linear infinite;
        }
        .hm-wave-morph {
          transition: d 480ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        @media (prefers-reduced-motion: reduce) {
          .hm-sheen-sweep,
          .hm-finish-pop,
          .hm-acoustic-ring,
          .hm-acoustic-ring-delay,
          .hm-scroll-arrow,
          .hm-pin-ping,
          .hm-scan-sweep {
            animation: none !important;
          }
          .hm-hero-item {
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .hm-wave-morph {
            transition: none !important;
          }
        }
      `}</style>

      {/* Sticky Minimalist Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          backgroundColor: "rgba(251, 251, 253, 0.85)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderBottom: "1px solid var(--color-border-subtle)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "54px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <a
            href="#overview"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              fontSize: "0.95rem",
              color: "var(--color-text)",
            }}
          >
            AURA S1
          </a>
          <nav
            aria-label={t.navAria}
            className="hidden md:flex items-center gap-7"
            style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}
          >
            <a href="#overview" className="hover:opacity-75 transition-opacity">
              {t.navLinks[0]}
            </a>
            <a href="#architecture" className="hover:opacity-75 transition-opacity">
              {t.navLinks[1]}
            </a>
            <a href="#acoustics" className="hover:opacity-75 transition-opacity">
              {t.navLinks[2]}
            </a>
            <a href="#specs" className="hover:opacity-75 transition-opacity">
              {t.navLinks[3]}
            </a>
          </nav>
          <a
            href="#order"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-pill)",
              padding: "6px 14px",
              fontSize: "0.75rem",
              fontWeight: 500,
            }}
          >
            {t.buy}
          </a>
        </div>
      </header>

      {/* SECTION 1 — Cinematic Opening Hero */}
      <section
        id="overview"
        style={{
          padding: "clamp(3.25rem, 7vw, 5.75rem) 1.5rem clamp(3rem, 5vw, 4.5rem)",
          textAlign: "center",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <p
          className="hm-hero-item"
          style={{
            fontSize: "0.8125rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "var(--color-text-muted)",
            marginBottom: "0.85rem",
            opacity: introReady ? 1 : 0,
            transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
            transition: "opacity 600ms var(--ease-out-expo), transform 600ms var(--ease-out-expo)",
          }}
        >
          {t.eyebrow}
        </p>

        <h1
          className="hm-hero-item"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-hero)",
            fontWeight: 600,
            letterSpacing: "var(--tracking-display)",
            lineHeight: "var(--leading-display)",
            maxWidth: "15ch",
            margin: "0 auto 1.25rem",
            opacity: introReady ? 1 : 0,
            transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 20px, 0)",
            transition:
              "opacity 650ms var(--ease-out-expo) 90ms, transform 650ms var(--ease-out-expo) 90ms",
          }}
        >
          {t.headline}
        </h1>

        <p
          className="hm-hero-item"
          style={{
            fontSize: "var(--text-body-lg)",
            lineHeight: "var(--leading-body)",
            color: "var(--color-text-muted)",
            maxWidth: "54ch",
            margin: "0 auto 2rem",
            opacity: introReady ? 1 : 0,
            transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 20px, 0)",
            transition:
              "opacity 650ms var(--ease-out-expo) 170ms, transform 650ms var(--ease-out-expo) 170ms",
          }}
        >
          {t.subtitle}
        </p>

        <div
          className="hm-hero-item flex flex-wrap items-center justify-center gap-5 mb-9"
          style={{
            opacity: introReady ? 1 : 0,
            transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
            transition:
              "opacity 650ms var(--ease-out-expo) 230ms, transform 650ms var(--ease-out-expo) 230ms",
          }}
        >
          <a
            href="#order"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-pill)",
              padding: "12px 24px",
              fontSize: "0.9375rem",
              fontWeight: 500,
            }}
          >
            {t.orderCta}
          </a>
          <a
            href="#architecture"
            className="inline-flex items-center gap-1 font-medium hover:opacity-80 transition-opacity"
            style={{ color: "var(--color-accent)", fontSize: "0.9375rem" }}
          >
            {t.exploreLink}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Finish Swatches */}
        <div
          className="hm-hero-item inline-flex flex-col items-center gap-3 mb-9"
          role="group"
          aria-label={t.finishLabel}
          style={{
            opacity: introReady ? 1 : 0,
            transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
            transition:
              "opacity 650ms var(--ease-out-expo) 290ms, transform 650ms var(--ease-out-expo) 290ms",
          }}
        >
          <div className="flex items-center gap-3.5">
            {FINISHES.map((finish) => {
              const active = finish.id === activeFinish.id;
              const finishLabel = pickLocalized(FINISH_LABELS[finish.id], lang);
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => handleFinishSelect(finish.id)}
                  aria-label={finishLabel}
                  aria-pressed={active}
                  className="cursor-pointer rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    width: "28px",
                    height: "28px",
                    backgroundColor: finish.swatch,
                    boxShadow: active
                      ? "0 0 0 2px #ffffff, 0 0 0 4px var(--color-accent)"
                      : "inset 0 1px 2px rgba(0,0,0,0.22)",
                  }}
                />
              );
            })}
          </div>
          <span
            style={{
              fontSize: "0.8125rem",
              color: "var(--color-text-muted)",
              fontWeight: 500,
            }}
          >
            {t.finishLabel}: {activeFinishLabel}
          </span>
        </div>

        {/* Industrial SVG Studio Stage */}
        <div
          className="hm-hero-item relative overflow-hidden"
          style={{
            backgroundColor: "var(--color-surface)",
            borderRadius: "var(--radius-card)",
            border: "1px solid var(--color-border-subtle)",
            padding: "clamp(2rem, 5vw, 3.75rem) 1.5rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: introReady ? 1 : 0,
            transform: introReady ? "translate3d(0, 0, 0) scale(1)" : "translate3d(0, 26px, 0) scale(0.985)",
            transition:
              "opacity 750ms var(--ease-out-expo) 330ms, transform 750ms var(--ease-out-expo) 330ms",
          }}
        >
          {/* Metallic Sheen Sweep triggered on finish switch */}
          {sheenTick > 0 && (
            <div
              key={sheenTick}
              aria-hidden="true"
              className="hm-sheen-sweep pointer-events-none"
              style={{
                position: "absolute",
                inset: 0,
                width: "45%",
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.68) 50%, transparent 100%)",
              }}
            />
          )}

          <div key={`pop-${sheenTick}`} className={sheenTick > 0 ? "hm-finish-pop w-full flex justify-center" : "w-full flex justify-center"}>
            <svg
              viewBox="0 0 560 400"
              className="w-full max-w-[480px] h-auto"
              role="img"
              aria-label={`AURA S1 Studio — ${activeFinishLabel}`}
            >
              <defs>
                <linearGradient id="hmHeroBand" x1="0" y1="0" x2="1" y2="0.4">
                  <stop offset="0%" stopColor={activeFinish.metalDark} />
                  <stop offset="28%" stopColor={activeFinish.metalLight} />
                  <stop offset="54%" stopColor={activeFinish.metalMid} />
                  <stop offset="82%" stopColor={activeFinish.metalLight} />
                  <stop offset="100%" stopColor={activeFinish.metalDark} />
                </linearGradient>
                <linearGradient id="hmHeroCupL" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={activeFinish.metalLight} />
                  <stop offset="52%" stopColor={activeFinish.metalMid} />
                  <stop offset="100%" stopColor={activeFinish.metalDark} />
                </linearGradient>
                <linearGradient id="hmHeroCupR" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={activeFinish.metalLight} />
                  <stop offset="52%" stopColor={activeFinish.metalMid} />
                  <stop offset="100%" stopColor={activeFinish.metalDark} />
                </linearGradient>
                <linearGradient id="hmHeroCushion" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor={activeFinish.cushion} />
                  <stop offset="55%" stopColor={activeFinish.cushionInner} />
                  <stop offset="100%" stopColor={activeFinish.cushion} />
                </linearGradient>
                <radialGradient id="hmHeroFloor" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(29,29,31,0.16)" />
                  <stop offset="65%" stopColor="rgba(29,29,31,0.06)" />
                  <stop offset="100%" stopColor="rgba(29,29,31,0)" />
                </radialGradient>
                <pattern
                  id="hmHeroGrille"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="3" cy="3" r="0.9" fill={activeFinish.metalDark} opacity="0.42" />
                </pattern>
              </defs>

              {/* Concentric Acoustic Rings */}
              <circle
                cx="280"
                cy="215"
                r="138"
                fill="none"
                stroke="rgba(0, 113, 227, 0.14)"
                strokeWidth="1"
                className="hm-acoustic-ring"
              />
              <circle
                cx="280"
                cy="215"
                r="168"
                fill="none"
                stroke="rgba(29, 29, 31, 0.08)"
                strokeWidth="1"
                className="hm-acoustic-ring-delay"
              />

              {/* Floor Contact Shadow */}
              <ellipse cx="280" cy="368" rx="158" ry="18" fill="url(#hmHeroFloor)" />

              {/* Outer Spring-Steel Headband */}
              <path
                d="M124 214 C124 64, 436 64, 436 214"
                fill="none"
                stroke="url(#hmHeroBand)"
                strokeWidth="22"
                strokeLinecap="round"
              />
              {/* Specular Edge Highlight on Headband */}
              <path
                d="M134 196 C142 74, 418 74, 426 196"
                fill="none"
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Inner Breathable Crown Cushion */}
              <path
                d="M174 108 C222 76, 338 76, 386 108"
                fill="none"
                stroke={activeFinish.cushion}
                strokeWidth="13"
                strokeLinecap="round"
              />
              <path
                d="M188 104 C232 80, 328 80, 372 104"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />

              {/* Left CNC Adjustment Stem & Yoke */}
              <rect
                x="119"
                y="194"
                width="10"
                height="48"
                rx="4"
                fill="url(#hmHeroCupL)"
                stroke={activeFinish.bevel}
                strokeWidth="1"
              />
              <line x1="121" y1="205" x2="127" y2="205" stroke={activeFinish.bevel} strokeWidth="1" />
              <line x1="121" y1="212" x2="127" y2="212" stroke={activeFinish.bevel} strokeWidth="1" />
              <line x1="121" y1="219" x2="127" y2="219" stroke={activeFinish.bevel} strokeWidth="1" />
              <path
                d="M124 238 C110 250, 102 272, 104 294"
                fill="none"
                stroke={activeFinish.metalDark}
                strokeWidth="6"
                strokeLinecap="round"
              />

              {/* Right CNC Adjustment Stem & Yoke */}
              <rect
                x="431"
                y="194"
                width="10"
                height="48"
                rx="4"
                fill="url(#hmHeroCupR)"
                stroke={activeFinish.bevel}
                strokeWidth="1"
              />
              <line x1="433" y1="205" x2="439" y2="205" stroke={activeFinish.bevel} strokeWidth="1" />
              <line x1="433" y1="212" x2="439" y2="212" stroke={activeFinish.bevel} strokeWidth="1" />
              <line x1="433" y1="219" x2="439" y2="219" stroke={activeFinish.bevel} strokeWidth="1" />
              <path
                d="M436 238 C450 250, 458 272, 456 294"
                fill="none"
                stroke={activeFinish.metalDark}
                strokeWidth="6"
                strokeLinecap="round"
              />

              {/* Left Acoustic Cup & Cushion */}
              <g transform="rotate(-5 144 266)">
                <rect
                  x="96"
                  y="194"
                  width="68"
                  height="136"
                  rx="32"
                  fill="url(#hmHeroCupL)"
                  stroke={activeFinish.bevel}
                  strokeWidth="1.5"
                />
                {/* Recessed Acoustic Grille */}
                <rect
                  x="108"
                  y="214"
                  width="36"
                  height="96"
                  rx="18"
                  fill="url(#hmHeroGrille)"
                  stroke={activeFinish.bevel}
                  strokeWidth="1"
                />
                {/* Bevel Ring & Mic Port */}
                <circle cx="126" cy="236" r="3" fill={activeFinish.metalDark} />
                <circle cx="126" cy="236" r="1.2" fill="#0071E3" opacity="0.65" />
                {/* Left Memory Foam Cushion */}
                <rect
                  x="150"
                  y="198"
                  width="34"
                  height="128"
                  rx="17"
                  fill="url(#hmHeroCushion)"
                />
                <rect
                  x="166"
                  y="212"
                  width="12"
                  height="100"
                  rx="6"
                  fill="#09090B"
                  opacity="0.55"
                />
              </g>

              {/* Right Acoustic Cup & Cushion */}
              <g transform="rotate(5 416 266)">
                <rect
                  x="396"
                  y="194"
                  width="68"
                  height="136"
                  rx="32"
                  fill="url(#hmHeroCupR)"
                  stroke={activeFinish.bevel}
                  strokeWidth="1.5"
                />
                {/* Recessed Acoustic Grille */}
                <rect
                  x="416"
                  y="214"
                  width="36"
                  height="96"
                  rx="18"
                  fill="url(#hmHeroGrille)"
                  stroke={activeFinish.bevel}
                  strokeWidth="1"
                />
                {/* Tactile Anodized Crown Dial + USB-C Port */}
                <rect
                  x="460"
                  y="218"
                  width="8"
                  height="16"
                  rx="3"
                  fill={activeFinish.metalDark}
                  stroke={activeFinish.metalLight}
                  strokeWidth="0.75"
                />
                <rect
                  x="426"
                  y="327"
                  width="12"
                  height="4"
                  rx="2"
                  fill="#1D1D1F"
                />
                <circle cx="434" cy="236" r="3" fill={activeFinish.metalDark} />
                {/* Right Memory Foam Cushion */}
                <rect
                  x="376"
                  y="198"
                  width="34"
                  height="128"
                  rx="17"
                  fill="url(#hmHeroCushion)"
                />
                <rect
                  x="382"
                  y="212"
                  width="12"
                  height="100"
                  rx="6"
                  fill="#09090B"
                  opacity="0.55"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Scroll Prompt Arrow */}
        <a
          href="#architecture"
          className="mt-7 inline-flex flex-col items-center gap-1.5 text-xs font-medium hover:opacity-80 transition-opacity"
          style={{ color: "var(--color-text-muted)" }}
        >
          <span>{t.scrollPrompt}</span>
          <ChevronDown className="w-4 h-4 hm-scroll-arrow" aria-hidden="true" />
        </a>
      </section>

      {/* SECTION 2 — Sticky Scroll-Driven Exploded Hardware Stage */}
      <section
        id="architecture"
        ref={explodeTrackRef}
        style={{
          backgroundColor: "var(--color-surface)",
          minHeight: "235vh",
          position: "relative",
        }}
      >
        <div
          className="sticky top-14"
          style={{
            minHeight: "calc(100vh - 3.5rem)",
            display: "flex",
            alignItems: "center",
            padding: "clamp(2rem, 4vw, 3.5rem) 1.5rem",
          }}
        >
          <div
            style={{
              maxWidth: "var(--container-max)",
              width: "100%",
              margin: "0 auto",
            }}
          >
            {/* Header + Chapter Pills */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
              <div className="max-w-xl">
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "var(--color-accent)",
                    marginBottom: "0.4rem",
                  }}
                >
                  {t.explodeEyebrow}
                </p>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.75rem, 3.4vw, 2.75rem)",
                    fontWeight: 600,
                    letterSpacing: "var(--tracking-headline)",
                    lineHeight: 1.08,
                    marginBottom: "0.5rem",
                  }}
                >
                  {t.explodeTitle}
                </h2>
                <p
                  style={{
                    fontSize: "0.9375rem",
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {t.explodeSubtitle}
                </p>
              </div>

              {/* Scroll Axis Progress Readout */}
              <div className="w-full lg:w-64 shrink-0">
                <div
                  className="flex items-center justify-between text-[11px] font-semibold mb-1.5"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  <span>{t.explodeProgressLabel}</span>
                  <span style={{ color: "var(--color-text)" }}>
                    {Math.round(effectiveProgress * 100)}%
                  </span>
                </div>
                <div
                  style={{
                    height: "4px",
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: "rgba(29, 29, 31, 0.1)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "var(--radius-pill)",
                      backgroundColor: "var(--color-accent)",
                      transformOrigin: "left center",
                      transform: `scaleX(${effectiveProgress.toFixed(3)})`,
                      transition: "transform 160ms linear",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* 4 Clickable Chapter Pills */}
            <div
              className="flex flex-wrap gap-2 mb-6"
              role="tablist"
              aria-label={t.explodeEyebrow}
            >
              {t.explodeChapters.map((chap, idx) => {
                const active = idx === activeChapterIndex;
                return (
                  <button
                    key={chap.num}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleChapterClick(idx)}
                    className="cursor-pointer px-3.5 py-2 text-xs font-semibold transition-all"
                    style={{
                      borderRadius: "var(--radius-pill)",
                      backgroundColor: active
                        ? "var(--color-surface-contrast)"
                        : "var(--color-bg)",
                      color: active
                        ? "var(--color-text-inverse)"
                        : "var(--color-text-muted)",
                      border: active
                        ? "1px solid var(--color-surface-contrast)"
                        : "1px solid var(--color-border-subtle)",
                    }}
                  >
                    {chap.pill}
                  </button>
                );
              })}
            </div>

            {/* Split Isometric Stage + Engineering Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Exploded Isometric SVG Assembly */}
              <div
                className="lg:col-span-7 relative flex items-center justify-center overflow-hidden p-6 sm:p-8"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderRadius: "var(--radius-card)",
                  border: "1px solid var(--color-border-subtle)",
                  minHeight: "340px",
                }}
              >
                {/* Layer Stack with Continuous Scroll-Driven Separation */}
                <div
                  className="relative w-full max-w-[440px] h-[270px] sm:h-[310px] flex items-center justify-center"
                  style={{ perspective: "1200px" }}
                >
                  {/* Layer 0: CNC Outer Shell */}
                  <div
                    style={{
                      position: "absolute",
                      width: "164px",
                      height: "208px",
                      transform: `translate3d(${(-54 * effectiveProgress).toFixed(1)}px, ${(-32 * effectiveProgress).toFixed(1)}px, 0) scale(${activeChapterIndex === 0 ? 1.05 : 1 - 0.03 * effectiveProgress})`,
                      opacity: activeChapterIndex === 0 ? 1 : 0.78,
                      transition: "opacity 240ms ease",
                    }}
                  >
                    <svg viewBox="0 0 180 220" className="w-full h-full" aria-hidden="true">
                      <defs>
                        <linearGradient id="hmExpShell" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor={activeFinish.metalLight} />
                          <stop offset="60%" stopColor={activeFinish.metalMid} />
                          <stop offset="100%" stopColor={activeFinish.metalDark} />
                        </linearGradient>
                      </defs>
                      <ellipse
                        cx="90"
                        cy="110"
                        rx="64"
                        ry="88"
                        fill="url(#hmExpShell)"
                        stroke={activeChapterIndex === 0 ? "#0071E3" : activeFinish.bevel}
                        strokeWidth={activeChapterIndex === 0 ? "3" : "1.75"}
                      />
                      <ellipse
                        cx="90"
                        cy="110"
                        rx="40"
                        ry="62"
                        fill="none"
                        stroke={activeFinish.bevel}
                        strokeDasharray="3 3"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>

                  {/* Layer 1: 40mm Beryllium Driver */}
                  <div
                    style={{
                      position: "absolute",
                      width: "152px",
                      height: "194px",
                      transform: `translate3d(${(-18 * effectiveProgress).toFixed(1)}px, ${(-10 * effectiveProgress).toFixed(1)}px, 0) scale(${activeChapterIndex === 1 ? 1.05 : 1})`,
                      opacity: activeChapterIndex === 1 ? 1 : 0.82,
                      transition: "opacity 240ms ease",
                    }}
                  >
                    <svg viewBox="0 0 170 210" className="w-full h-full" aria-hidden="true">
                      <defs>
                        <radialGradient id="hmExpDriver" cx="45%" cy="42%" r="55%">
                          <stop offset="0%" stopColor="#E4E4E7" />
                          <stop offset="65%" stopColor="#71717A" />
                          <stop offset="100%" stopColor="#27272A" />
                        </radialGradient>
                      </defs>
                      <ellipse
                        cx="85"
                        cy="105"
                        rx="56"
                        ry="78"
                        fill="rgba(245, 245, 247, 0.9)"
                        stroke={activeChapterIndex === 1 ? "#0071E3" : "#A1A1AA"}
                        strokeWidth={activeChapterIndex === 1 ? "2.8" : "1.5"}
                      />
                      <circle cx="85" cy="105" r="36" fill="url(#hmExpDriver)" />
                      <circle
                        cx="85"
                        cy="105"
                        r="24"
                        fill="none"
                        stroke="#D97706"
                        strokeWidth="2.2"
                        opacity="0.75"
                      />
                      <circle cx="85" cy="105" r="14" fill="#F4F4F5" opacity="0.65" />
                    </svg>
                  </div>

                  {/* Layer 2: H3-X Spatial Silicon PCB */}
                  <div
                    style={{
                      position: "absolute",
                      width: "146px",
                      height: "184px",
                      transform: `translate3d(${(18 * effectiveProgress).toFixed(1)}px, ${(10 * effectiveProgress).toFixed(1)}px, 0) scale(${activeChapterIndex === 2 ? 1.05 : 1})`,
                      opacity: activeChapterIndex === 2 ? 1 : 0.84,
                      transition: "opacity 240ms ease",
                    }}
                  >
                    <svg viewBox="0 0 164 200" className="w-full h-full" aria-hidden="true">
                      <ellipse
                        cx="82"
                        cy="100"
                        rx="52"
                        ry="72"
                        fill="#1D1D1F"
                        stroke={activeChapterIndex === 2 ? "#0071E3" : "#3F3F46"}
                        strokeWidth={activeChapterIndex === 2 ? "2.8" : "1.5"}
                      />
                      <circle
                        cx="82"
                        cy="100"
                        r="38"
                        fill="none"
                        stroke="#0071E3"
                        strokeWidth="1"
                        strokeDasharray="6 4"
                      />
                      <rect
                        x="63"
                        y="81"
                        width="38"
                        height="38"
                        rx="6"
                        fill="#27272A"
                        stroke="#71717A"
                        strokeWidth="1.2"
                      />
                      <text
                        x="82"
                        y="104"
                        textAnchor="middle"
                        fill="#F5F5F7"
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        H3-X
                      </text>
                      <circle cx="82" cy="48" r="3.5" fill="#0071E3" />
                      <circle cx="82" cy="152" r="3.5" fill="#0071E3" />
                      <circle cx="48" cy="100" r="3.5" fill="#0071E3" />
                      <circle cx="116" cy="100" r="3.5" fill="#0071E3" />
                    </svg>
                  </div>

                  {/* Layer 3: Zero-Pressure Cushion */}
                  <div
                    style={{
                      position: "absolute",
                      width: "164px",
                      height: "208px",
                      transform: `translate3d(${(54 * effectiveProgress).toFixed(1)}px, ${(32 * effectiveProgress).toFixed(1)}px, 0) scale(${activeChapterIndex === 3 ? 1.05 : 1 + 0.03 * effectiveProgress})`,
                      opacity: activeChapterIndex === 3 ? 1 : 0.88,
                      transition: "opacity 240ms ease",
                    }}
                  >
                    <svg viewBox="0 0 180 220" className="w-full h-full" aria-hidden="true">
                      <ellipse
                        cx="90"
                        cy="110"
                        rx="64"
                        ry="88"
                        fill="none"
                        stroke={activeFinish.cushion}
                        strokeWidth="22"
                      />
                      <ellipse
                        cx="90"
                        cy="110"
                        rx="64"
                        ry="88"
                        fill="none"
                        stroke={activeChapterIndex === 3 ? "#0071E3" : "rgba(255,255,255,0.22)"}
                        strokeWidth={activeChapterIndex === 3 ? "2.5" : "1"}
                      />
                      <ellipse
                        cx="90"
                        cy="110"
                        rx="48"
                        ry="72"
                        fill="rgba(29,29,31,0.06)"
                      />
                    </svg>
                  </div>

                  {/* Animated Leader Callouts Extending with Scroll Progress */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex items-center gap-2"
                    style={{
                      position: "absolute",
                      top: "14px",
                      left: "8px",
                      opacity: 0.45 + 0.55 * effectiveProgress,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        fontWeight: 700,
                        color:
                          activeChapterIndex === 0
                            ? "var(--color-accent)"
                            : "var(--color-text-muted)",
                      }}
                    >
                      01
                    </span>
                    <span
                      style={{
                        width: "44px",
                        height: "1.5px",
                        backgroundColor:
                          activeChapterIndex === 0
                            ? "var(--color-accent)"
                            : "var(--color-border)",
                        transformOrigin: "left center",
                        transform: `scaleX(${(0.25 + 0.75 * effectiveProgress).toFixed(3)})`,
                      }}
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="hidden sm:flex items-center gap-2"
                    style={{
                      position: "absolute",
                      bottom: "16px",
                      right: "8px",
                      opacity: 0.45 + 0.55 * effectiveProgress,
                    }}
                  >
                    <span
                      style={{
                        width: "44px",
                        height: "1.5px",
                        backgroundColor:
                          activeChapterIndex === 3
                            ? "var(--color-accent)"
                            : "var(--color-border)",
                        transformOrigin: "right center",
                        transform: `scaleX(${(0.25 + 0.75 * effectiveProgress).toFixed(3)})`,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        fontWeight: 700,
                        color:
                          activeChapterIndex === 3
                            ? "var(--color-accent)"
                            : "var(--color-text-muted)",
                      }}
                    >
                      04
                    </span>
                  </div>
                </div>
              </div>

              {/* Active Engineering Chapter Card */}
              <div
                className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderRadius: "var(--radius-card)",
                  border: "1px solid var(--color-border-subtle)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.875rem",
                        fontWeight: 700,
                        color: "var(--color-accent)",
                      }}
                    >
                      {activeChapter.num} / 04
                    </span>
                    <span
                      className="px-2.5 py-1 text-[11px] font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "var(--color-surface)",
                        color: "var(--color-text)",
                        borderRadius: "var(--radius-pill)",
                      }}
                    >
                      {activeChapter.specBadge}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                      fontWeight: 600,
                      letterSpacing: "var(--tracking-headline)",
                      lineHeight: 1.15,
                      marginBottom: "0.35rem",
                    }}
                  >
                    {activeChapter.title}
                  </h3>
                  <p
                    className="text-sm font-medium mb-4"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {activeChapter.subtitle}
                  </p>
                  <p
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                      fontSize: "0.96875rem",
                    }}
                  >
                    {activeChapter.desc}
                  </p>
                </div>

                {/* Compact Subsystem Step List */}
                <div
                  className="mt-7 pt-5 space-y-2"
                  style={{ borderTop: "1px solid var(--color-border-subtle)" }}
                >
                  {t.explodeChapters.map((chap, idx) => {
                    const isCurrent = idx === activeChapterIndex;
                    return (
                      <button
                        key={chap.num}
                        type="button"
                        onClick={() => handleChapterClick(idx)}
                        className="w-full cursor-pointer flex items-center justify-between px-3 py-2 text-left text-xs transition-colors"
                        style={{
                          borderRadius: "var(--radius-chip)",
                          backgroundColor: isCurrent
                            ? "var(--color-surface)"
                            : "transparent",
                          color: isCurrent
                            ? "var(--color-text)"
                            : "var(--color-text-muted)",
                          fontWeight: isCurrent ? 600 : 500,
                        }}
                      >
                        <span className="truncate pr-2">{chap.pill}</span>
                        <span
                          className="shrink-0"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: isCurrent
                              ? "var(--color-accent)"
                              : "var(--color-text-muted)",
                          }}
                        >
                          {chap.specBadge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Interactive ANC & Acoustic Waveform Oscilloscope */}
      <section
        id="acoustics"
        style={{
          padding: "var(--space-section) 1.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <Reveal>
          <div className="max-w-2xl mb-8">
            <p
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                color: "var(--color-accent)",
                marginBottom: "0.5rem",
              }}
            >
              {t.ancEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "var(--tracking-headline)",
                lineHeight: 1.08,
                marginBottom: "0.75rem",
              }}
            >
              {t.ancTitle}
            </h2>
            <p
              style={{
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
              }}
            >
              {t.ancSubtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            className="p-6 sm:p-8"
            style={{
              backgroundColor: "var(--color-surface)",
              borderRadius: "var(--radius-card)",
              border: "1px solid var(--color-border-subtle)",
            }}
          >
            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label={t.ancEyebrow}
              >
                {(["anc", "bypass", "transparency"] as AncModeId[]).map((mode) => {
                  const active = ancMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setAncMode(mode)}
                      className="cursor-pointer px-4 py-2 text-xs sm:text-sm font-semibold transition-all"
                      style={{
                        borderRadius: "var(--radius-pill)",
                        backgroundColor: active
                          ? "var(--color-accent)"
                          : "var(--color-bg)",
                        color: active
                          ? "var(--color-on-accent)"
                          : "var(--color-text)",
                        border: active
                          ? "1px solid var(--color-accent)"
                          : "1px solid var(--color-border-subtle)",
                      }}
                    >
                      {t.ancModes[mode].label}
                    </button>
                  );
                })}
              </div>

              <div
                className="px-3 py-1 text-xs font-semibold"
                style={{
                  fontFamily: "var(--font-mono)",
                  backgroundColor: "var(--color-bg)",
                  borderRadius: "var(--radius-pill)",
                  color: "var(--color-accent)",
                }}
              >
                {activeAnc.badge} · {activeAnc.reduction}
              </div>
            </div>

            {/* Dual Morphing SVG Waveform + Octave Attenuation Bars */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div
                className="lg:col-span-8 p-5 flex flex-col justify-between"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderRadius: "18px",
                  border: "1px solid var(--color-border-subtle)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs">
                  <span
                    className="inline-flex items-center gap-2"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    <span
                      style={{
                        width: "14px",
                        height: "2px",
                        backgroundColor: "#A1A1AA",
                        borderTop: "1px dashed #6E6E73",
                      }}
                      aria-hidden="true"
                    />
                    {t.ancAmbientLabel}
                  </span>
                  <span
                    className="inline-flex items-center gap-2 font-semibold"
                    style={{ color: "var(--color-accent)" }}
                  >
                    <span
                      style={{
                        width: "14px",
                        height: "2.5px",
                        backgroundColor: "var(--color-accent)",
                      }}
                      aria-hidden="true"
                    />
                    {t.ancOutputLabel}
                  </span>
                </div>

                <div className="relative overflow-hidden">
                  <svg
                    viewBox="0 0 560 192"
                    className="w-full h-auto"
                    role="img"
                    aria-label={activeAnc.label}
                  >
                    {/* Center Zero Axis & Grid */}
                    <line
                      x1="20"
                      y1="96"
                      x2="540"
                      y2="96"
                      stroke="rgba(29,29,31,0.12)"
                      strokeDasharray="4 4"
                    />
                    <line x1="20" y1="42" x2="540" y2="42" stroke="rgba(29,29,31,0.05)" />
                    <line x1="20" y1="150" x2="540" y2="150" stroke="rgba(29,29,31,0.05)" />

                    {/* Animated Vertical Scanline */}
                    <line
                      x1="20"
                      y1="20"
                      x2="20"
                      y2="172"
                      stroke="rgba(0, 113, 227, 0.25)"
                      strokeWidth="1.5"
                      className="hm-scan-sweep"
                    />

                    {/* Ambient Noise Path */}
                    <path
                      d={activeWave.ambient}
                      fill="none"
                      stroke="#A1A1AA"
                      strokeWidth="2"
                      strokeDasharray="5 4"
                      className="hm-wave-morph"
                    />

                    {/* Compensated Studio Output Path */}
                    <path
                      d={activeWave.output}
                      fill="none"
                      stroke="#0071E3"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="hm-wave-morph"
                    />
                  </svg>
                </div>

                <p
                  className="text-sm mt-3"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {activeAnc.desc}
                </p>
              </div>

              {/* Octave Attenuation Spectrum Bars */}
              <div
                className="lg:col-span-4 p-5 flex flex-col justify-between"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderRadius: "18px",
                  border: "1px solid var(--color-border-subtle)",
                }}
              >
                <div
                  className="text-xs font-semibold mb-4"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {t.ancSpectrumTitle}
                </div>

                <div className="flex items-end justify-between gap-2.5 h-40 px-2 pt-4">
                  {activeAnc.bars.map((val, idx) => (
                    <div
                      key={t.ancFreqLabels[idx]}
                      className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                    >
                      <span
                        className="text-[10px] font-semibold"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "var(--color-text)",
                        }}
                      >
                        {val}%
                      </span>
                      <div
                        className="w-full flex items-end justify-center overflow-hidden"
                        style={{
                          height: "100px",
                          borderRadius: "8px",
                          backgroundColor: "var(--color-surface)",
                        }}
                      >
                        <div
                          style={{
                            width: "100%",
                            height: "100%",
                            borderRadius: "8px",
                            backgroundColor:
                              ancMode === "anc"
                                ? "var(--color-accent)"
                                : ancMode === "bypass"
                                  ? "#1D1D1F"
                                  : "#6E6E73",
                            transformOrigin: "bottom center",
                            transform: `scaleY(${(val / 100).toFixed(2)})`,
                            transition:
                              "transform 420ms cubic-bezier(0.16, 1, 0.3, 1), background-color 260ms ease",
                          }}
                        />
                      </div>
                      <span
                        className="text-[10px] whitespace-nowrap"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "var(--color-text-muted)",
                        }}
                      >
                        {t.ancFreqLabels[idx]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 4 — 6-Card Architectural Bento Grid */}
      <section
        style={{
          backgroundColor: "var(--color-surface)",
          padding: "var(--space-section) 1.5rem",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
          }}
        >
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <p
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  color: "var(--color-accent)",
                  marginBottom: "0.5rem",
                }}
              >
                {t.bentoEyebrow}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "var(--tracking-headline)",
                  lineHeight: 1.08,
                }}
              >
                {t.bentoTitle}
              </h2>
            </div>
          </Reveal>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            style={{ gap: "var(--space-bento-gap)" }}
          >
            {t.cards.map((card, index) => {
              const Icons = [
                Headphones,
                BatteryCharging,
                Mic,
                Cpu,
                ShieldCheck,
                Radio,
              ];
              const Icon = Icons[index] ?? Disc3;
              return (
                <Reveal key={card.stat} delay={index * 65}>
                  <article
                    className="h-full"
                    style={{
                      backgroundColor: "var(--color-bg)",
                      borderRadius: "var(--radius-card)",
                      border: "1px solid var(--color-border-subtle)",
                      padding: "clamp(1.5rem, 2.5vw, 2.25rem)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "1.75rem",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          color: "var(--color-text-muted)",
                        }}
                      >
                        {card.unit}
                      </span>
                      <Icon
                        className="w-4 h-4 shrink-0"
                        style={{ color: "var(--color-accent)" }}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "clamp(2rem, 3.2vw, 2.75rem)",
                          fontWeight: 600,
                          letterSpacing: "-0.03em",
                          lineHeight: 1,
                          marginBottom: "0.85rem",
                        }}
                      >
                        {card.stat}
                      </p>
                      <h3
                        style={{
                          fontSize: "var(--text-card-title)",
                          fontWeight: 600,
                          letterSpacing: "-0.015em",
                          marginBottom: "0.45rem",
                        }}
                      >
                        {card.title}
                      </h3>
                      <p
                        className="text-sm"
                        style={{
                          color: "var(--color-text-muted)",
                          lineHeight: "var(--leading-body)",
                        }}
                      >
                        {card.desc}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 — Dark Studio Acoustic Response Band (#1D1D1F) */}
      <section
        style={{
          backgroundColor: "var(--color-surface-contrast)",
          color: "var(--color-text-inverse)",
          padding: "var(--space-section) 1.5rem",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
          }}
        >
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "#60A5FA",
                  marginBottom: "0.5rem",
                }}
              >
                {t.curveEyebrow}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "var(--tracking-headline)",
                  lineHeight: 1.08,
                  marginBottom: "0.75rem",
                }}
              >
                {t.curveTitle}
              </h2>
              <p style={{ color: "#A1A1AA", lineHeight: "var(--leading-body)" }}>
                {t.curveSubtitle}
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Interactive SVG Frequency Response Curve */}
              <div
                className="lg:col-span-8 p-5 sm:p-7"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "var(--radius-card)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs">
                  <span className="inline-flex items-center gap-2" style={{ color: "#A1A1AA" }}>
                    <span
                      style={{
                        width: "14px",
                        height: "1.5px",
                        borderTop: "1.5px dashed rgba(255,255,255,0.45)",
                      }}
                      aria-hidden="true"
                    />
                    {t.curveReferenceLabel} (0 dB)
                  </span>
                  <span className="inline-flex items-center gap-2 font-semibold" style={{ color: "#60A5FA" }}>
                    <span
                      style={{
                        width: "14px",
                        height: "2.5px",
                        backgroundColor: "#0071E3",
                      }}
                      aria-hidden="true"
                    />
                    {t.curveMeasuredLabel} (5 Hz – 44 kHz)
                  </span>
                </div>

                <svg
                  viewBox="0 0 560 250"
                  className="w-full h-auto"
                  role="img"
                  aria-label={t.curveTitle}
                >
                  <defs>
                    <linearGradient id="hmCurveFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0071E3" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#0071E3" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* dB Horizontal Rules */}
                  <line x1="48" y1="60" x2="532" y2="60" stroke="rgba(255,255,255,0.08)" />
                  <line
                    x1="48"
                    y1="140"
                    x2="532"
                    y2="140"
                    stroke="rgba(255,255,255,0.28)"
                    strokeDasharray="5 5"
                  />
                  <line x1="48" y1="205" x2="532" y2="205" stroke="rgba(255,255,255,0.08)" />

                  <text x="14" y="64" fill="#A1A1AA" fontSize="10" fontFamily="monospace">+6</text>
                  <text x="14" y="144" fill="#F5F5F7" fontSize="10" fontFamily="monospace">0 dB</text>
                  <text x="14" y="209" fill="#A1A1AA" fontSize="10" fontFamily="monospace">-6</text>

                  {/* Frequency X-Axis Markers */}
                  {[
                    { x: 56, label: "5 Hz" },
                    { x: 112, label: "30 Hz" },
                    { x: 205, label: "250 Hz" },
                    { x: 302, label: "1 kHz" },
                    { x: 412, label: "8 kHz" },
                    { x: 526, label: "44 kHz" },
                  ].map((tick) => (
                    <g key={tick.label}>
                      <line
                        x1={tick.x}
                        y1="38"
                        x2={tick.x}
                        y2="212"
                        stroke="rgba(255,255,255,0.07)"
                      />
                      <text
                        x={tick.x}
                        y="234"
                        textAnchor="middle"
                        fill="#A1A1AA"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {tick.label}
                      </text>
                    </g>
                  ))}

                  {/* Shaded Frequency Response Area */}
                  <path
                    d="M56 154 C84 126, 112 122, 165 135 C225 142, 285 138, 355 140 C410 139, 445 136, 470 144 C498 150, 514 162, 526 172 L526 212 L56 212 Z"
                    fill="url(#hmCurveFill)"
                  />

                  {/* AURA S1 Measured Curve */}
                  <path
                    d="M56 154 C84 126, 112 122, 165 135 C225 142, 285 138, 355 140 C410 139, 445 136, 470 144 C498 150, 514 162, 526 172"
                    fill="none"
                    stroke="#0071E3"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* 3 Interactive Calibration Pins */}
                  {(["subbass", "mid", "treble"] as CurvePinId[]).map((pinId) => {
                    const pt = CURVE_PIN_COORDS[pinId];
                    const selected = activePin === pinId;
                    return (
                      <g
                        key={pinId}
                        role="button"
                        tabIndex={0}
                        aria-label={t.curvePins[pinId].label}
                        aria-pressed={selected}
                        onClick={() => setActivePin(pinId)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActivePin(pinId);
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        {selected && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="14"
                            fill="rgba(0, 113, 227, 0.32)"
                            className="hm-pin-ping"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={selected ? "8" : "6"}
                          fill={selected ? "#FFFFFF" : "#1D1D1F"}
                          stroke={selected ? "#0071E3" : "#60A5FA"}
                          strokeWidth="2.5"
                        />
                        <text
                          x={pt.x}
                          y={pt.y - 16}
                          textAnchor="middle"
                          fill={selected ? "#FFFFFF" : "#A1A1AA"}
                          fontSize="11"
                          fontWeight={selected ? "700" : "500"}
                        >
                          {t.curvePins[pinId].label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Pin Readout & Selector Card */}
              <div
                className="lg:col-span-4 flex flex-col justify-between p-6"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "var(--radius-card)",
                }}
              >
                <div>
                  <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label={t.curveEyebrow}>
                    {(["subbass", "mid", "treble"] as CurvePinId[]).map((pinId) => {
                      const selected = activePin === pinId;
                      return (
                        <button
                          key={pinId}
                          type="button"
                          onClick={() => setActivePin(pinId)}
                          aria-pressed={selected}
                          className="cursor-pointer px-3 py-1.5 text-xs font-semibold transition-colors"
                          style={{
                            borderRadius: "var(--radius-pill)",
                            backgroundColor: selected
                              ? "#0071E3"
                              : "rgba(255, 255, 255, 0.08)",
                            color: selected ? "#FFFFFF" : "#D4D4D8",
                          }}
                        >
                          {t.curvePins[pinId].label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-baseline justify-between gap-2 mb-3">
                    <span
                      className="text-xs"
                      style={{ fontFamily: "var(--font-mono)", color: "#A1A1AA" }}
                    >
                      {activePinCopy.freq}
                    </span>
                    <span
                      className="text-2xl font-semibold"
                      style={{ fontFamily: "var(--font-mono)", color: "#60A5FA" }}
                    >
                      {activePinCopy.delta}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold mb-3">{activePinCopy.title}</h3>
                  <p
                    className="text-sm"
                    style={{ color: "#D4D4D8", lineHeight: "var(--leading-body)" }}
                  >
                    {activePinCopy.desc}
                  </p>
                </div>

                <div
                  className="mt-6 pt-4 text-xs flex items-center justify-between"
                  style={{
                    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                    fontFamily: "var(--font-mono)",
                    color: "#A1A1AA",
                  }}
                >
                  <span>5 Hz – 44 kHz</span>
                  <span>THD &lt; 0.04%</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6 — Model Comparison + 10-Row Hairline Spec Matrix */}
      <section
        id="specs"
        style={{
          padding: "var(--space-section) 1.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <p
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                color: "var(--color-accent)",
                marginBottom: "0.5rem",
              }}
            >
              {t.compareEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "var(--tracking-headline)",
                lineHeight: 1.08,
              }}
            >
              {t.compareTitle}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {t.models.map((model, idx) => (
            <Reveal key={model.id} delay={idx * 80}>
              <article
                className="h-full flex flex-col justify-between p-7 sm:p-8"
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderRadius: "var(--radius-card)",
                  border:
                    idx === 1
                      ? "1px solid var(--color-accent)"
                      : "1px solid var(--color-border-subtle)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className="text-[11px] font-semibold tracking-wider"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: idx === 1 ? "var(--color-accent)" : "var(--color-text-muted)",
                      }}
                    >
                      {model.tag}
                    </span>
                    <span
                      className="text-xl font-semibold"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {model.price}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {model.name}
                  </h3>
                  <p
                    className="text-sm mb-6"
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                    }}
                  >
                    {model.summary}
                  </p>
                </div>

                <ul
                  className="space-y-2.5 pt-5"
                  style={{ borderTop: "1px solid var(--color-border-subtle)" }}
                >
                  {model.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm">
                      <Check
                        className="w-4 h-4 shrink-0"
                        style={{ color: "var(--color-accent)" }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* 10-Row Hairline Spec Matrix */}
        <Reveal>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-headline)",
              marginBottom: "1.5rem",
            }}
          >
            {t.specsTitle}
          </h3>
          <dl className="divide-y" style={{ borderColor: "var(--color-border-subtle)" }}>
            {t.specs.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-1 sm:grid-cols-3 py-4 gap-2"
                style={{ borderColor: "var(--color-border-subtle)" }}
              >
                <dt style={{ fontWeight: 600, fontSize: "0.9375rem" }}>{label}</dt>
                <dd
                  className="sm:col-span-2"
                  style={{ color: "var(--color-text-muted)", fontSize: "0.9375rem" }}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* SECTION 7 — Interactive Order Configurator & What's In The Box */}
      <section
        id="order"
        style={{
          backgroundColor: "var(--color-surface)",
          padding: "var(--space-section) 1.5rem",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
          }}
        >
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  color: "var(--color-accent)",
                  marginBottom: "0.5rem",
                }}
              >
                {t.orderEyebrow}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "var(--tracking-headline)",
                  lineHeight: 1.08,
                  marginBottom: "0.75rem",
                }}
              >
                {t.orderTitle}
              </h2>
              <p
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                }}
              >
                {t.orderSubtitle}
              </p>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Configurator Controls */}
              <div
                className="lg:col-span-7 p-6 sm:p-8 space-y-6"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderRadius: "var(--radius-card)",
                  border: "1px solid var(--color-border-subtle)",
                }}
              >
                {/* Finish Picker */}
                <div>
                  <div className="text-xs font-semibold mb-3" style={{ color: "var(--color-text-muted)" }}>
                    {t.finishLabel}: <span style={{ color: "var(--color-text)" }}>{activeFinishLabel}</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {FINISHES.map((finish) => {
                      const active = finish.id === selectedFinish;
                      const label = pickLocalized(FINISH_LABELS[finish.id], lang);
                      return (
                        <button
                          key={finish.id}
                          type="button"
                          onClick={() => handleFinishSelect(finish.id)}
                          aria-pressed={active}
                          className="cursor-pointer inline-flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold transition-all"
                          style={{
                            borderRadius: "var(--radius-pill)",
                            backgroundColor: active
                              ? "var(--color-surface)"
                              : "var(--color-bg)",
                            border: active
                              ? "1.5px solid var(--color-accent)"
                              : "1px solid var(--color-border-subtle)",
                          }}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full shrink-0"
                            style={{ backgroundColor: finish.swatch }}
                            aria-hidden="true"
                          />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Cable Picker */}
                <div>
                  <div className="text-xs font-semibold mb-3" style={{ color: "var(--color-text-muted)" }}>
                    {t.cableLabel}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(["usbc", "balanced"] as CableId[]).map((cableId) => {
                      const active = selectedCable === cableId;
                      const option = t.cables[cableId];
                      return (
                        <button
                          key={cableId}
                          type="button"
                          onClick={() => {
                            setSelectedCable(cableId);
                            setReserved(false);
                          }}
                          aria-pressed={active}
                          className="cursor-pointer text-left p-4 transition-all"
                          style={{
                            borderRadius: "16px",
                            backgroundColor: active
                              ? "var(--color-surface)"
                              : "var(--color-bg)",
                            border: active
                              ? "1.5px solid var(--color-accent)"
                              : "1px solid var(--color-border-subtle)",
                          }}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-semibold">{option.label}</span>
                            <span
                              className="text-[11px] font-semibold shrink-0"
                              style={{
                                fontFamily: "var(--font-mono)",
                                color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                              }}
                            >
                              {option.priceDelta}
                            </span>
                          </div>
                          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                            {option.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Laser Engraving Toggle & Input */}
                <div
                  className="p-4 sm:p-5"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    borderRadius: "16px",
                  }}
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-semibold flex items-center gap-2">
                      <Sliders className="w-3.5 h-3.5" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                      {t.engravingToggleLabel}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-label={t.engravingToggleLabel}
                      aria-checked={engravingEnabled}
                      onClick={() => {
                        setEngravingEnabled((prev) => !prev);
                        setReserved(false);
                      }}
                      className="cursor-pointer shrink-0 flex items-center p-0.5 transition-colors"
                      style={{
                        width: "44px",
                        height: "24px",
                        borderRadius: "9999px",
                        backgroundColor: engravingEnabled
                          ? "var(--color-accent)"
                          : "rgba(29,29,31,0.2)",
                        justifyContent: engravingEnabled ? "flex-end" : "flex-start",
                      }}
                    >
                      <span
                        className="w-5 h-5 rounded-full bg-white"
                        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }}
                      />
                    </button>
                  </div>

                  {engravingEnabled && (
                    <div className="space-y-2">
                      <input
                        id="hm-engraving-input"
                        type="text"
                        maxLength={14}
                        value={engravingText}
                        onChange={(e) => {
                          setEngravingText(e.target.value);
                          setReserved(false);
                        }}
                        aria-label={t.engravingToggleLabel}
                        placeholder={t.engravingPlaceholder}
                        className="w-full px-3.5 py-2 text-sm uppercase tracking-wider outline-none focus-visible:ring-2"
                        style={{
                          fontFamily: "var(--font-mono)",
                          backgroundColor: "var(--color-bg)",
                          borderRadius: "10px",
                          border: "1px solid var(--color-border)",
                          color: "var(--color-text)",
                        }}
                      />
                      <p className="text-[11px]" style={{ color: "var(--color-text-muted)" }}>
                        {t.engravingHelper}
                      </p>
                    </div>
                  )}
                </div>

                {/* Live Total & Reserve CTA */}
                <div
                  className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  style={{ borderTop: "1px solid var(--color-border-subtle)" }}
                >
                  <div>
                    <div className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                      {t.totalLabel}
                    </div>
                    <div
                      className="text-2xl font-semibold"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {t.orderTotals[selectedCable]}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReserved(true)}
                    className="inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: reserved ? "#1D1D1F" : "var(--color-accent)",
                      color: "var(--color-on-accent)",
                      borderRadius: "var(--radius-pill)",
                      padding: "12px 26px",
                      fontWeight: 500,
                      fontSize: "0.9375rem",
                    }}
                  >
                    {reserved ? (
                      <>
                        <Sparkles className="w-4 h-4" aria-hidden="true" />
                        {t.reservedLabel}
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        {t.closingCta}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Live Yoke Engraving Preview + What's In The Box */}
              <div className="lg:col-span-5 space-y-5">
                {/* Live Yoke Laser Preview Card */}
                <div
                  className="p-6"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    borderRadius: "var(--radius-card)",
                    border: "1px solid var(--color-border-subtle)",
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold mb-4">
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {t.engravingPreviewLabel}
                    </span>
                    <span style={{ color: "var(--color-accent)" }}>
                      {activeFinishLabel}
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 360 150"
                    className="w-full h-auto"
                    role="img"
                    aria-label={`${t.engravingPreviewLabel}: ${engravingEnabled ? displayEngraving : "—"}`}
                  >
                    <defs>
                      <linearGradient id="hmYokeGrad" x1="0" y1="0" x2="1" y2="0.4">
                        <stop offset="0%" stopColor={activeFinish.metalDark} />
                        <stop offset="45%" stopColor={activeFinish.metalLight} />
                        <stop offset="100%" stopColor={activeFinish.metalMid} />
                      </linearGradient>
                    </defs>
                    <rect
                      x="12"
                      y="12"
                      width="336"
                      height="126"
                      rx="16"
                      fill="#F5F5F7"
                    />
                    {/* Anodized Headphone Yoke Arm */}
                    <path
                      d="M36 42 L264 42 C292 42, 314 62, 314 90 L314 130 L274 130 L274 92 C274 82, 266 76, 256 76 L36 76 Z"
                      fill="url(#hmYokeGrad)"
                      stroke={activeFinish.bevel}
                      strokeWidth="1.5"
                    />
                    <circle cx="294" cy="94" r="9" fill={activeFinish.metalDark} />
                    <circle cx="294" cy="94" r="4" fill={activeFinish.metalLight} />
                    {/* Live Laser Etched Engraving */}
                    {engravingEnabled && (
                      <text
                        x="150"
                        y="63"
                        textAnchor="middle"
                        fill={activeFinish.engravingInk}
                        fontSize="13"
                        fontFamily="monospace"
                        fontWeight="600"
                        letterSpacing="2.4"
                      >
                        {displayEngraving}
                      </text>
                    )}
                  </svg>
                </div>

                {/* What's in the Box */}
                <div
                  className="p-6"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    borderRadius: "var(--radius-card)",
                    border: "1px solid var(--color-border-subtle)",
                  }}
                >
                  <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                    <Package
                      className="w-4 h-4"
                      style={{ color: "var(--color-accent)" }}
                      aria-hidden="true"
                    />
                    {t.boxTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {t.boxItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: "var(--color-accent)" }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8 — Multi-Column Apple-Style Product Directory Footer */}
      <footer
        style={{
          backgroundColor: "var(--color-bg)",
          borderTop: "1px solid var(--color-border-subtle)",
          padding: "3.5rem 1.5rem 2.5rem",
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
                  className="text-xs font-semibold mb-3"
                  style={{ color: "var(--color-text)" }}
                >
                  {col.heading}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#overview"
                        className="text-xs hover:underline"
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
              borderTop: "1px solid var(--color-border-subtle)",
              color: "var(--color-text-muted)",
            }}
          >
            <span style={{ fontWeight: 600, color: "var(--color-text)" }}>
              AURA S1 STUDIO
            </span>
            <span>{t.footerLegal}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
