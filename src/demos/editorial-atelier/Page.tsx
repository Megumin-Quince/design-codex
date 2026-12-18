"use client";

import { useState } from "react";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  EDITORIAL_ATELIER_COPY,
  type ArchiveChapterId,
  type AtelierCityId,
} from "./copy";

export default function EditorialAtelierDemo({ lang = "en" }: { lang?: Locale }) {
  const [chapter, setChapter] = useState<ArchiveChapterId>("I");
  const [city, setCity] = useState<AtelierCityId>("kyoto");
  const [bookedCity, setBookedCity] = useState<AtelierCityId | null>(null);

  const t = pickLocalized(EDITORIAL_ATELIER_COPY, lang);
  const activeChapter = t.chapters[chapter];
  const activeCity = t.cities[city];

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
      {/* Print Magazine Masthead */}
      <header style={{ borderBottom: "1px solid var(--color-border)" }}>
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0.65rem 1.5rem",
            borderBottom: "1px solid var(--color-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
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
            padding: "1.1rem 1.5rem",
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
            aria-label="Editorial sections"
            className="hidden sm:flex items-center gap-7 text-xs tracking-wider uppercase"
            style={{ color: "var(--color-text-muted)" }}
          >
            <a href="#spread" className="hover:opacity-70">
              {t.navLinks[0]}
            </a>
            <a href="#archive" className="hover:opacity-70">
              {t.navLinks[1]}
            </a>
            <a href="#ateliers" className="hover:opacity-70">
              {t.navLinks[2]}
            </a>
          </nav>

          <a
            href="#archive"
            className="text-xs underline underline-offset-4"
            style={{ color: "var(--color-accent)", fontWeight: 500 }}
          >
            {t.exploreCta}
          </a>
        </div>
      </header>

      {/* 12-Column Editorial Spread Hero */}
      <section
        id="spread"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(3rem, 6vw, 5.5rem) 1.5rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.14em",
                color: "var(--color-accent)",
                marginBottom: "1rem",
              }}
            >
              {t.chapterEyebrow}
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-hero)",
                fontWeight: 500,
                letterSpacing: "var(--tracking-serif)",
                lineHeight: "var(--leading-display)",
                maxWidth: "15ch",
                marginBottom: "1.5rem",
              }}
            >
              {t.headline}
            </h1>
            <p
              style={{
                fontSize: "var(--text-body-lg)",
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
                maxWidth: "50ch",
                marginBottom: "2rem",
              }}
            >
              {t.manifesto}
            </p>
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
          </div>

          {/* Museum Mat Still-Life Plate */}
          <div className="lg:col-span-5">
            <figure
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-plate)",
                padding: "2rem",
              }}
            >
              <svg
                viewBox="0 0 280 240"
                className="w-full h-auto"
                role="img"
                aria-label={t.plateCaption}
              >
                <rect width="280" height="240" fill="#ECE6DA" />
                <circle cx="204" cy="70" r="32" fill="#9A4A2B" opacity="0.88" />
                <path
                  d="M66 196 L66 122 C66 78, 134 78, 134 122 L134 196 Z"
                  fill="#F7F3EC"
                  stroke="#191715"
                  strokeWidth="1.25"
                />
                <rect
                  x="134"
                  y="144"
                  width="76"
                  height="52"
                  fill="#D9CEBC"
                  stroke="#191715"
                  strokeWidth="1.25"
                />
                <line x1="36" y1="196" x2="244" y2="196" stroke="#191715" strokeWidth="1.25" />
              </svg>
              <figcaption
                className="mt-4 pt-3 text-[11px]"
                style={{
                  borderTop: "1px solid var(--color-border)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.08em",
                  color: "var(--color-text-muted)",
                }}
              >
                {t.plateCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Interactive Roman-Numeral Collection Archive */}
      <section
        id="archive"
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
            {(["I", "II", "III"] as ArchiveChapterId[]).map((id) => {
              const item = t.chapters[id];
              const active = chapter === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChapter(id)}
                  className="w-full text-left cursor-pointer p-6 transition-colors"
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
                        color: active ? "var(--color-accent)" : "var(--color-text-subtle)",
                      }}
                    >
                      {item.numeral}.
                    </span>
                    <div>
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

          {/* Right Curatorial Dossier */}
          <div
            className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8"
            style={{ backgroundColor: "var(--color-surface-elevated)" }}
          >
            <div>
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
                className="mt-2 mb-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.5rem, 2.6vw, 2.15rem)",
                  fontWeight: 500,
                }}
              >
                {activeChapter.title}
              </h3>
              <p
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                  maxWidth: "52ch",
                }}
              >
                {activeChapter.essay}
              </p>
            </div>

            <dl
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6"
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
                  {t.materialLabel}
                </dt>
                <dd className="text-xs font-medium">{activeChapter.material}</dd>
              </div>
              <div>
                <dt
                  className="text-[10px] tracking-widest mb-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-subtle)",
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
                    color: "var(--color-text-subtle)",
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
            </dl>
          </div>
        </div>
      </section>

      {/* Global Atelier Directory */}
      <section
        id="ateliers"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.5rem",
        }}
      >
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

            <div className="flex flex-wrap gap-2">
              {(["kyoto", "copenhagen", "milan"] as AtelierCityId[]).map((c) => {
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
          </div>

          <div
            className="lg:col-span-7 p-6 sm:p-8"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-sharp)",
            }}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3
                  className="text-2xl font-medium"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {activeCity.name} Atelier
                </h3>
                <p
                  className="mt-1 inline-flex items-center gap-1.5 text-xs"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {activeCity.address}
                </p>
              </div>
              <div className="text-right">
                <div
                  className="text-[10px] tracking-widest"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-subtle)",
                  }}
                >
                  {t.hoursLabel}
                </div>
                <div
                  className="text-xs font-medium mt-0.5"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {activeCity.hours}
                </div>
              </div>
            </div>

            <p
              className="text-sm mb-6"
              style={{
                color: "var(--color-text-muted)",
                lineHeight: "var(--leading-body)",
              }}
            >
              {activeCity.focus}
            </p>

            <button
              type="button"
              onClick={() => setBookedCity(city)}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium transition-colors"
              style={{
                borderRadius: "var(--radius-sharp)",
                backgroundColor:
                  bookedCity === city ? "var(--color-accent)" : "var(--color-text)",
                color: "var(--color-on-accent)",
              }}
            >
              {bookedCity === city && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
              {bookedCity === city ? t.appointmentConfirmed : t.appointmentBtn}
            </button>
          </div>
        </div>
      </section>

      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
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
