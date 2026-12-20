import { COMPONENT_CATEGORIES, PAGE_CATEGORIES } from "./site-config";
import type { StandardKind, StyleCategory } from "./types";

export const GALLERY_NAV_EVENT = "codex:gallery-nav";

export interface GalleryNavDetail {
  kind: StandardKind;
  category?: "all" | StyleCategory;
  scroll?: boolean;
}

const PAGE_CAT_SET = new Set<string>(PAGE_CATEGORIES);
const COMPONENT_CAT_SET = new Set<string>(COMPONENT_CATEGORIES);

export function parseGalleryHash(hash: string): {
  kind: StandardKind;
  category: "all" | StyleCategory;
  explicit: boolean;
} {
  const cleaned = hash.replace(/^#/, "").trim();
  if (!cleaned) {
    return { kind: "page", category: "all", explicit: false };
  }

  if (cleaned === "components") {
    return { kind: "component", category: "all", explicit: true };
  }
  if (cleaned.startsWith("components:")) {
    const rawCat = cleaned.slice("components:".length);
    return {
      kind: "component",
      category: COMPONENT_CAT_SET.has(rawCat)
        ? (rawCat as StyleCategory)
        : "all",
      explicit: true,
    };
  }

  if (cleaned === "pages") {
    return { kind: "page", category: "all", explicit: true };
  }
  if (cleaned.startsWith("pages:")) {
    const rawCat = cleaned.slice("pages:".length);
    return {
      kind: "page",
      category: PAGE_CAT_SET.has(rawCat) ? (rawCat as StyleCategory) : "all",
      explicit: true,
    };
  }

  return { kind: "page", category: "all", explicit: false };
}

export function buildGalleryHash(
  kind: StandardKind,
  category: "all" | StyleCategory = "all"
): string {
  const prefix = kind === "component" ? "components" : "pages";
  if (category === "all") {
    return `#${prefix}`;
  }
  return `#${prefix}:${category}`;
}

export function scrollToStandardsGrid() {
  if (typeof document === "undefined") return;
  const target = document.getElementById("standards-grid");
  if (!target) return;
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
}

export function dispatchGalleryNav({
  kind,
  category = "all",
  scroll = true,
  targetHref,
}: GalleryNavDetail & { targetHref?: string }) {
  if (typeof window === "undefined") return;
  const hash = buildGalleryHash(kind, category);
  const nextUrl =
    targetHref ?? `${window.location.pathname}${window.location.search}${hash}`;
  window.history.pushState(null, "", nextUrl);
  window.dispatchEvent(
    new CustomEvent<GalleryNavDetail>(GALLERY_NAV_EVENT, {
      detail: { kind, category, scroll },
    })
  );
  if (scroll) {
    requestAnimationFrame(() => {
      scrollToStandardsGrid();
    });
  }
}
