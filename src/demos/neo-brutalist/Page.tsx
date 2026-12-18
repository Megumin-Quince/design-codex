"use client";

import { useState } from "react";
import { ArrowRight, Check, Layers, Sparkles, Zap } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  NEO_BRUTALIST_COPY,
  type DropProductId,
  type LicenseTierId,
} from "./copy";

export default function NeoBrutalistDemo({ lang = "en" }: { lang?: Locale }) {
  const [dropId, setDropId] = useState<DropProductId>("icons");
  const [tier, setTier] = useState<LicenseTierId>("indie");
  const [purchased, setPurchased] = useState(false);

  const t = pickLocalized(NEO_BRUTALIST_COPY, lang);
  const activeDrop = t.drops[dropId];
  const grossPrice =
    tier === "studio" ? activeDrop.studioPrice : activeDrop.indiePrice;
  const payoutPrice = (grossPrice * 0.95).toFixed(2);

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
        .nb-press-btn {
          transition: transform var(--duration-snap) var(--ease-snap),
            box-shadow var(--duration-snap) var(--ease-snap);
        }
        .nb-press-btn:hover {
          transform: translate(1px, 1px);
          box-shadow: 3px 3px 0 #111111;
        }
        .nb-press-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 2px 2px 0 #111111;
        }
      `}</style>

      {/* Exposed 2px Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          backgroundColor: "var(--color-bg)",
          borderBottom: "2px solid var(--color-border)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.25rem",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            className="inline-flex items-center gap-2 font-bold text-base"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span
              className="inline-flex items-center justify-center w-6 h-6"
              style={{
                backgroundColor: "var(--color-yellow)",
                border: "2px solid var(--color-border)",
                borderRadius: "4px",
              }}
              aria-hidden="true"
            >
              <Zap className="w-3.5 h-3.5" />
            </span>
            KRAFTWERK
          </span>

          <nav
            aria-label="Store navigation"
            className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider"
          >
            <a href="#drops" className="hover:underline underline-offset-4">
              {t.navLinks[0]}
            </a>
            <a href="#simulator" className="hover:underline underline-offset-4">
              {t.navLinks[1]}
            </a>
            <a href="#manifesto" className="hover:underline underline-offset-4">
              {t.navLinks[2]}
            </a>
          </nav>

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
              padding: "8px 14px",
            }}
          >
            {t.navCta}
          </a>
        </div>
      </header>

      {/* Asymmetric Poster Hero + Interactive Drop & Payout Simulator */}
      <section
        id="drops"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(2.5rem, 5vw, 4.5rem) 1.25rem",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Hero Statement */}
          <div className="lg:col-span-6">
            <span
              className="inline-block px-3 py-1 text-xs font-bold mb-5"
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor: "var(--color-mint)",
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

            <div className="flex flex-wrap items-center gap-3.5">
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
                href="#manifesto"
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
          </div>

          {/* Right Interactive Brutalist Payout Simulator */}
          <div
            id="simulator"
            className="lg:col-span-6 p-5 sm:p-6"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "2px solid var(--color-border)",
              borderRadius: "var(--radius-card)",
              boxShadow: "var(--shadow-hard-lg)",
            }}
          >
            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b-2 border-[#111111]">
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
                  border: "2px solid var(--color-border)",
                  borderRadius: "6px",
                }}
              >
                {activeDrop.tag}
              </span>
            </div>

            {/* Drop Selector */}
            <div className="mb-5">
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
                        border: "2px solid var(--color-border)",
                        borderRadius: "var(--radius-button)",
                        boxShadow: active ? "var(--shadow-hard-sm)" : "none",
                      }}
                    >
                      <div>
                        <div className="text-sm font-bold">{item.name}</div>
                        <div className="text-[11px] font-medium opacity-80">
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

            {/* License Tier Toggle */}
            <div className="mb-5">
              <div
                className="text-[11px] font-bold mb-2"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {t.tierLabel}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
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
                        backgroundColor: active
                          ? "#111111"
                          : "var(--color-surface)",
                        color: active ? "#FFFDF7" : "#111111",
                      }}
                    >
                      {t.tiers[tierId]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Signal Mint Receipt Box */}
            <div
              className="p-4 mb-4 flex items-center justify-between gap-4"
              style={{
                backgroundColor: "var(--color-mint)",
                border: "2px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
              }}
            >
              <div>
                <div
                  className="text-[10px] font-bold"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {t.grossLabel}
                </div>
                <div
                  className="text-xl font-bold"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  ${grossPrice}.00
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
                  className="text-2xl font-bold"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  ${payoutPrice}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPurchased((prev) => !prev)}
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

      {/* Color-Blocked Poster Bento Grid */}
      <section
        id="manifesto"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <h2
          className="mb-8 max-w-xl"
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.cards.map((card, idx) => {
            const bg =
              card.bg === "yellow"
                ? "var(--color-yellow)"
                : card.bg === "mint"
                  ? "var(--color-mint)"
                  : "var(--color-surface)";
            const Icon = idx === 0 ? Layers : idx === 1 ? Zap : Sparkles;
            return (
              <article
                key={card.badge}
                className="p-6 flex flex-col justify-between gap-6"
                style={{
                  backgroundColor: bg,
                  border: "2px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                  boxShadow: "var(--shadow-hard)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="px-2.5 py-0.5 text-[10px] font-bold"
                    style={{
                      fontFamily: "var(--font-mono)",
                      backgroundColor: "#FFFFFF",
                      border: "2px solid var(--color-border)",
                      borderRadius: "var(--radius-pill)",
                    }}
                  >
                    {card.badge}
                  </span>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>

                <div>
                  <p
                    className="text-3xl font-bold mb-2"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {card.stat}
                  </p>
                  <h3
                    className="text-lg font-bold mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed opacity-90">
                    {card.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bold Closing Strip */}
      <section
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "0 1.25rem 4rem",
        }}
      >
        <div
          className="p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{
            backgroundColor: "var(--color-yellow)",
            border: "2px solid var(--color-border)",
            borderRadius: "var(--radius-card)",
            boxShadow: "var(--shadow-hard-lg)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 3.2vw, 2.35rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            {t.closingTitle}
          </h2>
          <a
            href="#simulator"
            className="nb-press-btn shrink-0 text-sm font-bold"
            style={{
              fontFamily: "var(--font-display)",
              backgroundColor: "#111111",
              color: "#FFD43B",
              border: "2px solid #111111",
              borderRadius: "var(--radius-button)",
              boxShadow: "4px 4px 0 #FFFFFF",
              padding: "12px 22px",
            }}
          >
            {t.closingCta}
          </a>
        </div>
      </section>

      <footer
        style={{
          borderTop: "2px solid var(--color-border)",
          padding: "1.75rem 1.25rem",
          textAlign: "center",
          fontSize: "0.8125rem",
          fontWeight: 600,
        }}
      >
        {t.footer}
      </footer>
    </div>
  );
}
