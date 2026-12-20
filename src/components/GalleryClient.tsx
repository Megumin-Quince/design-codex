"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  Copy,
  Eye,
  FileText,
  Layout,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
} from "lucide-react";
import {
  DEFAULT_LOCALE,
  LOCALES,
  formatMessage,
  getAllLocalizedListValues,
  getAllLocalizedValues,
  pickLocalized,
} from "@/i18n/config";
import {
  GALLERY_NAV_EVENT,
  buildGalleryHash,
  parseGalleryHash,
  scrollToStandardsGrid,
  type GalleryNavDetail,
} from "@/lib/gallery-nav";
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

const SPOTLIGHT_SLUGS = [
  "retro-desktop-os",
  "spotlight-cards",
  "liquid-glass",
] as const;

type HeroSurfaceMode = "human" | "ai";

export function GalleryClient({ styles }: { styles: StyleRecord[] }) {
  const { locale, t } = useLocale();
  const [activeKind, setActiveKind] = useState<StandardKind>("page");
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | StyleCategory>("all");
  const [schemeFilter, setSchemeFilter] = useState<"all" | ColorSchemeMode>("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [heroSurface, setHeroSurface] = useState<HeroSurfaceMode>("human");
  const [spotlightSlug, setSpotlightSlug] = useState<string>(SPOTLIGHT_SLUGS[0]);
  const [heroPointer, setHeroPointer] = useState({ x: 50, y: 24, active: false });

  useEffect(() => {
    let rafId = 0;

    const applyHashState = (shouldScroll: boolean) => {
      const parsed = parseGalleryHash(window.location.hash);
      setActiveKind(parsed.kind);
      setCategoryFilter(parsed.category);
      if (shouldScroll && parsed.explicit) {
        requestAnimationFrame(() => {
          scrollToStandardsGrid();
        });
      }
    };

    rafId = requestAnimationFrame(() => applyHashState(true));

    const onHashChange = () => applyHashState(true);
    const onPopState = () => applyHashState(false);
    const onGalleryNav = (event: Event) => {
      const detail = (event as CustomEvent<GalleryNavDetail>).detail;
      if (!detail) return;
      setActiveKind(detail.kind);
      setCategoryFilter(detail.category ?? "all");
      if (detail.scroll) {
        requestAnimationFrame(() => scrollToStandardsGrid());
      }
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onPopState);
    window.addEventListener(GALLERY_NAV_EVENT, onGalleryNav);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener(GALLERY_NAV_EVENT, onGalleryNav);
    };
  }, []);

  const syncHash = (kind: StandardKind, category: "all" | StyleCategory) => {
    if (typeof window === "undefined") return;
    const hash = buildGalleryHash(kind, category);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}${hash}`
    );
  };

  const handleKindChange = (nextKind: StandardKind, scroll = false) => {
    setActiveKind(nextKind);
    setCategoryFilter("all");
    syncHash(nextKind, "all");
    if (scroll) {
      requestAnimationFrame(() => scrollToStandardsGrid());
    }
  };

  const handleCategoryChange = (nextCategory: "all" | StyleCategory) => {
    setCategoryFilter(nextCategory);
    syncHash(activeKind, nextCategory);
  };

  const pageCount = useMemo(
    () => styles.filter((s) => s.meta.kind !== "component").length,
    [styles]
  );
  const componentCount = useMemo(
    () => styles.filter((s) => s.meta.kind === "component").length,
    [styles]
  );

  const spotlightStyles = useMemo(() => {
    const picked = SPOTLIGHT_SLUGS.map((slug) =>
      styles.find((s) => s.meta.slug === slug)
    ).filter((s): s is StyleRecord => Boolean(s));
    return picked.length > 0 ? picked : styles.slice(0, 3);
  }, [styles]);

  const activeSpotlight =
    spotlightStyles.find((s) => s.meta.slug === spotlightSlug) ??
    spotlightStyles[0];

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

  const copyWithFeedback = (key: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleQuickCopy = (style: StyleRecord) => {
    const text =
      locale === DEFAULT_LOCALE
        ? buildAiPrompt(style, { siteUrl: SITE_CONFIG.siteUrl })
        : buildAiPrompt(style, {
            locale,
            template: t.promptTemplate,
            siteUrl: SITE_CONFIG.siteUrl,
          });
    copyWithFeedback(`style-${style.meta.slug}`, text);
  };

  const spotlightTokensPreview = useMemo(() => {
    if (!activeSpotlight) return "";
    return activeSpotlight.tokensCss
      .split("\n")
      .slice(0, 12)
      .join("\n");
  }, [activeSpotlight]);

  return (
    <div className="relative overflow-x-clip">
      {/* Dual-Surface Interactive Mission Hero */}
      <section
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setHeroPointer({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
            active: true,
          });
        }}
        onPointerLeave={() =>
          setHeroPointer((prev) => ({ ...prev, active: false }))
        }
        className="relative border-b border-neutral-200/80 bg-white"
        style={{
          backgroundImage:
            "radial-gradient(rgba(10,10,10,0.065) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: heroPointer.active ? 1 : 0.45,
            background: `radial-gradient(520px circle at ${heroPointer.x}% ${heroPointer.y}%, rgba(37,99,235,0.08), transparent 65%)`,
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Original Mission & Quick Actions */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-neutral-800 shadow-2xs">
                  <Sparkles className="h-3 w-3 text-blue-600" aria-hidden="true" />
                  {t.hero.badge}
                </span>
                <span className="rounded-full bg-neutral-100 px-2.5 py-1 font-mono text-[10px] font-medium text-neutral-600">
                  {formatMessage(t.hero.statsSummary, {
                    pages: pageCount,
                    components: componentCount,
                    locales: LOCALES.length,
                  })}
                </span>
              </div>

              <h1 className="mt-4 text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-[2.65rem]">
                {t.hero.title}
              </h1>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                {t.hero.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleKindChange("page", true)}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-neutral-800"
                >
                  <Layout className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.gallery.kindPages}</span>
                  <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px]">
                    {pageCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleKindChange("component", true)}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-900 shadow-2xs transition-colors hover:border-neutral-400 hover:bg-neutral-50"
                >
                  <Blocks className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  <span>{t.gallery.kindComponents}</span>
                  <span className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] text-neutral-700">
                    {componentCount}
                  </span>
                </button>

                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 font-mono text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
                >
                  <FileText className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>

              {/* Compact 3-Step Visual Pipeline Pills (No Filler Prose) */}
              <div className="mt-6 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-neutral-700">
                <span className="rounded-lg border border-neutral-200/90 bg-white/90 px-2.5 py-1">
                  {t.workflow.step1Title}
                </span>
                <ArrowRight className="h-3 w-3 text-neutral-400 rtl:rotate-180" aria-hidden="true" />
                <span className="rounded-lg border border-neutral-200/90 bg-white/90 px-2.5 py-1">
                  {t.workflow.step2Title}
                </span>
                <ArrowRight className="h-3 w-3 text-neutral-400 rtl:rotate-180" aria-hidden="true" />
                <span className="rounded-lg border border-neutral-200/90 bg-white/90 px-2.5 py-1">
                  {t.workflow.step3Title}
                </span>
              </div>
            </div>

            {/* Right: Interactive Dual-Surface Studio Window (Human UI ↔ AI Spec) */}
            {activeSpotlight && (
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xl shadow-neutral-900/8">
                  {/* Top Bar: Surface Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 bg-neutral-50/90 px-3 py-2.5">
                    <div
                      role="tablist"
                      aria-label={t.hero.badge}
                      className="inline-flex rounded-lg bg-neutral-200/70 p-0.5"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={heroSurface === "human"}
                        onClick={() => setHeroSurface("human")}
                        className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all ${
                          heroSurface === "human"
                            ? "bg-white text-neutral-950 shadow-2xs"
                            : "text-neutral-600 hover:text-neutral-900"
                        }`}
                      >
                        <Eye className="h-3 w-3" aria-hidden="true" />
                        <span>{t.hero.surfaceHuman}</span>
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={heroSurface === "ai"}
                        onClick={() => setHeroSurface("ai")}
                        className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all ${
                          heroSurface === "ai"
                            ? "bg-neutral-950 text-white shadow-2xs"
                            : "text-neutral-600 hover:text-neutral-900"
                        }`}
                      >
                        <Terminal className="h-3 w-3" aria-hidden="true" />
                        <span>{t.hero.surfaceAi}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      {spotlightStyles.map((item) => {
                        const isSelected = item.meta.slug === activeSpotlight.meta.slug;
                        return (
                          <button
                            key={item.meta.slug}
                            type="button"
                            onClick={() => setSpotlightSlug(item.meta.slug)}
                            aria-pressed={isSelected}
                            className={`cursor-pointer rounded-md px-2 py-1 text-[10px] font-medium transition-colors ${
                              isSelected
                                ? "bg-blue-600 text-white"
                                : "text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-950"
                            }`}
                          >
                            {pickLocalized(item.meta.name, locale)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Surface Panel Body */}
                  {heroSurface === "human" ? (
                    <div className="p-3.5">
                      <LocalizedLink
                        href={`/styles/${activeSpotlight.meta.slug}`}
                        className="group block overflow-hidden rounded-xl border border-neutral-200/90"
                      >
                        <StyleThumbnail meta={activeSpotlight.meta} />
                      </LocalizedLink>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {activeSpotlight.meta.palette.slice(0, 5).map((swatch) => {
                            const swKey = `swatch-${activeSpotlight.meta.slug}-${swatch.hex}`;
                            const swCopied = copiedKey === swKey;
                            return (
                              <button
                                key={swatch.name}
                                type="button"
                                title={swCopied ? t.gallery.copied : `${swatch.name} ${swatch.hex}`}
                                onClick={() => copyWithFeedback(swKey, swatch.hex)}
                                className="cursor-pointer group inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-neutral-50 px-1.5 py-1 font-mono text-[10px] text-neutral-700 transition-colors hover:border-neutral-400"
                              >
                                <span
                                  className="h-3 w-3 rounded-xs border border-black/15"
                                  style={{ backgroundColor: swatch.hex }}
                                />
                                <span className="hidden sm:inline">
                                  {swCopied ? t.gallery.copied : swatch.hex}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <LocalizedLink
                          href={`/styles/${activeSpotlight.meta.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-950 hover:text-blue-600"
                        >
                          <span>{t.hero.openStandard}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </LocalizedLink>
                      </div>
                    </div>
                  ) : (
                    <div className="codex-code p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 text-[11px]">
                        <a
                          href={`/specs/${activeSpotlight.meta.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-sky-300 hover:underline"
                        >
                          GET /specs/{activeSpotlight.meta.slug}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleQuickCopy(activeSpotlight)}
                          className="cursor-pointer inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition-colors hover:bg-white/20"
                        >
                          {copiedKey === `style-${activeSpotlight.meta.slug}` ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                              <span>{t.gallery.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>{t.gallery.copyPrompt}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="mt-3 max-h-[192px] overflow-auto text-[11px] leading-relaxed text-zinc-200">
                        <code>{spotlightTokensPreview}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Two-Level Taxonomy & Visual Gallery */}
      <section
        id="standards-grid"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-20 pt-8 sm:px-6"
      >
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
            onClick={() => handleCategoryChange("all")}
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
              onClick={() => handleCategoryChange(cat)}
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

        {/* Minimalist Gallery Grid (Zero Card Subtitle Bloat) */}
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
                handleCategoryChange("all");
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
              const isCopied = copiedKey === `style-${style.meta.slug}`;
              const styleName = pickLocalized(style.meta.name, locale);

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

                    <div className="px-4 py-3.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="truncate text-[15px] font-semibold tracking-tight text-neutral-950 group-hover:underline">
                          {styleName}
                        </h2>
                        <span className="shrink-0 text-[11px] font-medium text-neutral-400">
                          {t.categories[style.meta.category]}
                        </span>
                      </div>
                    </div>
                  </LocalizedLink>

                  <button
                    type="button"
                    onClick={() => handleQuickCopy(style)}
                    aria-label={formatMessage(t.gallery.copyQuickAria, {
                      name: styleName,
                    })}
                    title={isCopied ? t.gallery.copied : t.gallery.copyPrompt}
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
