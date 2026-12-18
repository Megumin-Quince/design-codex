"use client";

import { useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Layers,
  Package,
  Plus,
  Quote,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { Reveal, useHeroIntro, useScrollProgress } from "../_shared/motion";
import {
  NEO_BRUTALIST_COPY,
  type CatalogCategory,
  type DropProductId,
  type LicenseTierId,
  type VolumePreset,
} from "./copy";

const VOLUME_PRESETS: VolumePreset[] = [25, 100, 500, 2000];
const FEE_BENCHMARKS = [2500, 10000, 50000] as const;

function renderDropArtwork(id: string, accent: "yellow" | "mint" | "coral") {
  const fill =
    accent === "yellow"
      ? "#FFD43B"
      : accent === "mint"
        ? "#2EE59D"
        : "#FF6B6B";

  if (id === "icons" || id === "brutal-type") {
    return (
      <svg
        viewBox="0 0 180 76"
        className="w-full h-16"
        aria-hidden="true"
      >
        <rect x="4" y="6" width="52" height="64" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
        <rect x="14" y="16" width="32" height="14" fill={fill} stroke="#111111" strokeWidth="2" />
        <circle cx="30" cy="50" r="10" fill="#111111" />
        <rect x="66" y="6" width="110" height="64" rx="4" fill="#FFFDF7" stroke="#111111" strokeWidth="2.5" />
        <line x1="80" y1="24" x2="162" y2="24" stroke="#111111" strokeWidth="3" />
        <line x1="80" y1="38" x2="146" y2="38" stroke="#111111" strokeWidth="2.5" />
        <rect x="80" y="48" width="44" height="12" fill={fill} stroke="#111111" strokeWidth="2" />
      </svg>
    );
  }

  if (id === "synth" || id === "modular-drums") {
    return (
      <svg
        viewBox="0 0 180 76"
        className="w-full h-16"
        aria-hidden="true"
      >
        <rect x="4" y="6" width="172" height="64" rx="4" fill="#FFFDF7" stroke="#111111" strokeWidth="2.5" />
        {[22, 38, 54, 70, 86, 102, 118, 134, 150].map((x, idx) => {
          const heights = [18, 36, 48, 28, 50, 34, 42, 22, 38];
          const h = heights[idx] ?? 24;
          return (
            <rect
              key={x}
              x={x - 5}
              y={38 - h / 2}
              width="10"
              height={h}
              fill={idx % 2 === 0 ? fill : "#111111"}
              stroke="#111111"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 76"
      className="w-full h-16"
      aria-hidden="true"
    >
      <rect x="4" y="6" width="172" height="64" rx="4" fill="#FFFDF7" stroke="#111111" strokeWidth="2.5" />
      <polygon points="24,60 66,14 108,60" fill={fill} stroke="#111111" strokeWidth="2.5" />
      <circle cx="122" cy="38" r="22" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
      <circle cx="122" cy="38" r="9" fill="#111111" />
    </svg>
  );
}

export default function NeoBrutalistDemo({ lang = "en" }: { lang?: Locale }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroReady = useHeroIntro();
  const scrollProgress = useScrollProgress(pageRef);

  const [dropId, setDropId] = useState<DropProductId>("icons");
  const [tier, setTier] = useState<LicenseTierId>("indie");
  const [salesVolume, setSalesVolume] = useState<VolumePreset>(100);
  const [purchased, setPurchased] = useState(false);

  const [crateIds, setCrateIds] = useState<string[]>([]);
  const [crateBump, setCrateBump] = useState(0);
  const [crateOpen, setCrateOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState<CatalogCategory>("all");
  const [feeBenchmark, setFeeBenchmark] = useState<(typeof FEE_BENCHMARKS)[number]>(10000);
  const [activeQuoteId, setActiveQuoteId] = useState<string>("zurich");
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(["payouts"]);

  const t = pickLocalized(NEO_BRUTALIST_COPY, lang);

  const activeDrop = t.drops[dropId];
  const unitPrice = tier === "studio" ? activeDrop.studioPrice : activeDrop.indiePrice;
  const monthlyGross = unitPrice * salesVolume;
  const monthlyPayout = Math.round(monthlyGross * 0.95);
  const legacyMonthlyPayout = Math.round(monthlyGross * 0.7);
  const monthlyAdvantage = monthlyPayout - legacyMonthlyPayout;

  const maxPayoutReference = 120 * 2000 * 0.95;
  const gaugeWidthPct = Math.min(
    100,
    Math.max(14, Math.round(Math.sqrt(monthlyPayout / maxPayoutReference) * 100))
  );

  const filteredCatalog =
    activeCategory === "all"
      ? t.catalogItems
      : t.catalogItems.filter((item) => item.category === activeCategory);

  const crateItems = t.catalogItems.filter((item) => crateIds.includes(item.id));
  const crateSubtotal = crateItems.reduce((sum, item) => sum + item.price, 0);

  const legacyKeep = Math.round(feeBenchmark * 0.7);
  const legacyFee = feeBenchmark - legacyKeep;
  const kraftwerkKeep = Math.round(feeBenchmark * 0.95);
  const kraftwerkFee = feeBenchmark - kraftwerkKeep;
  const monthlyExtra = kraftwerkKeep - legacyKeep;
  const annualExtra = monthlyExtra * 12;

  const toggleCrateItem = (id: string) => {
    setCrateIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setCrateBump((n) => n + 1);
  };

  const handleSimulatorPurchase = () => {
    setPurchased(true);
    if (!crateIds.includes(dropId)) {
      setCrateIds((prev) => [...prev, dropId]);
    }
    setCrateBump((n) => n + 1);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const accentToColor = (accent: "yellow" | "mint" | "coral" | "white") => {
    if (accent === "yellow") return "var(--color-yellow)";
    if (accent === "mint") return "var(--color-mint)";
    if (accent === "coral") return "var(--color-coral)";
    return "var(--color-surface)";
  };

  return (
    <div
      ref={pageRef}
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        overflowX: "clip",
      }}
    >
      <style>{`
        .nb-press-btn {
          transition: transform var(--duration-snap) var(--ease-snap),
            box-shadow var(--duration-snap) var(--ease-snap),
            background-color var(--duration-snap) var(--ease-snap);
        }
        .nb-press-btn:hover {
          transform: translate(1px, 1px);
          box-shadow: 3px 3px 0 #111111;
        }
        .nb-press-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 2px 2px 0 #111111;
        }
        @keyframes nb-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes nb-crate-bounce {
          0% { transform: scale(1) translateY(0); }
          35% { transform: scale(1.24) translateY(-4px); }
          70% { transform: scale(0.95) translateY(1px); }
          100% { transform: scale(1) translateY(0); }
        }
        .nb-marquee-track {
          animation: nb-marquee 26s linear infinite;
        }
        .nb-crate-bounce {
          animation: nb-crate-bounce 380ms cubic-bezier(0.2, 0, 0, 1);
        }
        .nb-bar-transition {
          transition: width 320ms cubic-bezier(0.2, 0, 0, 1);
        }
        .nb-hero-enter {
          transition: opacity 420ms cubic-bezier(0.2, 0, 0, 1),
            transform 420ms cubic-bezier(0.2, 0, 0, 1);
        }
        @media (prefers-reduced-motion: reduce) {
          .nb-marquee-track,
          .nb-crate-bounce {
            animation: none !important;
          }
          .nb-press-btn,
          .nb-bar-transition,
          .nb-hero-enter {
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>

      {/* SECTION 1A: Exposed 2px Sticky Header + Crate Counter Badge */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          backgroundColor: "var(--color-bg)",
          borderBottom: "2px solid var(--color-border)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.25rem",
            height: "66px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <a
            href="#hero"
            className="inline-flex items-center gap-2 font-bold text-sm sm:text-base shrink-0"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}
          >
            <span
              className="inline-flex items-center justify-center w-7 h-7 shrink-0"
              style={{
                backgroundColor: "var(--color-yellow)",
                border: "2px solid var(--color-border)",
                borderRadius: "6px",
                boxShadow: "var(--shadow-hard-sm)",
              }}
              aria-hidden="true"
            >
              <Zap className="w-4 h-4" />
            </span>
            <span>KRAFTWERK SUPPLY</span>
          </a>

          <nav
            aria-label={t.navAriaLabel}
            className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider"
          >
            <a href="#simulator" className="hover:underline underline-offset-4">
              {t.navLinks[0]}
            </a>
            <a href="#catalog" className="hover:underline underline-offset-4">
              {t.navLinks[1]}
            </a>
            <a href="#bento" className="hover:underline underline-offset-4">
              {t.navLinks[2]}
            </a>
            <a href="#faq" className="hover:underline underline-offset-4">
              {t.navLinks[3]}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setCrateOpen((prev) => !prev)}
              aria-expanded={crateOpen}
              aria-label={t.crateToggleAria}
              className="nb-press-btn cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold"
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor:
                  crateIds.length > 0 ? "var(--color-mint)" : "var(--color-surface)",
                color: "#111111",
                border: "2px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
                boxShadow: "var(--shadow-hard-sm)",
                padding: "7px 10px",
              }}
            >
              <Package className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.crateLabel}</span>
              <span
                key={crateBump}
                className={crateBump > 0 ? "nb-crate-bounce inline-block font-bold" : "inline-block font-bold"}
              >
                [{crateIds.length}]
              </span>
            </button>

            <a
              href="#simulator"
              className="nb-press-btn text-xs font-bold"
              style={{
                fontFamily: "var(--font-display)",
                backgroundColor: "var(--color-yellow)",
                color: "var(--color-text)",
                border: "2px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
                boxShadow: "var(--shadow-hard)",
                padding: "8px 13px",
              }}
            >
              {t.navCta}
            </a>
          </div>
        </div>

        {/* Scroll-driven Brutalist Progress Strip */}
        <div
          aria-hidden="true"
          style={{
            height: "4px",
            width: "100%",
            backgroundColor: "var(--color-surface-cream)",
            borderTop: "2px solid var(--color-border)",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.round(scrollProgress * 100)}%`,
              backgroundColor: "var(--color-mint)",
            }}
          />
        </div>

        {/* Collapsible Exposed Crate Drawer */}
        {crateOpen && (
          <div
            style={{
              borderTop: "2px solid var(--color-border)",
              backgroundColor: "var(--color-surface)",
            }}
          >
            <div
              style={{
                maxWidth: "var(--container-max)",
                margin: "0 auto",
                padding: "1rem 1.25rem",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {t.crateDrawerTitle} ({crateItems.length})
                </span>
                {crateItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setCrateIds([]);
                      setPurchased(false);
                      setCrateBump((n) => n + 1);
                    }}
                    className="nb-press-btn cursor-pointer inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      backgroundColor: "var(--color-coral)",
                      color: "#111111",
                      border: "2px solid var(--color-border)",
                      borderRadius: "6px",
                      boxShadow: "var(--shadow-hard-sm)",
                    }}
                  >
                    <Trash2 className="w-3 h-3" aria-hidden="true" />
                    {t.crateClearCta}
                  </button>
                )}
              </div>

              {crateItems.length === 0 ? (
                <p className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>
                  {t.crateEmpty}
                </p>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {crateItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleCrateItem(item.id)}
                        className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold"
                        style={{
                          backgroundColor: accentToColor(item.accent),
                          color: "#111111",
                          border: "2px solid var(--color-border)",
                          borderRadius: "var(--radius-button)",
                          boxShadow: "var(--shadow-hard-sm)",
                        }}
                      >
                        <span>{item.name}</span>
                        <span style={{ fontFamily: "var(--font-mono)" }}>${item.price}</span>
                        <span aria-hidden="true">×</span>
                      </button>
                    ))}
                  </div>
                  <div
                    className="px-3.5 py-2 text-xs font-bold shrink-0"
                    style={{
                      fontFamily: "var(--font-mono)",
                      backgroundColor: "var(--color-mint)",
                      border: "2px solid var(--color-border)",
                      borderRadius: "var(--radius-button)",
                    }}
                  >
                    {t.crateTotalLabel}: ${crateSubtotal}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1B: Infinite Brutalist Sticker Ticker Band */}
      <div
        aria-hidden="true"
        style={{
          backgroundColor: "var(--color-yellow)",
          borderBottom: "2px solid var(--color-border)",
          overflow: "clip",
          padding: "0.7rem 0",
        }}
      >
        <div
          className="nb-marquee-track flex items-center gap-6 whitespace-nowrap"
          style={{ width: "max-content", fontFamily: "var(--font-mono)" }}
        >
          {[...t.tickerItems, ...t.tickerItems].map((label, idx) => {
            const pillBg =
              idx % 3 === 0
                ? "#FFFFFF"
                : idx % 3 === 1
                  ? "var(--color-mint)"
                  : "var(--color-coral)";
            return (
              <span key={`${label}-${idx}`} className="inline-flex items-center gap-5">
                <span
                  className="px-3 py-1 text-xs font-bold tracking-wider"
                  style={{
                    backgroundColor: pillBg,
                    color: "#111111",
                    border: "2px solid var(--color-border)",
                    borderRadius: "var(--radius-pill)",
                    boxShadow: "var(--shadow-hard-sm)",
                  }}
                >
                  {label}
                </span>
                <span className="text-sm font-bold" style={{ color: "#111111" }}>
                  {"//"}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Asymmetric Poster Hero + Upgraded Creator Revenue Simulator */}
      <section
        id="hero"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(2.5rem, 5vw, 4.25rem) 1.25rem",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Poster Copy */}
          <div
            className="lg:col-span-6 nb-hero-enter"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
            }}
          >
            <span
              className="inline-block px-3.5 py-1.5 text-xs font-bold mb-5"
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor: "var(--color-mint)",
                color: "#111111",
                border: "2px solid var(--color-border)",
                borderRadius: "var(--radius-pill)",
                boxShadow: "var(--shadow-hard-sm)",
              }}
            >
              {t.sticker}
            </span>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-hero)",
                fontWeight: 700,
                letterSpacing: "var(--tracking-poster)",
                lineHeight: "var(--leading-display)",
                marginBottom: "1.25rem",
              }}
            >
              {t.headline}
            </h1>

            <p
              className="mb-7"
              style={{
                fontSize: "var(--text-body-lg)",
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
                maxWidth: "48ch",
              }}
            >
              {t.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-7">
              <a
                href="#simulator"
                className="nb-press-btn inline-flex items-center gap-2 text-sm font-bold"
                style={{
                  fontFamily: "var(--font-display)",
                  backgroundColor: "var(--color-yellow)",
                  color: "var(--color-text)",
                  border: "2px solid var(--color-border)",
                  borderRadius: "var(--radius-button)",
                  boxShadow: "var(--shadow-hard)",
                  padding: "12px 20px",
                }}
              >
                {t.primaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#catalog"
                className="nb-press-btn inline-flex items-center gap-2 text-sm font-bold"
                style={{
                  fontFamily: "var(--font-display)",
                  backgroundColor: "var(--color-surface)",
                  color: "var(--color-text)",
                  border: "2px solid var(--color-border)",
                  borderRadius: "var(--radius-button)",
                  boxShadow: "var(--shadow-hard)",
                  padding: "12px 20px",
                }}
              >
                {t.secondaryCta}
              </a>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {t.heroStamps.map((stamp, idx) => (
                <span
                  key={stamp}
                  className="px-3 py-1 text-[11px] font-bold"
                  style={{
                    fontFamily: "var(--font-mono)",
                    backgroundColor:
                      idx === 0
                        ? "var(--color-surface)"
                        : idx === 1
                          ? "var(--color-surface-cream)"
                          : "var(--color-coral)",
                    color: "#111111",
                    border: "2px solid var(--color-border)",
                    borderRadius: "6px",
                  }}
                >
                  {stamp}
                </span>
              ))}
            </div>
          </div>

          {/* Right Upgraded Revenue Simulator */}
          <div
            id="simulator"
            className="lg:col-span-6 p-5 sm:p-6 nb-hero-enter"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "2px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
              boxShadow: "var(--shadow-hard-lg)",
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
              transitionDelay: "90ms",
            }}
          >
            <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b-2 border-[#111111]">
              <span
                className="text-xs font-bold tracking-wider"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {t.simTitle}
              </span>
              <span
                className="px-2 py-0.5 text-[11px] font-bold"
                style={{
                  fontFamily: "var(--font-mono)",
                  backgroundColor: "var(--color-yellow)",
                  color: "#111111",
                  border: "2px solid var(--color-border)",
                  borderRadius: "6px",
                }}
              >
                {activeDrop.tag}
              </span>
            </div>

            {/* 1. Digital Drop Selector */}
            <div className="mb-4">
              <div
                className="text-[11px] font-bold mb-2"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {t.dropLabel}
              </div>
              <div className="space-y-2" role="group" aria-label={t.dropLabel}>
                {(["icons", "synth", "zine"] as DropProductId[]).map((id) => {
                  const item = t.drops[id];
                  const active = dropId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setDropId(id);
                        setPurchased(false);
                      }}
                      aria-pressed={active}
                      className="w-full text-left cursor-pointer px-3.5 py-2.5 flex items-center justify-between gap-3 transition-transform"
                      style={{
                        backgroundColor: active
                          ? "var(--color-yellow)"
                          : "var(--color-surface-cream)",
                        color: "#111111",
                        border: "2px solid var(--color-border)",
                        borderRadius: "var(--radius-button)",
                        boxShadow: active ? "var(--shadow-hard-sm)" : "none",
                      }}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate">{item.name}</div>
                        <div className="text-[11px] font-medium opacity-85 truncate">
                          {item.assets}
                        </div>
                      </div>
                      <span
                        className="text-xs font-bold shrink-0"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        ${tier === "studio" ? item.studioPrice : item.indiePrice}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. License Tier Toggle */}
            <div className="mb-4">
              <div
                className="text-[11px] font-bold mb-2"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {t.tierLabel}
              </div>
              <div className="grid grid-cols-2 gap-2.5" role="group" aria-label={t.tierLabel}>
                {(["indie", "studio"] as LicenseTierId[]).map((tierId) => {
                  const active = tier === tierId;
                  return (
                    <button
                      key={tierId}
                      type="button"
                      onClick={() => {
                        setTier(tierId);
                        setPurchased(false);
                      }}
                      aria-pressed={active}
                      className="cursor-pointer py-2 px-3 text-xs font-bold"
                      style={{
                        borderRadius: "var(--radius-button)",
                        border: "2px solid var(--color-border)",
                        backgroundColor: active ? "#111111" : "var(--color-surface)",
                        color: active ? "#FFFDF7" : "#111111",
                      }}
                    >
                      {t.tiers[tierId]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Monthly Sales Volume Presets */}
            <div className="mb-4">
              <div
                className="text-[11px] font-bold mb-2"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {t.volumeLabel}
              </div>
              <div className="grid grid-cols-4 gap-2" role="group" aria-label={t.volumeLabel}>
                {VOLUME_PRESETS.map((vol) => {
                  const active = salesVolume === vol;
                  return (
                    <button
                      key={vol}
                      type="button"
                      onClick={() => setSalesVolume(vol)}
                      aria-pressed={active}
                      className="nb-press-btn cursor-pointer py-2 px-1.5 text-center"
                      style={{
                        fontFamily: "var(--font-mono)",
                        borderRadius: "var(--radius-button)",
                        border: "2px solid var(--color-border)",
                        backgroundColor: active
                          ? "var(--color-mint)"
                          : "var(--color-surface-cream)",
                        color: "#111111",
                        boxShadow: active ? "var(--shadow-hard-sm)" : "none",
                      }}
                    >
                      <div className="text-xs sm:text-sm font-bold leading-tight">
                        {vol.toLocaleString()}
                      </div>
                      <div className="text-[10px] font-semibold opacity-80">
                        {t.volumeUnit}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Payout Box + Animated Mint/Yellow Bar Gauge */}
            <div
              className="p-4 mb-4"
              style={{
                backgroundColor: "var(--color-mint)",
                border: "2px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
              }}
            >
              <div className="grid grid-cols-3 gap-2 pb-3 mb-3 border-b-2 border-[#111111]">
                <div>
                  <div
                    className="text-[10px] font-bold"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {t.unitPriceLabel}
                  </div>
                  <div
                    className="text-base sm:text-lg font-bold"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    ${unitPrice}
                  </div>
                </div>
                <div>
                  <div
                    className="text-[10px] font-bold"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {t.grossLabel}
                  </div>
                  <div
                    className="text-base sm:text-lg font-bold"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    ${monthlyGross.toLocaleString()}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className="text-[10px] font-bold"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {t.payoutLabel}
                  </div>
                  <div
                    className="text-lg sm:text-2xl font-bold"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    ${monthlyPayout.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Animated Mint/Yellow Payout Bar Gauge */}
              <div className="mb-2.5">
                <div
                  className="w-full h-7 flex overflow-hidden"
                  style={{
                    backgroundColor: "#111111",
                    border: "2px solid #111111",
                    borderRadius: "6px",
                  }}
                >
                  <div
                    className="nb-bar-transition h-full flex items-center overflow-hidden"
                    style={{
                      width: `${gaugeWidthPct}%`,
                      backgroundColor: "var(--color-yellow)",
                      borderRight: gaugeWidthPct < 100 ? "2px solid #111111" : "none",
                    }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: "92%",
                        backgroundColor: "var(--color-mint)",
                        borderRight: "2px solid #111111",
                      }}
                    />
                    <div
                      className="h-full"
                      style={{
                        width: "8%",
                        backgroundColor: "var(--color-yellow)",
                      }}
                    />
                  </div>
                </div>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                <span>
                  {t.payoutGaugeKraftwerk} · {t.payoutGaugeFee}
                </span>
                <span
                  className="px-2 py-0.5"
                  style={{
                    backgroundColor: "var(--color-yellow)",
                    border: "2px solid #111111",
                    borderRadius: "4px",
                  }}
                >
                  {t.payoutVsLegacyPrefix} +${monthlyAdvantage.toLocaleString()}
                  {t.perMonthSuffix}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSimulatorPurchase}
              className="nb-press-btn w-full cursor-pointer py-3 text-xs font-bold inline-flex items-center justify-center gap-2"
              style={{
                fontFamily: "var(--font-display)",
                backgroundColor: purchased
                  ? "var(--color-coral)"
                  : "var(--color-yellow)",
                color: "#111111",
                border: "2px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
                boxShadow: "var(--shadow-hard)",
              }}
            >
              {purchased && <Check className="w-4 h-4" aria-hidden="true" />}
              {purchased ? t.purchasedCta : t.buyDropCta}
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: Interactive Filterable Digital Drop Shelf */}
      <section
        id="catalog"
        style={{
          borderTop: "2px solid var(--color-border)",
          backgroundColor: "var(--color-surface-cream)",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
              <div className="max-w-2xl">
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-2"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {t.catalogEyebrow}
                </p>
                <h2
                  className="mb-2.5"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-section)",
                    fontWeight: 700,
                    letterSpacing: "var(--tracking-poster)",
                    lineHeight: 1.05,
                  }}
                >
                  {t.catalogTitle}
                </h2>
                <p
                  className="text-sm sm:text-base font-medium"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {t.catalogSubtitle}
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t.catalogEyebrow}
              >
                {(["all", "design", "audio", "shaders"] as CatalogCategory[]).map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      aria-pressed={active}
                      className="nb-press-btn cursor-pointer px-4 py-2 text-xs font-bold"
                      style={{
                        fontFamily: "var(--font-display)",
                        backgroundColor: active ? "#111111" : "#FFFFFF",
                        color: active ? "#FFD43B" : "#111111",
                        border: "2px solid var(--color-border)",
                        borderRadius: "var(--radius-button)",
                        boxShadow: active ? "var(--shadow-hard-sm)" : "var(--shadow-hard)",
                      }}
                    >
                      {t.categories[cat]}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCatalog.map((item, idx) => {
              const inCrate = crateIds.includes(item.id);
              return (
                <Reveal key={item.id} delay={idx * 55}>
                  <article
                    className="h-full flex flex-col justify-between overflow-hidden"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      border: "2px solid var(--color-border)",
                      borderRadius: "var(--radius-card)",
                      boxShadow: "var(--shadow-hard)",
                    }}
                  >
                    <div>
                      <div
                        className="p-4 border-b-2 border-[#111111]"
                        style={{ backgroundColor: accentToColor(item.accent) }}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className="px-2.5 py-0.5 text-[10px] font-bold"
                            style={{
                              fontFamily: "var(--font-mono)",
                              backgroundColor: "#FFFFFF",
                              color: "#111111",
                              border: "2px solid #111111",
                              borderRadius: "var(--radius-pill)",
                            }}
                          >
                            {item.formatTag}
                          </span>
                          <span
                            className="text-[11px] font-bold"
                            style={{ fontFamily: "var(--font-mono)", color: "#111111" }}
                          >
                            {item.salesBadge}
                          </span>
                        </div>
                        {renderDropArtwork(item.id, item.accent)}
                      </div>

                      <div className="p-5">
                        <h3
                          className="text-lg font-bold mb-1.5"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {item.name}
                        </h3>
                        <p
                          className="text-sm font-medium leading-relaxed"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          {item.specs}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                      <span
                        className="text-2xl font-bold"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        ${item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleCrateItem(item.id)}
                        aria-pressed={inCrate}
                        className="nb-press-btn cursor-pointer px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                        style={{
                          fontFamily: "var(--font-display)",
                          backgroundColor: inCrate
                            ? "var(--color-mint)"
                            : "var(--color-yellow)",
                          color: "#111111",
                          border: "2px solid var(--color-border)",
                          borderRadius: "var(--radius-button)",
                          boxShadow: "var(--shadow-hard-sm)",
                        }}
                      >
                        {inCrate ? t.inCrate : t.addToCrate}
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: 4-Card Color-Blocked Swiss Poster Bento Grid */}
      <section
        id="bento"
        style={{
          borderTop: "2px solid var(--color-border)",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <Reveal>
          <p
            className="text-xs font-bold uppercase tracking-wider mb-2"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {t.bentoEyebrow}
          </p>
          <h2
            className="mb-8 max-w-2xl"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-section)",
              fontWeight: 700,
              letterSpacing: "var(--tracking-poster)",
              lineHeight: 1.05,
            }}
          >
            {t.bentoTitle}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {t.cards.map((card, idx) => {
            const spanClass =
              idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
            const Icon =
              idx === 0
                ? Layers
                : idx === 1
                  ? Zap
                  : idx === 2
                    ? Sparkles
                    : Check;
            return (
              <Reveal key={card.badge} delay={idx * 70} className={spanClass}>
                <article
                  className="h-full p-6 sm:p-7 flex flex-col justify-between gap-7"
                  style={{
                    backgroundColor: accentToColor(card.bg),
                    color: "#111111",
                    border: "2px solid var(--color-border)",
                    borderRadius: "var(--radius-card)",
                    boxShadow: "var(--shadow-hard)",
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="px-2.5 py-0.5 text-[10px] font-bold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "#FFFFFF",
                        color: "#111111",
                        border: "2px solid var(--color-border)",
                        borderRadius: "var(--radius-pill)",
                      }}
                    >
                      {card.badge}
                    </span>
                    <span
                      className="w-8 h-8 inline-flex items-center justify-center"
                      style={{
                        backgroundColor: "#FFFFFF",
                        border: "2px solid #111111",
                        borderRadius: "6px",
                      }}
                      aria-hidden="true"
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <div>
                    <p
                      className="text-3xl sm:text-4xl font-bold mb-2"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {card.stat}
                    </p>
                    <h3
                      className="text-xl font-bold mb-2"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {card.title}
                    </h3>
                    <p className="text-sm font-medium leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Interactive Platform Fee Comparison */}
      <section
        id="fees"
        style={{
          borderTop: "2px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-2"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {t.feeEyebrow}
                </p>
                <h2
                  className="mb-2.5"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-section)",
                    fontWeight: 700,
                    letterSpacing: "var(--tracking-poster)",
                    lineHeight: 1.05,
                  }}
                >
                  {t.feeTitle}
                </h2>
                <p
                  className="text-sm sm:text-base font-medium"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {t.feeSubtitle}
                </p>
              </div>

              <div>
                <div
                  className="text-[11px] font-bold mb-2"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {t.feePresetLabel}
                </div>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label={t.feePresetLabel}
                >
                  {FEE_BENCHMARKS.map((amount) => {
                    const active = feeBenchmark === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setFeeBenchmark(amount)}
                        aria-pressed={active}
                        className="nb-press-btn cursor-pointer px-3.5 py-2 text-xs font-bold"
                        style={{
                          fontFamily: "var(--font-mono)",
                          backgroundColor: active
                            ? "var(--color-yellow)"
                            : "var(--color-surface-cream)",
                          color: "#111111",
                          border: "2px solid var(--color-border)",
                          borderRadius: "var(--radius-button)",
                          boxShadow: active
                            ? "var(--shadow-hard-sm)"
                            : "var(--shadow-hard)",
                        }}
                      >
                        ${amount.toLocaleString()}
                        {t.perMonthSuffix}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div
                className="lg:col-span-8 p-6 space-y-6"
                style={{
                  backgroundColor: "var(--color-bg)",
                  border: "2px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                  boxShadow: "var(--shadow-hard)",
                }}
              >
                {/* Legacy 30% Bar */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span
                      className="text-sm font-bold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {t.feeLegacyTitle}
                    </span>
                    <span
                      className="text-xs font-bold"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {t.feeKeepLabel}: ${legacyKeep.toLocaleString()} · {t.feeCutLabel}: $
                      {legacyFee.toLocaleString()}
                    </span>
                  </div>
                  <div
                    className="w-full h-11 flex overflow-hidden"
                    style={{
                      border: "2px solid #111111",
                      borderRadius: "8px",
                    }}
                  >
                    <div
                      className="nb-bar-transition h-full flex items-center px-3 text-xs font-bold"
                      style={{
                        width: "70%",
                        backgroundColor: "var(--color-surface-cream)",
                        borderRight: "2px solid #111111",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      70% (${legacyKeep.toLocaleString()})
                    </div>
                    <div
                      className="nb-bar-transition h-full flex items-center justify-center px-2 text-xs font-bold"
                      style={{
                        width: "30%",
                        backgroundColor: "var(--color-coral)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      -30%
                    </div>
                  </div>
                </div>

                {/* Kraftwerk 5% Bar */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span
                      className="text-sm font-bold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {t.feeKraftwerkTitle}
                    </span>
                    <span
                      className="text-xs font-bold"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {t.feeKeepLabel}: ${kraftwerkKeep.toLocaleString()} · {t.feeCutLabel}: $
                      {kraftwerkFee.toLocaleString()}
                    </span>
                  </div>
                  <div
                    className="w-full h-11 flex overflow-hidden"
                    style={{
                      border: "2px solid #111111",
                      borderRadius: "8px",
                    }}
                  >
                    <div
                      className="nb-bar-transition h-full flex items-center px-3 text-xs font-bold"
                      style={{
                        width: "95%",
                        backgroundColor: "var(--color-mint)",
                        borderRight: "2px solid #111111",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      95% (${kraftwerkKeep.toLocaleString()})
                    </div>
                    <div
                      className="nb-bar-transition h-full flex items-center justify-center text-[10px] font-bold"
                      style={{
                        width: "5%",
                        backgroundColor: "var(--color-yellow)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      5%
                    </div>
                  </div>
                </div>
              </div>

              {/* Monthly + Annual Creator Savings Callout */}
              <div
                className="lg:col-span-4 p-6 flex flex-col justify-between gap-5"
                style={{
                  backgroundColor: "var(--color-yellow)",
                  color: "#111111",
                  border: "2px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                  boxShadow: "var(--shadow-hard)",
                }}
              >
                <div>
                  <span
                    className="inline-block px-2.5 py-0.5 text-[10px] font-bold mb-4"
                    style={{
                      fontFamily: "var(--font-mono)",
                      backgroundColor: "#FFFFFF",
                      border: "2px solid #111111",
                      borderRadius: "var(--radius-pill)",
                    }}
                  >
                    {t.feeSavingsTitle}
                  </span>
                  <div
                    className="text-4xl font-bold tracking-tight"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    +${monthlyExtra.toLocaleString()}
                    <span className="text-base font-bold">{t.perMonthSuffix}</span>
                  </div>
                </div>

                <div className="pt-4 border-t-2 border-[#111111]">
                  <div
                    className="text-xs font-bold mb-1"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {t.feeAnnualLabel}
                  </div>
                  <div
                    className="text-2xl font-bold"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    +${annualExtra.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: Interactive Creator Quote Cards + Brutalist Stacked Drawer FAQ */}
      <section
        id="quotes"
        style={{
          borderTop: "2px solid var(--color-border)",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <Reveal>
          <p
            className="text-xs font-bold uppercase tracking-wider mb-2"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {t.quotesEyebrow}
          </p>
          <h2
            className="mb-8 max-w-2xl"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-section)",
              fontWeight: 700,
              letterSpacing: "var(--tracking-poster)",
              lineHeight: 1.05,
            }}
          >
            {t.quotesTitle}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {t.quotes.map((item, idx) => {
            const active = activeQuoteId === item.id;
            return (
              <Reveal key={item.id} delay={idx * 70}>
                <button
                  type="button"
                  onClick={() => setActiveQuoteId(item.id)}
                  aria-pressed={active}
                  className="nb-press-btn w-full h-full text-left cursor-pointer p-6 flex flex-col justify-between gap-6"
                  style={{
                    backgroundColor: active
                      ? accentToColor(item.bg)
                      : "var(--color-surface)",
                    color: "#111111",
                    border: "2px solid var(--color-border)",
                    borderRadius: "var(--radius-card)",
                    boxShadow: active
                      ? "var(--shadow-hard-lg)"
                      : "var(--shadow-hard)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="px-2.5 py-0.5 text-[10px] font-bold"
                        style={{
                          fontFamily: "var(--font-mono)",
                          backgroundColor: "#FFFFFF",
                          border: "2px solid #111111",
                          borderRadius: "var(--radius-pill)",
                        }}
                      >
                        {item.metric}
                      </span>
                      <Quote className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-sm sm:text-base font-bold leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="pt-3.5 border-t-2 border-[#111111] flex items-center justify-between gap-2 text-xs">
                    <div>
                      <div
                        className="font-bold"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {item.handle}
                      </div>
                      <div className="font-medium opacity-80">{item.role}</div>
                    </div>
                    <span
                      className="font-bold"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {item.city}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Stacked Drawer FAQ */}
        <div id="faq">
          <Reveal>
            <div className="mb-6">
              <p
                className="text-xs font-bold uppercase tracking-wider mb-2"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {t.faqEyebrow}
              </p>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.5rem, 2.8vw, 2.15rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                }}
              >
                {t.faqTitle}
              </h3>
            </div>
          </Reveal>

          <div className="space-y-3">
            {t.faqs.map((faq) => {
              const isOpen = openFaqIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  style={{
                    backgroundColor: isOpen
                      ? "var(--color-surface)"
                      : "var(--color-surface-cream)",
                    border: "2px solid var(--color-border)",
                    borderRadius: "var(--radius-card)",
                    boxShadow: isOpen
                      ? "var(--shadow-hard)"
                      : "var(--shadow-hard-sm)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left cursor-pointer px-5 py-4 flex items-center justify-between gap-4"
                  >
                    <span
                      className="text-base sm:text-lg font-bold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {faq.q}
                    </span>
                    <span
                      className="w-8 h-8 shrink-0 inline-flex items-center justify-center transition-transform"
                      style={{
                        backgroundColor: isOpen
                          ? "var(--color-yellow)"
                          : "#FFFFFF",
                        border: "2px solid #111111",
                        borderRadius: "6px",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                      aria-hidden="true"
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t-2 border-[#111111]">
                      <p
                        className="text-sm sm:text-base font-medium leading-relaxed"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: Sunburst Yellow Full-Width Launch Strip */}
      <section
        style={{
          backgroundColor: "var(--color-yellow)",
          borderTop: "2px solid var(--color-border)",
          borderBottom: "2px solid var(--color-border)",
          padding: "clamp(3rem, 6vw, 4.5rem) 1.25rem",
        }}
      >
        <div
          style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl">
            <span
              className="inline-block px-3 py-1 text-[11px] font-bold mb-4"
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor: "#FFFFFF",
                color: "#111111",
                border: "2px solid #111111",
                borderRadius: "var(--radius-pill)",
                boxShadow: "var(--shadow-hard-sm)",
              }}
            >
              {t.closingSticker}
            </span>
            <h2
              className="mb-3"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.75rem, 3.6vw, 2.85rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.04,
                color: "#111111",
              }}
            >
              {t.closingTitle}
            </h2>
            <p className="text-base font-semibold" style={{ color: "#111111" }}>
              {t.closingDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href="#simulator"
              className="nb-press-btn text-sm font-bold"
              style={{
                fontFamily: "var(--font-display)",
                backgroundColor: "#111111",
                color: "#FFD43B",
                border: "2px solid #111111",
                borderRadius: "var(--radius-button)",
                boxShadow: "4px 4px 0 #FFFFFF",
                padding: "13px 22px",
              }}
            >
              {t.closingCta}
            </a>
            <a
              href="#catalog"
              className="nb-press-btn text-sm font-bold"
              style={{
                fontFamily: "var(--font-display)",
                backgroundColor: "#FFFFFF",
                color: "#111111",
                border: "2px solid #111111",
                borderRadius: "var(--radius-button)",
                boxShadow: "var(--shadow-hard)",
                padding: "13px 20px",
              }}
            >
              {t.closingSecondaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 8: Multi-Column Exposed-Grid Brutalist Footer */}
      <footer style={{ backgroundColor: "var(--color-bg)" }}>
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "3rem 1.25rem 2rem",
          }}
        >
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12"
            style={{
              border: "2px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
              backgroundColor: "var(--color-surface)",
              boxShadow: "var(--shadow-hard)",
              overflow: "hidden",
            }}
          >
            <div className="sm:col-span-2 lg:col-span-5 p-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[#111111]">
              <div
                className="inline-flex items-center gap-2 font-bold text-base mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span
                  className="inline-flex items-center justify-center w-6 h-6"
                  style={{
                    backgroundColor: "var(--color-yellow)",
                    border: "2px solid #111111",
                    borderRadius: "4px",
                  }}
                  aria-hidden="true"
                >
                  <Zap className="w-3.5 h-3.5" />
                </span>
                KRAFTWERK SUPPLY
              </div>
              <p
                className="text-sm font-medium leading-relaxed mb-4"
                style={{ color: "var(--color-text-muted)" }}
              >
                {t.footerDesc}
              </p>
              <span
                className="inline-block px-2.5 py-1 text-[10px] font-bold"
                style={{
                  fontFamily: "var(--font-mono)",
                  backgroundColor: "var(--color-mint)",
                  color: "#111111",
                  border: "2px solid #111111",
                  borderRadius: "4px",
                }}
              >
                {t.footerContrastTag}
              </span>
            </div>

            {t.footerColumns.map((col, idx) => {
              const colClass =
                idx === 0
                  ? "lg:col-span-2 p-6 border-b-2 sm:border-r-2 lg:border-b-0 border-[#111111]"
                  : idx === 1
                    ? "lg:col-span-2 p-6 border-b-2 lg:border-r-2 lg:border-b-0 border-[#111111]"
                    : "sm:col-span-2 lg:col-span-3 p-6";
              return (
                <div key={col.heading} className={colClass}>
                  <h3
                    className="text-xs font-bold uppercase tracking-wider mb-3"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {col.heading}
                  </h3>
                  <ul className="space-y-2 text-sm font-semibold">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="hover:underline underline-offset-4"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div
            className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold"
            style={{ color: "var(--color-text-muted)" }}
          >
            <span>{t.footerBottom}</span>
            <span style={{ fontFamily: "var(--font-mono)", color: "#111111" }}>
              KRAFTWERK · 2PX SYSTEM
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
