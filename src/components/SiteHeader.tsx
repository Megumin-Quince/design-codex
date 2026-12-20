"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Blocks,
  ChevronDown,
  FileCode2,
  Layout,
  Menu,
  X,
} from "lucide-react";
import {
  pickLocalized,
  stripLocalePrefix,
  type LocalizedText,
} from "@/i18n/config";
import { buildGalleryHash, dispatchGalleryNav } from "@/lib/gallery-nav";
import {
  COMPONENT_CATEGORIES,
  PAGE_CATEGORIES,
  SITE_CONFIG,
} from "@/lib/site-config";
import type {
  ColorSchemeMode,
  StandardKind,
  StyleCategory,
} from "@/lib/types";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLocale } from "./LocaleProvider";
import { LocalizedLink } from "./LocalizedLink";

export interface HeaderNavItem {
  slug: string;
  kind: StandardKind;
  category: StyleCategory;
  colorScheme: ColorSchemeMode;
  name: LocalizedText;
}

type DropdownKind = "page" | "component" | null;

export function SiteHeader({ navItems = [] }: { navItems?: HeaderNavItem[] }) {
  const { locale, t } = useLocale();
  const pathname = usePathname() ?? "/";
  const { pathname: cleanPathname } = stripLocalePrefix(pathname);

  const [openMenu, setOpenMenu] = useState<DropdownKind>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedRef = useRef<{ kind: DropdownKind; at: number }>({
    kind: null,
    at: 0,
  });

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      hoverOpenedRef.current = { kind: null, at: 0 };
      setOpenMenu(null);
    }, 140);
  };

  const openViaHover = (kind: "page" | "component") => {
    clearCloseTimer();
    if (openMenu !== kind) {
      hoverOpenedRef.current = { kind, at: Date.now() };
      setOpenMenu(kind);
    }
  };

  const toggleViaChevron = (kind: "page" | "component") => {
    clearCloseTimer();
    if (openMenu === kind) {
      const recentlyHovered =
        hoverOpenedRef.current.kind === kind &&
        Date.now() - hoverOpenedRef.current.at < 500;
      hoverOpenedRef.current = { kind: null, at: 0 };
      if (recentlyHovered) {
        return;
      }
      setOpenMenu(null);
    } else {
      hoverOpenedRef.current = { kind: null, at: 0 };
      setOpenMenu(kind);
    }
  };

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        hoverOpenedRef.current = { kind: null, at: 0 };
        setOpenMenu(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        hoverOpenedRef.current = { kind: null, at: 0 };
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const pageItems = useMemo(
    () => navItems.filter((item) => item.kind !== "component"),
    [navItems]
  );
  const componentItems = useMemo(
    () => navItems.filter((item) => item.kind === "component"),
    [navItems]
  );

  const categoryCounts = useMemo(() => {
    const counts: Partial<Record<StyleCategory, number>> = {};
    for (const item of navItems) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [navItems]);

  const featuredPages = useMemo(() => {
    const preferred = [
      "retro-desktop-os",
      "bento-spotlight",
      "spatial-canvas",
      "liquid-glass",
      "prism-kinetic",
      "hardware-minimal",
    ];
    const picked = preferred
      .map((slug) => pageItems.find((item) => item.slug === slug))
      .filter((item): item is HeaderNavItem => Boolean(item));
    return picked.length > 0 ? picked : pageItems.slice(0, 6);
  }, [pageItems]);

  const featuredComponents = useMemo(() => {
    const preferred = [
      "spotlight-cards",
      "magnetic-dock",
      "kinetic-typography",
      "command-beam",
      "progress-bars",
      "loading-orbitals",
    ];
    const picked = preferred
      .map((slug) => componentItems.find((item) => item.slug === slug))
      .filter((item): item is HeaderNavItem => Boolean(item));
    return picked.length > 0 ? picked : componentItems.slice(0, 6);
  }, [componentItems]);

  const handleGalleryLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    kind: StandardKind,
    category: "all" | StyleCategory = "all"
  ) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (cleanPathname !== "/") {
      return;
    }
    event.preventDefault();
    const targetHref = event.currentTarget.getAttribute("href") ?? undefined;
    dispatchGalleryNav({ kind, category, scroll: true, targetHref });
  };

  const renderMegaMenu = (kind: "page" | "component") => {
    const isPage = kind === "page";
    const categories = isPage ? PAGE_CATEGORIES : COMPONENT_CATEGORIES;
    const total = isPage ? pageItems.length : componentItems.length;
    const featured = isPage ? featuredPages : featuredComponents;
    const allLabel = isPage ? t.nav.allPages : t.nav.allComponents;

    return (
      <div
        className="absolute start-0 top-full z-50 pt-2.5"
        style={{ width: "min(540px, calc(100vw - 2rem))" }}
      >
        <div className="grid grid-cols-12 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xl shadow-neutral-900/10">
          {/* Categories column */}
          <div className="col-span-6 border-e border-neutral-100 bg-neutral-50/70 p-3">
            <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
              {t.nav.categoriesHeading}
            </p>
            <LocalizedLink
              href={`/${buildGalleryHash(kind, "all")}`}
              onClick={(e) => handleGalleryLinkClick(e, kind, "all")}
              className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-white"
            >
              <span>{allLabel}</span>
              <span className="rounded-md bg-neutral-200/70 px-1.5 py-0.5 font-mono text-[10px] text-neutral-700">
                {total}
              </span>
            </LocalizedLink>
            <div className="mt-1 space-y-0.5">
              {categories.map((cat) => (
                <LocalizedLink
                  key={cat}
                  href={`/${buildGalleryHash(kind, cat)}`}
                  onClick={(e) => handleGalleryLinkClick(e, kind, cat)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:bg-white hover:text-neutral-950"
                >
                  <span className="truncate">{t.categories[cat]}</span>
                  <span className="font-mono text-[10px] text-neutral-400">
                    {categoryCounts[cat] ?? 0}
                  </span>
                </LocalizedLink>
              ))}
            </div>
          </div>

          {/* Featured direct links column */}
          <div className="col-span-6 p-3">
            <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
              {t.nav.featuredHeading}
            </p>
            <div className="space-y-0.5">
              {featured.map((item) => (
                <LocalizedLink
                  key={item.slug}
                  href={`/styles/${item.slug}`}
                  onClick={() => {
                    setOpenMenu(null);
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      item.colorScheme === "dark"
                        ? "bg-neutral-900 ring-1 ring-neutral-900/20"
                        : "bg-white ring-1 ring-neutral-400"
                    }`}
                  />
                  <span className="truncate">{pickLocalized(item.name, locale)}</span>
                </LocalizedLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-neutral-200/90 bg-white/88 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6 lg:gap-8">
          <LocalizedLink
            href="/"
            onClick={(e) => {
              setOpenMenu(null);
              setMobileOpen(false);
              if (cleanPathname === "/") {
                e.preventDefault();
                window.history.pushState(null, "", eventToBasePath(e.currentTarget));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-neutral-950"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#0A0A0A" />
              <path
                d="M7.5 8.5H13.5C15.1569 8.5 16.5 9.84315 16.5 11.5V12.5C16.5 14.1569 15.1569 15.5 13.5 15.5H7.5V8.5Z"
                stroke="#FFFFFF"
                strokeWidth="1.75"
              />
            </svg>
            <span>{SITE_CONFIG.name}</span>
          </LocalizedLink>

          <nav
            aria-label={t.nav.mainNavAria}
            className="hidden md:flex items-center gap-5 lg:gap-6 text-sm"
          >
            {/* Full-Page Styles Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openViaHover("page")}
              onMouseLeave={scheduleClose}
            >
              <div className="inline-flex items-center gap-0.5">
                <LocalizedLink
                  href="/#pages"
                  onClick={(e) => handleGalleryLinkClick(e, "page", "all")}
                  className="inline-flex items-center gap-1.5 py-2 text-neutral-700 transition-colors hover:text-neutral-950"
                >
                  <Layout className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                  <span>{t.nav.pages}</span>
                </LocalizedLink>
                <button
                  type="button"
                  aria-label={`${t.nav.pages} — ${t.nav.categoriesHeading}`}
                  aria-expanded={openMenu === "page"}
                  onClick={() => toggleViaChevron("page")}
                  className="cursor-pointer rounded p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      openMenu === "page" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              {openMenu === "page" && renderMegaMenu("page")}
            </div>

            {/* UI Components Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openViaHover("component")}
              onMouseLeave={scheduleClose}
            >
              <div className="inline-flex items-center gap-0.5">
                <LocalizedLink
                  href="/#components"
                  onClick={(e) => handleGalleryLinkClick(e, "component", "all")}
                  className="inline-flex items-center gap-1.5 py-2 text-neutral-700 transition-colors hover:text-neutral-950"
                >
                  <Blocks className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                  <span>{t.nav.components}</span>
                </LocalizedLink>
                <button
                  type="button"
                  aria-label={`${t.nav.components} — ${t.nav.categoriesHeading}`}
                  aria-expanded={openMenu === "component"}
                  onClick={() => toggleViaChevron("component")}
                  className="cursor-pointer rounded p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      openMenu === "component" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              {openMenu === "component" && renderMegaMenu("component")}
            </div>

            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 py-2 text-neutral-600 transition-colors hover:text-neutral-950"
            >
              <FileCode2 className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
              {t.nav.llmsTxt}
            </a>

            <LocalizedLink
              href="/contributing"
              onClick={() => setOpenMenu(null)}
              className={`py-2 transition-colors ${
                cleanPathname === "/contributing"
                  ? "font-medium text-neutral-950"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              {t.nav.contribute}
            </LocalizedLink>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <LanguageSwitcher />

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
          >
            <span>{t.nav.github}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={t.nav.menuAria}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="cursor-pointer inline-flex md:hidden items-center justify-center rounded-lg border border-neutral-200 bg-white p-1.5 text-neutral-800 hover:bg-neutral-50"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 pb-5 pt-4 md:hidden max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="space-y-5">
            <div>
              <LocalizedLink
                href="/#pages"
                onClick={(e) => handleGalleryLinkClick(e, "page", "all")}
                className="flex items-center justify-between text-xs font-semibold text-neutral-950"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Layout className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                  {t.nav.allPages}
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  {pageItems.length}
                </span>
              </LocalizedLink>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {PAGE_CATEGORIES.map((cat) => (
                  <LocalizedLink
                    key={cat}
                    href={`/${buildGalleryHash("page", cat)}`}
                    onClick={(e) => handleGalleryLinkClick(e, "page", cat)}
                    className="flex items-center justify-between rounded-lg border border-neutral-200/80 bg-neutral-50 px-2.5 py-1.5 text-xs text-neutral-700"
                  >
                    <span className="truncate">{t.categories[cat]}</span>
                    <span className="ms-1 font-mono text-[10px] text-neutral-400">
                      {categoryCounts[cat] ?? 0}
                    </span>
                  </LocalizedLink>
                ))}
              </div>
            </div>

            <div>
              <LocalizedLink
                href="/#components"
                onClick={(e) => handleGalleryLinkClick(e, "component", "all")}
                className="flex items-center justify-between text-xs font-semibold text-neutral-950"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Blocks className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                  {t.nav.allComponents}
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  {componentItems.length}
                </span>
              </LocalizedLink>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {COMPONENT_CATEGORIES.map((cat) => (
                  <LocalizedLink
                    key={cat}
                    href={`/${buildGalleryHash("component", cat)}`}
                    onClick={(e) => handleGalleryLinkClick(e, "component", cat)}
                    className="flex items-center justify-between rounded-lg border border-neutral-200/80 bg-neutral-50 px-2.5 py-1.5 text-xs text-neutral-700"
                  >
                    <span className="truncate">{t.categories[cat]}</span>
                    <span className="ms-1 font-mono text-[10px] text-neutral-400">
                      {categoryCounts[cat] ?? 0}
                    </span>
                  </LocalizedLink>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-4">
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-800"
              >
                <FileCode2 className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                {t.nav.llmsTxt}
              </a>
              <LocalizedLink
                href="/contributing"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-800"
              >
                {t.nav.contribute}
              </LocalizedLink>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-neutral-950 px-3 py-1.5 text-xs font-medium text-white"
              >
                <span>{t.nav.github}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function eventToBasePath(el: HTMLAnchorElement): string {
  return el.getAttribute("href") || "/";
}
