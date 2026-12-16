"use client";

import { useState } from "react";
import { ArrowRight, Check, Headphones, ShieldCheck, Waves } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { FINISH_LABELS, HARDWARE_COPY } from "./copy";

interface FinishOption {
  id: string;
  swatch: string;
  shellPrimary: string;
  shellSecondary: string;
  cushion: string;
}

const FINISHES: FinishOption[] = [
  {
    id: "titanium",
    swatch: "#D4D4D8",
    shellPrimary: "#E4E4E7",
    shellSecondary: "#A1A1AA",
    cushion: "#27272A",
  },
  {
    id: "obsidian",
    swatch: "#27272A",
    shellPrimary: "#3F3F46",
    shellSecondary: "#18181B",
    cushion: "#09090B",
  },
  {
    id: "sand",
    swatch: "#D6C7B2",
    shellPrimary: "#E7DFD3",
    shellSecondary: "#B8A68E",
    cushion: "#3F372E",
  },
];

export default function HardwareMinimalDemo({ lang = "en" }: { lang?: Locale }) {
  const [selectedFinish, setSelectedFinish] = useState<string>("titanium");
  const t = pickLocalized(HARDWARE_COPY, lang);
  const activeFinish =
    FINISHES.find((item) => item.id === selectedFinish) ?? FINISHES[0];
  const activeFinishLabel = pickLocalized(FINISH_LABELS[activeFinish.id], lang);

  return (
    <div
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
      }}
    >
      {/* Sticky Minimalist Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          backgroundColor: "rgba(251, 251, 253, 0.85)",
          backdropFilter: "blur(18px)",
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
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              fontSize: "0.95rem",
            }}
          >
            AURA S1
          </span>
          <nav
            aria-label="Product sections"
            className="hidden sm:flex items-center gap-7"
            style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}
          >
            <a href="#overview" className="hover:opacity-80">
              {t.navLinks[0]}
            </a>
            <a href="#acoustics" className="hover:opacity-80">
              {t.navLinks[1]}
            </a>
            <a href="#specs" className="hover:opacity-80">
              {t.navLinks[2]}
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

      {/* Hero Stage */}
      <section
        id="overview"
        style={{
          padding: "clamp(3.75rem, 8vw, 6.5rem) 1.5rem clamp(3rem, 6vw, 5rem)",
          textAlign: "center",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontSize: "0.8125rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "var(--color-text-muted)",
            marginBottom: "0.85rem",
          }}
        >
          {t.eyebrow}
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-hero)",
            fontWeight: 600,
            letterSpacing: "var(--tracking-display)",
            lineHeight: "var(--leading-display)",
            maxWidth: "14ch",
            margin: "0 auto 1.25rem",
          }}
        >
          {t.headline}
        </h1>
        <p
          style={{
            fontSize: "var(--text-body-lg)",
            lineHeight: "var(--leading-body)",
            color: "var(--color-text-muted)",
            maxWidth: "52ch",
            margin: "0 auto 2rem",
          }}
        >
          {t.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 mb-10">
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
            href="#acoustics"
            className="inline-flex items-center gap-1 font-medium"
            style={{ color: "var(--color-accent)", fontSize: "0.9375rem" }}
          >
            {t.exploreLink}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Finish Switcher */}
        <div
          className="inline-flex flex-col items-center gap-3 mb-10"
          role="group"
          aria-label={t.finishLabel}
        >
          <div className="flex items-center gap-3">
            {FINISHES.map((finish) => {
              const active = finish.id === activeFinish.id;
              const finishLabel = pickLocalized(FINISH_LABELS[finish.id], lang);
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => setSelectedFinish(finish.id)}
                  aria-label={finishLabel}
                  aria-pressed={active}
                  className="cursor-pointer rounded-full transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    width: "28px",
                    height: "28px",
                    backgroundColor: finish.swatch,
                    boxShadow: active
                      ? "0 0 0 2px #ffffff, 0 0 0 4px var(--color-accent)"
                      : "inset 0 1px 2px rgba(0,0,0,0.18)",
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

        {/* Architectural Product Stage */}
        <div
          style={{
            backgroundColor: "var(--color-surface)",
            borderRadius: "var(--radius-card)",
            padding: "clamp(2rem, 5vw, 4rem) 1.5rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg
            viewBox="0 0 360 240"
            className="w-full max-w-[340px] h-auto"
            role="img"
            aria-label={`Aura S1 Studio — ${activeFinishLabel}`}
          >
            <ellipse cx="180" cy="214" rx="108" ry="12" fill="rgba(0,0,0,0.08)" />
            {/* Headband */}
            <path
              d="M92 132 C92 52, 268 52, 268 132"
              fill="none"
              stroke={activeFinish.shellSecondary}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M112 78 C142 54, 218 54, 248 78"
              fill="none"
              stroke={activeFinish.cushion}
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Left Cup */}
            <rect
              x="66"
              y="112"
              width="48"
              height="80"
              rx="22"
              fill={activeFinish.shellPrimary}
              stroke={activeFinish.shellSecondary}
              strokeWidth="2"
            />
            <rect
              x="104"
              y="118"
              width="14"
              height="68"
              rx="7"
              fill={activeFinish.cushion}
            />
            <circle cx="90" cy="152" r="10" fill={activeFinish.shellSecondary} opacity="0.35" />
            {/* Right Cup */}
            <rect
              x="246"
              y="112"
              width="48"
              height="80"
              rx="22"
              fill={activeFinish.shellPrimary}
              stroke={activeFinish.shellSecondary}
              strokeWidth="2"
            />
            <rect
              x="242"
              y="118"
              width="14"
              height="68"
              rx="7"
              fill={activeFinish.cushion}
            />
            <circle cx="270" cy="152" r="10" fill={activeFinish.shellSecondary} opacity="0.35" />
          </svg>
        </div>
      </section>

      {/* Bento Highlights */}
      <section
        id="acoustics"
        style={{
          padding: "var(--space-section) 1.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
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
              lineHeight: 1.1,
            }}
          >
            {t.bentoTitle}
          </h2>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ gap: "var(--space-bento-gap)" }}
        >
          {t.cards.map((card, index) => {
            const isWide = index === 2;
            const Icon = index === 0 ? Headphones : index === 1 ? ShieldCheck : Waves;
            return (
              <article
                key={card.stat}
                className={isWide ? "md:col-span-2" : ""}
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderRadius: "var(--radius-card)",
                  padding: "var(--space-card-pad)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "2rem",
                }}
              >
                <div className="flex items-center justify-between">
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
                    className="w-5 h-5"
                    style={{ color: "var(--color-text-muted)" }}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "clamp(2.25rem, 4vw, 3.25rem)",
                      fontWeight: 600,
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      marginBottom: "1rem",
                    }}
                  >
                    {card.stat}
                  </p>
                  <h3
                    style={{
                      fontSize: "var(--text-card-title)",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                      maxWidth: "54ch",
                    }}
                  >
                    {card.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Hairline Technical Specifications */}
      <section
        id="specs"
        style={{
          padding: "var(--space-section) 1.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-section)",
            fontWeight: 600,
            letterSpacing: "var(--tracking-headline)",
            marginBottom: "2.5rem",
          }}
        >
          {t.specsTitle}
        </h2>
        <dl className="divide-y" style={{ borderColor: "var(--color-border-subtle)" }}>
          {t.specs.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-1 sm:grid-cols-3 py-5 gap-2"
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
      </section>

      {/* Restrained Closing Band */}
      <section
        id="order"
        style={{
          backgroundColor: "var(--color-surface)",
          padding: "clamp(4rem, 7vw, 6rem) 1.5rem",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "42rem", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-section)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-headline)",
              marginBottom: "0.75rem",
            }}
          >
            {t.closingTitle}
          </h2>
          <p
            style={{
              color: "var(--color-text-muted)",
              marginBottom: "1.75rem",
              lineHeight: "var(--leading-body)",
            }}
          >
            {t.closingDesc}
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 cursor-pointer"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-pill)",
              padding: "12px 28px",
              fontWeight: 500,
            }}
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            {t.closingCta}
          </button>
        </div>
      </section>

      <footer
        style={{
          borderTop: "1px solid var(--color-border-subtle)",
          padding: "2rem 1.5rem",
          textAlign: "center",
          fontSize: "0.8125rem",
          color: "var(--color-text-muted)",
        }}
      >
        {t.footer}
      </footer>
    </div>
  );
}
