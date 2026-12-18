"use client";

import { useState } from "react";
import { Check, MapPin } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  OBSIDIAN_FLAGSHIP_COPY,
  type EditionId,
  type SalonId,
} from "./copy";

const EDITION_METALS: Record<
  EditionId,
  { bezel: string; bridge: string; jewel: string }
> = {
  "rose-gold": { bezel: "#C9A96E", bridge: "#DEC38F", jewel: "#9A4A2B" },
  titanium: { bezel: "#94A3B8", bridge: "#CBD5E1", jewel: "#C9A96E" },
  platinum: { bezel: "#E2E8F0", bridge: "#F8FAFC", jewel: "#38BDF8" },
};

export default function ObsidianFlagshipDemo({ lang = "en" }: { lang?: Locale }) {
  const [edition, setEdition] = useState<EditionId>("rose-gold");
  const [salon, setSalon] = useState<SalonId>("geneva");
  const [bookedSalon, setBookedSalon] = useState<SalonId | null>(null);

  const t = pickLocalized(OBSIDIAN_FLAGSHIP_COPY, lang);
  const activeEdition = t.editions[edition];
  const metal = EDITION_METALS[edition];
  const activeSalon = t.salons[salon];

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
      {/* Maison Header */}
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
            padding: "0 1.5rem",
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
            aria-label="Maison navigation"
            className="hidden md:flex items-center gap-7 text-xs tracking-wider"
            style={{ color: "var(--color-text-muted)" }}
          >
            <a href="#calibre" className="hover:opacity-80">
              {t.navLinks[0]}
            </a>
            <a href="#savoir-faire" className="hover:opacity-80">
              {t.navLinks[1]}
            </a>
            <a href="#salon" className="hover:opacity-80">
              {t.navLinks[2]}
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

      {/* Spotlight Hero + Interactive Mechanical Calibre Stage */}
      <section
        id="calibre"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(3rem, 6vw, 5.5rem) 1.5rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              color: "var(--color-accent)",
              marginBottom: "1rem",
            }}
          >
            {t.eyebrow}
          </p>
          <h1
            className="text-balance"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-hero)",
              fontWeight: 500,
              letterSpacing: "var(--tracking-serif)",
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
              maxWidth: "52ch",
              margin: "0 auto",
            }}
          >
            {t.subtitle}
          </p>
        </div>

        {/* Calibre Showcase Card */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-center"
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-card)",
          }}
        >
          {/* SVG Mechanical Calibre Dial */}
          <div
            className="lg:col-span-6 p-8 sm:p-12 flex items-center justify-center lg:border-r"
            style={{ borderColor: "var(--color-border)" }}
          >
            <svg
              viewBox="0 0 260 260"
              className="w-full max-w-[260px] h-auto"
              role="img"
              aria-label={`Calibre 09 — ${activeEdition.name}`}
            >
              <circle cx="130" cy="130" r="114" fill="#0B0B0D" stroke={metal.bezel} strokeWidth="2.5" />
              <circle cx="130" cy="130" r="102" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <circle cx="130" cy="130" r="88" fill="none" stroke={metal.bridge} strokeWidth="1" strokeDasharray="2 10" />
              {/* Architectural Tourbillon Bridge */}
              <path
                d="M52 130 L96 130 C108 106, 152 106, 164 130 L208 130"
                fill="none"
                stroke={metal.bridge}
                strokeWidth="3"
              />
              <circle cx="130" cy="130" r="32" fill="none" stroke={metal.bezel} strokeWidth="1.5" />
              <circle cx="130" cy="130" r="18" fill="none" stroke={metal.bridge} strokeWidth="1" strokeDasharray="4 3" />
              <circle cx="130" cy="130" r="5" fill={metal.jewel} />
              {/* Sub-dial Balance */}
              <circle cx="130" cy="76" r="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
              <circle cx="130" cy="184" r="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
              <line x1="130" y1="130" x2="178" y2="96" stroke="#F5F2EB" strokeWidth="1.5" />
              <line x1="130" y1="130" x2="94" y2="164" stroke={metal.bezel} strokeWidth="2.5" />
            </svg>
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
                {(["rose-gold", "titanium", "platinum"] as EditionId[]).map((id) => {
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
                      <span className="inline-flex items-center gap-3">
                        <span
                          style={{
                            width: "12px",
                            height: "12px",
                            borderRadius: "9999px",
                            backgroundColor: EDITION_METALS[id].bezel,
                          }}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium">{ed.name}</span>
                      </span>
                      <span
                        className="text-xs"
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
                    color: "var(--color-text-subtle)",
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
                    color: "var(--color-text-subtle)",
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
                    color: "var(--color-text-subtle)",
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

      {/* Savoir-Faire 3-Column Hairline Grid */}
      <section
        id="savoir-faire"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.5rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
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
            borderColor: "var(--color-border)",
          }}
        >
          {t.chapters.map((ch) => (
            <article
              key={ch.num}
              className="p-6 sm:p-8"
              style={{ borderColor: "var(--color-border)" }}
            >
              <span
                className="inline-block text-xs font-semibold mb-4"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-accent)",
                }}
              >
                {ch.num}
              </span>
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
            </article>
          ))}
        </div>
      </section>

      {/* Private Salon Reservation Strip */}
      <section
        id="salon"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.5rem",
        }}
      >
        <div
          className="p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-card)",
          }}
        >
          <div className="max-w-lg">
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
              {(["geneva", "tokyo", "shanghai"] as SalonId[]).map((id) => {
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

            <div className="space-y-1 text-xs" style={{ color: "var(--color-text-muted)" }}>
              <p className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {activeSalon.address}
              </p>
              <p style={{ fontFamily: "var(--font-mono)" }}>{activeSalon.hours}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBookedSalon(salon)}
            className="shrink-0 cursor-pointer inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold transition-opacity hover:opacity-90"
            style={{
              borderRadius: "var(--radius-frame)",
              backgroundColor:
                bookedSalon === salon ? "var(--color-surface-elevated)" : "var(--color-accent)",
              color:
                bookedSalon === salon ? "var(--color-accent)" : "var(--color-on-accent)",
              border: "1px solid var(--color-border-strong)",
            }}
          >
            {bookedSalon === salon && <Check className="w-4 h-4" aria-hidden="true" />}
            {bookedSalon === salon ? t.confirmedBtn : t.requestBtn}
          </button>
        </div>
      </section>

      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          padding: "2rem 1.5rem",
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
