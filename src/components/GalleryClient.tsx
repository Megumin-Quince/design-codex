"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Moon,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  DEFAULT_LOCALE,
  formatMessage,
  getAllLocalizedListValues,
  getAllLocalizedValues,
  pickLocalized,
} from "@/i18n/config";
import { buildAiPrompt } from "@/lib/prompt-builder";
import { SITE_CONFIG, STYLE_CATEGORIES } from "@/lib/site-config";
import type { ColorSchemeMode, StyleCategory, StyleRecord } from "@/lib/types";
import { useLocale } from "./LocaleProvider";
import { LocalizedLink } from "./LocalizedLink";
import { StyleThumbnail } from "./StyleThumbnail";

export function GalleryClient({ styles }: { styles: StyleRecord[] }) {
  const { locale, t } = useLocale();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | StyleCategory>("all");
  const [schemeFilter, setSchemeFilter] = useState<"all" | ColorSchemeMode>("all");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filteredStyles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return styles.filter((style) => {
      if (categoryFilter !== "all" && style.meta.category !== categoryFilter) {
        return false;
      }
      if (schemeFilter !== "all" && style.meta.colorScheme !== schemeFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        style.meta.slug,
        t.categories[style.meta.category],
        ...getAllLocalizedValues(style.meta.name),
        ...getAllLocalizedValues(style.meta.tagline),
        ...style.meta.tags,
        ...getAllLocalizedListValues(style.meta.bestFor),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [styles, query, categoryFilter, schemeFilter, t.categories]);

  const handleQuickCopy = (style: StyleRecord) => {
    const text =
      locale === DEFAULT_LOCALE
        ? buildAiPrompt(style, { siteUrl: SITE_CONFIG.siteUrl })
        : buildAiPrompt(style, {
            locale,
            template: t.promptTemplate,
            siteUrl: SITE_CONFIG.siteUrl,
          });
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedSlug(style.meta.slug);
    setTimeout(() => {
      setCopiedSlug((prev) => (prev === style.meta.slug ? null : prev));
    }, 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      {/* Editorial Hero */}
      <section className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-wider text-neutral-700">
          <Sparkles className="h-3.5 w-3.5 text-neutral-900" aria-hidden="true" />
          <span>{t.hero.badge}</span>
        </div>

        <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl sm:leading-[1.08]">
          {t.hero.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
          {t.hero.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#standards-grid"
            className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            {t.hero.primaryCta}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </a>
          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
          >
            <FileText className="h-4 w-4 text-neutral-500" aria-hidden="true" />
            {t.hero.secondaryCta}
          </a>
        </div>

        <p className="mt-4 text-xs text-neutral-500">{t.hero.aiReadyNote}</p>
      </section>

      {/* 3-Step Workflow Strip */}
      <section className="mt-12 grid grid-cols-1 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-neutral-950">
            {t.workflow.step1Title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
            {t.workflow.step1Desc}
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-neutral-950">
            {t.workflow.step2Title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
            {t.workflow.step2Desc}
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-neutral-950">
            {t.workflow.step3Title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
            {t.workflow.step3Desc}
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section id="standards-grid" className="mt-12">
        <div className="flex flex-col gap-3 border-b border-neutral-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategoryFilter("all")}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                categoryFilter === "all"
                  ? "bg-neutral-950 text-white"
                  : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              {t.gallery.allCategories}
            </button>
            {STYLE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  categoryFilter === cat
                    ? "bg-neutral-950 text-white"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                {t.categories[cat]}
              </button>
            ))}

            <div className="inline-flex items-center rounded-lg border border-neutral-200 bg-white p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setSchemeFilter("all")}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-medium ${
                  schemeFilter === "all"
                    ? "bg-neutral-100 text-neutral-950"
                    : "text-neutral-600"
                }`}
              >
                {t.gallery.allThemes}
              </button>
              <button
                type="button"
                onClick={() => setSchemeFilter("light")}
                className={`cursor-pointer inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                  schemeFilter === "light"
                    ? "bg-neutral-100 text-neutral-950"
                    : "text-neutral-600"
                }`}
              >
                <Sun className="h-3 w-3" aria-hidden="true" />
                {t.gallery.lightTheme}
              </button>
              <button
                type="button"
                onClick={() => setSchemeFilter("dark")}
                className={`cursor-pointer inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                  schemeFilter === "dark"
                    ? "bg-neutral-100 text-neutral-950"
                    : "text-neutral-600"
                }`}
              >
                <Moon className="h-3 w-3" aria-hidden="true" />
                {t.gallery.darkTheme}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search
                className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.gallery.searchPlaceholder}
                aria-label={t.gallery.searchPlaceholder}
                className="w-full rounded-lg border border-neutral-200 bg-white py-1.5 pe-3 ps-8 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none"
              />
            </div>
            <span className="shrink-0 font-mono text-xs text-neutral-500">
              {formatMessage(t.gallery.resultsCount, {
                count: filteredStyles.length,
              })}
            </span>
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredStyles.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
            <p className="text-sm font-semibold text-neutral-900">
              {t.gallery.emptyTitle}
            </p>
            <p className="mt-1 text-xs text-neutral-600">{t.gallery.emptyDesc}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategoryFilter("all");
                setSchemeFilter("all");
              }}
              className="mt-4 cursor-pointer rounded-lg bg-neutral-950 px-3.5 py-2 text-xs font-medium text-white"
            >
              {t.gallery.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredStyles.map((style) => {
              const isCopied = copiedSlug === style.meta.slug;
              const styleName = pickLocalized(style.meta.name, locale);
              const styleTagline = pickLocalized(style.meta.tagline, locale);

              return (
                <article
                  key={style.meta.slug}
                  className="codex-card flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white"
                >
                  <LocalizedLink
                    href={`/styles/${style.meta.slug}`}
                    className="block border-b border-neutral-200"
                  >
                    <StyleThumbnail meta={style.meta} />
                  </LocalizedLink>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-700">
                          {t.categories[style.meta.category]}
                        </span>
                        <div
                          className="flex items-center gap-1.5"
                          aria-label={t.gallery.paletteAria}
                        >
                          {style.meta.palette.map((swatch) => (
                            <span
                              key={swatch.name}
                              title={`${swatch.name} (${swatch.hex})`}
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: swatch.hex }}
                            />
                          ))}
                        </div>
                      </div>

                      <LocalizedLink
                        href={`/styles/${style.meta.slug}`}
                        className="mt-3 block text-base font-semibold tracking-tight text-neutral-950 hover:underline"
                      >
                        {styleName}
                      </LocalizedLink>
                      <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                        {styleTagline}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {style.meta.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-neutral-200 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-2 border-t border-neutral-100 pt-4">
                      <LocalizedLink
                        href={`/styles/${style.meta.slug}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-neutral-950 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
                      >
                        {t.gallery.openWorkbench}
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                      </LocalizedLink>
                      <button
                        type="button"
                        onClick={() => handleQuickCopy(style)}
                        className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            <span>{t.gallery.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                            <span>{t.gallery.copyPrompt}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
