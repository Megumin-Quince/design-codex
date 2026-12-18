"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, MapPin, Plus } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { Reveal, useHeroIntro, useScrollProgress } from "../_shared/motion";
import {
  EDITORIAL_ATELIER_COPY,
  type ArchiveChapterId,
  type AtelierCityId,
  type CraftStageId,
  type MaterialSpecimenId,
  type PatinaAge,
} from "./copy";

const STAGE_ORDER: CraftStageId[] = ["quarry", "lathe", "kiln", "stamping"];
const CHAPTER_ORDER: ArchiveChapterId[] = ["I", "II", "III", "IV"];
const MATERIAL_ORDER: MaterialSpecimenId[] = ["travertine", "bronze", "cedar", "linen"];
const CITY_ORDER: AtelierCityId[] = ["kyoto", "copenhagen", "milan"];

const PATINA_PALETTES: Record<
  MaterialSpecimenId,
  {
    year0: { base: string; grain: string; highlight: string; shadow: string; hex: string };
    year10: { base: string; grain: string; highlight: string; shadow: string; hex: string };
  }
> = {
  travertine: {
    year0: {
      base: "#E6DEC8",
      grain: "#CFC3A8",
      highlight: "#F4EFE2",
      shadow: "#B5A78C",
      hex: "#E6DEC8",
    },
    year10: {
      base: "#C9BA9A",
      grain: "#9E8B6B",
      highlight: "#DED2B8",
      shadow: "#7E6C50",
      hex: "#C9BA9A",
    },
  },
  bronze: {
    year0: {
      base: "#C48A5A",
      grain: "#9E673D",
      highlight: "#E3B58A",
      shadow: "#7A4C2B",
      hex: "#C48A5A",
    },
    year10: {
      base: "#5B4132",
      grain: "#3B281E",
      highlight: "#9D7856",
      shadow: "#261A13",
      hex: "#5B4132",
    },
  },
  cedar: {
    year0: {
      base: "#342E2A",
      grain: "#1F1B18",
      highlight: "#514842",
      shadow: "#14110F",
      hex: "#342E2A",
    },
    year10: {
      base: "#5E4B3E",
      grain: "#3E2F26",
      highlight: "#8A715D",
      shadow: "#2B2019",
      hex: "#5E4B3E",
    },
  },
  linen: {
    year0: {
      base: "#DDD3BE",
      grain: "#BFB39A",
      highlight: "#ECE5D5",
      shadow: "#9E927B",
      hex: "#DDD3BE",
    },
    year10: {
      base: "#EFE9DC",
      grain: "#D7CEBC",
      highlight: "#F8F4EB",
      shadow: "#B9B09E",
      hex: "#EFE9DC",
    },
  },
};

function CraftStageDiagram({
  stage,
  label,
}: {
  stage: CraftStageId;
  label: string;
}) {
  return (
    <svg
      key={stage}
      viewBox="0 0 360 220"
      className="w-full h-auto ea-fade-panel"
      role="img"
      aria-label={label}
    >
      <rect width="360" height="220" fill="#ECE6DA" />
      <rect
        x="12"
        y="12"
        width="336"
        height="196"
        fill="none"
        stroke="rgba(25, 23, 21, 0.16)"
        strokeWidth="1"
      />
      {/* Corner Registration Marks */}
      <path d="M22 22 H34 M22 22 V34" stroke="#9A4A2B" strokeWidth="1" fill="none" />
      <path d="M338 22 H326 M338 22 V34" stroke="#9A4A2B" strokeWidth="1" fill="none" />
      <path d="M22 198 H34 M22 198 V186" stroke="#9A4A2B" strokeWidth="1" fill="none" />
      <path d="M338 198 H326 M338 198 V186" stroke="#9A4A2B" strokeWidth="1" fill="none" />

      {stage === "quarry" && (
        <g stroke="#191715" fill="none" strokeWidth="1.2">
          <path d="M44 166 L96 74 L212 62 L292 98 L314 166 Z" fill="#E2DACB" />
          <path d="M68 134 C132 122, 206 118, 302 132" stroke="rgba(25,23,21,0.4)" strokeDasharray="4 4" />
          <path d="M84 106 C144 96, 202 94, 286 108" stroke="rgba(25,23,21,0.4)" strokeDasharray="4 4" />
          {/* Extracted Monolith Block */}
          <rect x="132" y="92" width="84" height="62" fill="#F7F3EC" stroke="#9A4A2B" strokeWidth="1.5" />
          <line x1="132" y1="92" x2="152" y2="78" stroke="#9A4A2B" />
          <line x1="216" y1="92" x2="236" y2="78" stroke="#9A4A2B" />
          <path d="M152 78 H236 V140 L216 154" stroke="#9A4A2B" />
          {/* Wedges */}
          <polygon points="154,84 160,84 157,96" fill="#9A4A2B" stroke="none" />
          <polygon points="188,84 194,84 191,96" fill="#9A4A2B" stroke="none" />
          <line x1="40" y1="166" x2="320" y2="166" stroke="#191715" />
        </g>
      )}

      {stage === "lathe" && (
        <g stroke="#191715" fill="none" strokeWidth="1.2">
          {/* Center Spindle Axis */}
          <line x1="44" y1="110" x2="316" y2="110" stroke="#9A4A2B" strokeDasharray="6 4" />
          {/* Chuck */}
          <rect x="58" y="64" width="26" height="92" fill="#D9CEBC" />
          <rect x="84" y="80" width="14" height="60" fill="#E2DACB" />
          {/* Turned Vessel Profile */}
          <rect x="108" y="66" width="128" height="88" fill="#F7F3EC" />
          <path d="M126 78 H236 M126 142 H236" stroke="rgba(25,23,21,0.35)" strokeDasharray="3 3" />
          {/* Concentric Tool Cut Rings */}
          <ellipse cx="236" cy="110" rx="16" ry="44" fill="#ECE6DA" />
          <ellipse cx="236" cy="110" rx="10" ry="32" fill="#E2DACB" stroke="#9A4A2B" />
          {/* Diamond Bit Carriage */}
          <polygon points="246,110 278,100 278,120" fill="#9A4A2B" stroke="#191715" />
          <rect x="278" y="96" width="32" height="28" fill="#D9CEBC" />
        </g>
      )}

      {stage === "kiln" && (
        <g stroke="#191715" fill="none" strokeWidth="1.2">
          {/* Dome Reduction Chamber */}
          <path
            d="M84 174 V112 C84 58, 276 58, 276 112 V174 Z"
            fill="#E2DACB"
          />
          <path
            d="M106 174 V118 C106 78, 254 78, 254 118 V174 Z"
            fill="#342E2A"
          />
          {/* Thermal Isotherm Arcs */}
          <path
            d="M122 162 C122 104, 238 104, 238 162"
            stroke="#9A4A2B"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <path
            d="M142 162 C142 122, 218 122, 218 162"
            stroke="#C9A96E"
            strokeWidth="1.2"
          />
          {/* Stacked Timber & Bronze Specimen inside Chamber */}
          <rect x="158" y="132" width="44" height="32" fill="#F7F3EC" stroke="#9A4A2B" />
          <line x1="60" y1="174" x2="300" y2="174" stroke="#191715" />
          {/* Flue Chimney */}
          <rect x="166" y="42" width="28" height="28" fill="#D9CEBC" />
        </g>
      )}

      {stage === "stamping" && (
        <g stroke="#191715" fill="none" strokeWidth="1.2">
          {/* Object Base Plate */}
          <rect x="86" y="134" width="188" height="38" fill="#F7F3EC" />
          <line x1="110" y1="148" x2="250" y2="148" stroke="rgba(25,23,21,0.22)" />
          {/* Brass Hallmark Punch */}
          <rect x="162" y="40" width="36" height="62" fill="#D9CEBC" />
          <polygon points="166,102 194,102 186,126 174,126" fill="#9A4A2B" />
          {/* Struck Edition Grid */}
          <rect x="150" y="134" width="60" height="16" fill="none" stroke="#9A4A2B" strokeWidth="1.3" />
          <line x1="170" y1="134" x2="170" y2="150" stroke="#9A4A2B" strokeWidth="0.9" />
          <line x1="190" y1="134" x2="190" y2="150" stroke="#9A4A2B" strokeWidth="0.9" />
          {/* Force Direction Vectors */}
          <line x1="180" y1="22" x2="180" y2="36" stroke="#9A4A2B" strokeWidth="1.5" />
          <path d="M175 31 L180 37 L185 31" stroke="#9A4A2B" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}

function ArchiveObjectPlate({
  chapter,
  label,
}: {
  chapter: ArchiveChapterId;
  label: string;
}) {
  return (
    <svg
      key={chapter}
      viewBox="0 0 320 200"
      className="w-full h-auto ea-fade-panel"
      role="img"
      aria-label={label}
    >
      <rect width="320" height="200" fill="#ECE6DA" />
      <rect
        x="14"
        y="14"
        width="292"
        height="172"
        fill="none"
        stroke="rgba(25, 23, 21, 0.14)"
        strokeWidth="1"
      />
      {/* Dimension Guide Lines */}
      <line x1="48" y1="168" x2="272" y2="168" stroke="rgba(25, 23, 21, 0.32)" strokeWidth="1" />

      {chapter === "I" && (
        <g stroke="#191715" strokeWidth="1.3" fill="none">
          <path
            d="M114 168 L110 82 C110 64, 210 64, 210 82 L206 168 Z"
            fill="#F7F3EC"
          />
          <ellipse cx="160" cy="80" rx="50" ry="12" fill="#E2DACB" />
          <ellipse cx="160" cy="80" rx="34" ry="7" fill="#D9CEBC" stroke="#9A4A2B" />
          {/* Travertine Pore Strata */}
          <line x1="126" y1="108" x2="152" y2="108" stroke="rgba(25,23,21,0.35)" />
          <line x1="168" y1="124" x2="196" y2="124" stroke="rgba(25,23,21,0.35)" />
          <line x1="132" y1="142" x2="178" y2="142" stroke="rgba(25,23,21,0.35)" />
        </g>
      )}

      {chapter === "II" && (
        <g stroke="#191715" strokeWidth="1.3" fill="none">
          {/* Bronze Tray Isometric Elevation */}
          <polygon points="62,140 220,140 258,118 100,118" fill="#C48A5A" />
          <polygon points="62,140 220,140 220,156 62,156" fill="#7A4C2B" />
          <polygon points="220,140 258,118 258,134 220,156" fill="#5B4132" />
          {/* Milled Incense Channel */}
          <line x1="88" y1="129" x2="232" y2="129" stroke="#F7F3EC" strokeWidth="1.6" />
          {/* Rising Incense Thread */}
          <path
            d="M196 122 C192 104, 208 92, 198 72 C192 60, 202 48, 196 38"
            stroke="#9A4A2B"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
        </g>
      )}

      {chapter === "III" && (
        <g stroke="#191715" strokeWidth="1.3" fill="none">
          {/* Charred Cedar Reading Stool */}
          <rect x="86" y="70" width="148" height="16" fill="#342E2A" />
          <rect x="106" y="86" width="18" height="82" fill="#473E38" />
          <rect x="196" y="86" width="18" height="82" fill="#473E38" />
          {/* Through-Tenon Stretcher */}
          <rect x="96" y="122" width="128" height="12" fill="#5E4B3E" />
          {/* Exposed Timber Wedges */}
          <rect x="108" y="72" width="14" height="6" fill="#9A4A2B" stroke="none" />
          <rect x="198" y="72" width="14" height="6" fill="#9A4A2B" stroke="none" />
        </g>
      )}

      {chapter === "IV" && (
        <g stroke="#191715" strokeWidth="1.3" fill="none">
          {/* Three-Panel Linen Acoustic Screen */}
          <polygon points="74,48 132,38 132,168 74,162" fill="#DDD3BE" />
          <polygon points="132,38 190,48 190,162 132,168" fill="#EFE9DC" />
          <polygon points="190,48 246,40 246,166 190,162" fill="#D5CAB4" />
          {/* Ash Frame Rails */}
          <line x1="84" y1="88" x2="122" y2="82" stroke="rgba(25,23,21,0.3)" />
          <line x1="142" y1="82" x2="180" y2="88" stroke="rgba(25,23,21,0.3)" />
          <line x1="200" y1="88" x2="236" y2="83" stroke="rgba(25,23,21,0.3)" />
          {/* Brass Hinges */}
          <rect x="130" y="64" width="4" height="10" fill="#9A4A2B" stroke="none" />
          <rect x="130" y="132" width="4" height="10" fill="#9A4A2B" stroke="none" />
          <rect x="188" y="64" width="4" height="10" fill="#9A4A2B" stroke="none" />
          <rect x="188" y="132" width="4" height="10" fill="#9A4A2B" stroke="none" />
        </g>
      )}
    </svg>
  );
}

function PatinaSpecimenPlate({
  material,
  age,
  label,
}: {
  material: MaterialSpecimenId;
  age: PatinaAge;
  label: string;
}) {
  const palette = PATINA_PALETTES[material][age];

  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-auto"
      role="img"
      aria-label={label}
    >
      <rect width="360" height="220" fill="#ECE6DA" />
      {/* Specimen Slab */}
      <rect
        x="30"
        y="26"
        width="300"
        height="168"
        fill={palette.base}
        stroke="#191715"
        strokeWidth="1.25"
        style={{ transition: "fill 480ms var(--ease-editorial)" }}
      />
      {/* Rim Highlight Bevel */}
      <line
        x1="31"
        y1="27"
        x2="329"
        y2="27"
        stroke={palette.highlight}
        strokeWidth="2"
        style={{ transition: "stroke 480ms var(--ease-editorial)" }}
      />

      {material === "travertine" && (
        <g style={{ transition: "all 480ms var(--ease-editorial)" }}>
          <ellipse cx="96" cy="76" rx="22" ry="6" fill={palette.grain} opacity={age === "year10" ? 0.72 : 0.45} />
          <ellipse cx="220" cy="96" rx="34" ry="8" fill={palette.grain} opacity={age === "year10" ? 0.68 : 0.42} />
          <ellipse cx="144" cy="140" rx="28" ry="6" fill={palette.shadow} opacity={age === "year10" ? 0.56 : 0.3} />
          <ellipse cx="268" cy="154" rx="18" ry="5" fill={palette.grain} opacity={0.5} />
          <line x1="48" y1="56" x2="312" y2="56" stroke={palette.highlight} strokeWidth="1" opacity="0.6" />
          <line x1="48" y1="118" x2="312" y2="118" stroke={palette.grain} strokeWidth="1" opacity="0.5" />
          <line x1="48" y1="168" x2="312" y2="168" stroke={palette.shadow} strokeWidth="1" opacity="0.4" />
        </g>
      )}

      {material === "bronze" && (
        <g style={{ transition: "all 480ms var(--ease-editorial)" }}>
          {/* Brushed Metallic Sheen */}
          <line x1="44" y1="60" x2="316" y2="60" stroke={palette.highlight} strokeWidth="1.2" opacity="0.6" />
          <line x1="44" y1="90" x2="316" y2="90" stroke={palette.grain} strokeWidth="1" opacity="0.5" />
          <line x1="44" y1="120" x2="316" y2="120" stroke={palette.highlight} strokeWidth="1.2" opacity="0.45" />
          <line x1="44" y1="150" x2="316" y2="150" stroke={palette.shadow} strokeWidth="1.1" opacity="0.55" />
          {/* Milled Channel Ridge */}
          <rect
            x="56"
            y="96"
            width="248"
            height="28"
            fill={palette.shadow}
            stroke={palette.highlight}
            strokeWidth="1"
            opacity={age === "year10" ? 0.85 : 0.45}
            style={{ transition: "fill 480ms var(--ease-editorial), opacity 480ms var(--ease-editorial)" }}
          />
        </g>
      )}

      {material === "cedar" && (
        <g fill="none" style={{ transition: "all 480ms var(--ease-editorial)" }}>
          <path d="M40 52 C110 42, 230 62, 320 48" stroke={palette.highlight} strokeWidth="1.4" />
          <path d="M40 78 C120 68, 220 88, 320 74" stroke={palette.grain} strokeWidth="2" />
          <path d="M40 106 C115 96, 235 114, 320 102" stroke={palette.highlight} strokeWidth="1.2" />
          <path d="M40 134 C130 124, 210 142, 320 128" stroke={palette.grain} strokeWidth="2" />
          <path d="M40 162 C115 152, 235 170, 320 158" stroke={palette.highlight} strokeWidth="1.3" />
          {/* Burnished Crest Patch */}
          <ellipse
            cx="180"
            cy="110"
            rx="78"
            ry="34"
            fill={palette.highlight}
            opacity={age === "year10" ? 0.34 : 0.08}
            style={{ transition: "opacity 480ms var(--ease-editorial), fill 480ms var(--ease-editorial)" }}
          />
        </g>
      )}

      {material === "linen" && (
        <g fill="none" style={{ transition: "all 480ms var(--ease-editorial)" }}>
          {[56, 82, 108, 134, 160].map((yPos) => (
            <line
              key={`h-${yPos}`}
              x1="40"
              y1={yPos}
              x2="320"
              y2={yPos}
              stroke={palette.grain}
              strokeWidth="1"
              opacity={age === "year10" ? 0.45 : 0.72}
            />
          ))}
          {[76, 118, 160, 202, 244, 286].map((xPos) => (
            <line
              key={`v-${xPos}`}
              x1={xPos}
              y1="36"
              x2={xPos}
              y2="184"
              stroke={palette.shadow}
              strokeWidth="1"
              opacity={age === "year10" ? 0.35 : 0.6}
            />
          ))}
        </g>
      )}

      {/* Corner Calibration Marks */}
      <text
        x="42"
        y="182"
        fill={
          material === "cedar" || (material === "bronze" && age === "year10")
            ? "#ECE6DA"
            : "#191715"
        }
        fontSize="9"
        fontFamily="monospace"
        letterSpacing="1.5"
      >
        {palette.hex}
      </text>
    </svg>
  );
}

export default function EditorialAtelierDemo({ lang = "en" }: { lang?: Locale }) {
  const heroReady = useHeroIntro();
  const manifestoRef = useRef<HTMLElement>(null);
  const manifestoProgress = useScrollProgress(manifestoRef);

  const [stageId, setStageId] = useState<CraftStageId>("quarry");
  const [chapter, setChapter] = useState<ArchiveChapterId>("I");
  const [material, setMaterial] = useState<MaterialSpecimenId>("travertine");
  const [patinaAge, setPatinaAge] = useState<PatinaAge>("year0");
  const [openDispatch, setOpenDispatch] = useState<number | null>(0);
  const [city, setCity] = useState<AtelierCityId>("kyoto");
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number>(0);
  const [bookedState, setBookedState] = useState<{
    city: AtelierCityId;
    slotIdx: number;
  } | null>(null);

  const t = pickLocalized(EDITORIAL_ATELIER_COPY, lang);
  const activeStage = t.stages[stageId];
  const stageIdx = STAGE_ORDER.indexOf(stageId);
  const activeChapter = t.chapters[chapter];
  const activeMaterial = t.materials[material];
  const activePatinaInfo = activeMaterial[patinaAge];
  const activePalette = PATINA_PALETTES[material][patinaAge];
  const activeCity = t.cities[city];

  const isCurrentBooked =
    bookedState !== null &&
    bookedState.city === city &&
    bookedState.slotIdx === selectedSlotIdx;

  const stepStage = (delta: number) => {
    const next = (stageIdx + delta + STAGE_ORDER.length) % STAGE_ORDER.length;
    setStageId(STAGE_ORDER[next]);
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
        @keyframes ea-sun-drift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); opacity: 0.88; }
          50% { transform: translate3d(-10px, 6px, 0) scale(1.04); opacity: 0.96; }
        }
        @keyframes ea-shadow-breathe {
          0%, 100% { transform: skewX(0deg) translateX(0px); opacity: 0.22; }
          50% { transform: skewX(-6deg) translateX(-8px); opacity: 0.34; }
        }
        @keyframes ea-fade-in {
          from { opacity: 0; transform: translate3d(0, 8px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .ea-fade-panel {
          animation: ea-fade-in 340ms var(--ease-editorial) both;
        }
        .ea-underline-trigger {
          position: relative;
          display: inline-block;
        }
        .ea-underline-rule {
          display: block;
          height: 1px;
          margin-top: 6px;
          background-color: var(--color-accent);
          transform-origin: left center;
          transform: scaleX(0.24);
          transition: transform var(--duration-normal) var(--ease-editorial);
        }
        .ea-dispatch-card:hover .ea-underline-rule,
        .ea-dispatch-card:focus-within .ea-underline-rule,
        .ea-dispatch-card[data-open="true"] .ea-underline-rule {
          transform: scaleX(1);
        }
        .ea-curtain {
          transform-origin: top center;
          transition: transform 880ms var(--ease-editorial);
        }
        .ea-hero-stagger {
          transition: opacity 720ms var(--ease-editorial), transform 720ms var(--ease-editorial);
        }
        @media (prefers-reduced-motion: no-preference) {
          .ea-sun-orb {
            animation: ea-sun-drift 9s ease-in-out infinite;
          }
          .ea-shadow-cast {
            animation: ea-shadow-breathe 9s ease-in-out infinite;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ea-sun-orb,
          .ea-shadow-cast,
          .ea-fade-panel {
            animation: none !important;
          }
          .ea-curtain,
          .ea-hero-stagger,
          .ea-underline-rule,
          .ea-scroll-caliper {
            transition: none !important;
          }
        }
      `}</style>

      {/* 1. Print Magazine Masthead Header */}
      <header style={{ borderBottom: "1px solid var(--color-border)" }}>
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0.65rem 1.25rem",
            borderBottom: "1px solid var(--color-border)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.5rem 1rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            letterSpacing: "0.14em",
            color: "var(--color-text-muted)",
          }}
        >
          <span>{t.issueLabel}</span>
          <a
            href="#ateliers"
            className="underline underline-offset-4 hover:opacity-75"
            style={{ color: "var(--color-text)" }}
          >
            {t.inquiryCta}
          </a>
        </div>

        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "1.1rem 1.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-caps)",
              fontSize: "1.05rem",
              fontWeight: 500,
            }}
          >
            MAISON VERLAIR
          </span>

          <nav
            aria-label={t.navAriaLabel}
            className="hidden md:flex items-center gap-7 text-xs tracking-wider uppercase"
            style={{ color: "var(--color-text-muted)" }}
          >
            <a href="#manifesto" className="hover:opacity-70">
              {t.navLinks[0]}
            </a>
            <a href="#craft" className="hover:opacity-70">
              {t.navLinks[1]}
            </a>
            <a href="#archive" className="hover:opacity-70">
              {t.navLinks[2]}
            </a>
            <a href="#ateliers" className="hover:opacity-70">
              {t.navLinks[3]}
            </a>
          </nav>

          <a
            href="#archive"
            className="text-xs underline underline-offset-4 shrink-0"
            style={{ color: "var(--color-accent)", fontWeight: 500 }}
          >
            {t.exploreCta}
          </a>
        </div>
      </header>

      {/* Curatorial Curtain-Reveal Spread Hero */}
      <section
        id="spread"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(3rem, 6vw, 5.25rem) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 min-w-0">
            <p
              className="ea-hero-stagger"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.14em",
                color: "var(--color-accent)",
                marginBottom: "1rem",
                opacity: heroReady ? 1 : 0,
                transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,12px,0)",
              }}
            >
              {t.chapterEyebrow}
            </p>
            <h1
              className="ea-hero-stagger"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-hero)",
                fontWeight: 500,
                letterSpacing: "var(--tracking-serif)",
                lineHeight: "var(--leading-display)",
                maxWidth: "15ch",
                marginBottom: "1.5rem",
                opacity: heroReady ? 1 : 0,
                transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
                transitionDelay: "90ms",
              }}
            >
              {t.headline}
            </h1>
            <p
              className="ea-hero-stagger"
              style={{
                fontSize: "var(--text-body-lg)",
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
                maxWidth: "50ch",
                marginBottom: "2rem",
                opacity: heroReady ? 1 : 0,
                transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
                transitionDelay: "180ms",
              }}
            >
              {t.manifesto}
            </p>
            <div
              className="ea-hero-stagger flex flex-wrap items-center gap-3 mb-10"
              style={{
                opacity: heroReady ? 1 : 0,
                transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
                transitionDelay: "260ms",
              }}
            >
              <a
                href="#archive"
                className="inline-flex items-center gap-2.5 text-sm font-medium transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: "var(--color-text)",
                  color: "var(--color-on-accent)",
                  borderRadius: "var(--radius-sharp)",
                  padding: "13px 24px",
                }}
              >
                {t.exploreCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#craft"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:opacity-75"
                style={{
                  backgroundColor: "transparent",
                  color: "var(--color-text)",
                  border: "1px solid var(--color-border-strong)",
                  borderRadius: "var(--radius-sharp)",
                  padding: "12px 20px",
                }}
              >
                {t.secondaryCta}
              </a>
            </div>

            <dl
              className="grid grid-cols-3 gap-4 pt-6"
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              {t.heroMetrics.map((m) => (
                <div key={m.label} className="min-w-0">
                  <dt
                    className="text-xl sm:text-2xl font-medium"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {m.value}
                  </dt>
                  <dd
                    className="text-xs mt-1"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {m.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Museum Mat Still-Life Plate with Curtain Reveal & Breathing Sun/Shadow */}
          <div className="lg:col-span-5 min-w-0">
            <figure
              style={{
                position: "relative",
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-plate)",
                padding: "1.75rem",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "relative",
                  border: "1px solid var(--color-border)",
                  backgroundColor: "var(--color-surface-mat)",
                }}
              >
                <svg
                  viewBox="0 0 280 240"
                  className="w-full h-auto block"
                  role="img"
                  aria-label={t.plateCaption}
                >
                  <rect width="280" height="240" fill="#ECE6DA" />
                  {/* Subtle Sun Halo */}
                  <circle
                    cx="204"
                    cy="70"
                    r="42"
                    fill="#9A4A2B"
                    opacity="0.14"
                    className="ea-sun-orb"
                  />
                  <circle
                    cx="204"
                    cy="70"
                    r="30"
                    fill="#9A4A2B"
                    opacity="0.88"
                    className="ea-sun-orb"
                  />
                  {/* Oblique Architectural Shadow Cast */}
                  <polygon
                    points="66,196 134,196 112,216 42,216"
                    fill="#191715"
                    opacity="0.22"
                    className="ea-shadow-cast"
                  />
                  {/* Bronze Arch */}
                  <path
                    d="M66 196 L66 122 C66 78, 134 78, 134 122 L134 196 Z"
                    fill="#F7F3EC"
                    stroke="#191715"
                    strokeWidth="1.25"
                  />
                  <path
                    d="M84 196 L84 126 C84 100, 116 100, 116 126 L116 196 Z"
                    fill="#ECE6DA"
                    stroke="#191715"
                    strokeWidth="1"
                  />
                  {/* Travertine Plinth */}
                  <rect
                    x="134"
                    y="144"
                    width="76"
                    height="52"
                    fill="#D9CEBC"
                    stroke="#191715"
                    strokeWidth="1.25"
                  />
                  {/* Turned Mineral Vessel atop Plinth */}
                  <path
                    d="M156 144 L154 114 C154 108, 190 108, 190 114 L188 144 Z"
                    fill="#F7F3EC"
                    stroke="#191715"
                    strokeWidth="1.2"
                  />
                  <line x1="36" y1="196" x2="244" y2="196" stroke="#191715" strokeWidth="1.25" />
                </svg>

                {/* Archival Curtain Overlay */}
                <div
                  aria-hidden="true"
                  className="ea-curtain"
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "var(--color-surface)",
                    transform: heroReady ? "scaleY(0)" : "scaleY(1)",
                    pointerEvents: "none",
                  }}
                />
              </div>

              <figcaption
                className="mt-4 pt-3 text-[11px] space-y-1"
                style={{
                  borderTop: "1px solid var(--color-border)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.08em",
                  color: "var(--color-text-muted)",
                }}
              >
                <div>{t.plateCaption}</div>
                <div style={{ color: "var(--color-accent)" }}>{t.plateSubcaption}</div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Monumental Serif Brand Manifesto Pull-Quote Spread */}
      <section
        id="manifesto"
        ref={manifestoRef}
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div
            style={{
              border: "1px solid var(--color-border)",
              backgroundColor: "var(--color-surface-elevated)",
              borderRadius: "var(--radius-sharp)",
            }}
          >
            {/* Cross-Grid Coordinates Top Strip */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-[11px]"
              style={{
                borderBottom: "1px solid var(--color-border)",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.14em",
                color: "var(--color-text-muted)",
              }}
            >
              <span>{t.manifestoCoordLeft}</span>
              <span>{t.manifestoCoordRight}</span>
            </div>

            {/* Scroll-Linked Caliper Rail */}
            <div
              aria-hidden="true"
              style={{
                position: "relative",
                height: "2px",
                backgroundColor: "var(--color-border)",
                overflow: "hidden",
              }}
            >
              <div
                className="ea-scroll-caliper"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "28%",
                  height: "100%",
                  backgroundColor: "var(--color-accent)",
                  transform: `translate3d(${Math.round(manifestoProgress * 255)}%, 0, 0)`,
                  transition: "transform 120ms linear",
                }}
              />
            </div>

            <div className="p-6 sm:p-12 lg:p-16">
              <p
                className="text-center mb-6"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.16em",
                  color: "var(--color-accent)",
                }}
              >
                {t.manifestoEyebrow}
              </p>

              <blockquote
                className="mx-auto text-center max-w-4xl mb-6"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.65rem, 3.6vw, 2.85rem)",
                  fontWeight: 500,
                  lineHeight: 1.22,
                  letterSpacing: "var(--tracking-serif)",
                }}
              >
                {t.pullQuote}
              </blockquote>

              <p
                className="text-center text-xs tracking-widest mb-10"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-text-muted)",
                }}
              >
                {t.quoteAttribution}
              </p>

              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8"
                style={{ borderTop: "1px solid var(--color-border)" }}
              >
                {t.manifestoColumns.map((col) => (
                  <div key={col.title}>
                    <h3
                      className="text-base font-medium mb-2"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {col.title}
                    </h3>
                    <p
                      className="text-sm"
                      style={{
                        color: "var(--color-text-muted)",
                        lineHeight: "var(--leading-body)",
                      }}
                    >
                      {col.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Interactive 4-Stage Artisanal Craft Process */}
      <section
        id="craft"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.14em",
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
                  lineHeight: 1.12,
                }}
              >
                {t.craftTitle}
              </h2>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto">
              <button
                type="button"
                aria-label={t.stagePrevLabel}
                onClick={() => stepStage(-1)}
                className="cursor-pointer inline-flex items-center justify-center w-9 h-9 transition-colors hover:opacity-75"
                style={{
                  border: "1px solid var(--color-border-strong)",
                  borderRadius: "var(--radius-sharp)",
                  backgroundColor: "var(--color-surface-elevated)",
                }}
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={t.stageNextLabel}
                onClick={() => stepStage(1)}
                className="cursor-pointer inline-flex items-center justify-center w-9 h-9 transition-colors hover:opacity-75"
                style={{
                  border: "1px solid var(--color-border-strong)",
                  borderRadius: "var(--radius-sharp)",
                  backgroundColor: "var(--color-surface-elevated)",
                }}
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Stage Selector Strip */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4"
            role="tablist"
            aria-label={t.craftTitle}
            style={{
              borderTop: "1px solid var(--color-border)",
              borderLeft: "1px solid var(--color-border)",
            }}
          >
            {STAGE_ORDER.map((id) => {
              const s = t.stages[id];
              const active = stageId === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStageId(id)}
                  className="cursor-pointer text-left p-4 sm:p-5 transition-colors"
                  style={{
                    borderRight: "1px solid var(--color-border)",
                    borderBottom: active
                      ? "2px solid var(--color-accent)"
                      : "1px solid var(--color-border)",
                    backgroundColor: active
                      ? "var(--color-surface)"
                      : "var(--color-bg)",
                  }}
                >
                  <div
                    className="text-xs mb-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                    }}
                  >
                    {s.num}
                  </div>
                  <div
                    className="text-sm sm:text-base font-medium"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Architectural Diagram & Bench Telemetry */}
          <div
            className="grid grid-cols-1 lg:grid-cols-12"
            style={{
              borderLeft: "1px solid var(--color-border)",
              borderRight: "1px solid var(--color-border)",
              borderBottom: "1px solid var(--color-border)",
              backgroundColor: "var(--color-surface-elevated)",
            }}
          >
            <div
              className="lg:col-span-6 p-6 sm:p-8 lg:border-r"
              style={{ borderColor: "var(--color-border)" }}
            >
              <CraftStageDiagram stage={stageId} label={activeStage.diagramLabel} />
            </div>

            <div
              key={stageId}
              className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 ea-fade-panel"
            >
              <div>
                <div
                  className="text-xs tracking-widest mb-2"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-accent)",
                  }}
                >
                  {activeStage.num} — {activeStage.subtitle}
                </div>
                <h3
                  className="text-2xl font-medium mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {activeStage.title}
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {activeStage.notes}
                </p>
              </div>

              <dl
                className="grid grid-cols-2 gap-4 pt-6"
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
                    {t.telemetryLabels.origin}
                  </dt>
                  <dd className="text-xs font-medium">{activeStage.origin}</dd>
                </div>
                <div>
                  <dt
                    className="text-[10px] tracking-widest mb-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {t.telemetryLabels.tooling}
                  </dt>
                  <dd className="text-xs font-medium">{activeStage.tooling}</dd>
                </div>
                <div>
                  <dt
                    className="text-[10px] tracking-widest mb-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {t.telemetryLabels.tolerance}
                  </dt>
                  <dd
                    className="text-xs font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {activeStage.tolerance}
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
                    {t.telemetryLabels.duration}
                  </dt>
                  <dd
                    className="text-xs font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {activeStage.duration}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Interactive Roman-Numeral Collection Archive (I, II, III, IV) */}
      <section
        id="archive"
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
                letterSpacing: "0.14em",
                color: "var(--color-accent)",
                marginBottom: "0.5rem",
              }}
            >
              {t.archiveEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 500,
                letterSpacing: "var(--tracking-serif)",
                lineHeight: 1.12,
              }}
            >
              {t.archiveTitle}
            </h2>
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-12"
            style={{ border: "1px solid var(--color-border)" }}
          >
            {/* Left Index Selector */}
            <div
              className="lg:col-span-5 divide-y lg:border-r"
              style={{ borderColor: "var(--color-border)" }}
              role="tablist"
              aria-label={t.archiveTitle}
            >
              {CHAPTER_ORDER.map((id) => {
                const item = t.chapters[id];
                const active = chapter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setChapter(id)}
                    className="w-full text-left cursor-pointer p-5 sm:p-6 transition-colors"
                    style={{
                      backgroundColor: active
                        ? "var(--color-surface)"
                        : "var(--color-bg)",
                      borderColor: "var(--color-border)",
                    }}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className="italic text-lg shrink-0"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                        }}
                      >
                        {item.numeral}.
                      </span>
                      <div className="min-w-0">
                        <div
                          className="text-lg font-medium"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {item.title}
                        </div>
                        <div
                          className="text-xs mt-1"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Curatorial Dossier with Minimal SVG Silhouette */}
            <div
              key={chapter}
              className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6 ea-fade-panel"
              style={{ backgroundColor: "var(--color-surface-elevated)" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-5">
                  <div
                    className="p-2"
                    style={{
                      border: "1px solid var(--color-border)",
                      backgroundColor: "var(--color-surface)",
                      borderRadius: "var(--radius-plate)",
                    }}
                  >
                    <ArchiveObjectPlate
                      chapter={chapter}
                      label={activeChapter.title}
                    />
                  </div>
                  <p
                    className="text-[10px] tracking-widest mt-2"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {activeChapter.plateTag}
                  </p>
                </div>

                <div className="sm:col-span-7 min-w-0">
                  <span
                    className="text-xs uppercase tracking-widest"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {activeChapter.numeral} — {activeChapter.year}
                  </span>
                  <h3
                    className="mt-2 mb-3"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.4rem, 2.4vw, 2rem)",
                      fontWeight: 500,
                      lineHeight: 1.15,
                    }}
                  >
                    {activeChapter.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                    }}
                  >
                    {activeChapter.essay}
                  </p>
                </div>
              </div>

              <dl
                className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6"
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
                    {t.materialLabel}
                  </dt>
                  <dd className="text-xs font-medium">{activeChapter.material}</dd>
                </div>
                <div>
                  <dt
                    className="text-[10px] tracking-widest mb-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {t.dimensionsLabel}
                  </dt>
                  <dd
                    className="text-xs font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {activeChapter.dimensions}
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
                    {t.yearLabel}
                  </dt>
                  <dd
                    className="text-xs font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {activeChapter.year}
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
                    {t.provenanceLabel}
                  </dt>
                  <dd className="text-xs font-medium">{activeChapter.provenance}</dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. Interactive Material & Aging Patina Library */}
      <section
        id="patina"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.14em",
                  color: "var(--color-accent)",
                  marginBottom: "0.5rem",
                }}
              >
                {t.patinaEyebrow}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 500,
                  letterSpacing: "var(--tracking-serif)",
                  lineHeight: 1.12,
                }}
              >
                {t.patinaTitle}
              </h2>
            </div>

            {/* Year 0 vs Year 10 Patina Switch */}
            <div
              className="inline-flex self-start"
              role="group"
              aria-label={t.patinaEyebrow}
              style={{
                border: "1px solid var(--color-border-strong)",
                borderRadius: "var(--radius-sharp)",
                backgroundColor: "var(--color-surface)",
                padding: "3px",
              }}
            >
              {(["year0", "year10"] as PatinaAge[]).map((age) => {
                const active = patinaAge === age;
                return (
                  <button
                    key={age}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPatinaAge(age)}
                    className="cursor-pointer px-3.5 py-2 text-xs font-medium transition-colors"
                    style={{
                      borderRadius: "var(--radius-sharp)",
                      backgroundColor: active
                        ? "var(--color-text)"
                        : "transparent",
                      color: active
                        ? "var(--color-on-accent)"
                        : "var(--color-text)",
                    }}
                  >
                    {age === "year0" ? t.patinaYear0Label : t.patinaYear10Label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Material Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {MATERIAL_ORDER.map((mId) => {
              const active = material === mId;
              const swatchHex = PATINA_PALETTES[mId][patinaAge].hex;
              return (
                <button
                  key={mId}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMaterial(mId)}
                  className="cursor-pointer text-left p-4 transition-colors flex items-center gap-3"
                  style={{
                    borderRadius: "var(--radius-sharp)",
                    border: active
                      ? "1px solid var(--color-border-strong)"
                      : "1px solid var(--color-border)",
                    backgroundColor: active
                      ? "var(--color-surface)"
                      : "var(--color-surface-elevated)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0"
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "var(--radius-sharp)",
                      backgroundColor: swatchHex,
                      border: "1px solid var(--color-border-strong)",
                      transition: "background-color 480ms var(--ease-editorial)",
                    }}
                  />
                  <span className="text-xs sm:text-sm font-medium min-w-0">
                    {t.materials[mId].name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Morphing Surface Specimen + Observations */}
          <div
            className="grid grid-cols-1 lg:grid-cols-12"
            style={{
              border: "1px solid var(--color-border)",
              backgroundColor: "var(--color-surface-elevated)",
            }}
          >
            <div
              className="lg:col-span-6 p-6 sm:p-8 lg:border-r"
              style={{ borderColor: "var(--color-border)" }}
            >
              <PatinaSpecimenPlate
                material={material}
                age={patinaAge}
                label={`${activeMaterial.name} — ${activePatinaInfo.toneLabel}`}
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span
                    className="text-xs tracking-wider"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {activeMaterial.origin}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "var(--radius-sharp)",
                      backgroundColor: activePalette.hex,
                      border: "1px solid var(--color-border-strong)",
                      transition: "background-color 480ms var(--ease-editorial)",
                    }}
                  />
                </div>
                <h3
                  className="text-2xl font-medium mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {activeMaterial.name}
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {activePatinaInfo.note}
                </p>
              </div>

              <dl
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6"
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
                    {t.patinaHexLabel}
                  </dt>
                  <dd
                    className="text-xs font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {activePatinaInfo.toneLabel}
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
                    {t.patinaFinishLabel}
                  </dt>
                  <dd className="text-xs font-medium">{activePatinaInfo.finish}</dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. Quarterly Journal Dispatches */}
      <section
        id="journal"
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
                letterSpacing: "0.14em",
                color: "var(--color-accent)",
                marginBottom: "0.5rem",
              }}
            >
              {t.journalEyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-section)",
                fontWeight: 500,
                letterSpacing: "var(--tracking-serif)",
                lineHeight: 1.12,
              }}
            >
              {t.journalTitle}
            </h2>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
            style={{
              border: "1px solid var(--color-border)",
              backgroundColor: "var(--color-surface-elevated)",
            }}
          >
            {t.dispatches.map((essay, idx) => {
              const isOpen = openDispatch === idx;
              return (
                <article
                  key={essay.issue}
                  data-open={isOpen ? "true" : "false"}
                  className="ea-dispatch-card p-6 sm:p-8 flex flex-col justify-between gap-6"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <div>
                    <div
                      className="flex items-center justify-between gap-2 text-[10px] tracking-widest mb-4"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      <span style={{ color: "var(--color-accent)" }}>{essay.issue}</span>
                      <span>{essay.readTime}</span>
                    </div>

                    <h3
                      className="text-xl font-medium mb-3"
                      style={{
                        fontFamily: "var(--font-display)",
                        lineHeight: 1.25,
                      }}
                    >
                      {essay.title}
                    </h3>
                    <p
                      className="text-sm mb-4"
                      style={{
                        color: "var(--color-text-muted)",
                        lineHeight: "var(--leading-body)",
                      }}
                    >
                      {essay.summary}
                    </p>

                    {isOpen && (
                      <div
                        className="mt-4 pt-4 text-xs ea-fade-panel"
                        style={{
                          borderTop: "1px solid var(--color-border)",
                          color: "var(--color-text)",
                          lineHeight: "var(--leading-body)",
                        }}
                      >
                        {essay.excerpt}
                      </div>
                    )}
                  </div>

                  <div
                    className="pt-4 flex items-center justify-between gap-3"
                    style={{ borderTop: "1px solid var(--color-border)" }}
                  >
                    <span
                      className="text-xs"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {essay.author}
                    </span>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenDispatch(isOpen ? null : idx)}
                      className="cursor-pointer ea-underline-trigger text-xs font-medium text-left"
                      style={{ color: "var(--color-text)" }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Plus
                          className="w-3.5 h-3.5"
                          style={{
                            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                            transition: "transform 240ms var(--ease-editorial)",
                          }}
                          aria-hidden="true"
                        />
                        {isOpen ? t.closeDispatchLabel : t.readDispatchLabel}
                      </span>
                      <span className="ea-underline-rule" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 7. Global Ateliers Directory + Private Viewing Concierge */}
      <section
        id="ateliers"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.14em",
                  color: "var(--color-accent)",
                  marginBottom: "0.5rem",
                }}
              >
                {t.directoryEyebrow}
              </p>
              <h2
                className="mb-6"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 500,
                  letterSpacing: "var(--tracking-serif)",
                  lineHeight: 1.12,
                }}
              >
                {t.directoryTitle}
              </h2>

              <div className="flex flex-wrap gap-2 mb-6">
                {CITY_ORDER.map((c) => {
                  const active = city === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCity(c)}
                      aria-pressed={active}
                      className="cursor-pointer px-4 py-2 text-xs font-medium transition-colors"
                      style={{
                        borderRadius: "var(--radius-sharp)",
                        border: "1px solid var(--color-border-strong)",
                        backgroundColor: active ? "var(--color-text)" : "transparent",
                        color: active ? "var(--color-on-accent)" : "var(--color-text)",
                      }}
                    >
                      {t.cities[c].name}
                    </button>
                  );
                })}
              </div>

              <div
                className="p-4 text-xs grid grid-cols-2 gap-4"
                style={{
                  border: "1px solid var(--color-border)",
                  backgroundColor: "var(--color-surface-elevated)",
                  borderRadius: "var(--radius-sharp)",
                }}
              >
                <div>
                  <div
                    className="text-[10px] tracking-widest mb-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {activeCity.lightOrientation}
                  </div>
                  <div
                    className="font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {activeCity.roomSize}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className="text-[10px] tracking-widest mb-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {t.hoursLabel}
                  </div>
                  <div
                    className="font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {activeCity.hours}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="lg:col-span-7 p-6 sm:p-8"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sharp)",
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div>
                  <h3
                    className="text-2xl font-medium"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {activeCity.atelierTitle}
                  </h3>
                  <p
                    className="mt-1 inline-flex items-center gap-1.5 text-xs"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {activeCity.address}
                  </p>
                </div>
              </div>

              <div
                className="mb-6 pb-5"
                style={{ borderBottom: "1px solid var(--color-border)" }}
              >
                <div
                  className="text-[10px] tracking-widest mb-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {t.focusLabel}
                </div>
                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {activeCity.focus}
                </p>
              </div>

              <div className="mb-6">
                <div
                  className="text-[10px] tracking-widest mb-2.5"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {t.slotLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {t.timeSlots.map((slot, idx) => {
                    const active = selectedSlotIdx === idx;
                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedSlotIdx(idx)}
                        className="cursor-pointer px-3 py-2 text-xs transition-colors"
                        style={{
                          fontFamily: "var(--font-mono)",
                          borderRadius: "var(--radius-sharp)",
                          border: active
                            ? "1px solid var(--color-accent)"
                            : "1px solid var(--color-border-strong)",
                          backgroundColor: active
                            ? "var(--color-surface-elevated)"
                            : "transparent",
                          color: "var(--color-text)",
                        }}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setBookedState({ city, slotIdx: selectedSlotIdx })}
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium transition-colors"
                  style={{
                    borderRadius: "var(--radius-sharp)",
                    backgroundColor: isCurrentBooked
                      ? "var(--color-accent)"
                      : "var(--color-text)",
                    color: "var(--color-on-accent)",
                  }}
                >
                  {isCurrentBooked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  {isCurrentBooked ? t.appointmentConfirmed : t.appointmentBtn}
                </button>

                {isCurrentBooked && (
                  <span
                    className="text-xs ea-fade-panel"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {t.conciergeRefLabel}: MV-{city.slice(0, 2).toUpperCase()}-140{selectedSlotIdx + 1}
                  </span>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. Multi-Column Archival Colophon Footer */}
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
                className="text-sm font-medium mb-3"
                style={{
                  fontFamily: "var(--font-display)",
                  letterSpacing: "var(--tracking-caps)",
                }}
              >
                MAISON VERLAIR
              </div>
              <p
                className="text-xs max-w-sm"
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                }}
              >
                {t.colophonNote}
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.footerColumns.map((col, colIdx) => {
                const sectionAnchors =
                  colIdx === 0
                    ? ["#manifesto", "#craft", "#archive", "#patina"]
                    : colIdx === 1
                      ? ["#journal", "#journal", "#journal", "#archive"]
                      : ["#ateliers", "#ateliers", "#ateliers", "#ateliers"];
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
                            href={sectionAnchors[linkIdx] ?? "#spread"}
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
