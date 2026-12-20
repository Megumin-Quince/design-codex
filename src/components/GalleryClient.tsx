"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Blocks,
  Check,
  Copy,
  FileText,
  Layout,
  Moon,
  Search,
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
import {
  COMPONENT_CATEGORIES,
  PAGE_CATEGORIES,
  SITE_CONFIG,
} from "@/lib/site-config";
import type {
  ColorSchemeMode,
  StandardKind,
  StyleCategory,
  StyleRecord,
} from "@/lib/types";
import { useLocale } from "./LocaleProvider";
import { LocalizedLink } from "./LocalizedLink";
import { StyleThumbnail } from "./StyleThumbnail";

export function GalleryClient({ styles }: { styles: StyleRecord[] }) {
  const { locale, t } = useLocale();
  const [activeKind, setActiveKind] = useState<StandardKind>("page");
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | StyleCategory>("all");
  const [schemeFilter, setSchemeFilter] = useState<"all" | ColorSchemeMode>("all");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  useEffect(() => {
    let rafId = 0;

    const syncFromHash = () => {
      const hash = window.location.hash;
      const nextKind: StandardKind = hash === "#components" ? "component" : "page";
      setActiveKind((prev) => {
        if (prev !== nextKind) {
          setCategoryFilter("all");
        }
        return nextKind;
      });
    };

    rafId = requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  const handleKindChange = (nextKind: StandardKind) => {
    setActiveKind(nextKind);
    setCategoryFilter("all");
    if (typeof window !== "undefined") {
      const nextUrl =
        nextKind === "component"
          ? `${window.location.pathname}${window.location.search}#components`
          : `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, "", nextUrl);
    }
  };

  const pageCount = useMemo(
    () => styles.filter((s) => s.meta.kind !== "component").length,
    [styles]
  );
  const componentCount = useMemo(
    () => styles.filter((s) => s.meta.kind === "component").length,
    [styles]
  );

  const visibleCategories: readonly StyleCategory[] =
    activeKind === "component" ? COMPONENT_CATEGORIES : PAGE_CATEGORIES;

  const filteredStyles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return styles.filter((style) => {
      const itemKind: StandardKind =
        style.meta.kind === "component" ? "component" : "page";
      if (itemKind !== activeKind) {
        return false;
      }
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
  }, [styles, activeKind, query, categoryFilter, schemeFilter, t.categories]);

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
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10">
      {/* Compact Single-Fold Editorial Hero */}
      <section className="flex flex-col gap-4 border-b border-neutral-200/80 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
            {t.hero.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            {t.hero.subtitle}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
          >
            <FileText className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
            <span>{t.hero.secondaryCta}</span>
          </a>
          <p className="text-[11px] text-neutral-500">{t.hero.aiReadyNote}</p>
        </div>
      </section>

      {/* Two-Level Taxonomy & Control Bar */}
      <section id="standards-grid" className="mt-6">
        {/* Row 1: Primary Kind Tabs + Compact Theme Switch + Search */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label={t.gallery.kindAria}
            className="inline-flex w-fit items-center gap-1 rounded-xl bg-neutral-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeKind === "page"}
              onClick={() => handleKindChange("page")}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeKind === "page"
                  ? "bg-white text-neutral-950 shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              <Layout className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.gallery.kindPages}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                  activeKind === "page"
                    ? "bg-neutral-100 text-neutral-700"
                    : "bg-neutral-200/70 text-neutral-500"
                }`}
              >
                {pageCount}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeKind === "component"}
              onClick={() => handleKindChange("component")}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeKind === "component"
                  ? "bg-white text-neutral-950 shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              <Blocks className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.gallery.kindComponents}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                  activeKind === "component"
                    ? "bg-neutral-100 text-neutral-700"
                    : "bg-neutral-200/70 text-neutral-500"
                }`}
              >
                {componentCount}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center rounded-lg border border-neutral-200 bg-white p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setSchemeFilter("all")}
                aria-pressed={schemeFilter === "all"}
                className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                  schemeFilter === "all"
                    ? "bg-neutral-100 text-neutral-950"
                    : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                {t.gallery.allItems}
              </button>
              <button
                type="button"
                onClick={() => setSchemeFilter("light")}
                aria-pressed={schemeFilter === "light"}
                aria-label={t.gallery.lightTheme}
                title={t.gallery.lightTheme}
                className={`cursor-pointer rounded-md p-1.5 transition-colors ${
                  schemeFilter === "light"
                    ? "bg-neutral-100 text-neutral-950"
                    : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSchemeFilter("dark")}
                aria-pressed={schemeFilter === "dark"}
                aria-label={t.gallery.darkTheme}
                title={t.gallery.darkTheme}
                className={`cursor-pointer rounded-md p-1.5 transition-colors ${
                  schemeFilter === "dark"
                    ? "bg-neutral-100 text-neutral-950"
                    : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 sm:w-56 sm:flex-initial">
              <Search
                className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400"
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

            <span className="shrink-0 font-mono text-xs text-neutral-400">
              {filteredStyles.length}
            </span>
          </div>
        </div>

        {/* Row 2: Contextual Sub-Category Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCategoryFilter("all")}
            aria-pressed={categoryFilter === "all"}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              categoryFilter === "all"
                ? "bg-neutral-950 text-white"
                : "border border-neutral-200/90 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-950"
            }`}
          >
            {t.gallery.allItems}
          </button>
          {visibleCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              aria-pressed={categoryFilter === cat}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                categoryFilter === cat
                  ? "bg-neutral-950 text-white"
                  : "border border-neutral-200/90 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-950"
              }`}
            >
              {t.categories[cat]}
            </button>
          ))}
        </div>

        {/* Minimalist Gallery Grid */}
        {filteredStyles.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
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
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredStyles.map((style) => {
              const isCopied = copiedSlug === style.meta.slug;
              const styleName = pickLocalized(style.meta.name, locale);
              const styleTagline = pickLocalized(style.meta.tagline, locale);

              return (
                <article
                  key={style.meta.slug}
                  className="codex-card group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white"
                >
                  <LocalizedLink
                    href={`/styles/${style.meta.slug}`}
                    className="flex flex-1 flex-col"
                  >
                    <div className="overflow-hidden border-b border-neutral-100">
                      <StyleThumbnail meta={style.meta} />
                    </div>

                    <div className="p-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="truncate text-[15px] font-semibold tracking-tight text-neutral-950 group-hover:underline">
                          {styleName}
                        </h2>
                        <span className="shrink-0 text-[11px] font-medium text-neutral-400">
                          {t.categories[style.meta.category]}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-1 text-xs text-neutral-500">
                        {styleTagline}
                      </p>
                    </div>
                  </LocalizedLink>

                  <button
                    type="button"
                    onClick={() => handleQuickCopy(style)}
                    aria-label={formatMessage(t.gallery.copyQuickAria, {
                      name: styleName,
                    })}
                    title={
                      isCopied ? t.gallery.copied : t.gallery.copyPrompt
                    }
                    className={`cursor-pointer absolute right-2.5 top-2.5 rounded-lg border border-black/10 bg-white/90 p-1.5 shadow-xs backdrop-blur-sm transition-all hover:bg-white focus-visible:opacity-100 ${
                      isCopied
                        ? "opacity-100 text-emerald-600"
                        : "opacity-0 text-neutral-700 group-hover:opacity-100"
                    }`}
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
